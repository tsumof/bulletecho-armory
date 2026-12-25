// The layout of a category's mod tree, in GEO's units: 3 lines of 4 tiers, then the 2 Mythic mods on a bus below.
import { LINES, TIERS, type Position } from './constants';

/** Geometry of the mod tree, for an SVG. */
export const GEO = {
  colX: [50, 120, 190],
  rowY: [48, 118, 188, 258],
  mythX: [85, 155],
  mythY: 352,
  busY: 305,
  R: 26,
  width: 240,
  height: 386,
} as const;

const { colX, rowY, mythX, mythY, busY, R } = GEO;

export const TREE_NODES: { pos: Position; x: number; y: number }[] = [
  ...LINES.flatMap((l, c) => TIERS.map((_, i) => ({ pos: `${l}${i + 1}` as Position, x: colX[c], y: rowY[i] }))),
  ...mythX.map((x, j) => ({ pos: `m${j + 1}` as Position, x, y: mythY })),
];

/** The lines between the hexes. Each is lit when one of the mods in `lights` is on the equipped mod's path. */
export const TREE_LINES: { x1: number; y1: number; x2: number; y2: number; lights: Position[] }[] = [
  ...LINES.flatMap((l, c) =>
    [1, 2, 3].map((t) => ({
      x1: colX[c],
      y1: rowY[t - 1] + R,
      x2: colX[c],
      y2: rowY[t] - R,
      lights: [`${l}${t + 1}` as Position],
    })),
  ),
  // The bus that joins the three lines above the Mythic mods.
  ...LINES.map((_, c) => ({
    x1: colX[c],
    y1: rowY[3] + R,
    x2: colX[c],
    y2: busY,
    lights: ['m1', 'm2'] satisfies Position[],
  })),
  { x1: colX[0], y1: busY, x2: colX[2], y2: busY, lights: ['m1', 'm2'] },
  ...mythX.map((x, j) => ({ x1: x, y1: busY, x2: x, y2: mythY - R, lights: [`m${j + 1}` as Position] })),
];
