import { isBackgroundId } from '../render/battle-backdrop';
import { atoms } from './conditions';
import type { ChapterBook, Command, Condition, ScriptRef } from './types';

/** Ce que la validation sait du monde : fournis par l'appelant (données du jeu ou doublures de test). */
export interface WorldFacts {
  /** Carte -> { width, height, walkable(x,y), npcIds }. */
  maps: ReadonlyMap<string, { width: number; height: number; walkable(x: number, y: number): boolean; npcIds: readonly string[] }>;
  items: ReadonlySet<string>;
  enemies: ReadonlySet<string>;
  characters: ReadonlySet<string>;
  /** Faux si la police ne sait pas dessiner ce caractère. */
  canDraw(char: string): boolean;
  /** Ids des pistes de musique existantes ; absent = les ids de piste ne sont pas vérifiés. */
  tracks?: ReadonlySet<string>;
}

const IMPLICIT_FLAG = /^(done_|npc_on_|npc_off_|env_)/;

/** Vérifie un livre de chapitre : renvoie la liste des erreurs (vide = valide). */
export function validateBook(book: ChapterBook, facts: WorldFacts): string[] {
  const errors: string[] = [];
  const err = (where: string, msg: string) => errors.push(`${book.chapter} › ${where} : ${msg}`);
  const flagsSet = new Set<string>();
  const flagsRead: [string, string][] = [];

  const text = (where: string, value: string) => {
    for (const ch of new Set(value)) if (ch !== '\n' && !facts.canDraw(ch)) err(where, `caractère « ${ch} » absent de la police`);
  };
  const track = (where: string, id: string | undefined) => {
    if (typeof id !== 'string' || id === '') return err(where, 'piste de musique manquante');
    if (facts.tracks && !facts.tracks.has(id)) err(where, `piste de musique inconnue « ${id} »`);
  };
  const cond = (where: string, c: Condition | undefined) => {
    for (const a of atoms(c)) {
      if (a.startsWith('item:')) facts.items.has(a.slice(5)) || err(where, `objet inconnu « ${a} »`);
      else if (a.startsWith('clue:')) a.slice(5) in book.clues || err(where, `indice inconnu « ${a} »`);
      else if (a.startsWith('gold:')) Number.isInteger(Number(a.slice(5))) || err(where, `montant invalide « ${a} »`);
      else if (a.startsWith('party:')) facts.characters.has(a.slice(6)) || err(where, `personnage inconnu « ${a} »`);
      else flagsRead.push([where, a]);
    }
  };
  const cell = (where: string, map: string, x: number, y: number, mustWalk: boolean) => {
    const m = facts.maps.get(map);
    if (!m) return err(where, `carte inconnue « ${map} »`);
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= m.width || y >= m.height) return err(where, `case (${x},${y}) hors de ${map}`);
    if (mustWalk && !m.walkable(x, y)) err(where, `case (${x},${y}) de ${map} non praticable`);
  };
  const script = (where: string, ref: ScriptRef | undefined) => {
    if (ref === undefined) return err(where, 'script manquant');
    if (typeof ref === 'string') return void (book.scripts[ref] || err(where, `script inconnu « ${ref} »`));
    commands(where, ref);
  };

  const commands = (where: string, cmds: readonly Command[]) => {
    cmds.forEach((c, i) => {
      const at = `${where}[${i}:${c.op}]`;
      switch (c.op) {
        case 'say':
          text(at, c.text);
          if (c.speaker) text(at, c.speaker);
          break;
        case 'system':
        case 'card':
          text(at, c.text);
          break;
        case 'choice':
          text(at, c.prompt);
          if (c.options.length < 2) err(at, 'un choix a au moins 2 options');
          for (const o of c.options) {
            text(at, o.label);
            commands(`${at}/${o.label}`, o.do ?? []);
          }
          break;
        case 'set':
          flagsSet.add(c.flag);
          break;
        case 'clear':
          break;
        case 'if':
          cond(at, c.when);
          commands(`${at}/then`, c.then ?? []);
          commands(`${at}/else`, c.else ?? []);
          break;
        case 'run':
          book.scripts[c.script] || err(at, `script inconnu « ${c.script} »`);
          break;
        case 'join':
        case 'leave':
          facts.characters.has(c.id) || err(at, `personnage inconnu « ${c.id} »`);
          break;
        case 'clue':
          if (!(c.id in book.clues)) err(at, `indice inconnu « ${c.id} »`);
          break;
        case 'give':
        case 'take':
          facts.items.has(c.item) || err(at, `objet inconnu « ${c.item} »`);
          break;
        case 'gold':
          if (c.text) text(at, c.text);
          break;
        case 'battle':
          if (c.enemies.length === 0) err(at, 'aucun ennemi');
          for (const e of c.enemies) facts.enemies.has(e) || err(at, `ennemi inconnu « ${e} »`);
          if (c.music !== undefined) track(at, c.music);
          if (c.background !== undefined && !isBackgroundId(c.background)) err(at, `fond de combat inconnu « ${c.background} »`);
          text(at, c.intro);
          if (c.noFleeMessage) text(at, c.noFleeMessage);
          if (c.retryMessage) text(at, c.retryMessage);
          commands(`${at}/victoire`, c.onVictory ?? []);
          commands(`${at}/fuite`, c.onFlee ?? []);
          commands(`${at}/phase`, c.onPhase ?? []);
          break;
        case 'music':
          if (c.stop === true) {
            if (c.track !== undefined) err(at, '`music` : `track` et `stop` sont exclusifs');
          } else track(at, c.track);
          break;
        case 'jingle':
          track(at, c.track);
          break;
        case 'team':
          for (const id of c.ids ?? []) id === 'guilhem_d_ussel' || facts.characters.has(id) || err(at, `personnage inconnu « ${id} »`);
          break;
        case 'minigame':
          commands(`${at}/gagne`, c.onWin ?? []);
          commands(`${at}/echec`, c.onFail ?? []);
          break;
        case 'timer':
          text(at, c.label);
          if (!(c.seconds > 0)) err(at, 'durée invalide');
          commands(`${at}/expire`, c.onExpire);
          break;
        case 'teleport':
          cell(at, c.map, c.at[0], c.at[1], true);
          break;
        case 'save':
          if (!c.id.startsWith('sv_')) err(at, `un point de sauvegarde s'appelle sv_… (« ${c.id} »)`);
          flagsSet.add(c.id);
          text(at, c.prompt);
          if (c.declined) text(at, c.declined);
          break;
        case 'openChest':
        case 'openDoor':
          cell(at, c.map, c.at[0], c.at[1], false);
          break;
        default:
          break;
      }
    });
  };

  if (!facts.maps.has(book.start.map)) err('start', `carte inconnue « ${book.start.map} »`);
  for (const it of book.start.items ?? []) facts.items.has(it.id) || err('start', `objet inconnu « ${it.id} »`);
  for (const f of book.start.flags ?? []) flagsSet.add(f);
  for (const c of book.start.companions ?? []) facts.characters.has(c) || err('start', `personnage inconnu « ${c} »`);
  for (const c of book.start.team ?? []) c === 'guilhem_d_ussel' || facts.characters.has(c) || err('start', `personnage inconnu « ${c} »`);
  for (const c of book.start.clues ?? []) c in book.clues || err('start', `indice inconnu « ${c} »`);
  if (book.start.script !== undefined) script('start.script', book.start.script);

  for (const [id, def] of Object.entries(book.clues)) {
    text(`clues.${id}`, def.title + def.text);
    if (def.exp !== undefined && def.exp < 0) err(`clues.${id}`, 'EXP négative');
  }
  for (const [id, cmds] of Object.entries(book.scripts)) commands(`scripts.${id}`, cmds);

  for (const [mapId, m] of Object.entries(book.maps)) {
    const facts_ = facts.maps.get(mapId);
    if (!facts_) {
      err(`maps.${mapId}`, 'carte inconnue');
      continue;
    }
    const added = new Set((m.addNpcs ?? []).map((n) => n.id));
    for (const n of m.addNpcs ?? []) {
      cell(`maps.${mapId}.addNpcs.${n.id}`, mapId, n.at[0], n.at[1], true);
      if (n.dialogue) text(`maps.${mapId}.addNpcs.${n.id}`, n.dialogue);
    }
    for (const [npc, rule] of Object.entries(m.npcs ?? {})) {
      const w = `maps.${mapId}.npcs.${npc}`;
      if (!facts_.npcIds.includes(npc) && !added.has(npc)) err(w, 'PNJ absent de la carte');
      cond(w, rule.visible);
      for (const t of rule.talk ?? []) {
        cond(w, t.when);
        script(w, t.run);
      }
    }
    for (const n of m.addNpcs ?? []) {
      cond(`maps.${mapId}.addNpcs.${n.id}`, n.visible);
      for (const t of n.talk ?? []) {
        cond(`maps.${mapId}.addNpcs.${n.id}`, t.when);
        script(`maps.${mapId}.addNpcs.${n.id}`, t.run);
      }
    }
    m.onEnter?.forEach((h, i) => {
      const w = `maps.${mapId}.onEnter[${i}]`;
      if (h.once && !h.id) err(w, '`once` demande un `id`');
      cond(w, h.when);
      script(w, h.run);
    });
    for (const t of m.triggers ?? []) {
      const w = `maps.${mapId}.triggers.${t.id}`;
      if (t.at.length !== 2 && t.at.length !== 4) err(w, '`at` = [x,y] ou [x0,y0,x1,y1]');
      else cell(w, mapId, t.at[0] ?? -1, t.at[1] ?? -1, false);
      cond(w, t.when);
      script(w, t.run);
    }
    for (const z of m.encounters ?? []) {
      const w = `maps.${mapId}.encounters.${z.id}`;
      cell(w, mapId, z.at[0], z.at[1], false);
      cell(w, mapId, z.at[2], z.at[3], false);
      if (!(z.rate >= 0 && z.rate <= 1)) err(w, 'rate entre 0 et 1');
      if (z.groups.length === 0) err(w, 'aucun groupe');
      for (const g of z.groups) {
        if (g.length === 0) err(w, 'groupe vide');
        for (const e of g) facts.enemies.has(e) || err(w, `ennemi inconnu « ${e} »`);
      }
      cond(w, z.when);
      if (z.intro) text(w, z.intro);
    }
    m.cells?.forEach((c, i) => {
      const w = `maps.${mapId}.cells[${i}]`;
      cell(w, mapId, c.at[0], c.at[1], false);
      cond(w, c.when);
      script(w, c.run);
    });
    m.guards?.forEach((g, i) => {
      const w = `maps.${mapId}.guards[${i}]`;
      cell(w, mapId, g.at[0], g.at[1], true);
      cond(w, g.when);
      script(w, g.blocked);
    });
  }

  for (const [where, flag] of flagsRead) {
    if (!flagsSet.has(flag) && !IMPLICIT_FLAG.test(flag) && !flag.startsWith('sv_')) err(where, `drapeau « ${flag} » lu mais jamais posé`);
  }
  return errors;
}
