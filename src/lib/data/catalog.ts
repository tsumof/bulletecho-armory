import type {
  CategoryId,
  ClassId,
  Config,
  FactionId,
  GearSet,
  Gears,
  GearStatId,
  Group,
  Piece,
  Roster,
  RosterHero,
  StatId,
  TierId,
  Unit,
  WeaponStat,
  WeaponStatId,
} from './types';

/** A stat in the combined table: weapon stats keep their bar group; gear-only stats go under "Hero and other". */
export interface AnyStat {
  id: StatId;
  name: string;
  group: Group | 'Hero and other';
  unit: Unit | undefined;
}

/** The shared data with the lookups every view needs, built once at startup. */
export interface Catalog {
  config: Config;
  roster: Roster;
  gears: Gears;
  statById: Partial<Record<WeaponStatId, WeaponStat>>;
  allStats: AnyStat[];
  gearStatById: Partial<Record<StatId, AnyStat>>;
  pieceById: Record<string, Piece>;
  setById: Record<string, GearSet>;
  coilsByTier: Record<TierId, number>;
  heroById: ReadonlyMap<string, RosterHero>;
  catName: (id: CategoryId) => string;
  className: (id: ClassId) => string;
  factionName: (id: FactionId) => string;
}

/** Finds the name of an id in a list; the id itself when the list doesn't have it. */
const nameIn =
  <Id extends string>(list: { id: Id; name: string }[]) =>
  (id: Id): string =>
    list.find((x) => x.id === id)?.name ?? id;

export function createCatalog(config: Config, roster: Roster, gears: Gears): Catalog {
  const statById: Catalog['statById'] = Object.fromEntries(config.stats.map((s) => [s.id, s]));
  // Gear-only stats take the unit their gear effects use.
  const unitOf: Partial<Record<StatId, Unit>> = {};
  const effects = [
    ...gears.pieces.flatMap((p) => p.effects),
    ...gears.sets.flatMap((s) => s.bonuses.flatMap((b) => b.effects)),
  ];
  for (const e of effects) unitOf[e.stat] = unitOf[e.stat] || e.unit;
  const allStats: AnyStat[] = [
    ...config.stats,
    ...gears.stats
      .filter((s) => !statById[s.id as WeaponStatId])
      .map((s): AnyStat => ({ ...s, group: 'Hero and other', unit: unitOf[s.id as GearStatId] })),
  ];
  return {
    config,
    roster,
    gears,
    statById,
    allStats,
    gearStatById: Object.fromEntries(allStats.map((s) => [s.id, s])),
    pieceById: Object.fromEntries(gears.pieces.map((p) => [p.id, p])),
    setById: Object.fromEntries(gears.sets.map((s) => [s.id, s])),
    coilsByTier: Object.fromEntries(config.tiers.map((t) => [t.id, t.coils])) as Record<TierId, number>,
    heroById: new Map(roster.heroes.map((h) => [h.id, h])),
    catName: nameIn(config.categories),
    className: nameIn(roster.classes),
    factionName: nameIn(roster.factions),
  };
}

// The data files ship with the app. They are imported through import.meta.glob so TypeScript doesn't
// have to infer a type from the large JSON files; the JSON Schemas guarantee their shape.
const files = import.meta.glob<unknown>(['/data/config.json', '/data/roster.json', '/data/gears.json'], {
  eager: true,
  import: 'default',
});

/** The app's catalog, built from /data. */
export const catalog: Catalog = createCatalog(
  files['/data/config.json'] as Config,
  files['/data/roster.json'] as Roster,
  files['/data/gears.json'] as Gears,
);
