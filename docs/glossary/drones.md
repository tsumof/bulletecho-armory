# Drones

A **drone** is a combat companion that hovers next to a hero. It shoots with its own weapon and brings 4 modules (abilities). Each hero can have **one** linked drone. You link it from the drone menu, or with the "+" next to the hero on the main screen.

There are **6 drones**: Agent, Guard, Hitch, Medpro, Phantom, Zenith.

---

## Basics

### Types
Every drone has one of **4 types**, and a drone's type never changes:

| Type | Drones |
|---|---|
| **Civil** | Guard, Zenith |
| **Corporate** | Agent, Hitch |
| **Experimental** | Phantom |
| **Military** | Medpro |

### Behaviour in battle
- **Firing:** a drone fires only at enemies inside its attack radius. It can fire while standing still or while moving with the hero, and its attack cone can be rotated.
- **When the hero falls:** the drone stops and returns to its owner. It can revive its owner (and only its owner), but this takes longer than a teammate revive and the drone can't shoot while reviving.

### Weapon
- Each drone carries its own weapon. Drone weapons carry an **X** suffix, for example Machine Gun X or Sniper Rifle X.

### Modules
Every drone has **4 modules**, one per slot. The slots work the same way on every drone:

| Slot | Kind | How it triggers |
|---|---|---|
| 1 | **Main** (active) | The player activates it |
| 2 | **Protection** | Fires automatically when the hero falls |
| 3 | **Charged** | Charges over time, then triggers on the next shot or action |
| 4 | **Chance** (auxiliary) | May trigger after a hero action |

**Security Protocol** is the protection module shared by every drone. It shields the hero with a barrier that absorbs damage. When the hero is revived, it instantly restores part of their armor and health.

### Unlocking
- **Locked by default:** every drone starts locked.
- **Blueprints:** each drone has its own **Drone Blueprints**. They come from the **Drone Asset chest**, which is available from events, the Black Market and the store.
- **Crafting:** once you have enough blueprints, you craft the drone. Crafting uses up the blueprints.

### Upgrading
- **Levels:** each drone has **20 levels**. Leveling up improves the drone's stats, unlocks new modules and unlocks new module levels.
- **Level cost:** levels are paid with **Cubes** and blueprints.
- **Module levels:** raised with **Plugins**.
- **No Syndicate needed:** you don't have to be in a Syndicate to build or upgrade drones.

### Overclock
A temporary boost to a drone's damage and health that lasts for a set number of battles.
- **Who can start one:** only Syndicate members. If you leave the Syndicate, a running Overclock keeps going, but you can't start a new one.
- **Where to see it:** the number of battles left is shown on the main screen, next to the hero.
- **Cost:** paid with **Overclock Wrenches**.
- **Syndicate level:** a higher Syndicate level makes Overclock stronger.

---

## Resources

| Resource | Used for | Source |
|---|---|---|
| **Cubes** | Drone levels. Cubes are "spare parts and enhanced components". | Store specials |
| **Drone Blueprints** | Crafting and leveling a specific drone | Drone Asset chest |
| **Overclock Wrenches** | Starting an Overclock | Syndicate Workout rewards; top weekly or monthly Syndicate placement |
| **Plugins** | Module levels | Store specials |

---

## Drones

### Agent
- **Slug:** `agent`
- **Type:** Corporate. It was the first Corporate drone.
- **Weapon:** modernised Sniper Rifle X
- **Modules:**
  1. **Observer** (main): the drone stops and watches 360° around itself. If it takes no damage and no enemies are in range, it turns invisible after a few seconds. Turning Observer off early releases a charge that slows nearby enemies for a few seconds.
  2. **Security Protocol** (protection)
  3. **Trauma Impact** (charged): the next shot applies **Traumatic Effect** for a few seconds. The target takes damage while it moves, and more the farther it moves. Any healing ability removes the effect.
  4. **Emergency Charge** (chance): after an active or healing ability is used, there is a chance its charge comes back and its cooldown resets.

