// Share links: /<hero>[/<code>] for a build and /collection/<code> for the builds of many heroes. codes.ts
// describes the codes and pack.ts packs them. Links used to be /#a/<hero>[-<mods>[-<gear>]], and those still open.
// See docs/spec.md#share-url.
import type { Catalog } from '../data/catalog';
import type { RosterHero } from '../data/types';
import type { GearBuild } from '../domain/gear';
import { isComplete, type ModBuild } from '../domain/mods';
import { CODES_VERSION, parseBuild, parseGear, type BuildCodes } from './codes';
import { packBuild, packCollection, unpackBuild, unpackCollection } from './pack';

const COLLECTION = 'collection';

export interface ParsedLink {
  /** Hero slug, '' for the Hero Collection. */
  slug: string;
  /** The build's mods and gear codes, '' when the link has none. */
  buildStr: string;
  gearStr: string;
  /** The code of a shared collection, '' for any other link. */
  shared: string;
  /** Part of the link isn't understood and is left out. */
  ignored: boolean;
  /** A link that can't be decoded, or a hash on / that isn't an old link. */
  unknown: boolean;
}

/** Parses a location's path and hash. The hash only matters on /, where it may hold an old link. */
export function parseLink(link: string): ParsedLink {
  const none = { slug: '', buildStr: '', gearStr: '', shared: '', ignored: false, unknown: false };
  const [path, hash] = link.split('#');
  let segments: string[];
  let old: string;
  try {
    segments = decodeURIComponent(path).split('/').filter(Boolean);
    old = segments.length ? '' : decodeURIComponent(hash ?? '').toLowerCase();
  } catch {
    return { ...none, unknown: true };
  }
  if (old) {
    const prefix = `${CODES_VERSION}/`;
    if (!old.startsWith(prefix)) return { ...none, unknown: true };
    const [slug, buildStr = '', gearStr = '', ...more] = old.slice(prefix.length).split('-');
    return { ...none, slug, buildStr, gearStr, ignored: more.length > 0 };
  }
  if (!segments.length) return none;
  const [first, code = '', ...more] = segments;
  const slug = first.toLowerCase();
  if (slug === COLLECTION) return code && !more.length ? { ...none, shared: code } : { ...none, unknown: true };
  const codes = code ? unpackBuild(code) : null;
  return {
    ...none,
    slug,
    buildStr: codes?.mods ?? '',
    gearStr: codes?.gear ?? '',
    ignored: more.length > 0 || (!!code && !codes),
  };
}

/** /<hero>, then the packed build unless it is empty. */
export function formatPath(heroId: string, codes: BuildCodes): string {
  const code = packBuild(codes);
  return `/${heroId}${code && `/${code}`}`;
}

/** /collection/<code> for these heroes' builds; null without any. */
export function formatCollectionPath(catalog: Catalog, builds: ReadonlyMap<string, BuildCodes>): string | null {
  const code = packCollection(catalog.roster.linkOrder, builds);
  return code ? `/${COLLECTION}/${code}` : null;
}

/** The builds in a shared collection's code, by hero, in the roster's order; null when it isn't one. */
export function openCollection(catalog: Catalog, code: string): Map<string, BuildCodes> | null {
  const { heroes, linkOrder } = catalog.roster;
  const builds = unpackCollection(linkOrder, code);
  const shown = heroes.filter((h) => isComplete(h) && builds?.has(h.id));
  return shown.length ? new Map(shown.map((h) => [h.id, builds!.get(h.id)!])) : null;
}

/** The hero a path opens, with the build in it; null when it opens none. Codes that aren't understood are left out. */
export function openBuild(
  catalog: Catalog,
  path: string,
): { hero: RosterHero; build: ModBuild; gear: GearBuild } | null {
  const { slug, buildStr, gearStr } = parseLink(path);
  const hero = catalog.heroById.get(slug);
  if (!hero || !isComplete(hero)) return null;
  return { hero, build: parseBuild(buildStr).build, gear: parseGear(catalog, hero.id, hero.class, gearStr).gear };
}
