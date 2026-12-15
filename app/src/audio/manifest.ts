/** Entrée du manifeste `assets/audio/sfx/manifest.json` : `{"version":1,"sounds":{"<id>":{files,volume,pitchJitter}}}`. */
export interface SoundDef {
  files: readonly string[];
  /** 0..1 */
  volume: number;
  /** 0..0,15 : écart maximal de vitesse de lecture (0,05 = ± 5 %). */
  pitchJitter: number;
}

export const MANIFEST_VERSION = 1;
export const MAX_PITCH_JITTER = 0.15;

export interface ParsedManifest {
  sounds: ReadonlyMap<string, SoundDef>;
  /** Problèmes non bloquants (entrée ignorée…), pour le journal. */
  warnings: string[];
}

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(Math.max(value, min), max) : fallback;
}

/**
 * Lit le texte du manifeste. Tolérant : un JSON cassé, une autre version ou une entrée mal formée donnent
 * moins de sons (jamais une exception).
 */
export function parseManifest(text: string | undefined): ParsedManifest {
  const sounds = new Map<string, SoundDef>();
  const warnings: string[] = [];
  if (text === undefined) return { sounds, warnings: ['manifeste introuvable'] };
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { sounds, warnings: ['manifeste illisible (JSON invalide)'] };
  }
  if (typeof raw !== 'object' || raw === null) return { sounds, warnings: ['manifeste : objet attendu'] };
  const root = raw as Record<string, unknown>;
  if (root.version !== MANIFEST_VERSION) warnings.push(`manifeste : version ${String(root.version)} inattendue (attendu ${MANIFEST_VERSION})`);
  const entries = root.sounds;
  if (typeof entries !== 'object' || entries === null || Array.isArray(entries)) {
    return { sounds, warnings: [...warnings, 'manifeste : « sounds » manquant'] };
  }
  for (const [id, value] of Object.entries(entries)) {
    const entry = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : undefined;
    const files = Array.isArray(entry?.files) ? entry.files.filter((f): f is string => typeof f === 'string' && f !== '') : [];
    if (!entry || files.length === 0) {
      warnings.push(`son « ${id} » ignoré : aucun fichier`);
      continue;
    }
    sounds.set(id, {
      files,
      volume: clamp(entry.volume, 0, 1, 1),
      pitchJitter: clamp(entry.pitchJitter, 0, MAX_PITCH_JITTER, 0),
    });
  }
  return { sounds, warnings };
}
