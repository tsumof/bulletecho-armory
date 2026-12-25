// The visitor's saved builds, one per hero. Local storage isn't reactive, so everything that reads or writes them goes
// through here: whatever read a saved build while rendering re-renders after a write.
import { signal } from '@preact/signals';
import type { Catalog } from '../data/catalog';
import type { RankId } from '../data/types';
import { hasGear } from '../domain/gear';
import { hasMods, isComplete } from '../domain/mods';
import { buildParts, parseBuild, parseGear, type BuildCodes } from '../encoding/codes';
import { formatCollectionPath } from '../encoding/link';
import { storageAvailable } from '../storage/local';
import { loadSaved, removeSaved, storeBuild, type SavedBuild } from '../storage/savedBuilds';

export class SavedBuilds {
  /** False when the browser doesn't allow local storage. */
  readonly canSave = storageAvailable();
  readonly #catalog: Catalog;
  /** Bumped on every write, and read by every read. */
  readonly #version = signal(0);

  constructor(catalog: Catalog) {
    this.#catalog = catalog;
  }

  /** The build saved for a hero, or null. */
  get(heroId: string): SavedBuild | null {
    void this.#version.value;
    return this.canSave ? loadSaved(heroId) : null;
  }

  /** Saves a build for a hero, replacing what was saved. Throws when the browser refuses storage. */
  store(heroId: string, codes: BuildCodes, tier: RankId | null): void {
    storeBuild(heroId, codes, tier);
    this.#version.value++;
  }

  /** Removes the build saved for a hero. Throws when the browser refuses storage. */
  remove(heroId: string): void {
    removeSaved(heroId);
    this.#version.value++;
  }

  /** The path that shares every saved build; null when none is saved. */
  collectionPath(): string | null {
    const builds = new Map<string, BuildCodes>();
    for (const h of this.#catalog.roster.heroes) {
      const saved = isComplete(h) ? this.get(h.id) : null;
      if (!saved) continue;
      // Read like a link, so a code that no longer matches the data is left out.
      const { build } = parseBuild(saved.mods);
      const { gear } = parseGear(this.#catalog, h.id, h.class, saved.gear);
      if (hasMods(build) || hasGear(gear)) builds.set(h.id, buildParts(this.#catalog, build, gear));
    }
    return formatCollectionPath(this.#catalog, builds);
  }
}
