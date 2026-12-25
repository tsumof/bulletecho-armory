import { afterEach, describe, expect, it, vi } from 'vitest';
import type { GearImages, ModSprites } from '../data/types';
import { images, loadImageIndexes } from './images';

afterEach(() => vi.unstubAllGlobals());

const sprites: ModSprites = { sheet: 'sheet.webp', cell: 96, cols: 5, weapons: ['ar'], heroes: { lynx: 0 } };
const gear: GearImages = { sheet: 'sheet.webp', cols: 16, rows: 18, common: { tacticalOptics: 17 } };

describe('loading the indexes', () => {
  it('loads the three indexes', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => ({
        ok: true,
        json: async () => (url.includes('mods') ? sprites : url.includes('gear') ? gear : { heroes: ['lynx'] }),
      })),
    );
    await loadImageIndexes();
    expect(images.value.mods).toEqual(sprites);
    expect(images.value.gear).toEqual(gear);
    expect(images.value.heroes.heroes).toEqual(['lynx']);
  });

  it('falls back when an index is missing or the network fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.includes('mods')) throw new Error('offline');
        return { ok: false, json: async () => ({}) };
      }),
    );
    await loadImageIndexes();
    expect(images.value.mods).toBeNull();
    expect(images.value.gear).toEqual({});
    expect(images.value.heroes).toEqual({ heroes: [] });
  });
});
