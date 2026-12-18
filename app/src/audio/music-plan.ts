import plan from '../content/music.json';

/** Table « carte / combat / jingles -> piste » (données : `src/content/music.json`). */
export interface MusicPlan {
  maps: Readonly<Record<string, string>>;
  battle: {
    enemies: Readonly<Record<string, string>>;
    maps: Readonly<Record<string, string>>;
    chapters: Readonly<Record<string, string>>;
    default: string;
  };
  jingles: { victory: string; save: string; recruit: string };
}

export const MUSIC_PLAN: MusicPlan = plan;

/** Thème d'une carte : entrée propre au chapitre (`ch2/loc_ville_basse`), sinon entrée de la carte seule. */
export function mapTheme(chapter: string | undefined, mapId: string, table: MusicPlan = MUSIC_PLAN): string | undefined {
  return (chapter ? table.maps[`${chapter}/${mapId}`] : undefined) ?? table.maps[mapId];
}

export interface BattleMusicQuery {
  chapter: string | undefined;
  mapId: string;
  enemies: readonly string[];
  /** Champ `music` de la commande `battle` : prioritaire. */
  explicit?: string;
}

/** Thème d'un combat : champ explicite, puis ennemi marquant (boss), puis carte, puis chapitre, puis défaut. */
export function battleTheme(q: BattleMusicQuery, table: MusicPlan = MUSIC_PLAN): string {
  if (q.explicit) return q.explicit;
  const { battle } = table;
  for (const enemy of q.enemies) {
    const theme = battle.enemies[enemy];
    if (theme) return theme;
  }
  return battle.maps[q.mapId] ?? (q.chapter ? battle.chapters[q.chapter] : undefined) ?? battle.default;
}

/** Toutes les pistes citées par la table (pour vérifier qu'elles existent). */
export function planTracks(table: MusicPlan = MUSIC_PLAN): string[] {
  return [
    ...Object.values(table.maps),
    ...Object.values(table.battle.enemies),
    ...Object.values(table.battle.maps),
    ...Object.values(table.battle.chapters),
    table.battle.default,
    ...Object.values(table.jingles),
  ];
}
