// Where each image is in its sprite sheet, from the indexes in public/img/*/index.json, and how to show it.
import type { Catalog } from '../data/catalog';
import type { CategoryId, GearImages, HeroSheet, ModSprites } from '../data/types';
import { CATS, type Position } from './constants';

/** URL of a file in public/, relative to the page's base. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

/** A cell of a sheet, counted from the top left. */
export interface Cell {
  col: number;
  row: number;
}

/** Cell n of a sheet filled row by row. */
export const cellAt = (n: number, cols: number): Cell => ({ col: n % cols, row: Math.floor(n / cols) });

/**
 * A gear piece's cell number, or undefined without an image: common pieces by id, set pieces by set and slot,
 * squad pieces by slot (every hero's look the same).
 */
export function gearCell(catalog: Catalog, gi: GearImages, pieceId: string): number | undefined {
  const p = catalog.pieceById[pieceId];
  if (!p) return undefined;
  if (p.type === 'common') return gi.common?.[pieceId];
  if (p.type === 'squad') return gi.squad?.[p.slot];
  return p.set ? (p.type === 'class' ? gi.weaponrySets : gi.personalSets)?.[p.set]?.[p.slot] : undefined;
}

/** Background style showing cell n of a sheet with `cols` × `rows` cells. */
function cellStyle(url: string, n: number, cols: number, rows: number): string {
  const { col, row } = cellAt(n, cols);
  const x = cols > 1 ? (100 * col) / (cols - 1) : 0;
  const y = rows > 1 ? (100 * row) / (rows - 1) : 0;
  return `background-image:url(${url});background-size:${cols * 100}% ${rows * 100}%;background-position:${x}% ${y}%`;
}

/** The hero's portrait style, or null without one. The square is centred, so the card crops its sides. */
export function heroPortraitStyle(sheet: HeroSheet, heroId: string): string | null {
  const i = sheet.heroes.indexOf(heroId);
  if (i < 0 || !sheet.sheet || !sheet.cols || !sheet.rows) return null;
  return cellStyle(asset(`img/heroes/${sheet.sheet}`), i, sheet.cols, sheet.rows);
}

/** A gear piece's image style, or null without one. */
export function gearImageStyle(catalog: Catalog, gi: GearImages, pieceId: string): string | null {
  const n = gearCell(catalog, gi, pieceId);
  if (n == null || !gi.sheet || !gi.cols || !gi.rows) return null;
  return cellStyle(asset(`img/gear/${gi.sheet}`), n, gi.cols, gi.rows);
}

const SPRITE_COLS = ['a', 'b', 'c', 'm1', 'm2'];

export interface ModGlyph {
  href: string;
  viewBox: string;
  width: number;
  height: number;
}

/**
 * The game's glyph for the mod at pos, cut from the shared sheet (4 rows per weapon type, one per
 * category; columns a, b, c, m1, m2). null when the hero's weapon type isn't in the index.
 */
export function modGlyph(
  sprites: ModSprites | null,
  heroId: string,
  cat: CategoryId,
  pos: Position | null,
): ModGlyph | null {
  const weapon = pos && sprites ? sprites.heroes[heroId] : undefined;
  if (weapon == null || !sprites || !pos) return null;
  const col = SPRITE_COLS.indexOf(pos[0] === 'm' ? pos : pos[0]);
  const s = sprites.cell;
  return {
    href: asset(`img/mods/${sprites.sheet}`),
    viewBox: `${col * s} ${(weapon * 4 + CATS.indexOf(cat)) * s} ${s} ${s}`,
    width: s * sprites.cols,
    height: s * 4 * sprites.weapons.length,
  };
}
