import type { Direction } from '../core/input';
import { CLUE_EXP, EXP_TO_LEVEL, grantExp, grantPartyExp, joiningLevel } from '../core/progression';
import {
  addItem,
  chestKey,
  doorKey,
  clearFlag,
  countItem,
  removeItem,
  setFlag,
  type Companion,
  type GameState,
} from '../state/game-state';
import { MUSIC_PLAN } from '../audio/music-plan';
import { evaluate } from './conditions';
import type { ChapterBook, ChoiceOption, Command, ScriptRef } from './types';

export type SfxEvent = 'itemGet' | 'saveOk' | 'error' | 'menuConfirm' | 'bump' | 'stairs';

/** Ce que le moteur demande à l'interface ; le runner attend ensuite la réponse (`choose`, `resolveBattle`, `next`). */
export type Effect =
  | { kind: 'say'; speaker?: string; text: string }
  | { kind: 'card'; text: string }
  | { kind: 'choice'; prompt: string; options: string[] }
  | { kind: 'battle'; enemies: readonly string[]; intro: string; canFlee: boolean; noFleeMessage?: string; drops: boolean; onDefeat: 'checkpoint' | 'retry' | 'continue'; enemyHp?: number; atkMult?: number; defMult?: number; phase?: { below?: number; turns?: number }; music?: string; background?: string }
  | { kind: 'music'; track: string | undefined }
  | { kind: 'jingle'; track: string }
  | { kind: 'minigame'; game: 'rhythm' | 'archery' | 'dosage' }
  | { kind: 'timer'; seconds: number; label: string; onExpire: readonly Command[] }
  | { kind: 'timerStop' }
  | { kind: 'chapter'; id: string }
  | { kind: 'fade'; to: 'black' | 'clear'; ticks: number }
  | { kind: 'wait'; ticks: number }
  | { kind: 'teleport'; map: string; x: number; y: number; facing?: Direction }
  | { kind: 'save'; id: string; prompt: string; declined?: string }
  | { kind: 'sfx'; event: SfxEvent }
  | { kind: 'npc'; action: 'show' | 'hide' | 'move' | 'face'; id: string; at?: readonly [number, number]; facing?: Direction };

export type BattleOutcome = 'victory' | 'defeat' | 'flee' | 'phase';

/** Fraction de PV restante du boss (premier ennemi) à la fin d'une phase. */
export type BossHp = number | undefined;

/** Dépendances de données (noms d'objets, fiches de personnages) : le runner ne lit aucun fichier. */
export interface RunnerDeps {
  itemName(id: string): string;
  characterName(id: string): string;
  /** Stats de niveau 1 d'un compagnon (PV/PM), pour initialiser sa fiche. */
  companionBase(id: string): { hp: number; mp: number };
}

interface Frame {
  cmds: readonly Command[];
  i: number;
  /** Choix en cours de traitement (pour `again`). */
  again?: Extract<Command, { op: 'choice' }>;
}

interface Snapshot {
  hero: GameState['hero'];
  companions: Companion[];
  inventory: GameState['inventory'];
}

const MAX_DEPTH = 32;

/**
 * Interprète un script. Pure logique : modifie l'état de la partie (drapeaux, indices, objets, équipe) mais
 * laisse l'affichage à l'appelant, via la file d'effets renvoyée par `next()`.
 */
export class ScriptRunner {
  private readonly stack: Frame[] = [];
  private readonly queue: Effect[] = [];
  private awaiting: { kind: 'choice'; cmd: Extract<Command, { op: 'choice' }> } | { kind: 'battle'; cmd: Extract<Command, { op: 'battle' }>; snap: Snapshot; carry: number | undefined } | { kind: 'minigame'; cmd: Extract<Command, { op: 'minigame' }> } | null = null;
  private done = false;
  /** PV du boss laissés par la phase qui vient de finir : reportés sur le combat suivant. */
  private carryHp: number | undefined;

  constructor(
    private readonly state: GameState,
    private readonly book: ChapterBook,
    private readonly deps: RunnerDeps,
    script: ScriptRef,
  ) {
    this.push(script);
  }

