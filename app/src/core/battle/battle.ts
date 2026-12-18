import { COURAGE_TURNS, DEFAULT_ENEMY_AI, DEFAULT_SKILLS, ITEM_EFFECTS } from './defaults';
import {
  MAX_ENEMIES,
  MAX_PARTY,
  STATUS_TEXT,
  addStatus,
  chooseTarget,
  computeDamage,
  fleeChance,
  hasStatus,
  isAlive,
  isIncapacitated,
  orderBySpeed,
  removeStatus,
  statusDamage,
} from './rules';
import type {
  BattleAction,
  BattleEvent,
  BattleOutcome,
  BattlePhase,
  Combatant,
  InventoryLike,
  Rewards,
  Rng,
  SkillDef,
} from './types';

export interface BattleOptions {
  party: Combatant[];
  enemies: Combatant[];
  /** Inventaire du joueur : modifié par l'usage d'objets en combat. */
  inventory?: InventoryLike[];
  rng?: Rng;
  /** Faux pour un boss ou un combat imposé. */
  canFlee?: boolean;
  skills?: ReadonlyMap<string, SkillDef>;
  /** Fin de phase d'un boss : à la fin d'un tour, si le premier ennemi est sous `below` (fraction de ses PV) ou après `turns` tours. */
  phase?: { below?: number; turns?: number };
}

export type SubmitResult = { ok: true } | { ok: false; reason: string };

interface Entry {
  actor: Combatant;
  action: BattleAction | undefined;
}

const refuse = (reason: string): SubmitResult => ({ ok: false, reason });

/**
 * Combat au tour par tour, sans canvas : phase `input` (ordres de chaque membre vivant, dans l'ordre),
 * puis `resolving` (`step()` exécute une action à la fois, triées par Agilité), jusqu'à `ended`.
 */
export class Battle {
  readonly party: Combatant[];
  readonly enemies: Combatant[];
  readonly inventory: InventoryLike[];
  readonly canFlee: boolean;
  readonly skills: ReadonlyMap<string, SkillDef>;
  private readonly phaseEnd: BattleOptions['phase'];
  phase: BattlePhase = 'input';
  outcome: BattleOutcome | undefined;
  rewards: Rewards | undefined;
  turn = 1;
  private readonly rng: Rng;
  private orders: Entry[] = [];
  private queue: Entry[] = [];

  constructor(options: BattleOptions) {
    if (options.party.length < 1 || options.party.length > MAX_PARTY) throw new RangeError(`L'équipe compte 1 à ${MAX_PARTY} combattants`);
    if (options.enemies.length < 1 || options.enemies.length > MAX_ENEMIES) throw new RangeError(`Il faut 1 à ${MAX_ENEMIES} ennemis`);
    this.party = options.party;
    this.enemies = options.enemies;
    this.inventory = options.inventory ?? [];
    this.canFlee = options.canFlee ?? true;
    this.rng = options.rng ?? Math.random;
    this.phaseEnd = options.phase;
    this.skills = options.skills ?? new Map(Object.entries(DEFAULT_SKILLS));
  }

  get all(): Combatant[] {
    return [...this.party, ...this.enemies];
  }

  find(uid: string): Combatant | undefined {
    return this.all.find((c) => c.uid === uid);
  }

  skillsOf(actor: Combatant): SkillDef[] {
    return actor.skills.flatMap((id) => this.skills.get(id) ?? []);
  }

  /** Objets utilisables en combat, quantité restante après les ordres déjà donnés ce tour. */
  availableItems(): InventoryLike[] {
    return this.inventory
      .filter((e) => ITEM_EFFECTS[e.id] !== undefined)
      .map((e) => ({ id: e.id, qty: e.qty - this.reserved(e.id) }))
      .filter((e) => e.qty > 0);
  }

  // --- saisie des ordres -----------------------------------------------------------------------

  /** Prochain membre qui doit recevoir un ordre (les membres étourdis ou endormis passent leur tour). */
  get pendingMember(): Combatant | undefined {
    if (this.phase !== 'input') return undefined;
    return this.party.filter((c) => isAlive(c) && !isIncapacitated(c))[this.orders.length];
  }

  submit(action: BattleAction): SubmitResult {
    const actor = this.pendingMember;
    if (!actor) return refuse('Aucun ordre à donner.');
    const problem = this.validate(actor, action);
    if (problem) return refuse(problem);
    // La fuite engage toute l'équipe : les autres ordres sont inutiles.
    this.orders.push({ actor, action });
    if (action.kind === 'flee') this.orders = [{ actor, action }];
    if (action.kind === 'flee' || !this.pendingMember) this.beginResolution();
    return { ok: true };
  }

