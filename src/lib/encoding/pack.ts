// Packs builds into the short codes of share links. See docs/spec.md#share-url.
//
// A build is a list of choices: a mod per category, a piece per slot, a rank per piece. All of them are packed into
// one big number, written in base 62. Each option has a weight, and a likely option makes the number grow less than
// an unlikely one (this is rANS coding, with a BigInt as the state). The first option of a choice costs nothing at
// the end of the list, so empty slots at the end, and heroes added later, take no room.
//
// Never change an option, a weight or their order: every link already shared would open other builds. A change needs
// a new format, marked with a character these codes never contain, such as `.`.
import { CATS, RANKS, SLOTS } from '../domain/constants';
import { NO_PIECE, gearTokens, modTokens, type BuildCodes } from './codes';

type Option = readonly [code: string, weight: number];
/** Makes one choice: gives the code packed for it, or reads it from the number. */
type Choose = (options: readonly Option[]) => string;

const EMPTY = '00';
/** An empty category or slot, which is likelier after another empty one. */
const empty = (previous: string, weight: number): Option => [EMPTY, previous === EMPTY ? 60 : weight];

/** Players mostly equip the last mods of a line, or a Mythic one. */
const MODS: readonly Option[] = [
  ...['a', 'b', 'c'].flatMap((line): Option[] => [
    [`${line}1`, 1],
    [`${line}2`, 1],
    [`${line}3`, 2],
    [`${line}4`, 8],
  ]),
  ['m1', 8],
  ['m2', 8],
];

/** Pieces of a class or personal set are likelier after another piece of that set. */
const privatePieces = (previous: string): Option[] => [
  ...['c1', 'c2', 'c3', 'c4', 'c5'].map((c): Option => [c, 3]),
  ['w1', previous === 'w1' ? 15 : 5],
  ['p1', previous === 'p1' ? 24 : 8],
];
const SQUAD_PIECES: readonly Option[] = [['s1', 12]];

/** A build's ranks are mostly the same or next to each other. */
function ranks(previous: string): Option[] {
  const at = RANKS.findIndex((r) => r.hex === previous);
  return RANKS.map((r, i) => [r.hex, at < 0 ? 1 : ([30, 6][Math.abs(i - at)] ?? 2)]);
}

/** Goes through a build's choices. Packing and reading both use it, so they can't differ. */
function walkBuild(choose: Choose): BuildCodes {
  let mods = '';
  let mod = '';
  for (let i = 0; i < CATS.length; i++) {
    mod = choose([empty(mod, 6), ...MODS]);
    mods += mod;
  }
  let gear = '';
  let piece = '';
  let rank = '';
  for (const slot of SLOTS) {
    piece = choose([empty(piece, 4), ...(slot.squad ? SQUAD_PIECES : privatePieces(piece))]);
    if (piece === EMPTY) {
      gear += NO_PIECE;
      continue;
    }
    rank = choose(ranks(rank));
    gear += piece + rank;
  }
  return { mods, gear };
}

/** A build's codes, one per choice in walkBuild. */
const choicesOf = ({ mods, gear }: BuildCodes): string[] => [
  ...modTokens(mods),
  ...gearTokens(gear).flatMap((t) => (t === NO_PIECE ? [EMPTY] : [t.slice(0, 2), t[2]])),
];

const SKIPPED = '0';
const SHARED = '1';
const HERO: readonly Option[] = [
  [SKIPPED, 1],
  [SHARED, 1],
];

/** Goes through a collection: for each hero whether it has a build, then the build. */
function walkCollection(order: readonly string[], choose: Choose): Map<string, BuildCodes> {
  const builds = new Map<string, BuildCodes>();
  for (const id of order) if (choose(HERO) === SHARED) builds.set(id, walkBuild(choose));
  return builds;
}

// ---------- the number ----------
const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const BASE = BigInt(DIGITS.length);

const total = (options: readonly Option[]): number => options.reduce((sum, [, weight]) => sum + weight, 0);

function pack(choices: string[], walk: (choose: Choose) => unknown): string {
  const made: { options: readonly Option[]; at: number }[] = [];
  walk((options) => {
    const code = choices[made.length];
    const at = options.findIndex(([c]) => c === code);
    if (at < 0) throw new Error(`Share links have no room for the code "${code}"`);
    made.push({ options, at });
    return code;
  });
  // The last choice goes in first, so reading starts with the first one.
  let n = 0n;
  for (const { options, at } of made.reverse()) {
    const weight = BigInt(options[at][1]);
    n = (n / weight) * BigInt(total(options)) + (n % weight) + BigInt(total(options.slice(0, at)));
  }
  let str = '';
  for (; n; n /= BASE) str = DIGITS[Number(n % BASE)] + str;
  return str;
}

/** null when the text isn't a code, or something is left of the number after the last choice. */
function unpack<T>(str: string, walk: (choose: Choose) => T): T | null {
  if (!/^[1-9A-Za-z][0-9A-Za-z]*$/.test(str)) return null;
  let n = 0n;
  for (const c of str) n = n * BASE + BigInt(DIGITS.indexOf(c));
  const result = walk((options) => {
    const size = BigInt(total(options));
    let rest = Number(n % size);
    const at = options.findIndex(([, weight]) => {
      if (rest < weight) return true;
      rest -= weight;
      return false;
    });
    const [code, weight] = options[at];
    n = (n / size) * BigInt(weight) + BigInt(rest);
    return code;
  });
  return n === 0n ? result : null;
}

// ---------- builds and collections ----------
/** '' for an empty build. */
export const packBuild = (codes: BuildCodes): string => pack(choicesOf(codes), walkBuild);
export const unpackBuild = (str: string): BuildCodes | null => unpack(str, walkBuild);

/** `order` is the roster's linkOrder: it only ever grows at the end, so links from before still open. '' without builds. */
export function packCollection(order: readonly string[], builds: ReadonlyMap<string, BuildCodes>): string {
  const choices = order.flatMap((id) => {
    const codes = builds.get(id);
    return codes ? [SHARED, ...choicesOf(codes)] : [SKIPPED];
  });
  return pack(choices, (choose) => walkCollection(order, choose));
}
export const unpackCollection = (order: readonly string[], str: string): Map<string, BuildCodes> | null =>
  unpack(str, (choose) => walkCollection(order, choose));
