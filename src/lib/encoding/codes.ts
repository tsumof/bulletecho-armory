// The readable codes of a build: a mods code and a gear code. Saved builds and old share links hold them as they are;
// pack.ts packs them for new links. See docs/spec.md#readable-codes.
import type { Catalog } from '../data/catalog';
import type { ClassId } from '../data/types';
import { CATS, RANKS, SLOTS, isPosition, rankIndex } from '../domain/constants';
import { canWear, emptyGearBuild, pieceSlug, type GearBuild } from '../domain/gear';
import { emptyModBuild, type ModBuild } from '../domain/mods';

/** Version letter of the codes. Saved builds record it, and old share links (/#a/...) start with it. */
export const CODES_VERSION = 'a';

/** The mods and gear codes of a build. */
export interface BuildCodes {
  mods: string;
  gear: string;
}

const NO_MOD = '00';
export const NO_PIECE = '000';

/** A mods code's 2-character positions. */
export const modTokens = (mods: string): string[] => mods.match(/../gs) ?? [];
/** A gear code's 3-character tokens. */
export const gearTokens = (gear: string): string[] => gear.match(/.../gs) ?? [];

const fitsMods = (mods: string): boolean => mods.length === CATS.length * 2;
const fitsGear = (gear: string): boolean => gear.length === SLOTS.length * 3;

/**
 * Mods codes: 8 characters, one 2-character position per category in CATS order, `00` for an empty one,
 * e.g. `b4a400m1`. A wrong length leaves every category empty; an invalid position only its own.
 */
export function parseBuild(str: string): { build: ModBuild; bad: boolean } {
  const build = emptyModBuild();
  if (!str) return { build, bad: false };
  if (!fitsMods(str)) return { build, bad: true };
  let bad = false;
  modTokens(str).forEach((p, i) => {
    if (p === NO_MOD) return;
    if (isPosition(p)) build[CATS[i]] = p;
    else bad = true;
  });
  return { build, bad };
}

/**
 * Gear codes: 27 characters, one 3-character token per slot in SLOTS order: the piece's code and its rank
 * as one hex digit (1 = Common … b = Divine). `000` is an empty slot. The code is resolved among the
 * pieces this hero can wear in that slot.
 */
export function parseGear(
  catalog: Catalog,
  heroId: string,
  cls: ClassId,
  str: string,
): { gear: GearBuild; bad: boolean } {
  const gear = emptyGearBuild();
  if (!str) return { gear, bad: false };
  if (!fitsGear(str)) return { gear, bad: true };
  let bad = false;
  gearTokens(str).forEach((t, i) => {
    if (t === NO_PIECE) return;
    const slot = SLOTS[i].id;
    const piece = catalog.gears.pieces.find(
      (p) => p.slot === slot && pieceSlug(catalog, p) === t.slice(0, 2) && canWear(p, heroId, cls),
    );
    const rank = RANKS.find((r) => r.hex === t[2]);
    if (piece && rank) gear[slot] = { piece: piece.id, rank: rank.id };
    else bad = true;
  });
  return { gear, bad };
}

/** The build's mods and gear codes. */
export function buildParts(catalog: Catalog, build: ModBuild, gear: GearBuild): BuildCodes {
  const mods = CATS.map((c) => build[c] || NO_MOD).join('');
  const gearStr = SLOTS.map((sl) => {
    const eq = gear[sl.id];
    return eq ? pieceSlug(catalog, catalog.pieceById[eq.piece]) + RANKS[rankIndex(eq.rank)].hex : NO_PIECE;
  }).join('');
  return { mods, gear: gearStr };
}

/** How many mods and gear slots the codes fill; null when they aren't a whole build's. */
export function countCodes({ mods, gear }: BuildCodes): { mods: number; gear: number } | null {
  if (!fitsMods(mods) || !fitsGear(gear)) return null;
  return {
    mods: modTokens(mods).filter((p) => p !== NO_MOD).length,
    gear: gearTokens(gear).filter((t) => t !== NO_PIECE).length,
  };
}