  /** Annule le dernier ordre donné (touche B au début du menu d'un membre) ; faux s'il n'y en a pas. */
  cancelLast(): boolean {
    if (this.phase !== 'input' || this.orders.length === 0) return false;
    this.orders.pop();
    return true;
  }

  private reserved(itemId: string): number {
    return this.orders.filter((o) => {
      const a = o.action;
      if (a?.kind === 'item') return a.itemId === itemId;
      return a?.kind === 'skill' && this.skills.get(a.skillId)?.consumes === itemId;
    }).length;
  }

  private validate(actor: Combatant, action: BattleAction): string | undefined {
    switch (action.kind) {
      case 'flee':
        return this.canFlee ? undefined : 'Impossible de fuir ce combat !';
      case 'attack': {
        const target = this.find(action.target);
        return target && target.side !== actor.side && isAlive(target) ? undefined : 'Cible invalide.';
      }
      case 'skill': {
        const skill = this.skills.get(action.skillId);
        if (!skill || !actor.skills.includes(skill.id)) return 'Compétence inconnue.';
        if (actor.mp < skill.mpCost) return 'Pas assez de PM.';
        if (skill.consumes && !this.inventory.some((e) => e.id === skill.consumes && e.qty - this.reserved(skill.consumes) > 0)) return 'Il manque un objet.';
        if (skill.effect === 'flee' && !this.canFlee) return 'Impossible de fuir ce combat !';
        if (skill.target === 'party' || skill.target === 'all_enemies' || skill.target === 'self') return undefined;
        const target = action.target === undefined ? undefined : this.find(action.target);
        if (!target || !isAlive(target)) return 'Cible invalide.';
        return (skill.target === 'enemy') === (target.side !== actor.side) ? undefined : 'Cible invalide.';
      }
      case 'item': {
        if (!ITEM_EFFECTS[action.itemId]) return 'Cet objet ne sert à rien ici.';
        if (!this.availableItems().some((e) => e.id === action.itemId)) return "Il n'y en a plus.";
        if (ITEM_EFFECTS[action.itemId]?.zone) return undefined;
        const target = this.find(action.target);
        return target && target.side === actor.side && isAlive(target) ? undefined : 'Cible invalide.';
      }
    }
  }

  private beginResolution(): void {
    const entries: Entry[] = [...this.orders];
    const fleeing = entries.some((e) => e.action?.kind === 'flee');
    if (!fleeing) {
      // Les membres étourdis ou endormis figurent dans l'ordre pour que leur tour soit annoncé.
      for (const c of this.party) if (isAlive(c) && isIncapacitated(c)) entries.push({ actor: c, action: undefined });
    }
    for (const enemy of this.enemies) if (isAlive(enemy)) entries.push({ actor: enemy, action: this.chooseEnemyAction(enemy) });
    this.queue = orderBySpeed(entries, this.rng);
    this.orders = [];
    this.phase = 'resolving';
  }

  /** IA ennemie : attaque une cible vivante de l'équipe (au hasard ou la plus blessée selon `ai`). */
  private chooseEnemyAction(enemy: Combatant): BattleAction | undefined {
    const target = chooseTarget(enemy.ai ?? DEFAULT_ENEMY_AI, this.party, this.rng);
    return target ? { kind: 'attack', target: target.uid } : undefined;
  }

  // --- résolution ------------------------------------------------------------------------------

  /** Exécute la prochaine action ; une fois la file vide, applique les statuts de fin de tour. */
  step(): BattleEvent[] {
    if (this.phase !== 'resolving') return [];
    const entry = this.queue.shift();
    const events = entry ? this.execute(entry) : this.endTurn();
    this.checkEnd(events);
    return events;
  }

  private execute({ actor, action }: Entry): BattleEvent[] {
    if (!isAlive(actor)) return [];
    if (hasStatus(actor, 'stun')) return [{ type: 'skip', text: `${actor.name} est étourdi et ne peut pas agir.` }];
    if (hasStatus(actor, 'sleep')) return [{ type: 'skip', text: `${actor.name} dort profondément...` }];
    if (!action) return [];
    switch (action.kind) {
      case 'attack':
        return this.doAttack(actor, this.tauntTarget(actor) ?? action.target, 1, `${actor.name} attaque !`);
      case 'skill':
        return this.doSkill(actor, action.skillId, action.target);
      case 'item':
        return this.doItem(actor, action.itemId, action.target);
      case 'flee':
        return this.doFlee(actor);
    }
  }

