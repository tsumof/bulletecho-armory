// The picture of a build for link previews, as an SVG: a small portrait of the hero, the private gear, and per mod
// category a small tree that lights the equipped mod's position. It has no text, so the server can turn it into a
// PNG without a font.
import tokensCss from '../../styles/tokens.css?raw';
import type { Catalog } from '../../lib/data/catalog';
import type { GearImages, HeroSheet } from '../../lib/data/types';
import { CATS, PRIVATE_SLOTS, type Position } from '../../lib/domain/constants';
import type { Equipped } from '../../lib/domain/gear';
import { pathTo, tierOf } from '../../lib/domain/mods';
import { cellAt, gearCell, type Cell } from '../../lib/domain/sprites';
import { GEO, TREE_LINES, TREE_NODES } from '../../lib/domain/tree';
import { hexPoints } from '../../lib/utils/hex';
import type { ImageBuild } from './imagePath';

export const IMAGE_WIDTH = 1200;
export const IMAGE_HEIGHT = 630;

export interface Sheets {
  heroes: HeroSheet;
  gear: GearImages;
}

/** Gives an image URL for one cell of a sheet. */
export type CellImage = (sheet: keyof Sheets, cell: Cell) => Promise<string>;

/** A colour from tokens.css, so the picture and the page can't differ. */
function token(name: string): string {
  const m = new RegExp(`--${name}:\\s*(#[0-9a-f]{6});`).exec(tokensCss);
  if (!m) throw new Error(`tokens.css has no colour --${name}`);
  return m[1];
}

const PAGE = '#0b1a4a';
const DARK = '#0a1a48';

/** `percent` of a colour over the page's dark blue, like the page's color-mix(). */
function tint(color: string, percent: number): string {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const base = rgb(DARK);
  const mixed = rgb(color).map((v, i) => Math.round((v * percent + base[i] * (100 - percent)) / 100));
  return `#${mixed.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

const tierColor = (pos: Position): string =>
  token({ I: 't1', II: 't2', III: 't3', IV: 't4', Mythic: 'tm' }[tierOf(pos)]);

const image = (href: string, x: number, y: number, size: number): string =>
  `<image href="${href}" x="${x}" y="${y}" width="${size}" height="${size}"/>`;

function tree(pos: Position | null): string {
  const path = new Set(pos ? pathTo(pos) : []);
  const lines = TREE_LINES.map(({ x1, y1, x2, y2, lights }) => {
    const lit = lights.some((p) => path.has(p));
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${lit ? '#bfe0ff' : '#2a4c9e'}" stroke-width="${lit ? 7 : 4}"/>`;
  });
  const nodes = TREE_NODES.map((n) => {
    const color = tierColor(n.pos);
    const [fill, stroke, width] =
      n.pos === pos ? [color, '#fff', 7] : path.has(n.pos) ? [tint(color, 45), color, 4] : [DARK, tint(color, 40), 3];
    return `<polygon transform="translate(${n.x} ${n.y})" points="${hexPoints(GEO.R)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  });
  return [...lines, ...nodes].join('');
}

const MARGIN = 40;
const HERO = 170;
const TILE = { x: 230, y: 45, size: 145, step: 157 };
const PANEL = { y: 222, width: 268, height: 368, step: 284 };
const TREE_SCALE = 0.93;

/** Draws a build at IMAGE_WIDTH × IMAGE_HEIGHT. */
export async function buildImageSvg(
  catalog: Catalog,
  { hero, build, gear }: ImageBuild,
  sheets: Sheets,
  cellImage: CellImage,
): Promise<string> {
  const portrait = async () => {
    const n = sheets.heroes.heroes.indexOf(hero.id);
    if (n < 0) return '';
    const href = await cellImage('heroes', cellAt(n, sheets.heroes.cols!));
    return image(href, MARGIN, TILE.y + TILE.size - HERO, HERO);
  };

  const gearTile = async (worn: Equipped | null, i: number) => {
    const { y, size } = TILE;
    const x = TILE.x + i * TILE.step;
    const rect = (fill: string, stroke: string) =>
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`;
    if (!worn) return rect(DARK, '#2a4c9e');
    const color = token(`r-${worn.rank}`);
    const n = gearCell(catalog, sheets.gear, worn.piece);
    // A piece without an image still shows its rank colour.
    const picture =
      n == null ? '' : image(await cellImage('gear', cellAt(n, sheets.gear.cols!)), x + 9, y + 9, size - 18);
    return rect(tint(color, 40), color) + picture;
  };

  const modPanel = (pos: Position | null, i: number) => {
    const { y, width, height, step } = PANEL;
    const x = MARGIN + i * step;
    // The tree is centred by its hexes, as its own box has uneven margins.
    const tx = x + width / 2 - (GEO.width / 2) * TREE_SCALE;
    const ty = y + height / 2 - ((GEO.rowY[0] + GEO.mythY) / 2) * TREE_SCALE;
    return (
      `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="#12265e"/>` +
      `<g transform="translate(${tx} ${ty}) scale(${TREE_SCALE})">${tree(pos)}</g>`
    );
  };

  const parts = await Promise.all([
    portrait(),
    ...PRIVATE_SLOTS.map((s, i) => gearTile(gear[s.id], i)),
    ...CATS.map((cat, i) => modPanel(build[cat], i)),
  ]);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${IMAGE_WIDTH}" height="${IMAGE_HEIGHT}"><rect width="100%" height="100%" fill="${PAGE}"/>${parts.join('')}</svg>`;
}
