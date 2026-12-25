import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import type { GearImages, ModSprites } from '../data/types';
import { gearImageStyle, heroPortraitStyle, modGlyph } from './sprites';

const sprites: ModSprites = {
  sheet: 'sheet.webp',
  cell: 96,
  cols: 5,
  weapons: ['ar', 'cg', 'sg'],
  heroes: { lynx: 2 },
};
const gear: GearImages = {
  sheet: 'sheet.webp',
  cols: 16,
  rows: 18,
  common: { tacticalOptics: 17 },
  squad: { injector: 0 },
  personalSets: { lynxComposite: { arm: 31 } },
};

describe('sprite sheet cells', () => {
  it('cuts a mod glyph by weapon row, category and column', () => {
    expect(modGlyph(sprites, 'lynx', 'sights', 'b3')).toEqual({
      href: '/img/mods/sheet.webp',
      viewBox: '96 864 96 96',
      width: 480,
      height: 1152,
    });
    expect(modGlyph(sprites, 'lynx', 'muzzles', 'm2')?.viewBox).toBe('384 768 96 96');
  });

  it('has no glyph without a position, an index or the hero', () => {
    expect(modGlyph(sprites, 'lynx', 'sights', null)).toBeNull();
    expect(modGlyph(null, 'lynx', 'sights', 'a1')).toBeNull();
    expect(modGlyph(sprites, 'kwon', 'sights', 'a1')).toBeNull();
  });

  it('places gear images by piece, set or squad slot', () => {
    expect(gearImageStyle(catalog, gear, 'tacticalOptics')).toBe(
      'background-image:url(/img/gear/sheet.webp);background-size:1600% 1800%;background-position:6.666666666666667% 5.882352941176471%',
    );
    expect(gearImageStyle(catalog, gear, 'arniePrototypeHInjector')).toContain('background-position:0% 0%');
    expect(gearImageStyle(catalog, gear, 'lynxCompositeGloves')).toContain('background-position:100% 5.88');
    expect(gearImageStyle(catalog, gear, 'spikedShoulder')).toBeNull();
    expect(gearImageStyle(catalog, {}, 'tacticalOptics')).toBeNull();
    expect(gearImageStyle(catalog, gear, 'noSuchPiece')).toBeNull();
  });

  it('places hero portraits in roster order', () => {
    const sheet = { sheet: 'sheet.webp', cols: 2, rows: 1, heroes: ['alice', 'lynx'] };
    expect(heroPortraitStyle(sheet, 'lynx')).toBe(
      'background-image:url(/img/heroes/sheet.webp);background-size:200% 100%;background-position:100% 0%',
    );
    expect(heroPortraitStyle(sheet, 'kwon')).toBeNull();
    expect(heroPortraitStyle({ heroes: ['lynx'] }, 'lynx')).toBeNull();
  });
});