  /** Un ennemi frappe le membre qui l'a provoqué, même si la provocation date de ce tour. */
  private tauntTarget(actor: Combatant): string | undefined {
    return actor.side === 'enemy' ? this.party.find((c) => isAlive(c) && hasStatus(c, 'taunt'))?.uid : undefined;
  }

  /** Cible visée si elle est encore debout, sinon un autre adversaire vivant du même camp. */
  private retarget(actor: Combatant, uid: string | undefined, sameSide: boolean): Combatant | undefined {
    const wanted = uid === undefined ? undefined : this.find(uid);
    if (wanted && isAlive(wanted)) return wanted;
    const pool = (actor.side === 'party') === sameSide ? this.party : this.enemies;
    return chooseTarget('random', pool, this.rng);
  }

  private doAttack(actor: Combatant, targetUid: string, power: number, intro: string, mpAfter?: number, skill?: SkillDef): BattleEvent[] {
    const target = this.retarget(actor, targetUid, false);
    if (!target) return [];
    const events: BattleEvent[] = [{ type: 'info', text: intro, actorId: actor.uid, ...(mpAfter === undefined ? {} : { mpAfter }) }];
    let victim: Combatant | undefined = target;
    for (let hit = 0; hit < (skill?.hits ?? 1) && victim; hit++) {
      events.push(...this.strike(actor, victim, power, skill));
      if (!isAlive(victim)) victim = hit + 1 < (skill?.hits ?? 1) ? this.retarget(actor, undefined, false) : undefined;
    }
    return events;
  }

  /** Un coup : dégâts, chute éventuelle, puis statut infligé par la compétence ou par le coup du combattant. */
  private strike(actor: Combatant, initial: Combatant, power: number, skill?: SkillDef): BattleEvent[] {
    const events: BattleEvent[] = [];
    let target = initial;
    const guardian = this.guardianOf(target);
    if (guardian && guardian !== actor) {
      events.push({ type: 'info', text: `${guardian.name} s'interpose pour ${target.name} !` });
      target = guardian;
    }
    const { amount, crit } = computeDamage(actor, target, this.rng, power, skill?.critMult);
    target.hp = Math.max(0, target.hp - amount);
    removeStatus(target, 'sleep');
    const prefix = crit ? 'Coup critique ! ' : '';
    events.push({
      type: 'damage',
      text: `${prefix}${target.name} perd ${amount} PV.`,
      targetId: target.uid,
      amount,
      crit,
      hpAfter: target.hp,
    });
    if (!isAlive(target)) {
      target.statuses = [];
      events.push({ type: 'down', text: this.downText(target), targetId: target.uid });
      return events;
    }
    const inflict = skill?.inflict ?? actor.onHit;
    if (inflict && this.rng() < inflict.chance && addStatus(target, inflict.status, inflict.turns)) {
      events.push({ type: 'status', text: STATUS_TEXT[inflict.status].start(target.name), targetId: target.uid, status: inflict.status, applied: true });
    }
    return events;
  }

  /** Allié debout qui a pris `target` sous sa garde (statut `guard`). */
  private guardianOf(target: Combatant): Combatant | undefined {
    return this.all.find((c) => c.side === target.side && c.uid !== target.uid && isAlive(c) && c.statuses.some((st) => st.id === 'guard' && st.for === target.uid));
  }

  private downText(target: Combatant): string {
    return target.side === 'enemy' ? `${target.name} est vaincu !` : `${target.name} s'effondre !`;
  }

