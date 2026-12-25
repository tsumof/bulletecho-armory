// One saved build per hero, under armory.build.<hero>: {"v": "a", "tier": "divine", "mods": "…", "gear": "…"}.
// The mods and gear codes are described in encoding/codes.ts, and v is the version they were written in: an entry from
// another version is ignored, as its codes may mean something else. Saving an empty build removes the entry.
// tier is the hero tier whose base values the build was saved against ("immortal" or "divine", null when
// the hero had neither). It is not part of the link; it lets the collection label a saved build without
// loading the hero file. Entries saved before it existed have none.
import type { RankId } from '../data/types';
import { BASE_TIERS } from '../domain/results';
import { CODES_VERSION, type BuildCodes } from '../encoding/codes';
import { readJSON, remove, writeJSON } from './local';

export interface SavedBuild extends BuildCodes {
  v: string;
  tier: RankId | null;
}

export const saveKey = (heroId: string): string => `armory.build.${heroId}`;

export function loadSaved(heroId: string): SavedBuild | null {
  const e = readJSON(saveKey(heroId)) as Partial<SavedBuild> | null;
  if (
    !e ||
    typeof e !== 'object' ||
    e.v !== CODES_VERSION ||
    typeof e.mods !== 'string' ||
    typeof e.gear !== 'string'
  ) {
    return null;
  }
  return { v: e.v, mods: e.mods, gear: e.gear, tier: e.tier && BASE_TIERS.includes(e.tier) ? e.tier : null };
}

/** Saves the parts for this hero. Throws when the browser refuses storage. */
export function storeBuild(heroId: string, parts: BuildCodes, tier: RankId | null): void {
  writeJSON(saveKey(heroId), { v: CODES_VERSION, tier, ...parts });
}

/** Removes the saved build. Throws when the browser refuses storage. */
export function removeSaved(heroId: string): void {
  remove(saveKey(heroId));
}
