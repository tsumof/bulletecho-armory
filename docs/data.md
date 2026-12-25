# Data

The [`data/`](../data/) folder holds everything Armory knows about the game: heroes, gun mods, gear and costs. It is the source of truth, and the page bundles it at build time. This guide explains how the folder is laid out and the rules its files share; for a value, open the file.

Every file has a JSON Schema that describes each of its fields. Editors that support JSON Schema, such as VS Code, show those descriptions and check your edits as you type.

## Files

| File | What it holds | Schema |
|---|---|---|
| [config.json](../data/config.json) | What every hero shares: the mod categories, the mod tiers with their Coil cost, and the weapon stats | [config.schema.json](../data/schema/config.schema.json) |
| [roster.json](../data/roster.json) | The list of heroes, classes and factions | [roster.schema.json](../data/schema/roster.schema.json) |
| [heroes/](../data/heroes/) | One file per hero: base parameters and mod tree | [hero.schema.json](../data/schema/hero.schema.json) |
| [gears.json](../data/gears.json) | Gear pieces, gear sets and upgrade costs | [gear.schema.json](../data/schema/gear.schema.json) |

The files refer to each other by id:

- A hero's id in `roster.json` is the name of its file in `heroes/`.
- Mods, base weapon values and gear effects share the stat ids of `config.json`, so changes to the same stat can be combined.
- Gear names its wearers by the hero and class ids of `roster.json`.