  private doSkill(actor: Combatant, skillId: string, targetUid: string | undefined): BattleEvent[] {
    const skill = this.skills.get(skillId);
    if (!skill) return [];
    if (actor.mp < skill.mpCost) return [{ type: 'info', text: `${actor.name} n'a pas assez de PM.` }];
    if (skill.consumes) {
      const entry = this.inventory.find((e) => e.id === skill.consumes);
      if (!entry || entry.qty <= 0) return [{ type: 'info', text: `${actor.name} n'a plus de quoi lancer ${skill.name}.` }];
      entry.qty--;
      if (entry.qty <= 0) this.inventory.splice(this.inventory.indexOf(entry), 1);
    }
    actor.mp -= skill.mpCost;
    const intro = `${actor.name} utilise ${skill.name} !`;
    const head: BattleEvent = { type: 'info', text: intro, actorId: actor.uid, mpAfter: actor.mp };
    const allies = (actor.side === 'party' ? this.party : this.enemies).filter(isAlive);
    const foes = (actor.side === 'party' ? this.enemies : this.party).filter(isAlive);
    switch (skill.effect) {
      case 'flee':
        this.finish('fled');
        return [head, { type: 'flee', text: allies.length > 1 ? `${actor.name} et ses compagnons s'éclipsent !` : `${actor.name} s'éclipse !`, success: true }];
      case 'analyse': {
        const t = this.retarget(actor, targetUid, false);
        return t ? [head, { type: 'info', text: `${t.name} : PV ${t.hp}/${t.maxHp}, Att ${t.atk}, Déf ${t.def}, Agi ${t.agi}.` }] : [head];
      }
      case 'taunt':
        addStatus(actor, 'taunt', 2);
        return [head, { type: 'status', text: STATUS_TEXT.taunt.start(actor.name), targetId: actor.uid, status: 'taunt', applied: true }];
      case 'guard': {
        const ward = this.retarget(actor, targetUid, true);
        if (!ward) return [head];
        addStatus(actor, 'guard', 2, ward.uid);
        return [head, { type: 'status', text: ward.uid === actor.uid ? STATUS_TEXT.guard.start(actor.name) : `${actor.name} se place devant ${ward.name} !`, targetId: actor.uid, status: 'guard', applied: true }];
      }
      default:
        break;
    }
    switch (skill.kind) {
      case 'attack':
        if (skill.target === 'all_enemies') return [head, ...foes.flatMap((t) => (isAlive(t) ? this.strike(actor, t, skill.power, skill) : []))];
        return this.doAttack(actor, targetUid ?? '', skill.power, intro, actor.mp, skill);
      case 'heal': {
        const amount = skill.power + Math.round((skill.atkScale ?? 0) * actor.atk);
        const targets = skill.target === 'party' ? allies : [this.retarget(actor, targetUid, true)].flatMap((t) => (t ? [t] : []));
        return [head, ...targets.map((t) => this.healEvent(t, amount))];
      }
      case 'cure': {
        const target = this.retarget(actor, targetUid, true);
        const events: BattleEvent[] = [head];
        for (const id of skill.cure ?? []) {
          if (target && hasStatus(target, id)) {
            removeStatus(target, id);
            events.push({ type: 'status', text: STATUS_TEXT[id].end(target.name), targetId: target.uid, status: id, applied: false });
          }
        }
        if (events.length === 1) events.push({ type: 'info', text: 'Rien à guérir.' });
        return events;
      }
      case 'buff': {
        for (const ally of allies) addStatus(ally, 'courage', COURAGE_TURNS);
        return [head, { type: 'buff', text: allies.length > 1 ? "L'équipe est pleine de courage !" : STATUS_TEXT.courage.start(actor.name) }];
      }
      case 'debuff': {
        const events: BattleEvent[] = [head];
        const inflict = skill.inflict;
        if (!inflict) return events;
        for (const t of foes) {
          if (this.rng() < inflict.chance && addStatus(t, inflict.status, inflict.turns)) {
            events.push({ type: 'status', text: STATUS_TEXT[inflict.status].start(t.name), targetId: t.uid, status: inflict.status, applied: true });
          }
        }
        return events;
      }
      case 'steal':
        return [head, ...this.doSteal(actor, targetUid)];
      case 'utility':
        return [head];
    }
  }

  /** Vol à la tire : une tentative par ennemi, 50 % de réussite ; le butin va dans l'inventaire. */
  private doSteal(actor: Combatant, targetUid: string | undefined): BattleEvent[] {
    const target = this.retarget(actor, targetUid, false);
    if (!target) return [];
    if (target.stealTried) return [{ type: 'info', text: `${target.name} se méfie : plus rien à voler.` }];
    target.stealTried = true;
    const loot = target.stealable?.[0];
    if (this.rng() >= 0.5) return [{ type: 'info', text: `${target.name} s'en aperçoit : il est alerté !` }];
    if (!loot) return [{ type: 'info', text: `${actor.name} ne trouve rien sur ${target.name}.` }];
    const entry = this.inventory.find((e) => e.id === loot);
    if (entry) entry.qty++;
    else this.inventory.push({ id: loot, qty: 1 });
    return [{ type: 'info', text: `${actor.name} dérobe un objet à ${target.name} !` }];
  }

  private healEvent(target: Combatant, amount: number): BattleEvent {
    const healed = Math.min(amount, target.maxHp - target.hp);
    target.hp += healed;
    return { type: 'heal', text: `${target.name} récupère ${healed} PV.`, targetId: target.uid, amount: healed, hpAfter: target.hp };
  }