  get finished(): boolean {
    return this.done && this.queue.length === 0;
  }

  /** Effet suivant, ou null si le script est terminé ou attend une réponse. */
  next(): Effect | null {
    for (;;) {
      const queued = this.queue.shift();
      if (queued) return queued;
      if (this.awaiting) return null;
      if (!this.step()) {
        this.done = true;
        return this.queue.shift() ?? null;
      }
    }
  }

  choose(index: number): void {
    const a = this.awaiting;
    if (!a || a.kind !== 'choice') throw new Error('Aucun choix en attente');
    this.awaiting = null;
    const option = a.cmd.options[index] as ChoiceOption | undefined;
    if (!option) throw new Error(`Choix invalide : ${index}`);
    if (option.do?.length || option.again) this.stack.push({ cmds: option.do ?? [], i: 0, ...(option.again ? { again: a.cmd } : {}) });
  }

  /** Fin d'un combat ; l'interface a déjà reporté PV/PM et récompenses sur la partie. */
  resolveBattle(outcome: BattleOutcome, bossHp?: BossHp): void {
    const a = this.awaiting;
    if (!a || a.kind !== 'battle') throw new Error('Aucun combat en attente');
    this.awaiting = null;
    const { cmd, snap, carry } = a;
    this.carryHp = outcome === 'phase' ? bossHp : undefined;
    if (outcome === 'victory') {
      if (cmd.onVictory) this.stack.push({ cmds: cmd.onVictory, i: 0 });
    } else if (outcome === 'phase') {
      if (cmd.onPhase) this.stack.push({ cmds: cmd.onPhase, i: 0 });
    } else if (outcome === 'flee') {
      if (cmd.onFlee) this.stack.push({ cmds: cmd.onFlee, i: 0 });
    } else if (cmd.onDefeat === 'retry') {
      Object.assign(this.state.hero, snap.hero);
      this.state.companions.splice(0, this.state.companions.length, ...snap.companions.map((c) => ({ ...c })));
      this.state.inventory.splice(0, this.state.inventory.length, ...snap.inventory.map((e) => ({ ...e })));
      if (cmd.retryMessage) this.say(undefined, cmd.retryMessage);
      this.beginBattle(cmd, carry);
    }
  }

  /** Fin d'un mini-jeu : `retry` le relance tant qu'il n'est pas réussi. */
  resolveMinigame(won: boolean): void {
    const a = this.awaiting;
    if (!a || a.kind !== 'minigame') throw new Error('Aucun mini-jeu en attente');
    this.awaiting = null;
    const branch = won ? a.cmd.onWin : a.cmd.onFail;
    if (!won && a.cmd.retry) {
      if (branch?.length) this.stack.push({ cmds: branch, i: 0 });
      this.beginMinigame(a.cmd);
    } else if (branch?.length) this.stack.push({ cmds: branch, i: 0 });
  }

  private beginMinigame(cmd: Extract<Command, { op: 'minigame' }>): void {
    this.awaiting = { kind: 'minigame', cmd };
    this.emit({ kind: 'minigame', game: cmd.game });
  }

  private top(): Frame | undefined {
    return this.stack[this.stack.length - 1];
  }

  private push(ref: ScriptRef): void {
    if (this.stack.length >= MAX_DEPTH) throw new Error('Scripts imbriqués trop profondément');
    const cmds = typeof ref === 'string' ? this.book.scripts[ref] : ref;
    if (!cmds) throw new Error(`Script inconnu : ${ref as string}`);
    this.stack.push({ cmds, i: 0 });
  }

  private emit(e: Effect): void {
    this.queue.push(e);
  }

  private say(speaker: string | undefined, text: string): void {
    this.emit({ kind: 'say', ...(speaker ? { speaker } : {}), text });
  }

