// The sprite sheet indexes in public/img/*/index.json. They are optional: without them, mod hexes keep
// the category glyph, gear shows its initials and hero cards their initial.
import { signal } from '@preact/signals';
import type { GearImages, HeroSheet, ModSprites } from '../data/types';
import { asset } from '../domain/sprites';

export const images = signal<{ mods: ModSprites | null; gear: GearImages; heroes: HeroSheet }>({
  mods: null,
  gear: {},
  heroes: { heroes: [] },
});

async function fetchJSON<T>(path: string, fallback: T): Promise<T> {
  try {
    const r = await fetch(asset(path));
    return r.ok ? ((await r.json()) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function loadImageIndexes(): Promise<void> {
  const [mods, gear, heroes] = await Promise.all([
    fetchJSON<ModSprites | null>('img/mods/index.json', null),
    fetchJSON<GearImages>('img/gear/index.json', {}),
    fetchJSON<HeroSheet>('img/heroes/index.json', { heroes: [] }),
  ]);
  images.value = { mods, gear, heroes };
}