  private doItem(actor: Combatant, itemId: string, targetUid: string): BattleEvent[] {
    const effect = ITEM_EFFECTS[itemId];
    const entry = this.inventory.find((e) => e.id === itemId);
    if (!effect || !entry || entry.qty <= 0) return [{ type: 'info', text: `${actor.name} cherche en vain dans son sac.` }];
    entry.qty--;
    if (entry.qty <= 0) this.inventory.splice(this.inventory.indexOf(entry), 1);
    if (effect.zone) return this.doZone(actor, effect.zone);
    const target = this.retarget(actor, targetUid, true);
    const events: BattleEvent[] = [{ type: 'info', text: `${actor.name} utilise un objet.`, actorId: actor.uid }];
    if (target) events.push(this.healEvent(target, effect.heal));
    return events;
  }

  /** Objet de zone : dégâts fixes à chaque ennemi vivant, brûlure éventuelle. */
  private doZone(actor: Combatant, zone: { damage: number; burnChance: number }): BattleEvent[] {
    const events: BattleEvent[] = [{ type: 'info', text: `${actor.name} lance un feu persan !`, actorId: actor.uid }];
    for (const target of this.enemies.filter(isAlive)) {
      target.hp = Math.max(0, target.hp - zone.damage);
      removeStatus(target, 'sleep');
      events.push({ type: 'damage', text: `${target.name} perd ${zone.damage} PV.`, targetId: target.uid, amount: zone.damage, crit: false, hpAfter: target.hp });
      if (!isAlive(target)) {
        target.statuses = [];
        events.push({ type: 'down', text: this.downText(target), targetId: target.uid });
      } else if (this.rng() < zone.burnChance && addStatus(target, 'burn', 3)) {
        events.push({ type: 'status', text: STATUS_TEXT.burn.start(target.name), targetId: target.uid, status: 'burn', applied: true });
      }
    }
    return events;
  }

  private doFlee(actor: Combatant): BattleEvent[] {
    if (!this.canFlee) return [{ type: 'flee', text: 'Impossible de fuir !', success: false }];
    const success = this.rng() < fleeChance(this.party, this.enemies);
    if (success) {
      this.finish('fled');
      const group = this.party.filter(isAlive).length > 1 ? `${actor.name} et ses compagnons` : actor.name;
      return [{ type: 'flee', text: `${group} prennent la fuite !`, success }];
    }
    return [{ type: 'flee', text: 'Impossible de fuir !', success }];
  }

  /** Fin de tour : dégâts des statuts, décompte des durées, puis retour à la saisie des ordres. */
  private endTurn(): BattleEvent[] {
    const events: BattleEvent[] = [];
    for (const c of this.all.filter(isAlive)) {
      for (const status of [...c.statuses]) {
        const damage = statusDamage(c, status.id);
        if (damage > 0) {
          c.hp = Math.max(0, c.hp - damage);
          events.push({ type: 'damage', text: `${c.name} perd ${damage} PV.`, targetId: c.uid, amount: damage, crit: false, hpAfter: c.hp });
          if (!isAlive(c)) {
            c.statuses = [];
            events.push({ type: 'down', text: this.downText(c), targetId: c.uid });
            break;
          }
        }
        status.turns--;
        if (status.turns <= 0) {
          removeStatus(c, status.id);
          events.push({ type: 'status', text: STATUS_TEXT[status.id].end(c.name), targetId: c.uid, status: status.id, applied: false });
        }
      }
    }
    this.turn++;
    this.phase = 'input';
    return events;
  }

  private checkEnd(events: BattleEvent[]): void {
    if (this.phase === 'ended') return;
    if (!this.enemies.some(isAlive)) {
      this.finish('victory');
      this.rewards = this.computeRewards();
      events.push({ type: 'victory', text: 'Victoire !', rewards: this.rewards });
    } else if (!this.party.some(isAlive)) {
      this.finish('defeat');
      events.push({ type: 'defeat', text: "Toute l'équipe est à terre..." });
    } else if (this.phase === 'input' && this.phaseReached()) {
      this.finish('phase');
    }
  }

  private phaseReached(): boolean {
    const p = this.phaseEnd;
    const boss = this.enemies[0];
    if (!p || !boss) return false;
    return (p.turns !== undefined && this.turn > p.turns) || (p.below !== undefined && boss.hp <= boss.maxHp * p.below);
  }

  private finish(outcome: BattleOutcome): void {
    this.outcome = outcome;
    this.phase = 'ended';
    this.queue = [];
    this.orders = [];
  }

  private computeRewards(): Rewards {
    const rewards: Rewards = { exp: 0, deniers: 0, drops: [] };
    for (const enemy of this.enemies) {
      rewards.exp += enemy.rewards?.exp ?? 0;
      rewards.deniers += enemy.rewards?.deniers ?? 0;
      for (const drop of enemy.rewards?.drops ?? []) if (this.rng() < 0.5) rewards.drops.push(drop);
    }
    return rewards;
  }
}