Images are not in this folder: they are sprite sheets in `public/img/`, described in the [spec](spec.md#images).

## Conventions

- **Ids:** camelCase, and the same as the slug in the [glossary](glossary/README.md), e.g. `forceAndArms` or `combatHeadband`.
- **Names and texts:** as the game writes them.
- **Order:** lists follow the game's order. Hero tiers and gear ranks share 11 ids, lowest first: `common`, `rare`, `epic`, `legendary`, `mythic`, `supreme`, `ultimate`, `celestial`, `stellar`, `immortal`, `divine`.
- **Changes** (mods and gear effects) have a `unit` and a value:
  - `fixed` is a flat amount: `+18` is stored as `18`.
  - `percentage` is a percent change, stored without the `%`: `-7%` is `-7`.
  - The sign is always the game's, even when a minus is good for the player, as with reload time.
- **Base values** are plain numbers without units: `X1.90` is `1.9`, `0.8 S` is `0.8`, `25°` is `25`.
- **Unknown values** are left out or left empty (`""`, `[]`, `{}`) rather than guessed.

## config.json

- **`categories`:** Muzzles, Sights, Springs and Grips.
- **`tiers`:** I to IV and Mythic, each with the Coils needed to unlock one mod.
- **`stats`:** the weapon stats, each with its name, the rating bar it belongs to (`group`) and its usual `unit`.

## roster.json

- **`classes`** and **`factions`:** ids and display names.
- **`heroes`:** each hero's id, name, class and faction, and `mods`, which says how much of the mod tree is in the hero's file: `none` (no file yet), `partial` or `complete`. Only `complete` heroes open in the builder.
- **`linkOrder`:** every hero id, in the order a [shared collection link](spec.md#share-url) stores them. New heroes go at the end. **Never reorder it or remove a hero:** links that are already shared would open other builds.

## Hero files

```json
{
  "$schema": "../schema/hero.schema.json",
  "id": "lynx",
  "name": "Lynx",
  "class": "sniper",
  "weaponType": "Composite Bow",
  "weaponName": "Lynx's Sniper Bow",
  "description": "…",
  "modes": [{"id": "hip", "name": "Hip fire"}, {"id": "sniper", "name": "Sniper shot"}],
  "tiers": {
    "immortal": {"hero": { … }, "ratings": { … }, "weapon": { … }}
  },
  "weaponTuning": {
    "muzzles": {"lines": [ [I, II, III, IV], [I, II, III, IV], [I, II, III, IV] ], "mythic": [ left, right ]},
    "sights": { … },
    "springs": { … },
    "grips": { … }
  }
}
```

### Base parameters

`tiers` holds the hero screen's values per hero tier. The builder uses `divine` and `immortal`. Each tier has three parts:

- **`hero`:** the overview (Power, Health, Damage, Armor) and the Hero Parameters rows. `pellets` is the one derived value: `damagePerShot / damage`, so 1 for a single-shot weapon.
- **`ratings`:** the 6 rating bars.
- **`weapon`:** the weapon rows, grouped under the rating they feed.

A value is a number, or one of these:

- **An array** when the hero switches modes and the game prints a value for each, as `a / b`. The order is that of `modes`.
- **`null`** when the game prints `-`: the weapon has no such value, e.g. a bow's reload time.

Rows the game shows with decimals (the modifiers, times, fire rate and spread factor) hold the exact value, e.g. 0.45 where the screen shows 0.4. Every other row holds the whole number on the screen.

**Divine values** include a Power Charge of 1, which raises Power, Health, Damage and Armor above the plain Divine values.

### Mod tree

`weaponTuning` has one tree per category, and a mod's place in the file is its place in the tree:

```
          lines[0]   lines[1]   lines[2]
            a1         b1         c1        tier I
            a2         b2         c2        tier II
            a3         b3         c3        tier III
            a4         b4         c4        tier IV
               mythic[0]   mythic[1]        Mythic
                  m1          m2
```

The codes `a1` to `m2` are the positions that [share links](spec.md#share-url) use.

### One mod

```json
{
  "tier": "IV",
  "name": "Netlink IV",
  "modifications": [
    {"stat": "magazineSize", "unit": "fixed", "value": 4, "impact": "positive"},
    {"stat": "armorPenetration", "unit": "fixed", "value": -4, "impact": "negative"}
  ]
}
```

- **`modifications`:** 1 for tier I, 2 for tiers II to IV and 4 for Mythic, the positive ones first.
- **`impact`:** `positive` when the game shows the change in green, `negative` when in red. It sits on the change and not on the stat, because the same stat can help one hero and hurt another.
- **`unit`:** normally the stat's unit in `config.json`. A hero can differ where the game does, as Mirage's spread changes do, but all of a hero's mods must use the same unit for a stat: a percentage and a flat amount can't be added up.

## gears.json

- **`pieces`:** every gear piece.
- **`sets`:** class, personal and squad sets with their bonuses.
- **`stats`:** names of the stats only gear changes, such as `healthRegen`.
- **`upgradeCosts`:** the copies and Nuts each rank-up takes, per gear type. Divine is the highest rank, so it has no step. Squad gear costs the same as personal gear, so it has no list of its own.

### Pieces and sets

```json
{"id": "combatHeadband", "name": "Combat Headband", "type": "common", "slugId": "c1", "slot": "head", "effects": [
  {"stat": "aimedFireRange", "unit": "fixed", "values": {"common": 10, "rare": 12, "…": "…", "divine": 26}}
]}
```

```json
{"id": "bionicY", "name": "Bionic Y Set", "type": "class", "slugId": "w1", "wearers": {"classes": ["trooper"]}, "bonuses": [
  {"pieces": 2, "effects": [{"stat": "armorPenetration", "unit": "fixed", "value": 2, "text": "+2 to weapon armor penetration"}]}
]}
```

- **`type`:** who the gear is for, and which slots it goes in:

  | Type | Worn by | Slots | Set bonuses at |
  |---|---|---|---|
  | `common` | any hero | `head`, `body`, `arm`, `leg`, `rings`, `gadgets` | no sets |
  | `class` | one class | the same 6 | 2, 4 and 6 pieces |
  | `personal` | one hero | the same 6 | 2, 4 and 6 pieces |
  | `squad` | one hero | `injector`, `generator`, `exploder` | 3 pieces |

- **`wearers`:** the class or hero that can wear it. Common pieces have none.
- **`set`:** the piece's set. Every piece except common ones has one.
- **`bonuses`:** each step lists only what it adds to the step before.

### Effects

- **`values` or `value`:** `values` gives the change per gear rank. `value` is for a set bonus that is the same at every rank. An effect has one of the two.
- **`ability`:** the stat of an effect tied to an ability or a condition, such as a hit or a kill. Its `text` has the game's wording. The builder shows it but doesn't add it to the totals.
- **`heroes`:** only these wearers get the effect.
- **`range`:** how far the effect reaches: allies within it get the effect too, or enemies within it are affected.

### Share-link codes

[Share links](spec.md#share-url) and saved builds name a piece by a short code, `slugId`, which only has to be unique among the pieces one hero can wear in a slot:

- **Common pieces** have their own: `c1` to `c5` within each slot.
- **Other pieces** use their set's: `w` for class (weaponry) sets, `p` for personal and `s` for squad, then `1`.

**Never change a code:** links that are already shared would open a different build. Links have no room for other codes: a sixth common piece in a slot, a second set of one type for a hero or a new rank needs a new link format, and the check below refuses such a code.

## Common changes

- **Update a value:** edit it in its file.
- **Add a hero:** add the hero to `heroes` in `roster.json` and its id to the end of `linkOrder`, create `heroes/<id>.json`, and add the hero's images (see the [spec](spec.md#images)). The id is also the hero's URL, so it can't be one of the [reserved names](spec.md#share-url).
- **Add a gear piece:** add it to `pieces` with its set or a free [code](#share-link-codes), and add its image to the gear index.
- **Add a stat:** add it to `stats` in `config.json` (weapon) or `gears.json` (gear only), then to the list of stat ids in that file's schema and in [`types.ts`](../src/lib/data/types.ts).

## Checking the data

Run `npm run validate:data`. CI runs it on every merge request. It checks every file against its schema, then what a schema can't see:

- the roster and the hero files match, and a `complete` hero has all 56 mods with names and effects;
- no hero id is a reserved URL name, and `linkOrder` names every hero;
- every stat, set and hero that a file names exists, and every stat gear changes has a name;
- no hero can wear two pieces with the same share-link code in one slot;
- the image indexes name only heroes, pieces and sets that exist.

These are errors and fail the check. Warnings don't: a hero whose mods mix units for one stat, a hero name that differs from the roster, gear pieces without an image, a complete hero without a preview image, or a missing image index.