### Guard
- **Slug:** `guard`
- **Type:** Civil
- **Weapon:** Machine Gun X. In October 2026 its damage rose from 40 to 52.
- **Modules:**
  1. **Core Meltdown** (main): the drone stops and starts a 6-second self-destruct. It then explodes through obstacles and damages everyone nearby, allies included. Destroying the drone within those 6 seconds stops the explosion.
     - October 2026 changes: minimum radius 200 → 250, enemy slow -40% → -50%, charge time 4s → 3s, armor damage 200% → 250%.
  2. **Security Protocol** (protection)
  3. **Shock Net** (charged): the next hit releases an electric blast that chains between enemies within a radius. Damage grows with each target hit, up to 5 targets.
     - October 2026 changes: activation 20s → 16s, chain radius 150 → 180.
  4. **Ammunition Synthesizer** (chance): each shot has a chance to return the bullet to the magazine.

### Hitch
- **Slug:** `hitch`
- **Type:** Corporate
- **Added:** November 2026 (version 8.2)
- **Weapon:** Submachine Gun X
- **Modules:**
  1. **Recall** (main):
     - Hitch drops to the ground and scans the area, and after a few seconds a zone forms around it.
     - Activating Recall again inside the zone teleports the hero to Hitch and gives a short speed boost. The hero is invulnerable during the teleport and can't shoot for 0.5s.
     - If the hero is knocked out inside the zone, their body is teleported to Hitch.
     - Recall can't be used while the hero is being displaced, while flying with a jetpack, or while underground (Molly).
  2. **Security Protocol** (protection)
  3. **Short Circuit** (charged): the next hit disables the target's active ability and widens its weapon spread.
  4. **Armory** (passive):
     - Picked-up weapon upgrades have a chance to be upgraded further.
     - Adds a 4th upgrade level.
     - Every crate opened contains at least one booster upgrade.

### Medpro
- **Slug:** `medpro`
- **Type:** Military
- **Weapon:** Assault Rifle X
- **Modules:**
  1. **Medical Station** (main): the drone stops and becomes a medical post. Allies inside its radius regenerate health every second, and activating it restores at least 40 HP to nearby allies. It stops if the drone is destroyed.
  2. **Security Protocol** (protection)
  3. **Suppressive Toxin** (charged): the next hit poisons the target, draining health every second. The poison can't kill, and any healing ability removes it. In October 2026 its DPS went from 210 to 168 and its duration from 10s to 8s.
  4. **Adrenaline Burst** (chance): when the hero revives a teammate, there is a chance the teammate gets **Adrenaline Surge** (more damage and speed for a while) and **Regeneration** (health and armor restored over time).

### Phantom
- **Slug:** `phantom`
- **Type:** Experimental (a stealth drone)
- **Weapon:** Shotgun
- **Modules:**
  1. **Shadow** (main): the drone stops and creates an invisibility dome. Allies inside get longer firing range. A hero inside loses invisibility for a short time if they take damage or an enemy spots them directly. In Sabotage, the dome does not hide the bomb's location.
  2. **Security Protocol** (protection)
  3. **Vulnerability Scanner** (charged): the next main-weapon shot applies **Vulnerability** for a few seconds, so the target takes more damage from every source.
  4. **Marauder** (chance): a chance to pick up battle upgrades and items instantly. Ammo pickups are doubled.

### Zenith
- **Slug:** `zenith`
- **Type:** Civil
- **Weapon:** Sniper Rifle X
- **Modules:**
  1. **Revive Station** (main): the drone stops and deploys. It delays the death of downed allies and revives them one at a time, to at least 11% health. It runs low on power faster than Guard's ability and needs to recharge. Reviving stops if the drone is destroyed.
  2. **Security Protocol** (protection)
  3. **Percussive Wave** (charged): the next hit releases a wave that slows enemies within a radius for a while.
  4. **Critical Impact** (chance): each hit has a chance to be a critical hit that deals multiplied damage.

---

## Related

- **Drone Rush:** a Rush event focused on drones.
- **Syndicates:** needed to start an Overclock. See [game-terms.md](game-terms.md#social).
