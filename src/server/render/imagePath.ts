// The path of a build's image, and the build an image's path asks for.
import type { Catalog } from '../../lib/data/catalog';
import type { RosterHero } from '../../lib/data/types';
import { PRIVATE_SLOTS } from '../../lib/domain/constants';
import { emptyGearBuild, hasGear, type GearBuild } from '../../lib/domain/gear';
import { hasMods, type ModBuild } from '../../lib/domain/mods';
import { buildParts } from '../../lib/encoding/codes';
import { formatPath, openBuild } from '../../lib/encoding/link';

const PREFIX = '/img/builds';

export interface ImageBuild {
  hero: RosterHero;
  build: ModBuild;
  /** The private gear; squad gear isn't drawn. */
  gear: GearBuild;
}

/** The build to draw for a page's path; null when it has no mods and no private gear. */
function drawnBuild(catalog: Catalog, path: string): ImageBuild | null {
  const open = openBuild(catalog, path);
  if (!open) return null;
  const gear = emptyGearBuild();
  for (const s of PRIVATE_SLOTS) gear[s.id] = open.gear[s.id];
  return hasMods(open.build) || hasGear(gear) ? { ...open, gear } : null;
}

/** The image's path for a page's path. Builds that look the same in the image share one. */
export function buildImagePath(catalog: Catalog, path: string): string | null {
  const drawn = drawnBuild(catalog, path);
  return drawn && `${PREFIX}${formatPath(drawn.hero.id, buildParts(catalog, drawn.build, drawn.gear))}.png`;
}

/** The build an image's path asks for. */
export function parseImagePath(catalog: Catalog, path: string): ImageBuild | null {
  const m = /^\/img\/builds(\/.+)\.png$/.exec(path);
  return m && drawnBuild(catalog, m[1]);
}