  private beginBattle(cmd: Extract<Command, { op: 'battle' }>, carried?: number): void {
    const carry = carried ?? this.carryHp;
    this.carryHp = undefined;
    const enemyHp = carry ?? cmd.enemyHp;
    const snap: Snapshot = {
      hero: { ...this.state.hero },
      companions: this.state.companions.map((c) => ({ ...c })),
      inventory: this.state.inventory.map((e) => ({ ...e })),
    };
    this.awaiting = { kind: 'battle', cmd, snap, carry };
    this.emit({
      kind: 'battle',
      enemies: cmd.enemies,
      intro: cmd.intro,
      canFlee: cmd.canFlee ?? false,
      ...(cmd.noFleeMessage ? { noFleeMessage: cmd.noFleeMessage } : {}),
      drops: cmd.drops ?? false,
      onDefeat: cmd.onDefeat ?? 'checkpoint',
      ...(enemyHp !== undefined ? { enemyHp } : {}),
      ...(cmd.atkMult !== undefined ? { atkMult: cmd.atkMult } : {}),
      ...(cmd.defMult !== undefined ? { defMult: cmd.defMult } : {}),
      ...(cmd.phase ? { phase: cmd.phase } : {}),
      ...(cmd.music ? { music: cmd.music } : {}),
      ...(cmd.background ? { background: cmd.background } : {}),
    });
  }

  /** Exécute une commande ; faux quand la pile est vide. */
  private step(): boolean {
    let frame = this.top();
    while (frame && frame.i >= frame.cmds.length) {
      this.stack.pop();
      if (frame.again) {
        // Le choix « again » est reposé une fois ses commandes jouées.
        this.stack.push({ cmds: [frame.again], i: 0 });
        return true;
      }
      frame = this.top();
    }
    if (!frame) return false;
    const cmd = frame.cmds[frame.i++] as Command;
    this.exec(cmd);
    return true;
  }

