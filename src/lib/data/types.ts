// TypeScript shapes of the data files in /data. They mirror the JSON Schemas in data/schema/*.json,
// which stay the source of truth: `npm run validate:data` checks every file against them in CI.
// When a schema changes, update the matching type here.

export type CategoryId = 'muzzles' | 'sights' | 'springs' | 'grips';
export type TierId = 'I' | 'II' | 'III' | 'IV' | 'Mythic';
export type ClassId = 'scout' | 'trooper' | 'enforcer' | 'gunner' | 'sniper';
export type FactionId = 'pyro' | 'renegades' | 'forceAndArms' | 'skytech';
export type Unit = 'fixed' | 'percentage';
export type Impact = 'positive' | 'negative';
export type Group =
  | 'Firepower'
  | 'Armor Break'
  | 'Fire Rate'
  | 'Ammo Capacity'
  | 'Effective Range'
  | 'Aim Stability';

/** Raw weapon stats a mod can change (config.schema.json#/$defs/statId). */
export type WeaponStatId =
  | 'damagePerShot'
  | 'healthDamageModifier'
  | 'armorPenetration'
  | 'piercingPower'
  | 'armorDronesDamageModifier'
  | 'fireRate'
  | 'reloadTime'
  | 'coolingTime'
  | 'magazineSize'
  | 'firingRange'
  | 'aimedFireRange'
  | 'fireSpread'
  | 'fireSpreadMoving'
  | 'aimedFireSpread'
  | 'aimingTime'
  | 'spreadFactor';

/** Stats only gear changes (gear.schema.json#/$defs/gearStatId). `ability` is described in text. */
export type GearStatId =
  | 'health'
  | 'armor'
  | 'weaponDamage'
  | 'healthRegen'
  | 'armorRegen'
  | 'armorResistance'
  | 'visionRange'
  | 'movementSpeed'
  | 'movementSpeedAiming'
  | 'movementLoudnessRadius'
  | 'recoil'
  | 'ammoPickupTime'
  | 'upgradePickupTime'
  | 'ignitionLineArmorPenetration'
  | 'crateOpeningTime'
  | 'modeSwitchTime'
  | 'overheatTime'
  | 'ability';

export type StatId = WeaponStatId | GearStatId;

/** The 11 hero tiers and gear ranks, lowest first. */
export type RankId =
  | 'common'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'mythic'
  | 'supreme'
  | 'ultimate'
  | 'celestial'
  | 'stellar'
  | 'immortal'
  | 'divine';

// ---------- config.json ----------
export interface WeaponStat {
  id: WeaponStatId;
  name: string;
  group: Group;
  unit: Unit;
}

export interface Config {
  categories: { id: CategoryId; name: string }[];
  tiers: { id: TierId; coils: number }[];
  stats: WeaponStat[];
}

// ---------- roster.json ----------
export type ModData = 'none' | 'partial' | 'complete';

export interface RosterHero {
  id: string;
  name: string;
  class: ClassId;
  faction: FactionId;
  mods: ModData;
}

export interface Roster {
  classes: { id: ClassId; name: string }[];
  factions: { id: FactionId; name: string }[];
  heroes: RosterHero[];
  /** Every hero id in the order shared collection links store them. It only grows at the end. */
  linkOrder: string[];
}

// ---------- heroes/<id>.json ----------
export interface Modification {
  stat: WeaponStatId;
  unit: Unit;
  value: number;
  impact: Impact;
}

export interface Mod {
  tier: TierId;
  name: string;
  modifications: Modification[];
}

export interface ModCategory {
  /** The left, middle and right line, each tiers I to IV. */
  lines: Mod[][];
  /** The left and right Mythic mod. */
  mythic: Mod[];
}

/** A parameter value: one number, one per mode (Lynx), or null where the game shows "-". */
export type Value = number | number[] | null;

export interface HeroParameters {
  power?: number;
  health?: number;
  damage?: number;
  armor?: number;
  pellets?: number;
  visionRange: Value;
  movementLoudnessRadius: Value;
  movementSpeed: Value;
  movementSpeedAiming: Value;
  piercingResistance: Value;
  armorValue: Value;
  armorResistance: Value;
}

/** Weapon rows grouped under the rating they feed; row keys are weapon stat ids. */
export type WeaponGroups = Record<string, Partial<Record<WeaponStatId, Value>>>;

export interface HeroTier {
  hero: HeroParameters;
  ratings: Record<string, number>;
  weapon: WeaponGroups;
}

export interface Hero {
  id: string;
  name: string;
  class: ClassId;
  weaponType: string;
  weaponName?: string;
  description?: string;
  modes?: { id: string; name: string }[];
  tiers?: Partial<Record<RankId, HeroTier>>;
  weaponTuning: Record<CategoryId, ModCategory>;
}

// ---------- gears.json ----------
export type GearType = 'common' | 'class' | 'personal' | 'squad';
export type SlotId =
  | 'head'
  | 'body'
  | 'arm'
  | 'leg'
  | 'rings'
  | 'gadgets'
  | 'injector'
  | 'generator'
  | 'exploder';

export interface Wearers {
  classes?: ClassId[];
  heroes?: string[];
}

export interface Effect {
  stat: StatId;
  unit: Unit;
  /** Value per gear rank; only known ranks are listed. */
  values?: Partial<Record<RankId, number>>;
  /** Set bonuses: one value for every rank. */
  value?: number;
  text?: string;
  /** Squad effects: allies within this range get it too. */
  range?: number;
  /** Only these heroes get the effect. */
  heroes?: string[];
}

export interface Piece {
  id: string;
  name: string;
  type: GearType;
  slot: SlotId;
  set?: string;
  slugId?: string;
  wearers?: Wearers;
  effects: Effect[];
}

export interface Bonus {
  pieces: number;
  effects: Effect[];
}

export interface GearSet {
  id: string;
  name: string;
  type: 'class' | 'personal' | 'squad';
  slugId: string;
  wearers?: Wearers;
  bonuses: Bonus[];
}

export interface UpgradeStep {
  from: RankId;
  copies: number;
  nuts: number;
}

export interface Gears {
  stats: { id: GearStatId; name: string }[];
  sets: GearSet[];
  pieces: Piece[];
  upgradeCosts?: Partial<Record<GearType, UpgradeStep[]>>;
}

// ---------- public/img/*/index.json ----------
export interface ModSprites {
  sheet: string;
  cell: number;
  cols: number;
  weapons: string[];
  heroes: Record<string, number>;
}

export interface GearImages {
  sheet?: string;
  cell?: number;
  cols?: number;
  rows?: number;
  common?: Record<string, number>;
  weaponrySets?: Record<string, Record<string, number>>;
  personalSets?: Record<string, Record<string, number>>;
  squad?: Record<string, number>;
}

export interface HeroSheet {
  sheet?: string;
  cell?: number;
  cols?: number;
  rows?: number;
  heroes: string[];
}
