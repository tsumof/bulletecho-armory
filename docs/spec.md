# Armory — Spec

**Armory** is a per-hero gun mods and gear calculator, similar to the old WoW talent calculators. Players pick mods on a hero's weapon tree, see what the build does, and share it with one URL. It runs entirely in the browser; a server is only used for link previews.

Terms follow the [glossary](glossary/README.md). Gun Mods are described in [game-terms.md](glossary/game-terms.md#gun-mods).

---

## How gun mods work in game

### Where they are
- **Location:** hero screen → **Weapon** tab → **Weapon Tuning**.
- **Requirement:** the hero must be at least Legendary tier.

### Categories
Every weapon has **4 mod categories**, shown in this order in the top bar:
1. **Muzzles**
2. **Sights**
3. **Springs**
4. **Grips**

### Tree per category
- **Lines:** each category has **3 lines** (columns), each with **4 tiers**.
- **Tiers:** I (pale teal), II (green), III (blue) and IV (gold). The tree scrolls, so tier I can sit above the visible area.
- **Names:** a line's mods share one name and differ only by numeral, for example *Brick I … Brick IV*.
- **Mythic mods:** **2 Mythic mods** (orange) sit below the three lines as the final mods. They have their own names, for example *Trammel* and *Glimvault*.
- **Count:** 4 categories × (3 lines × 4 tiers + 2 Mythic) = **56 mods per hero**.

### Unlocking
- **Order within a line:** a mod needs the previous tier in its line ("Unlock previous gun mods in the line").
- **Mythic mods:** need **tier IV in all three lines** ("Unlock all three lines of gun mods"). Each of the 2 Mythic mods is unlocked separately.
- **Cost:** unlocking costs **Coils**, by tier:

  | Tier | Coils | Running total for one line |
  |---|---|---|
  | I | 100 | 100 |
  | II | 50 | 150 |
  | III | 150 | 300 |
  | IV | 250 | 550 |
  | Mythic | 500 | — |

  Worked totals:
  - **One Mythic mod:** 3 full lines (3 × 550) plus the Mythic mod itself (500) = **2,150**.
  - **A whole category:** 3 full lines plus both Mythic mods = **2,650**.
  - **A whole weapon** (4 categories) = **10,600**.
- **Shared per class:** an unlocked tree position applies to every hero of that class ("Unlocks for all Enforcers", "Unlocks for all Scouts").

### Equipping
- **One per category:** a weapon equips **one mod per category**, so 4 mods at most.
- **Any unlocked mod:** any unlocked mod can be equipped. A tier I mod stays available after tier IV of its line is unlocked.
- **Where it shows:** equipped mods appear in the top bar and in the Weapon Tuning row.
- **Removing:** an equipped mod can be removed again.

### Effects
- **Size of a mod:**
  - **Tier I:** changes **1 raw weapon stat**, a bonus only.
  - **Tiers II–IV:** change **2**, one for the better and one for the worse.
  - **Mythic:** changes **4**.
- **Growth by tier:** a line keeps the same stats and the values grow with the tier. Twinkle's *Netlink* line gives Weapon Magazine Size +1, +2, +3, +4 and Weapon Armor Penetration −2, −3, −4.
- **Example:** *Voidspur IV* gives Weapon Firing Range +18 and Weapon Health Damage Modifier −7%.
- **Stacking:** fixed changes to the same stat add up, and each percentage multiplies on its own (see [Results](#results)).

### Per hero
- **Each hero has its own tree.** Names and effects differ between heroes of the same class.
- **Example:** Sparkle's *Voidspur IV* and Scratch's *Whisker IV* sit in the same position with different effects. Scratch's mods are cat-themed: Whisker, Caracal, Manx and so on.

### Raw weapon stats
The game's weapon info screen lists raw stats grouped under the 6 bar values. Mods change these raw stats.

| Bar value | Raw stats |
|---|---|
| Firepower | Weapon Damage per Shot, Weapon Health Damage Modifier, Weapon Armor Penetration |
| Armor Break | Weapon Piercing Power, Weapon Armor and Drones Damage Modifier |
| Fire Rate | Weapon Fire Rate (per sec), Weapon Reload Time, Weapon Cooling Time |
| Ammo Capacity | Weapon Magazine Size |
| Effective Range | Weapon Firing Range, Weapon Aimed Fire Range |
| Aim Stability | Weapon Fire Spread, Weapon Fire Spread While Moving, Weapon Aimed Fire Spread, Weapon Aiming Time, Weapon Spread Factor |

**Weapon Cooling Time** appears on overheating weapons such as Twinkle's Submachine Gun.

The formula that turns raw stats into the bar values (e.g. Firepower 1337) is unknown.

---

## Version 1 scope

### In
- **Heroes:** every hero in the game.
- **Tree view:** one tree per hero, laid out like the game:
  - 4 category tabs
  - 3 lines × 4 tiers per category
  - 2 Mythic mods per category
- **Equip:** pick one mod per category, up to 4 equipped mods.
- **Unlock path:** the tree lights every mod that must be unlocked to reach the equipped one. The **Coil costs** button shows the number of mods to unlock and the **total Coils**.
- **Summed effects:** the total change per raw stat across the equipped mods, for example Weapon Firing Range +36 and Weapon Reload Time −9%. Each change is coloured by whether it helps or hurts, taken from the `impact` recorded on the mods.
- **Mod details:** tap a mod to see its position id, name, line and effects.
- **Share by URL:** the whole build lives in the URL. Opening the link restores it. A Copy link button copies it. One link can also share the saved builds of every hero.
- **Icons:** hex nodes in the tier colours. Inside each hex is the game's glyph for that mod (see [Images](#images)). Where no glyph is available yet, the hex shows our simple category glyph instead.
- **Static site:** a Vite + Preact + TypeScript app that builds to plain HTML, CSS and JS in `dist/`. It can be hosted on any static host that answers unknown paths with `index.html`, at the root of a domain. The [link previews](#link-previews) of heroes and builds need the Vercel Function.
- **Footer:** "fan-made, not affiliated with ZeptoLab". It also says that Bullet Echo and all game images used on the site are © ZeptoLab, and links to the source code on GitHub.

### How the builder is laid out
The builder's sources are in `src/`: the logic is plain TypeScript in `src/lib/` and each part of the page below is a Preact component in `src/components/`. [development.md](development.md#project-structure) maps them.

- **Hero Collection** (the start page):
  - Every hero as a card, grouped by class: Scout, Trooper, Enforcer, Gunner, Sniper.
  - Only heroes with complete data open. Partial data counts as incomplete: those heroes, and heroes without data, are dimmed and marked "Incomplete data".
  - **Gear upgrade costs:** below the heroes, a table of the copies and Nuts it takes to upgrade one gear piece to the next rank, for Personal, Weaponry and Common gear. It reads `upgradeCosts` in `gears.json`. Squad gear costs the same as personal gear, so the table has no Squad column and doesn't mention it. A click anywhere on a row picks its rank.
    - **Layout:** the upgrade column has a fixed width and same-size rank tags, so the arrows line up. Column headings are centred, and every other column is shaded.
    - **Footer:** always two rows, so the table's height never changes. With nothing picked it shows "Spent so far" as dashes and the total to reach Divine. Picking a row marks the rank the piece is at: the rows above it are dimmed, and the footer shows what was spent to reach that rank and what is still needed to reach Divine. Picking it again resets the footer.
    - **Narrow screens:** the table scrolls sideways, and the upgrade column stays in place.
  - **Share:** a link button on the right of the title copies one link with every saved build. It is disabled when nothing is saved. The link doesn't say the tier a build was saved at.
- **Shared collection** (`/collection/<code>`): the Hero Collection with only the heroes that have a build in the link, and without the gear upgrade costs. Each card shows the counts of mods and gear and opens the shared build; the back arrow there returns to the shared collection. It is only for viewing: the visitor's saved builds stay as they are.
- **Hero page:** the whole build on one page, with no tabs. A build overview on the left, a picker on the right, and the combined effects underneath.
  - **Header:** a back arrow, the hero's name, class and faction, and two small icon buttons on the right, lined up with the right edge of the panels:
    - **Save build:** left of Reset. Saves the build in the browser's local storage for this hero, replacing what was saved before. Saving an empty build (Reset, then Save) removes the saved build. A green dot on the button means the build shown is the saved one. Hovering the button (or focusing it with the keyboard) shows a hint under it that says what saving does right now: save, replace the saved build, remove it, or nothing to save yet. The button is disabled when nothing is equipped and nothing is saved, and when the browser doesn't allow local storage.
      - **Restore:** a link that names only the hero (`/<hero>`, as the hero collection's links do) opens the build saved for that hero, and the URL is rewritten to the restored build, so Reset still clears it. A link with a build opens that build and leaves the save alone. A toast says the build was restored, and notes slots left empty when part of the save no longer matches the data.
      - **Storage:** one entry per hero under `armory.build.<hero>`: `{"v": "a", "tier": "…", "mods": "…", "gear": "…"}`, with the build's [readable codes](#readable-codes) and the base tier shown when saving (`divine`, `immortal` or `null`). The hero card shows that tier and the counts of mods and gear; opening the build doesn't change the base tier. `v` is the version of the codes they were written in; an entry from another version is ignored.
    - **Reset build:** clears the mods and the gear. A toast says "Build cleared." with an **Undo** button that puts the build back while the toast is shown. The button is disabled when nothing is equipped.
    - **Copy link:** copies the link to this build.
  1. **Build overview (left):**
     - **Gear:** a 3×3 grid of small tiles (64 px), centred in the panel, in the game's order: Private Gear in two rows (head, body, arm / leg, rings, gadgets), then Squad Gear in the third row (injector, generator, exploder).
       - An equipped tile shows the piece's image (see [Images](#images)), or its two-letter initials when there is no image yet. There is no rank text: the rank shows as the tile's colour, and the tooltip names it.
       - An empty tile shows the slot name. A slot with no gear for this hero yet is dimmed.
     - **Weapon mods:** one row for each of the 4 categories, with the tier-coloured hex icon, the category, and the equipped mod's position id, name and line, or "Empty". There are no per-mod effects; the combined table has them.
     - The tile or row open in the picker has a white ring. Clicking a tile or a row opens it in the picker; on narrow screens the page scrolls to the picker.
  2. **Picker (right):** shows the gear slot or mod category picked in the overview. A new hero opens the first equipped mod category, or the gear picker when the link holds only gear.
     - **Mod picker:**
       - **Panel header:** the category name on the left, the mod equipped in it on the right.
       - **Tree:** the hex tree. The equipped mod has a check mark and the mods leading to it are lit.
       - **Selected mod:** under the tree. It shows the mod's position id (for example `b4`), its name, its line (Left, Middle or Right line, or Left or Right Mythic), its effects, and **Equip** or **Remove**.
       - **Hint:** beside the button, a hint says to double-click a mod to equip or remove it ("double-tap" on touch screens).
     - **Gear picker:** built from `data/gears.json`.
       - **Panel header:** the slot name on the left, the piece equipped in it and its rank on the right.
       - **Pieces:** the pieces this hero can wear in the slot, filtered by `wearers`. They are always sorted by kind (Personal, Weaponry, Common, then Squad) and A to Z within each kind. Each shows its image, its kind on the right and its effects. The equipped piece shows a green check mark instead of its kind, with no rank text: its equipped rank square is filled with a dot.
       - **Rank squares:** under each piece, 11 small squares in the rank colours, Common to Divine. Clicking a square selects the piece at that rank. Double-clicking a square equips the piece at that rank if it isn't equipped yet; it never removes it. Until a square is picked, the rank is Common, so Equip works straight away. Gear rank is separate from the hero's tier.
       - **Remembered ranks:** the rank last clicked for each piece is kept in the browser's local storage, for every hero: a piece clicked at Immortal on one hero is selected and equipped at Immortal on any other hero that can wear it. Only clicks (and the arrow keys on the squares) are remembered, not ranks read from a link. A piece never clicked uses the last rank clicked on this hero, else Common. An equipped piece always shows its equipped rank. Storage: `armory.gearRanks` = `{"v": 1, "ranks": {"<piece>": "<rank>"}}`; an entry of another version is ignored. Squad pieces are separate pieces per hero, so their ranks are remembered per hero.
         - The chosen square has a white ring, and the equipped rank is filled with a dot, so a worn piece shows its rank in the list.
         - Ranks where none of the piece's values are known are striped.
         - On an equipped piece, picking another square changes its rank at once.
         - Each square's tooltip gives the piece's values at that rank. With the keyboard, each piece's squares are one tab stop, and the arrow keys move between ranks.
       - **Selected piece:** its image and effects at the chosen rank, with **Equip** or **Remove**. Double-clicking a piece equips or removes it.
       - **Notes:** effects without known values say so, effects for one hero say which, and squad effects say within what range they reach allies.
  3. **Gear and mods combined (below):**
     - **Sets:** first, each set with at least one bonus applied: pieces equipped out of the set size before its name (for example `2/6 Dragoon Outlaw Set`), then the bonuses reached, indented a little, with their values, including ability text. There is no step or rank label; bonus values are read at the lowest equipped rank.
     - **Effects:** under the sets, with no heading of its own, a table with Mods, Gear and Total columns per stat, grouped under the 6 bar headings plus "Hero and other" for stats the mods don't have. Gear totals include the set bonuses that apply. A percentage is only added to a percentage and a fixed change to a fixed change: when a stat has both, such as armor penetration from Spiked Shoulder and a personal piece, the Gear cell shows each part and Total shows —. A note counts gear effects left out because their value isn't known yet. There are no separate mods-only or gear-only sums.
     - **Views:** two tabs in the panel header, **Hero screen** (first, and the default) and **Changes** (the table below). The choice is kept in the browser's local storage.
     - **Base values:** both views start from the hero's Divine values, or its Immortal values when the file has no Divine ones. A line above each view says which (`Base values` with the tier tag); for a file with both it is an Immortal / Divine switch, opening on Divine. The pick lasts while the hero stays open. The hero screen view repeats the tier next to the hero's name. Heroes with neither show a note instead.
     - **Hero screen:** the hero's base values with the build applied, laid out like the game's hero screen so they can be compared row by row: the weapon panel (weapon type, then the 6 groups with the game's row names, in the game's order) and, beside it, Health, Damage and Armor followed by the 7 Hero Parameters rows. Values use the game's format: `X1.00`, `7.0 S`, `25°`, `+15°` for the spread while moving, `-` for a value the weapon doesn't have. A changed value shows the base value small before it, coloured by whether the change helps; a change that can't be worked out shows the base value with a `?`. Hovering shows the calculation or the reason. Gear stats the hero screen has no row for are listed under "Not on the hero screen" as totals. It shows the base values even with nothing equipped. Power and the rating bars are not worked out. Heroes with neither show a note instead.
     - **Result column:** the last column of the Changes table applies the build to the hero's base values (see Base values above), by the rules in [Results](#results), as `base → result`. A stat that feeds more than one row shows one line per row: Armor % shows Armor and Armor Value, Weapon Damage % shows Damage and Damage per Shot. Hovering a result shows its calculation and the changes behind it. The column shows — with the reason on hover when the hero has no Divine or Immortal values, the hero screen has no row for the stat (regen, pickup times), the game shows `-` for it, or the stat has both fixed and percentage changes. Rating bars are not worked out.
     - **Coil costs:** a button in the panel header opens the Coil costs dialog:
       - The build's total Coils and mods to unlock.
       - The breakdown per category.
       - The price of one mod per tier.
       - The whole-weapon cost.
- **Type:**
  - **Narrow, uppercase font:** used only for titles and buttons.
  - **Plain font:** used for everything else, at normal weight and in normal case.
- **Screen sizes:**
  - Screens 860 px and wider show the overview and the picker side by side.
  - Narrower screens stack the picker below the overview.

### Running it locally
- **Start it:** `npm ci`, then `npm run dev`, and open http://localhost:5173. [development.md](development.md) has the setup, tests, checks and build.
- **Data:** the JSON files are bundled: `config.json`, `roster.json` and `gears.json` with the page, and each hero file as its own small chunk, loaded when the hero opens. The image indexes in `public/img/*/index.json` are fetched, and the page works without them.

### Later
- **Plain Divine values:** the Divine values in the data include the Power Charge. Taking it out, or recording the charge level in the data, would make Divine results base Divine values.
- **Bar values:** the game's 6 bar values, if the formula becomes known.

### Not modelled
Game rules the app leaves out:
- **Hero level:** a piece gives all its bonuses only when the hero's level is at least the gear's.
- **Owned rank:** in the game a piece always applies at the highest rank the player owns. The app lets you pick any rank.
- **Squad gear from teammates:** the game marks squad gear bonuses as not stackable, so the same bonus from two heroes should count only once. The app shows one hero's own gear.
- **Damage against armor:** the share of a hit that goes straight to Health is `AP × (100 − AR) / 100`, where AP is the weapon's Armor Penetration and AR the target's Armor Resistance. In the game this applies only to armor picked up in battle.

---

## Data

The data is in [`data/`](../data/): one file per hero, plus the shared configuration, the roster and the gear catalogue. [data.md](data.md) explains the files, their conventions and how to change them.

### Images
- **Mod glyphs:** `public/img/mods/sheet.webp` is one sprite sheet (about 90 KB) for every hero. The game has one set of glyphs per weapon type (assault rifle, chain gun, shotgun, SMG, sniper rifle and Lynx's bow), so the sheet holds those six sets, 4 rows each: Muzzles, Sights, Springs, Grips. The columns are a line or Mythic mod (`a`, `b`, `c`, `m1`, `m2`). The cells are 96 px squares, each a white glyph on a transparent background, centred.
- **One glyph per line:** a line's 4 tiers share a glyph in the game, so one cell serves all 4.
- **Index:** `public/img/mods/index.json` gives `sheet`, `cell`, `cols`, the `weapons` list (the sheet's weapon types in row order, 4 rows each) and `heroes`: the position in `weapons` of each hero's weapon type. A hero's cell is row `weapon * 4 + category`, column `a`/`b`/`c`/`m1`/`m2`. Twinkle uses the SMG set. A hero missing from `heroes` falls back to the builder's own category glyph.
- **Adding a hero:** add its slug to `heroes` with its weapon type. A new weapon type needs 20 more cells (4 rows) at the bottom of the sheet and an entry at the end of `weapons`.
- **Copyright:** stays with ZeptoLab, as the footer says.
- **Hero portraits:** `public/img/heroes/sheet.webp` is one sprite sheet, so the Hero Collection loads a single image (about 400 KB). The cells are 192 px squares with a transparent background, showing each hero's default skin with the face kept in the frame. `public/img/heroes/index.json` gives `cell`, `cols`, `rows` and `heroes`, the slugs in cell order (row by row, roster order). The cards show the portrait behind the name and faction labels; a hero without one keeps its big initial. Slugs follow the [hero glossary](glossary/heroes.md). To add a hero, cut a 192 px cell, append it to the sheet and the `heroes` list (or rebuild the sheet in roster order).
- **Preview images:** `public/img/previews/<hero>.png` is the hero's portrait at 256 px on the page's dark blue (`#0b1a4a`), for [link previews](#link-previews). They are separate files because chat apps can't cut a cell out of a sheet, and PNG because not every app reads WebP. Every hero with complete data needs one.
- **Gear images:** `public/img/gear/sheet.webp` is one sprite sheet (about 1.3 MB for 285 images), so the page loads a single image. The cells are 128 px squares with a transparent background, so the builder's rank colour shows behind them, filled row by row from the top left, 16 per row. The game's badges (check mark, hero portrait, set badge) are removed.
- **Gear index:** `public/img/gear/index.json` gives `sheet`, `cell`, `cols` and `rows`, then the cell number of each image (0 is the first cell): `common` (by piece id), `weaponrySets` and `personalSets` (by set id, then slot) and `squad` (by slot). Squad pieces look the same for every hero. A piece without an image shows its initials. To add an image, put it in a free cell (or add a row) and add its number to the index.

### Tier colours
The page uses the colour the game gives each tier. They are CSS variables on `:root` in `src/styles/tokens.css`, so a colour is changed in one place.

**Gear ranks** (`--r-<rank>`): the rank squares, the equipped tile's border and fill, and the rank banner.

| Rank | Colour | Rank | Colour |
|---|---|---|---|
| Common | `#7baaa7` | Celestial | `#0033d0` |
| Rare | `#6cdd38` | Stellar | `#7221ff` |
| Epic | `#1a98fc` | Immortal | `#79150e` |
| Legendary | `#ffc106` | Divine | `#ffdb56` |
| Mythic | `#e8700f` | Supreme | `#f6412d` |
| Ultimate | `#cd25eb` | | |

**Mod tiers** (`--t1` to `--t4` and `--tm`): the hex nodes in the mod trees. They use the same colours as the first five gear ranks.

| Tier | Colour | Same as |
|---|---|---|
| I | `#7baaa7` | Common |
| II | `#6cdd38` | Rare |
| III | `#1a98fc` | Epic |
| IV | `#ffc106` | Legendary |
| Mythic | `#e8700f` | Mythic |

Celestial and Immortal are dark, so they have the lowest contrast on the page's dark blue background.

### Mod positions
A mod's place in its hero file is its place in the tree. Every mod also has a stable id inside its category, which share links use:
- **Line mods:** `a`, `b` or `c` for the left, middle or right line, followed by the tier number 1–4. For example, `b4` is the middle line at tier IV.
- **Mythic mods:** `m1` (left) and `m2` (right).

---

## Results

How the combined panel applies a build to the hero's base values:

- **Percentages first, then fixed changes:** every percentage multiplies the base value, then every fixed change is added.
- **Each percentage multiplies on its own:** +13% and +9% on Health is × 1.13 × 1.09, not × 1.22. Mods and gear stack the same way.
- **A percentage on a modifier multiplies it:** × 0.50 with +8% is × 0.54, not × 0.58.
- **Weapon Damage %** changes the damage of one pellet. Damage per Shot is that rounded damage times the pellets.
- **Armor %** changes both Armor and Armor Value.
- **Movement Speed %** also changes the speed when aiming. Whether a fixed movement speed change does too is not known.
- **Rounding:** speeds drop their decimals. Everything else is rounded to the decimals the game shows: two for modifiers, one for times and fire rate, none elsewhere. A result can be 1 or 2 off the game in its last digit.

Power, the rating bars and gear stats without a row on the hero screen (such as regen and pickup times) are not worked out.

---

## Share URL

- **Format:** the Hero Collection is `/`.
  - **Build:** `/<hero-slug>[/<code>]`, for example `/lynx/1WeMmcDj`. An empty build has no code.
  - **Shared collection:** `/collection/<code>`, the builds of many heroes in one link.
- **Code:** the build packed into one number, written with `0-9`, `A-Z` and `a-z`. Upper and lower case matter. The hero slug may be in any case.
  - **Length:** likely choices take less room than unlikely ones: tier IV and Mythic mods, pieces of the same set, and ranks equal or next to the previous one. Empty slots at the end take none.

    | Build | One hero | All 37 heroes |
    |---|---|---|
    | Only mods | 3 | about 120 |
    | A full personal set, all Divine | 6 | about 190 |
    | Mixed pieces, ranks close together | 8 to 12 | about 270 to 350 |
    | Everything at random | 13 to 15 | about 480 |

  - **How:** [`pack.ts`](../src/lib/encoding/pack.ts) goes through the choices in a fixed order (the 4 mods, then piece and rank per gear slot) and gives each option a weight.
  - **Fixed for good:** the options, weights and orders can't change, or shared links open other builds. The codes have room for today's mods, 11 ranks, 5 common pieces per slot, and one class, personal and squad set per hero. `npm run validate:data` refuses gear beyond that, and a test keeps some fixed links.
  - **New heroes:** a collection stores its heroes in the order of `linkOrder` in `roster.json`. New heroes go at the end, so older links still open.
  - **Later formats:** a later format would start the code with a character these never contain, such as `.`, so links in this one can still be told apart.
- **Why the path:** a server never sees what comes after `#`, so chat apps couldn't show a preview of a build.
- **Reserved names:** `collection` is the shared collection, `compare` is kept for a later page, and `api`, `assets` and `img` are folders of the site, so no hero slug can be one of them. `npm run validate:data` checks this.
- **History:** opening a page adds a history entry. A change to the build replaces the URL without adding one.
- **Invalid links:**
  - An unknown hero, or one without complete data, opens the Hero Collection with a short notice. So does a collection code that isn't understood.
  - A build code that isn't understood opens the hero with an empty build and a short notice. A piece the hero can't wear leaves only its slot empty, with the same notice.
  - Extra `/` parts of a build link are ignored, with the same notice.

### Readable codes
Old links and saved builds write a build as readable mods and gear codes. The packed code stands for the same codes.

- **Old links:** links used to be `/#a/<hero-slug>[-<mods>[-<gear>]]`, for example `/#a/lynx-a4000000-c45000c4b000000000000000000`. `a` is the version of the codes. They still open the same build, and the URL is rewritten to the new format. Their preview is the general one. On `/`, a hash that doesn't start with `a/` opens the Hero Collection with a short notice.
- **Mods:** 8 characters, `<muzzles><sights><springs><grips>`.
  - Each category takes exactly 2 characters: a mod position id, or `00` when empty.
  - Example: `b4a400m1`
  - An invalid position leaves that category empty. A mods part that isn't 8 characters leaves all mods empty.
- **Gear:** 27 characters, one 3-character token per slot in the order head, body, arm, leg, rings, gadgets, injector, generator, exploder.
  - A token is `<piece code><rank>`, or `000` when the slot is empty.
  - **Piece code:** a type letter and an index, stored as `slugId` in `gears.json` (see the [data docs](data.md#share-link-codes)).
    - `c1` … `c5`: common pieces, one code per piece within each slot.
    - `w1`: the hero's class (weaponry) set.
    - `p1`: the hero's personal set.
    - `s1`: the hero's squad set.
    - The code is resolved among the pieces the hero can wear in that slot, so `p1` in the head slot is that hero's personal head piece.
  - **Rank:** one hex digit, `0` reserved for missing:

    | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `a` | `b` |
    |---|---|---|---|---|---|---|---|---|---|---|
    | Common | Rare | Epic | Legendary | Mythic | Supreme | Ultimate | Celestial | Stellar | Immortal | Divine |

  - Example: Tactical Optics (head, `c4`) at Mythic and Tactical Gloves (arm, `c4`) at Divine are `c45000c4b000000000000000000`. Arnie's squad injector at Divine is `000000000000000000s1b000000`.
  - An invalid token leaves its slot empty. A token is invalid when no piece the hero can wear in that slot has the code, or when the rank is `0` or above `b`. A gear part that isn't 27 characters leaves all gear empty.

### Link previews
Chat apps such as Discord show a card for a link. They read it from the page's `og:` tags and don't run its JavaScript.

- **Hero Collection:** a general card, with the tags written in `index.html` and `public/img/previews/armory.jpg` (1200×630).
- **Hero:** the hero's picture, with the name, class and faction as the title: `Twinkle - Scout · P.Y.R.O.`
- **Build:** the title says it is a build: `Twinkle build - Scout · P.Y.R.O.` The description counts the private gear by kind, without the kinds the build has none of: `Gear: 4 Personal · 2 Common`. A build with only mods gets `Weapon mods: 2/4`. Squad gear and codes the page wouldn't understand aren't counted, and a link with nothing else gets the hero's card.
- **Shared collection:** the general image, with the number of builds as the title and the heroes' names as the description: `Shared collection - 12 builds`
- **Build image:** a build's card shows its own large picture (1200×630): the hero, the private gear and the equipped mods. A second function draws it at `/img/builds/<hero>/<code>.png`, without the squad gear, so builds that differ only in squad gear share one image. Hero links, and builds with only squad gear, keep the hero's picture.
- **How:** on Vercel, `vercel.json` sends every path without a file to one function. It returns `index.html` with the tags of that hero, build or shared collection. A path that opens none of them gets the page as it is, with status 404.
- **Caching:** Vercel keeps each path's answer until the next deployment, for 30 days at most. Chat apps keep their own copy, so a changed preview can take a while to show.
