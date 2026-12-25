// Checks every file in data/ against its JSON Schema, then the links between files that a schema can't
// express. Usage: npm run validate:data. Exits with 1 when there are errors; warnings don't fail the run.
import { readFile, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Ajv2020 } from 'ajv/dist/2020.js';
import type { ErrorObject } from 'ajv';
import type { CategoryId, Config, Effect, Gears, Hero, Piece, Roster, SlotId } from '../src/lib/data/types.ts';

export interface Report {
  errors: string[];
  warnings: string[];
}

const SCHEMAS = ['config', 'roster', 'hero', 'gear'] as const;
const CATS: CategoryId[] = ['muzzles', 'sights', 'springs', 'grips'];
const SLOTS: SlotId[] = ['head', 'body', 'arm', 'leg', 'rings', 'gadgets', 'injector', 'generator', 'exploder'];

/** First path parts a hero's page can't use: the app's own folders, and pages planned for later. */
const RESERVED_SLUGS = ['api', 'assets', 'collection', 'compare', 'img'];

const readJSON = async <T>(path: string): Promise<T> => JSON.parse(await readFile(path, 'utf8')) as T;

const fmtErrors = (file: string, errs: ErrorObject[] | null | undefined): string[] =>
  (errs ?? []).map(
    (e) =>
      `${file}: ${e.instancePath || '/'} ${e.message ?? 'is invalid'}${e.params ? ` ${JSON.stringify(e.params)}` : ''}`,
  );

/**
 * Validates the data folder at dataDir. imgDir is the folder with the sprite sheet indexes
 * (public/img); their ids must exist in the data.
 */
