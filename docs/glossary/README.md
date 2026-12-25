# Bullet Echo — Glossary

Reference glossary for **Bullet Echo**, the top-down tactical team shooter for mobile from ZeptoLab ([bulletecho.game](https://bulletecho.game)). Later projects use it as the shared vocabulary and source of truth.

- **Researched:** 2026-12-12
- **Roster size:** 37 heroes · 5 classes · 4 factions

## Files

| File | Contents |
|---|---|
| [classes.md](classes.md) | One section per class: slug, role, weapon, armor, team talent, former name, heroes |
| [factions.md](factions.md) | The 4 factions, their lore, and their members, plus other in-lore organisations |
| [heroes.md](heroes.md) | All 37 heroes: class, faction, weapon, ability, talents, release season, lore |
| [game-terms.md](game-terms.md) | Modes and modifiers, resources, progression, gun mods, syndicates, passes, seasons, maps |
| [gears.md](gears.md) | Gear slots, gear kinds, sets, ranks, upgrade costs and how to get gear |
| [drones.md](drones.md) | Drone types, unlocking, upgrades, resources, and one section per drone |

## Data rules

- Every hero belongs to **exactly one faction**, one of the 4 in [factions.md](factions.md).
- Every hero has **exactly one class**, one of the 5 in [classes.md](classes.md).
- **Lore is optional.** Backstory, faction leaders and lore organisations are kept for context only. Later projects don't depend on them, so they don't need verifying.

## Naming conventions

- Each hero has a lowercase **slug** (e.g. `jackie`, `kwon`). Use it as a stable ID in code and data.
- Slugs are camelCase, e.g. `forceAndArms`.
- Class names follow the **current** in-game names (Scout, Trooper, Enforcer, Gunner, Sniper). Former names (Tank, Ambusher) appear only as a note in their class section.
- Faction names: `P.Y.R.O.`, `Renegades`, `Force & Arms`, `Skytech Megacorp`. Their slugs are `pyro`, `renegades`, `forceAndArms` and `skytech`.