  private exec(cmd: Command): void {
    const s = this.state;
    switch (cmd.op) {
      case 'say':
        return this.say(cmd.speaker, cmd.text);
      case 'system':
        return this.say(undefined, cmd.text);
      case 'card':
        return this.emit({ kind: 'card', text: cmd.text });
      case 'choice':
        this.awaiting = { kind: 'choice', cmd };
        return this.emit({ kind: 'choice', prompt: cmd.prompt, options: cmd.options.map((o) => o.label) });
      case 'set':
        return void setFlag(s, cmd.flag);
      case 'clear':
        return void clearFlag(s, cmd.flag);
      case 'if': {
        const branch = evaluate(s, cmd.when) ? cmd.then : cmd.else;
        if (branch?.length) this.stack.push({ cmds: branch, i: 0 });
        return;
      }
      case 'run':
        return this.push(cmd.script);
      case 'end':
        this.stack.length = 0;
        return;
      case 'join':
        return this.join(cmd.id);
      case 'leave':
        s.companions = s.companions.filter((c) => c.id !== cmd.id);
        if (s.team) s.team = s.team.filter((id) => id !== cmd.id);
        return;
      case 'clue':
        return this.clue(cmd.id);
      case 'give': {
        const qty = cmd.qty ?? 1;
        addItem(s, cmd.item, qty);
        if (!cmd.silent) {
          this.emit({ kind: 'sfx', event: 'itemGet' });
          this.say(undefined, `Guilhem reçoit « ${this.deps.itemName(cmd.item)} »${qty > 1 ? ` ×${qty}` : ''}.`);
        }
        return;
      }
      case 'take': {
        for (let n = cmd.qty ?? 1; n > 0 && countItem(s, cmd.item) > 0; n--) removeItem(s, cmd.item);
        return;
      }
      case 'gold':
        s.hero.gold = Math.max(0, s.hero.gold + cmd.amount);
        if (cmd.text) {
          this.emit({ kind: 'sfx', event: 'itemGet' });
          this.say(undefined, cmd.text);
        }
        return;
      case 'exp':
        for (const m of grantPartyExp(s, cmd.amount)) this.say(undefined, m);
        return;
      case 'heal':
        for (const m of [s.hero, ...s.companions]) {
          m.hp = m.maxHp;
          m.mp = m.maxMp;
        }
        return;
      case 'battle':
        return this.beginBattle(cmd);
      case 'fade':
        return this.emit({ kind: 'fade', to: cmd.to, ticks: cmd.ticks ?? 30 });
      case 'wait':
        return this.emit({ kind: 'wait', ticks: cmd.ticks });
      case 'teleport':
        return this.emit({ kind: 'teleport', map: cmd.map, x: cmd.at[0], y: cmd.at[1], ...(cmd.facing ? { facing: cmd.facing } : {}) });
      case 'save':
        setFlag(s, cmd.id);
        return this.emit({ kind: 'save', id: cmd.id, prompt: cmd.prompt, ...(cmd.declined ? { declined: cmd.declined } : {}) });
      case 'sfx':
        return this.emit({ kind: 'sfx', event: cmd.event });
      case 'music':
        return this.emit({ kind: 'music', track: cmd.stop ? undefined : cmd.track });
      case 'jingle':
        return this.emit({ kind: 'jingle', track: cmd.track });
      case 'night':
        return void (cmd.on ? setFlag(s, 'env_night') : clearFlag(s, 'env_night'));
      case 'showNpc':
        clearFlag(s, `npc_off_${cmd.id}`);
        setFlag(s, `npc_on_${cmd.id}`);
        return this.emit({ kind: 'npc', action: 'show', id: cmd.id, ...(cmd.at ? { at: cmd.at } : {}), ...(cmd.facing ? { facing: cmd.facing } : {}) });
      case 'hideNpc':
        clearFlag(s, `npc_on_${cmd.id}`);
        setFlag(s, `npc_off_${cmd.id}`);
        return this.emit({ kind: 'npc', action: 'hide', id: cmd.id });
      case 'moveNpc':
        return this.emit({ kind: 'npc', action: 'move', id: cmd.id, at: cmd.to, ...(cmd.facing ? { facing: cmd.facing } : {}) });
      case 'faceNpc':
        return this.emit({ kind: 'npc', action: 'face', id: cmd.id, facing: cmd.facing });
      case 'openChest':
        return void s.openedChests.add(chestKey(cmd.map, cmd.at[0], cmd.at[1]));
      case 'openDoor':
        return void s.openedDoors.add(doorKey(cmd.map, cmd.at[0], cmd.at[1]));
      case 'team':
        if (cmd.ids) s.team = [...cmd.ids];
        else delete s.team;
        return;
      case 'minigame':
        return this.beginMinigame(cmd);
      case 'timer':
        return this.emit({ kind: 'timer', seconds: cmd.seconds, label: cmd.label, onExpire: cmd.onExpire });
      case 'timerStop':
        return this.emit({ kind: 'timerStop' });
      case 'chapter':
        return this.emit({ kind: 'chapter', id: cmd.id });
    }
  }

  private join(id: string): void {
    const s = this.state;
    if (s.companions.some((c) => c.id === id)) return;
    const level = joiningLevel(s);
    const base = this.deps.companionBase(id);
    // Le niveau d'arrivée > 1 reçoit la croissance correspondante via les EXP du niveau.
    const member: Companion = {
      id,
      name: this.deps.characterName(id),
      level: 1,
      exp: 0,
      hp: base.hp,
      maxHp: base.hp,
      mp: base.mp,
      maxMp: base.mp,
    };
    s.companions.push(member);
    if (level > 1) grantPartyExpFor(member, level);
    this.emit({ kind: 'jingle', track: MUSIC_PLAN.jingles.recruit });
    this.emit({ kind: 'sfx', event: 'itemGet' });
    this.say(undefined, `${member.name} rejoint l'équipe !`);
  }

  private clue(id: string): void {
    const s = this.state;
    const def = this.book.clues[id];
    if (!def) throw new Error(`Indice inconnu : ${id}`);
    if (s.clues.includes(id)) return;
    s.clues.push(id);
    this.emit({ kind: 'sfx', event: 'itemGet' });
    this.say(undefined, `Carnet : « ${def.title} »`);
    const exp = def.exp ?? CLUE_EXP;
    for (const m of grantPartyExp(s, exp)) this.say(undefined, m);
  }
}

function grantPartyExpFor(member: Companion, level: number): void {
  grantExp(member, member.id, EXP_TO_LEVEL[level] ?? 0);
}