export async function validateData(dataDir: string, imgDir: string): Promise<Report> {
  const errors: string[] = [];
  const warnings: string[] = [];

  // ---------- schemas ----------
  // The schemas refer to each other by bare file name (config.schema.json#/$defs/...), so each one is
  // registered under its file name.
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  for (const name of SCHEMAS) {
    const schema = await readJSON<object>(join(dataDir, 'schema', `${name}.schema.json`));
    ajv.addSchema(schema, `${name}.schema.json`);
  }
  const check = (schema: string, file: string, data: unknown) => {
    const validate = ajv.getSchema(`${schema}.schema.json`)!;
    if (!validate(data)) errors.push(...fmtErrors(file, validate.errors));
  };

  const config = await readJSON<Config>(join(dataDir, 'config.json'));
  const roster = await readJSON<Roster>(join(dataDir, 'roster.json'));
  const gears = await readJSON<Gears>(join(dataDir, 'gears.json'));
  check('config', 'config.json', config);
  check('roster', 'roster.json', roster);
  check('gear', 'gears.json', gears);

  const heroFiles = (await readdir(join(dataDir, 'heroes'))).filter((f) => f.endsWith('.json')).sort();
  const heroes = new Map<string, Hero>();
  for (const f of heroFiles) {
    const hero = await readJSON<Hero>(join(dataDir, 'heroes', f));
    check('hero', `heroes/${f}`, hero);
    heroes.set(basename(f, '.json'), hero);
  }
  // Cross-file checks assume the shapes are right.
  if (errors.length) return { errors, warnings };

  // ---------- roster and hero files ----------
  const rosterIds = new Set(roster.heroes.map((h) => h.id));
  for (const id of rosterIds)
    if (!roster.linkOrder.includes(id)) errors.push(`roster.json: ${id} is missing at the end of linkOrder`);
  for (const id of roster.linkOrder)
    if (!rosterIds.has(id)) errors.push(`roster.json: linkOrder names unknown hero "${id}"`);
  const statIds = new Set<string>(config.stats.map((s) => s.id));
  for (const h of roster.heroes) {
    if (RESERVED_SLUGS.includes(h.id)) errors.push(`roster.json: hero id "${h.id}" is reserved for a page or folder`);
    const hero = heroes.get(h.id);
    if (!hero) {
      if (h.mods !== 'none') errors.push(`roster.json: ${h.id} has mods "${h.mods}" but no heroes/${h.id}.json`);
      continue;
    }
    if (h.mods === 'none') errors.push(`roster.json: ${h.id} has mods "none" but heroes/${h.id}.json exists`);
    if (hero.class !== h.class) errors.push(`heroes/${h.id}.json: class ${hero.class}, roster says ${h.class}`);
    if (hero.name !== h.name) warnings.push(`heroes/${h.id}.json: name "${hero.name}", roster says "${h.name}"`);
  }
  for (const [id, hero] of heroes) {
    const file = `heroes/${id}.json`;
    if (hero.id !== id) errors.push(`${file}: id "${hero.id}" must match the file name`);
    if (!rosterIds.has(id)) errors.push(`${file}: no hero "${id}" in roster.json`);
    const entry = roster.heroes.find((h) => h.id === id);
    const mods = CATS.flatMap((cat) => [
      ...hero.weaponTuning[cat].lines
        .flat()
        .map((m, i) => ({ m, where: `${cat} ${'abc'[Math.floor(i / 4)]}${(i % 4) + 1}` })),
      ...hero.weaponTuning[cat].mythic.map((m, i) => ({ m, where: `${cat} m${i + 1}` })),
    ]);
    if (entry?.mods === 'complete') {
      if (mods.length !== 56) errors.push(`${file}: complete data needs 56 mods, found ${mods.length}`);
      for (const { m, where } of mods) {
        if (!m.name || !m.modifications.length)
          errors.push(`${file}: ${where} has no name or effects, but the roster says the data is complete`);
      }
    }
    // The mods per unit of each stat. A hero's unit may differ from config.json, but must be the same in all its mods.
    const unitsOf = new Map<string, Map<string, string[]>>();
    for (const { m, where } of mods) {
      for (const x of m.modifications) {
        if (!statIds.has(x.stat)) errors.push(`${file}: ${where} changes unknown stat "${x.stat}"`);
        const units = unitsOf.get(x.stat) ?? new Map<string, string[]>();
        unitsOf.set(x.stat, units.set(x.unit, [...(units.get(x.unit) ?? []), where]));
      }
    }
    for (const [stat, units] of unitsOf) {
      if (units.size > 1) {
        const list = [...units].map(([unit, where]) => `${unit} in ${where.join(', ')}`).join('; ');
        warnings.push(`${file}: ${stat} mixes units: ${list}`);
      }
    }
    for (const [tierId, tier] of Object.entries(hero.tiers ?? {})) {
      if (tier && tier.hero.damage !== undefined && tier.hero.pellets === undefined) {
        errors.push(`${file}: tiers.${tierId}.hero has damage but no pellets`);
      }
    }
  }

  // ---------- gear ----------
  const setById = new Map(gears.sets.map((s) => [s.id, s]));
  const pieceIds = new Set(gears.pieces.map((p) => p.id));
  const dup = (ids: string[], what: string) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) errors.push(`gears.json: duplicate ${what} id "${id}"`);
      seen.add(id);
    }
  };
  dup(
    gears.pieces.map((p) => p.id),
    'piece',
  );
  dup(
    gears.sets.map((s) => s.id),
    'set',
  );
  const checkHeroes = (where: string, ids: string[] | undefined) => {
    for (const id of ids ?? []) if (!rosterIds.has(id)) errors.push(`gears.json: ${where} names unknown hero "${id}"`);
  };
  // The page shows a stat by its name. An ability effect has none: it is described in its text.
  const namedStats = new Set<string>(['ability', ...statIds, ...gears.stats.map((s) => s.id)]);
  const checkEffect = (where: string, e: Effect) => {
    checkHeroes(where, e.heroes);
    if (!namedStats.has(e.stat))
      errors.push(`gears.json: ${where} changes stat "${e.stat}", which has no name in stats`);
  };
  for (const p of gears.pieces) {
    if (p.set && !setById.has(p.set)) errors.push(`gears.json: piece ${p.id} is in unknown set "${p.set}"`);
    checkHeroes(`piece ${p.id} wearers`, p.wearers?.heroes);
    p.effects.forEach((e, i) => checkEffect(`piece ${p.id} effect ${i}`, e));
  }
  for (const s of gears.sets) {
    checkHeroes(`set ${s.id} wearers`, s.wearers?.heroes);
    s.bonuses.forEach((b) => b.effects.forEach((e, i) => checkEffect(`set ${s.id} bonus ${b.pieces} effect ${i}`, e)));
  }
  // Share links resolve a piece by its code among the pieces a hero can wear in a slot, so that must be unambiguous.
  const code = (p: Piece) => p.slugId ?? (p.set ? setById.get(p.set)?.slugId : undefined);
  const canWear = (p: Piece, id: string, cls: string) =>
    !p.wearers || (p.wearers.classes ?? []).includes(cls as never) || (p.wearers.heroes ?? []).includes(id);
  for (const p of gears.pieces) if (!code(p)) errors.push(`gears.json: piece ${p.id} has no share-link code`);
  for (const h of roster.heroes) {
    for (const slot of SLOTS) {
      const seen = new Map<string, string>();
      for (const p of gears.pieces.filter((x) => x.slot === slot && canWear(x, h.id, h.class))) {
        const c = code(p);
        if (!c) continue;
        if (seen.has(c))
          errors.push(`gears.json: ${h.id} can wear ${seen.get(c)} and ${p.id} in ${slot}, both with code ${c}`);
        seen.set(c, p.id);
      }
    }
  }

  // ---------- image indexes ----------
  const img = async <T>(name: string): Promise<T | null> => {
    try {
      return await readJSON<T>(join(imgDir, name, 'index.json'));
    } catch {
      warnings.push(`img/${name}/index.json is missing or unreadable`);
      return null;
    }
  };
  const mods = await img<{ heroes: Record<string, number>; weapons: string[] }>('mods');
  for (const [id, w] of Object.entries(mods?.heroes ?? {})) {
    if (!rosterIds.has(id)) errors.push(`img/mods/index.json: unknown hero "${id}"`);
    if (mods && (w < 0 || w >= mods.weapons.length)) errors.push(`img/mods/index.json: ${id} has no weapon row ${w}`);
  }
  const portraits = await img<{ heroes: string[] }>('heroes');
  for (const id of portraits?.heroes ?? [])
    if (!rosterIds.has(id)) errors.push(`img/heroes/index.json: unknown hero "${id}"`);
  const previews = new Set(await readdir(join(imgDir, 'previews')).catch(() => []));
  for (const h of roster.heroes) {
    if (h.mods === 'complete' && !previews.has(`${h.id}.png`)) warnings.push(`img/previews/${h.id}.png is missing`);
  }
  const gearImg = await img<{
    common?: Record<string, number>;
    weaponrySets?: Record<string, Record<string, number>>;
    personalSets?: Record<string, Record<string, number>>;
  }>('gear');
  if (gearImg) {
    for (const id of Object.keys(gearImg.common ?? {})) {
      if (!pieceIds.has(id)) errors.push(`img/gear/index.json: unknown common piece "${id}"`);
    }
    for (const id of [...Object.keys(gearImg.weaponrySets ?? {}), ...Object.keys(gearImg.personalSets ?? {})]) {
      if (!setById.has(id)) errors.push(`img/gear/index.json: unknown set "${id}"`);
    }
    const hasImage = (p: Piece) =>
      p.type === 'squad' ||
      (p.type === 'common'
        ? gearImg.common?.[p.id]
        : (p.type === 'class' ? gearImg.weaponrySets : gearImg.personalSets)?.[p.set ?? '']?.[p.slot]) !== undefined;
    const missing = gears.pieces.filter((p) => !hasImage(p)).length;
    if (missing) warnings.push(`${missing} gear pieces have no image yet`);
  }

  return { errors, warnings };
}

if (import.meta.main) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const { errors, warnings } = await validateData(join(root, 'data'), join(root, 'public', 'img'));
  for (const w of warnings) console.warn(`warning: ${w}`);
  for (const e of errors) console.error(`error: ${e}`);
  console.log(`${errors.length} errors, ${warnings.length} warnings`);
  process.exitCode = errors.length ? 1 : 0;
}
