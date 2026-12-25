// The tags chat apps read to show a card for a link. They don't run the page's JavaScript, so the server puts
// the tags of a hero's page into index.html, between its preview comments.
import type { Catalog } from '../../lib/data/catalog';
import { CATS, KIND_ORDER, KINDS, PRIVATE_SLOTS } from '../../lib/domain/constants';
import { plural } from '../../lib/domain/format';
import { openBuild, openCollection, parseLink } from '../../lib/encoding/link';
import { buildImagePath } from './imagePath';

export interface Preview {
  title: string;
  description: string;
  /** Path of the image. */
  image: string;
  /** The image is wide and shown large, not a small one beside the text. */
  large?: boolean;
}

/** The card for a shared collection: how many heroes it has builds for, and which. */
function collectionPreview(catalog: Catalog, code: string): Preview | null {
  const builds = openCollection(catalog, code);
  if (!builds) return null;
  const names = catalog.roster.heroes.filter((h) => builds.has(h.id)).map((h) => h.name);
  return {
    title: `Shared collection - ${plural(names.length, 'build')}`,
    description: `Gun mods and gear for ${names.join(', ')}.`,
    image: '/img/previews/armory.jpg',
    large: true,
  };
}

/** The card for a hero, build or shared collection path; null when the path opens none of them. */
export function previewFor(catalog: Catalog, path: string): Preview | null {
  const { shared } = parseLink(path);
  if (shared) return collectionPreview(catalog, shared);
  const open = openBuild(catalog, path);
  if (!open) return null;
  const { hero, build, gear } = open;

  // Private gear by kind. Squad gear isn't mentioned, as the build image doesn't show it either.
  const types = PRIVATE_SLOTS.map((s) => gear[s.id] && catalog.pieceById[gear[s.id]!.piece].type);
  const kinds = KIND_ORDER.map((kind) => ({ kind, n: types.filter((t) => t === kind).length })).filter(({ n }) => n);
  const mods = CATS.filter((c) => build[c]).length;
  const image = buildImagePath(catalog, path);
  return {
    title: `${hero.name}${kinds.length || mods ? ' build' : ''} - ${catalog.className(hero.class)} · ${catalog.factionName(hero.faction)}`,
    description: kinds.length
      ? `Gear: ${kinds.map(({ kind, n }) => `${n} ${KINDS[kind]}`).join(' · ')}`
      : mods
        ? `Weapon mods: ${mods}/${CATS.length}`
        : 'Pick gun mods and gear, see what the build does, and share it with one link.',
    image: image ?? `/img/previews/${hero.id}.png`,
    large: image !== null,
  };
}

const escapeAttr = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** index.html with the general preview tags replaced. origin is the site's, as image URLs must be absolute. */
export function withPreview(html: string, { title, description, image, large }: Preview, origin: string): string {
  const tags = [
    `<title>${escapeAttr(title)} · Armory · Bullet Echo</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Armory · Bullet Echo" />',
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${escapeAttr(origin + image)}" />`,
    `<meta name="twitter:card" content="${large ? 'summary_large_image' : 'summary'}" />`,
  ];
  return html.replace(/<!-- preview:[\s\S]*<!-- \/preview -->/, () => tags.join('\n    '));
}
