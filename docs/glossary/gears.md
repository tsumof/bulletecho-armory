# Gear

**Gear** is equipment that raises a hero's stats and adds bonus effects. It is managed in the **Gear** tab of the hero screen, which sits between the Abilities and Weapon tabs. Gear drops from chests. Gear is not the same as **in-match upgrades** (Scope, Suppressor and so on), which are picked up from crates during a battle and last only for that match.

---

## Gear slots

The Gear tab has **9 slots** in two groups.

### Private Gear (6 slots)
Private gear boosts only the hero wearing it.

| Slot | Slug |
|---|---|
| **Head** | `head` |
| **Body** | `body` |
| **Arm** | `arm` |
| **Leg** | `leg` |
| **Rings** | `rings` |
| **Gadgets** | `gadgets` |

Each Private Gear slot can hold one of:
- one of **5 common pieces**, usable by any class
- **1 weaponry piece**, from the weaponry gear set of the hero's [class](classes.md)

### Squad Gear (3 slots)
Squad gear boosts the wearer **and allies within a range of 400**, for example more Health for the whole squad.

| Slot | Slug | Boosts |
|---|---|---|
| **Injector** | `injector` | Health (%) and Armor Resistance (flat) |
| **Generator** | `generator` | Armor (%) and Armor Resistance (flat) |
| **Exploder** | `exploder` | Weapon Damage (%) |

---

## Gear kinds

### Personal gear
- **What it is:** a set made for one specific hero that strengthens that hero's own abilities.
  - Dragoon's set adds bonus Blink damage.
  - Arnie's set adds bonus Blink distance.
- **Who can use it:** only that hero.

### Weaponry gear
- **What it is:** the class gear, as the game calls it. The Gears Chest variant has the same name.
- **Who can use it:** heroes of one [class](classes.md).
- **How many pieces:** each class has its own set of 6, one for each Private Gear slot.

### Common gear
- **Who can use it:** any hero, of any class.
- **How many pieces:** 5 per Private Gear slot.

### Squad gear
- **What it is:** a set of 3 pieces made for one specific hero, for example Arnie's Rapture in Battle Set.
- **Who can use it:** only that hero.
- **Where it goes:** the 3 Squad Gear slots.
- **Ranks:** same 11 ranks as other gear, upgraded the same way (copies + Nuts). Drops from the same Gears Chest.
- **What it does:** its effect covers the wearer and allies within a range of 400.
- **Bonus size:**
  - Health, Armor and Weapon Damage: +1% at Common, rising by 1% with each rank-up, up to +11% at Divine. The recordings show the same steps for every class.
  - Armor Resistance: a flat value that depends on the hero's class. Enforcers get +3 at Common, rising by 1 every second rank, up to +8 at Divine (3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8). Gunners get +5 at Common, up to +10 at Divine, in the same steps (5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10). Other classes seen so far: Scout and Sniper +1 at Common and Rare, +2 at Epic; Trooper +2 at Rare, +3 at Epic.
- **Full set:** wearing all 3 squad pieces boosts the hero's second passive ability.

### Sharing
The same gear piece can be equipped on several heroes at once. Personal gear and squad gear are the exceptions: each belongs to one hero.

---

## Gear sets

Wearing several pieces from the same set unlocks extra effects:

| Pieces equipped | Extra effects |
|---|---|
| 2 | 1 |
| 4 | 2 |
| 6 | 4 |

Each set has its own effects. Tap the "i" button on a set in the game to see them.

---

## Common gear pieces

Each common piece raises one stat. Ranges run from Common to Divine.

### Head

#### Combat Headband
- **Slug:** `combatHeadband`
- **Effect:** aimed fire range, +10 → +26.

#### Protective Glasses
- **Slug:** `protectiveGlasses`
- **Effect:** vision range, +30 → +67.

#### Commander's Beret
- **Slug:** `commandersBeret`
- **Effect:** running loudness, −5% → −27%.

#### Tactical Optics
- **Slug:** `tacticalOptics`
- **Effect:** weapon spread when firing without aiming, −5% → −27%.

#### Special Forces Optics
- **Slug:** `specialForcesOptics`
- **Effect:** aiming time, −10% → −26%.

### Body

#### Healing Implant
- **Slug:** `healingImplant`
- **Effect:** health regenerated per second, +2 → +19.

#### Infantry Vest
- **Slug:** `infantryVest`
- **Effect:** maximum health, +3% → +14%.

#### Regular Body Armor
- **Slug:** `regularBodyArmour`
- **Effect:** maximum armor, +3% → +14%.

#### Reflex Implant
- **Slug:** `reflexImplant`
- **Effect:** weapon recoil, −5% → −39%.

#### Body Armor Implant
- **Slug:** `bodyArmourImplant`
- **Effect:** armor regenerated per second, +2 → +19.

### Arm

#### Spiked Shoulder
- **Slug:** `spikedShoulder`
- **Effect:** armor penetration, +2% → +18%.

#### Regular Shoulder Pad
- **Slug:** `regularShoulderPad`
- **Effect:** damage against armor, +2% → +14%.

#### Special Forces Gloves
- **Slug:** `specialForcesGloves`
- **Effect:** ammo pickup time, −5% → −39%.

#### Tactical Gloves
- **Slug:** `tacticalGloves`
- **Effect:** reload time, −5% → −39%. On Lynx it also cuts weapon mode switching time by the same amount.

#### Technical Shoulder
- **Slug:** `technicalShoulder`
- **Effect:** upgrade pickup time, −5% → −39%.

### Leg

#### Regular Boots
- **Slug:** `regularBoots`
- **Effect:** weapon spread while moving, −5% → −27%.

#### Runner's Boots
- **Slug:** `runnersBoots`
- **Effect:** movement speed, +2% → +14%.

#### Tactical Knee Pads
- **Slug:** `tacticalKneePads`
- **Effect:** aimed fire spread, −5% → −27%.

#### Tech Knee Pads
- **Slug:** `techKneePads`
- **Effect:** fire rate, +2% → +14%.

#### Precision Implant
- **Slug:** `precisionImplant`
- **Effect:** how fast the hero can move without leaving the aimed stance, +4% → +32%. Turning quickly still breaks the aim.

### Rings

#### Thug Knuckle
- **Slug:** `thugKnuckle`
- **Effect:** damage against health, +1% → +11%.

#### Energy Coils
- **Slug:** `energyCoil`
- **Effect:** armor regenerated per second, +2 → +12.

#### Personal ID Ring
- **Slug:** `personalIdRing`
- **Effect:** health regenerated per second, +2 → +12.

#### Wedding Ring
- **Slug:** `weddingRing`
- **Effect:** damage against armor, +1% → +11%.

#### Lock Amulet
- **Slug:** `lockAmulet`
- **Effect:** ammo pickup time, −9% → −19%.

### Gadgets

#### Scan Flashlight
- **Slug:** `scanFlashlight`
- **Effect:** maximum health, +1% → +11%.

#### Exploder
- **Slug:** `exploderGadget`
- **Effect:** aimed fire range, +7 → +17.
- **Note:** not the same as the Exploder squad gear slot.

#### Spy Sphere
- **Slug:** `spySphere`
- **Effect:** maximum armor, +1% → +11%.

#### Gas Grenade
- **Slug:** `gasGrenade`
- **Effect:** armor penetration, +1% → +11%.

#### Echo Radar
- **Slug:** `echoRadar`
- **Effect:** vision range, +15 → +51 (15, 20, 25, 30, 35, 40, 45, 47, 49, 50, 51).

---

## Weaponry sets

Each class has one set of 6 pieces, one per Private Gear slot.

Set bonuses add up: wearing 6 pieces gives the 2-piece, 4-piece and 6-piece bonuses together. The game shows one value per bonus, not one per gear rank.

### Skeleton Set
- **Slug:** `skeleton`
- **Class:** Scout
- **Bonuses:**
  - **2 pieces:** +5% weapon fire rate
  - **4 pieces:** adds +10 aimed fire range
  - **6 pieces:** adds −11% bullet spread without aiming, −15% crate opening time
- **Pieces** (6 of 6 known, Common to Divine):
  - **E.Y.E. Part** (`eyePart`), Head: −5% to −37% recoil, +2% to +12% movement speed
  - **H.E.A.R.T. Part** (`heartPart`), Body: +3 to +17 health per second, +2% to +10% damage against health
  - **A.R.M. Part** (`armPart`), Arm: +1 to +7 magazine size, −5% to −38% pickup time for upgrades
  - **L.E.G. Part** (`legPart`), Leg: +3% to +12% maximum health, −5% to −26% running loudness
  - **R.I.N.G. Part** (`ringPart`), Rings: −5% to −27% fire spread while moving
  - **P.A.D. Part** (`padPart`), Gadgets: −5% to −27% aiming time

### Bionic Y Set
- **Slug:** `bionicY`
- **Class:** Trooper
- **Bonuses:**
  - **2 pieces:** +2 weapon armor penetration
  - **4 pieces:** adds +3 weapon magazine size
  - **6 pieces:** adds −11% running loudness, −15% crate opening time
- **Pieces** (all 6, Common to Divine; values verified against the Flynt gear recording; names from the wiki's [Bionic Y Set](https://bullet-echo.fandom.com/wiki/Bionic_Y_Set) page):
  - **Bio Node E.Y.E.** (`bioNodeEye`), Head: −5% to −26% spread without aiming, +4% to +19% movement speed when aiming
  - **Bio Node H.E.A.R.T.** (`bioNodeHeart`), Body: +2 to +11 piercing power, +2 to +10 armor penetration
  - **Bio Node A.R.M.** (`bioNodeArm`), Arm: −5% to −26% reloading time, −5% to −37% pickup time for upgrades
  - **Bio Node L.E.G.** (`bioNodeLeg`), Leg: −5% to −26% aiming time, −5% to −26% spread while moving
  - **Bio Node R.I.N.G.** (`bioNodeRing`), Rings: +3 to +19 armor per second
  - **Bio Node R.A.D.** (`bioNodeRad`), Gadgets: −5% to −27% aimed fire spread

### White Marble Set
- **Slug:** `whiteMarble`
- **Class:** Enforcer
- **Bonuses:**
  - **2 pieces:** +5% weapon damage against enemy armor
  - **4 pieces:** adds −10% weapon reloading time
  - **6 pieces:** adds +10 health per second, −15% crate opening time
- **Pieces** (all 6, from the recordings):
  - **White Index E.Y.E.** (`whiteIndexEye`), Head: +10 to +24 aimed fire range, +30 to +64 vision range (Common to Divine)
  - **White Index H.E.A.R.T.** (`whiteIndexHeart`), Body: +3% to +11% weapon damage against enemy armor, +3% to +14% maximum armor (Common to Divine)
  - **White Index A.R.M.** (`whiteIndexArm`), Arm: −5% to −25% aimed fire spread, −5% to −26% weapon reloading time (Common to Divine)
  - **White Index L.E.G.** (`whiteIndexLeg`), Leg: +3% to +11% weapon fire rate, +2% to +12% movement speed (Common to Divine)
  - **White Index C.O.L.L.A.R.** (`whiteIndexCollar`), Rings: +2% to +12% weapon damage against enemy health (Common to Divine)
  - **White Index S.C.O.P.E.** (`whiteIndexScope`), Gadgets: −5% to −39% ammo pickup time for a primary weapon (Common to Divine)

### Heavy Borg Set
- **Slug:** `heavyBorg`
- **Class:** Gunner
- **Bonuses:**
  - **2 pieces:** +2 weapon piercing power
  - **4 pieces:** adds +3% maximum armor
  - **6 pieces:** adds +5% weapon damage against enemy armor, −15% crate opening time
- **Pieces** (all 6, from the recordings):
  - **E.Y.E. Heavy Port** (`eyeHeavyPort`), Head: +30 to +63 vision range, −5% to −25% running loudness (Common to Divine)
  - **H.E.A.R.T. Heavy Port** (`heartHeavyPort`), Body: +2 to +10 armor penetration, −5% to −38% pickup time for upgrades (Common to Divine)
  - **A.R.M. Heavy Port** (`armHeavyPort`), Arm: −5% to −26% spread without aiming, −5% to −38% ammo pickup time (Common to Divine)
  - **L.E.G. Heavy Port** (`legHeavyPort`), Leg: −5% to −38% recoil, −5% to −25% spread while moving (Common to Divine)
  - **C.O.L.L.A.R. Heavy Port** (`collarHeavyPort`), Rings: +4% to +20% movement speed when aiming (Common to Divine)
  - **S.C.O.P.E. Heavy Port** (`scopeHeavyPort`), Gadgets: +3 to +19 armor per second (Common to Divine)

### Dark Predator Set
- **Slug:** `darkPredator`
- **Class:** Sniper
- **Bonuses:**
  - **2 pieces:** +5% weapon damage against enemy health
  - **4 pieces:** adds +10 aimed fire range
  - **6 pieces:** adds −10% weapon reloading time, −10% primary weapon mode switching time (Lynx only), −15% crate opening time
- **Pieces** (all 6, from the recordings):
  - **E.Y.E. Dark Implant** (`eyeDarkImplant`), Head: +30 to +63 vision range, +3% to +11% weapon damage against enemy armor (Common to Divine)
  - **H.E.A.R.T. Dark Implant** (`heartDarkImplant`), Body: +3 to +17 armor per second, +3% to +12% maximum armor (Common to Divine)
  - **A.R.M. Dark Implant** (`armDarkImplant`), Arm: +10 to +25 aimed fire range, +1 to +7 weapon magazine size (Common to Divine)
  - **L.E.G. Dark Implant** (`legDarkImplant`), Leg: +2 to +10 weapon piercing power, −5% to −25% aimed fire spread (Common to Divine)
  - **R.I.N.G. Dark Implant** (`ringDarkImplant`), Rings: −5% to −39% pickup time for upgrades (Common to Divine)
  - **R.A.D. Dark Implant** (`radDarkImplant`), Gadgets: +3 to +19 health per second (Common to Divine)

---

## Personal sets

Bonuses add up in the same way as weaponry sets. Every personal set has the same shape: 2 effects at 2 pieces, 3 more at 4 pieces (one is always −40% crate opening time), and 2 more at 6 pieces.

### Scout

#### Alice Music Set
- **Slug:** `aliceMusic`
- **Hero:** Alice (`alice`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; +9% to hero's weapon damage
  - **4 pieces:** adds -40% to crate opening time; +20% to the duration of the negative effects of Portal Gun ability when making portal tunnels; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +5 to hero's weapon magazine size; +20% to the radius of energy burst of Portal Gun ability when making portal tunnels
- **Pieces** (6 of 6 known, Common to Divine):
  - **Alice Sparkling Glasses** (`aliceSparklingGlasses`), Head: +3 to +10 armor penetration, +6% to +13% maximum health
  - **Alice Sparkling Pendant** (`aliceSparklingPendant`), Body: +3% to +10% damage against health, +6% to +13% maximum armor
  - **Alice Sparkling Gloves** (`aliceSparklingGloves`), Arm: +3% to +10% damage against armor, −25% to −38% pickup time for upgrades
  - **Alice Sparkling Sneakers** (`aliceSparklingSneakers`), Leg: +6% to +13% movement speed, −24% to −38% ammo pickup time for a primary weapon
  - **Alice Sparkling Toy** (`aliceSparklingToy`), Rings: −14% to −27% bullet spread without aiming, +53 to +66 vision range
  - **Alice Sparkling Darts** (`aliceSparklingDarts`), Gadgets: −17% to −26% reloading time, −14% to −27% aimed fire spread
  - The Toy and Darts slots are inferred from the hero gear grid, not shown in the piece header.

#### Angel Nephilim Set
- **Slug:** `angelNephilim`
- **Hero:** Angel (`angel`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +2 to shield's durability of the Shield ability; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +5 to hero's weapon magazine size; +1 to the duration of the Shield ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Angel Nephilim Eye** (`angelNephilimEye`), Head: +53 to +66 vision range, +6% to +13% movement speed
  - **Angel Nephilim Heart** (`angelNephilimHeart`), Body: +4% to +11% damage against health, −25% to −38% ammo pickup time for a primary weapon
  - **Angel Nephilim Gloves** (`angelNephilimGloves`), Arm: +6% to +13% maximum health, +10 to +19 armor per second
  - **Angel Nephilim Legs** (`angelNephilimLegs`), Leg: −14% to −27% bullet spread without aiming, +10 to +19 health per second
  - **Angel Nephilim Ring** (`angelNephilimRing`), Rings: −14% to −27% fire spread while moving, +5% to +12% damage against armor
  - **Angel Nephilim Sphere** (`angelNephilimSphere`), Gadgets: +6% to +13% maximum armor, −17% to −26% running loudness

#### Bonnie's Toxic Set
- **Slug:** `bonnieToxic`
- **Hero:** Bonnie (`bonnie`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; +20 health per second to the hero
  - **4 pieces:** adds -40% to crate opening time; +20% to the health of summoned hounds; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds -25% to hero's weapon recoil; +30 to the radius of the hounds' toxic spit zone
- **Pieces** (6 of 6 known, Common to Divine):
  - **Bonnie's Toxic Pin** (`bonnieToxicPin`), Head: +6% to +13% movement speed, +5% to +12% damage against armor
  - **Bonnie's Toxic Heart** (`bonnieToxicHeart`), Body: +5% to +12% damage against health, +6% to +13% maximum health
  - **Bonnie's Toxic Claws** (`bonnieToxicClaws`), Arm: +3 to +10 armor penetration, +53 to +66 vision range
  - **Bonnie's Toxic Boots** (`bonnieToxicBoots`), Leg: +2 to +7 magazine size, +6% to +13% fire rate
  - **Bonnie's Toxic Orb** (`bonnieToxicOrb`), Rings: +10 to +19 armor per second, +17 to +26 aimed fire range
  - **Bonnie's Toxic Injectors** (`bonnieToxicInjectors`), Gadgets: +17 to +26 firing range, +6% to +13% maximum armor

#### Freddie Psycho Set
- **Slug:** `freddiePsycho`
- **Hero:** Freddie (`freddie`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +30 to the explosion radius of the Grenade ability; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +9% to hero's weapon fire rate; +20% to the maximum damage dealt with the Grenade ability
- **Pieces** (6 of 6 known):
  - **Freddie Psycho Mask** (`freddiePsychoMask`), Head: +5% to +12% damage against armor, −25% to −38% recoil (Common to Divine)
  - **Freddie Psycho Bandolier** (`freddiePsychoBandolier`), Body: +4% to +11% damage against health, +10 to +19 armor per second (Common to Divine)
  - **Freddie Psycho Knuckles** (`freddiePsychoKnuckles`), Arm: −14% to −27% spread without aiming, +3 to +10 armor penetration (Common to Divine)
  - **Freddie Psycho Boots** (`freddiePsychoBoots`), Leg: +6% to +13% movement speed, +53 to +66 vision range (Common to Divine)
  - **Freddie Psycho Ring** (`freddiePsychoRing`), Rings: +17 to +26 firing range, +17 to +26 aimed fire range (Common to Divine)
  - **Freddie Psycho Grenade** (`freddiePsychoGrenade`), Gadgets: −14% to −27% spread while moving, +6% to +13% maximum health (Common to Divine)

#### Ghost Fancy Set
- **Slug:** `ghostFancy`
- **Hero:** Ghost (`ghost`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; -18% to weapon bullet spread without aiming
  - **4 pieces:** adds -40% to crate opening time; +10% to hero's movement speed after using the Invisibility ability; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +10 to weapon armor penetration; +5% to weapon damage after using the Invisibility ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Ghost Fancy Eye** (`ghostFancyEye`), Head: +5% to +12% fire rate, −25% to −38% recoil
  - **Ghost Fancy Heart** (`ghostFancyHeart`), Body: +6% to +13% maximum armor, +4% to +11% damage against health
  - **Ghost Fancy Knuckles** (`ghostFancyKnuckles`), Arm: +5% to +12% damage against armor, +53 to +66 vision range
  - **Ghost Fancy Sneakers** (`ghostFancySneakers`), Leg: +6% to +13% movement speed, −17% to −26% running loudness
  - **Ghost Fancy Necklace** (`ghostFancyNecklace`), Rings: −14% to −27% fire spread while moving, +3% to +10% maximum health
  - **Ghost Fancy Dynamo** (`ghostFancyDynamo`), Gadgets: −17% to −26% reloading time, −14% to −27% aimed fire spread

#### Raven Quarantine Set
- **Slug:** `ravenQuarantine`
- **Hero:** Raven (`raven`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; -18% to weapon bullet spread without aiming
  - **4 pieces:** adds -40% to crate opening time; +2 to the duration of the Scan ability; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +5 to hero's weapon magazine size; +7% to weapon damage against revealed heroes when using the Scan ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Raven Quarantine Mask** (`ravenQuarantineMask`), Head: −17% to −26% reloading time, +6% to +13% movement speed
  - **Raven Quarantine Heart** (`ravenQuarantineHeart`), Body: +4% to +11% damage against health, −17% to −26% running loudness
  - **Raven Quarantine Gloves** (`ravenQuarantineGloves`), Arm: +17 to +26 aimed fire range, +5% to +12% damage against armor
  - **Raven Quarantine Boots** (`ravenQuarantineBoots`), Leg: −14% to −27% fire spread while moving, +53 to +66 vision range
  - **Raven Quarantine Necklace** (`ravenQuarantineNecklace`), Rings: +6% to +13% maximum health, +10 to +19 health per second
  - **Raven Quarantine Radar** (`ravenQuarantineRadar`), Gadgets: +3 to +10 armor penetration, +11% to +20% movement speed when aiming

#### Twinkle Chaotic Set
- **Slug:** `twinkleChaotic`
- **Hero:** Twinkle (`twinkle`)
- **Bonuses:**
  - **2 pieces:** +5% to hero's movement speed after activating the Stim ability; +9% to hero's weapon fire rate
  - **4 pieces:** adds -40% to crate opening time; +100 to the damage of the Force Bomb ability; +7 to health regen per second when the Stim ability is activated
  - **6 pieces:** adds +9% to hero's weapon damage; +0.1 sec. to the stun time of the Force Bomb ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Twinkle Chaotic Bow** (`twinkleChaoticBow`), Head: +6% to +13% movement speed, +53 to +66 vision range
  - **Twinkle Chaotic Choker** (`twinkleChaoticChoker`), Body: +5% to +12% damage against health, −17% to −26% primary weapon manual cooling time
  - **Twinkle Chaotic Bracelet** (`twinkleChaoticBracelet`), Arm: +3 to +10 armor penetration, +10 to +19 health per second
  - **Twinkle Chaotic Boots** (`twinkleChaoticBoots`), Leg: +17 to +26 weapon firing range, +10 to +19 armor per second
  - **Twinkle Chaotic Lipstick** (`twinkleChaoticLipstick`), Rings: +6% to +13% maximum armor, +6% to +13% maximum health
  - **Twinkle Chaotic Bomb** (`twinkleChaoticBomb`), Gadgets: +5% to +12% damage against armor, −14% to −27% fire spread while moving

### Trooper

#### Doc Survivor Set
- **Slug:** `docSurvivor`
- **Hero:** Doc (`doc`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; +9% to hero's weapon fire rate
  - **4 pieces:** adds -40% to crate opening time; +50 to the explosion radius of the Rocket ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +9% to weapon damage against enemy health; +10% to the maximum damage for the Rocket ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Doc Survivor Mask** (`docSurvivorMask`), Head: −14% to −27% bullet spread without aiming, +53 to +66 vision range
  - **Doc Survivor Belt** (`docSurvivorBelt`), Body: +10 to +19 health per second, −25% to −38% weapon recoil
  - **Doc Survivor Gloves** (`docSurvivorGloves`), Arm: +5% to +12% damage against armor, +17 to +26 aimed fire range
  - **Doc Survivor Boots** (`docSurvivorBoots`), Leg: +6% to +13% movement speed, −17% to −26% running loudness
  - **Doc Survivor Necklace** (`docSurvivorNecklace`), Rings: +6% to +13% max health, +11% to +20% movement speed when aiming
  - **Doc Survivor Rocket** (`docSurvivorRocket`), Gadgets: +3 to +10 armor penetration, −25% to −38% pickup time for upgrades

#### Flynt's Blazing Set
- **Slug:** `flyntBlazing`
- **Hero:** Flynt (`flynt`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; +20 to weapon firing range
  - **4 pieces:** adds -40% to crate opening time; +10 to the ignition zone expansion radius per second for the Blazing Wings ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +10 to hero's weapon magazine size; +200 to the barrier gained after using the Blazing Wings ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Flynt's Blazing Antennae** (`flyntBlazingAntennae`), Head: +10 to +19 armor per second, +53 to +66 vision range
  - **Flynt's Blazing Bandana** (`flyntBlazingBandana`), Body: +4 to +11 armor penetration, +6% to +13% max health
  - **Flynt's Blazing Gloves** (`flyntBlazingGloves`), Arm: −17% to −26% running loudness, +6% to +12% damage against armor
  - **Flynt's Blazing Boots** (`flyntBlazingBoots`), Leg: +6% to +12% movement speed, +10 to +19 health per second
  - **Flynt's Blazing Charm** (`flyntBlazingCharm`), Rings: −17% to −26% reloading time, +4% to +11% damage against health
  - **Flynt's Blazing Engine** (`flyntBlazingEngine`), Gadgets: +6% to +13% max armor, +6% to +13% fire rate

#### Graviel's G-Force Set
- **Slug:** `gravielGForce`
- **Hero:** Graviel (`graviel`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; +10% to hero's maximum armor
  - **4 pieces:** adds -40% to crate opening time; +1 to the duration of the gravity zone; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +21 to hero's aimed fire range; +10% to the damage taken by enemies inside the gravity zone
- **Pieces** (6 of 6 known, Common to Divine):
  - **Graviel's G-Force Visor** (`gravielGForceVisor`), Head: +10 to +19 health per second, +53 to +66 vision range
  - **Graviel's G-Force Armor** (`gravielGForceArmor`), Body: +4 to +11 piercing power, +6% to +13% max health
  - **Graviel's G-Force Gloves** (`gravielGForceGloves`), Arm: +10 to +19 armor per second, +4 to +11 armor penetration
  - **Graviel's G-Force Boots** (`gravielGForceBoots`), Leg: +6% to +12% movement speed, −17% to −26% reloading time
  - **Graviel's G-Force Band** (`gravielGForceBand`), Rings: +6% to +12% damage against armor, +4% to +11% damage against health
  - **Graviel's G-Force Grenade** (`gravielGForceGrenade`), Gadgets: −25% to −38% recoil, −17% to −26% running loudness

#### Levi Woodland Set
- **Slug:** `leviWoodland`
- **Hero:** Levi (`levi`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +1 to the duration of the Thermal Vision ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds -29% to hero's weapon recoil; +2 to weapon piercing power when the Thermal Vision ability is activated
- **Pieces** (6 of 6 known, Common to Divine):
  - **Levi Woodland Patch** (`leviWoodlandPatch`), Head: −14% to −27% fire spread while moving, +17 to +26 aimed fire range
  - **Levi Woodland Belt** (`leviWoodlandBelt`), Body: +6% to +13% max armor, +4 to +11 piercing power
  - **Levi Woodland Whip** (`leviWoodlandWhip`), Arm: −14% to −27% aiming time, +3 to +10 armor penetration
  - **Levi Woodland Boots** (`leviWoodlandBoots`), Leg: −14% to −27% aimed fire spread, +6% to +13% fire rate
  - **Levi Woodland Cat Tag** (`leviWoodlandCatTag`), Rings: +10 to +19 armor per second, +53 to +66 vision range
  - **Levi Woodland Radio** (`leviWoodlandRadio`), Gadgets: +6% to +13% max health, −17% to −26% running loudness

#### Satoshi Cyber Set
- **Slug:** `satoshiCyber`
- **Hero:** Satoshi (`satoshi`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; -18% to weapon aimed fire spread
  - **4 pieces:** adds -40% to crate opening time; +1 to the duration of the Force Field ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +21 to hero's aimed fire range; +5 to the durability of the wall of energy of the Force Field ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Satoshi Cyber Eye** (`satoshiCyberEye`), Head: +6% to +13% max armor, −17% to −26% reloading time
  - **Satoshi Cyber Shoulder Pad** (`satoshiCyberShoulderPad`), Body: +3 to +10 armor penetration, +11% to +20% movement speed when aiming
  - **Satoshi Cyber Hands** (`satoshiCyberHands`), Arm: +6% to +13% max health, −25% to −38% pickup time for upgrades
  - **Satoshi Cyber Legs** (`satoshiCyberLegs`), Leg: −25% to −38% recoil, +6% to +13% movement speed
  - **Satoshi Cyber Ring** (`satoshiCyberRing`), Rings: −14% to −27% fire spread while moving, +53 to +66 vision range
  - **Satoshi Cyber Orb** (`satoshiCyberOrb`), Gadgets: +5% to +12% damage against armor, −17% to −26% running loudness

#### Stalker Anarch Set
- **Slug:** `stalkerAnarch`
- **Hero:** Stalker (`stalker`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; +10% to hero's movement speed
  - **4 pieces:** adds -40% to crate opening time; +7% to weapon damage after using the Invisibility ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +9% to weapon damage against enemy armor; +1 to the duration of the Invisibility ability
- **Pieces:** each gives two effects. Values shown are for Common rank.
  - **Stalker Punk Beanie** (`stalkerPunkBeanie`), Head: +17 aimed fire range, +53 vision range
  - **Stalker Punk Belt** (`stalkerPunkBelt`), Body: −14 spread without aiming, +4 armor penetration
  - **Stalker Punk Shoulder Pad** (`stalkerPunkShoulderPad`), Arm: +6 maximum health, +10 armor per second
  - **Stalker Punk Sneakers** (`stalkerPunkSneakers`), Leg: +6 fire rate, −17 running loudness
  - **Stalker Punk Chain** (`stalkerPunkChain`), Rings: +4 damage against health, −25 ammo pickup time
  - **Stalker Punk Razor** (`stalkerPunkRazor`), Gadgets: +2 magazine size, −25 recoil
  - Seen at higher ranks in the recordings: Stalker Punk Beanie +19 aimed fire range, +59 vision range (Legendary); Stalker Punk Belt −17% spread without aiming, +7 armor penetration (Legendary)

#### Tess Electric Set
- **Slug:** `tessElectric`
- **Hero:** Tess (`tess`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +25 to the radius of the Ball Lightning ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +10% to weapon damage against enemy armor; -10% to incoming damage while inside the Ball Lightning zone
- **Pieces** (6 of 6 known, Common to Divine):
  - **Tess Electric Horn** (`tessElectricHorn`), Head: +10 to +19 armor per second, +53 to +66 vision range
  - **Tess Electric Heart** (`tessElectricHeart`), Body: +3 to +10 armor penetration, +6% to +13% max armor
  - **Tess Electric Gloves** (`tessElectricGloves`), Arm: +6% to +13% fire rate, −17% to −26% running loudness
  - **Tess Electric Boots** (`tessElectricBoots`), Leg: +10 to +19 health per second, +6% to +13% movement speed
  - **Tess Electric Ring** (`tessElectricRing`), Rings: +4% to +11% damage against health, +17 to +26 firing range
  - **Tess Electric Tazer** (`tessElectricTazer`), Gadgets: −25% to −38% recoil, +6% to +13% max health

#### Vi Shadow Set
- **Slug:** `viShadow`
- **Hero:** Vi (`vi`)
- **Bonuses:**
  - **2 pieces:** +10 to health regen per second when the Team Healing ability is activated; +15 armor per second to the hero
  - **4 pieces:** adds -40% to crate opening time; +30 to the max distance of the Shadow Step ability; -20% to incoming damage while using the Team Healing ability
  - **6 pieces:** adds +10 to weapon piercing power; +10% to the damage of the Shadow Step ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Vi Shadow Pin** (`viShadowPin`), Head: +10 to +19 health per second, +53 to +66 vision range
  - **Vi Shadow Heart** (`viShadowHeart`), Body: −14% to −27% fire spread while moving, +6% to +13% max health
  - **Vi Shadow Knuckle** (`viShadowKnuckle`), Arm: +6% to +13% fire rate, +4 to +11 armor penetration
  - **Vi Shadow Boots** (`viShadowBoots`), Leg: +5% to +12% damage against armor, +6% to +12% movement speed
  - **Vi Shadow Trinket** (`viShadowTrinket`), Rings: −17% to −26% reloading time, +4% to +11% damage against health
  - **Vi Shadow Kunai** (`viShadowKunai`), Gadgets: +6% to +13% max armor, −17% to −26% running loudness

### Enforcer

#### Arnie Desperado Set
- **Slug:** `arnieDesperado`
- **Hero:** Arnie (`arnie`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; +10% to hero's movement speed
  - **4 pieces:** adds -40% to crate opening time; +75 to your maximum jump distance with the Blink ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +9% to hero's weapon fire rate; -75 to enemies health upon landing after using the Blink ability
- **Pieces** (all 6, from the recordings):
  - **Arnie Desperado Cap** (`arnieDesperadoCap`), Head: -17% to -26% weapon reloading time, -14% to -27% bullet spread without aiming (Common to Divine)
  - **Arnie Desperado Bandolier** (`arnieDesperadoBandolier`), Body: +53 to +66 vision range, +17 to +26 weapon firing range (Common to Divine)
  - **Arnie Desperado Bandage** (`arnieDesperadoBandage`), Arm: +4 to +11 armor penetration, +10 to +19 health per second (Common to Divine)
  - **Arnie Desperado Boots** (`arnieDesperadoBoots`), Leg: +6% to +13% weapon damage against enemy armor, −14% to −27% fire spread while moving (Common to Divine)
  - **Arnie Desperado Poncho** (`arnieDesperadoPoncho`), Rings: +10 to +19 armor per second, +6% to +13% maximum health (Common to Divine)
  - **Arnie Desperado Rotor** (`arnieDesperadoRotor`), Gadgets: +5% to +12% weapon damage against enemy health, −17% to −26% running loudness (Common to Divine)

#### Cyclops Inferno Set
- **Slug:** `cyclopsInferno`
- **Hero:** Cyclops (`cyclops`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; -18% to weapon bullet spread without aiming
  - **4 pieces:** adds -40% to crate opening time; +100 to the enemies revealing radius when using the Scan ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +8% to weapon damage against revealed heroes when using the Scan ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Cyclops Inferno Eye** (`cyclopsInfernoEye`), Head: +17 to +26 aimed fire range, +10 to +19 health per second
  - **Cyclops Inferno Heart** (`cyclopsInfernoHeart`), Body: +5% to +12% fire rate, +6% to +13% max health
  - **Cyclops Inferno Gloves** (`cyclopsInfernoGloves`), Arm: +5% to +12% damage against armor, −17% to −26% reloading time
  - **Cyclops Inferno Boots** (`cyclopsInfernoBoots`), Leg: −18% to −31% aiming time, +6% to +13% movement speed
  - **Cyclops Inferno Coin** (`cyclopsInfernoCoin`), Rings: +53 to +66 vision range, +10 to +19 armor per second
  - **Cyclops Inferno Radar** (`cyclopsInfernoRadar`), Gadgets: +4 to +11 piercing power, +4 to +11 armor penetration

#### Hurricane Skirmish Set
- **Slug:** `hurricaneSkirmish`
- **Hero:** Hurricane (`hurricane`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; +10% to hero's movement speed
  - **4 pieces:** adds -40% to crate opening time; +5 to shield's durability of the Shield ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +1 to the duration of the Shield ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Hurricane Skirmish Eye** (`hurricaneSkirmishEye`), Head: −14% to −27% fire spread while moving, +53 to +66 vision range
  - **Hurricane Skirmish Belt** (`hurricaneSkirmishBelt`), Body: +6% to +13% max health, −25% to −38% recoil
  - **Hurricane Skirmish Hands** (`hurricaneSkirmishHands`), Arm: +4 to +11 armor penetration, −25% to −38% pickup time for upgrades
  - **Hurricane Skirmish Boots** (`hurricaneSkirmishBoots`), Leg: +6% to +13% max armor, +6% to +13% fire rate
  - **Hurricane Skirmish Ring** (`hurricaneSkirmishRing`), Rings: −14% to −27% bullet spread without aiming, +5% to +12% damage against armor
  - **Hurricane Skirmish Crystal** (`hurricaneSkirmishCrystal`), Gadgets: +4 to +11 piercing power, +10 to +19 health per second

#### Jackie's Rogue Set
- **Slug:** `jackieRogue`
- **Hero:** Jackie (`jackie`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +1 to the initial charges of the Throwing Knives ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +20 to weapon firing range; +1 to the maximum charges of the Throwing Knives ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Jackie's Rogue Cloak** (`jackieRogueCloak`), Head: +53 to +66 vision range, −14% to −27% bullet spread without aiming
  - **Jackie's Rogue Pouch** (`jackieRoguePouch`), Body: +6% to +13% max armor, +10 to +19 health per second
  - **Jackie's Rogue Gloves** (`jackieRogueGloves`), Arm: +6% to +13% fire rate, +3 to +10 armor penetration
  - **Jackie's Rogue Boots** (`jackieRogueBoots`), Leg: +6% to +13% movement speed, +6% to +13% max health
  - **Jackie's Rogue Trinket** (`jackieRogueTrinket`), Rings: +4 to +11 piercing power, +6% to +13% damage against health
  - **Jackie's Rogue Dagger** (`jackieRogueDagger`), Gadgets: +6% to +13% damage against armor, −17% to −26% running loudness

#### Molly Emerald Set
- **Slug:** `mollyEmerald`
- **Hero:** Molly (`molly`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +2 sec. to the duration of the Burrow ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +50 to the max radius of the disarm effect
- **Pieces** (6 of 6 known, Common to Divine):
  - **Molly Emerald Headphones** (`mollyEmeraldHeadphones`), Head: +53 to +66 vision range, +10 to +19 health per second
  - **Molly Emerald Heart** (`mollyEmeraldHeart`), Body: +6% to +13% max health, −25% to −38% recoil
  - **Molly Emerald Gloves** (`mollyEmeraldGloves`), Arm: +5% to +12% damage against armor, +3 to +10 armor penetration
  - **Molly Emerald Boots** (`mollyEmeraldBoots`), Leg: +6% to +13% movement speed, +10 to +19 armor per second
  - **Molly Emerald Pick** (`mollyEmeraldPick`), Rings: +4 to +11 piercing power, +6% to +13% fire rate
  - **Molly Emerald Drill** (`mollyEmeraldDrill`), Gadgets: +17 to +26 aimed fire range, −17% to −26% running loudness

#### Scratch's Adaptive Set
- **Slug:** `scratchAdaptive`
- **Hero:** Scratch (`scratch`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; +10% to hero's maximum health
  - **4 pieces:** adds -40% to crate opening time; +1 to maximum shield bounces; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +10% to hero's weapon fire rate; -10% to incoming damage taken through a shield
- **Pieces** (6 of 6 known, Common to Divine):
  - **Scratch's Adaptive Helmet** (`scratchAdaptiveHelmet`), Head: +53 to +66 vision range, −14% to −27% bullet spread without aiming
  - **Scratch's Adaptive Seat** (`scratchAdaptiveSeat`), Body: +6% to +13% max armor, +10 to +19 armor per second
  - **Scratch's Adaptive Gloves** (`scratchAdaptiveGloves`), Arm: +17 to +26 firing range, +3 to +10 armor penetration
  - **Scratch's Adaptive Legs** (`scratchAdaptiveLegs`), Leg: +6% to +13% movement speed, +10 to +19 health per second
  - **Scratch's Adaptive Claw** (`scratchAdaptiveClaw`), Rings: −17% to −26% reloading time, +6% to +13% damage against health
  - **Scratch's Adaptive Shield** (`scratchAdaptiveShield`), Gadgets: +6% to +13% damage against armor, −17% to −26% running loudness

#### Shenji's Scorched Set
- **Slug:** `shenjiScorched`
- **Hero:** Shenji (`shenji`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; -10% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +2 to expansion time of ignition zone when using Fire Hunter ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy armor; +20% to damage against armor of ignition zone when using the Fire Hunter ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Shenji's Scorched Eye** (`shenjiScorchedEye`), Head: +6% to +13% max armor, +5% to +12% armor penetration of ignition lines
  - **Shenji's Scorched Belt** (`shenjiScorchedBelt`), Body: +3% to +10% weapon damage, −25% to −38% ammo pickup time for a primary weapon
  - **Shenji's Scorched Bracelets** (`shenjiScorchedBracelets`), Arm: +4 to +10 armor penetration, −25% to −38% pickup time for upgrades
  - **Shenji's Scorched Sandals** (`shenjiScorchedSandals`), Leg: +6% to +13% max health, −17% to −26% running loudness
  - **Shenji's Scorched Charm** (`shenjiScorchedCharm`), Rings: +5% to +12% fire rate, +53 to +66 vision range
  - **Shenji's Scorched Drone** (`shenjiScorchedDrone`), Gadgets: +17 to +26 firing range, +17 to +26 aimed fire range

#### Sparkle Storm Set
- **Slug:** `sparkleStorm`
- **Hero:** Sparkle (`sparkle`)
- **Bonuses:**
  - **2 pieces:** +30 to restore armor and health after using the Team Recovery ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +60 to the explosion radius of the Grenade ability; +5 to restore armor and health per second when the Team Recovery ability is activated
  - **6 pieces:** adds +1 to hero's weapon magazine size; +12% to the maximum damage dealt with the Grenade ability
- **Pieces** (6 of 6 known, Common to Divine; Belt Divine not shown in the recording):
  - **Sparkle Storm Eye** (`sparkleStormEye`), Head: −14% to −27% bullet spread without aiming, +10 to +19 health per second
  - **Sparkle Storm Belt** (`sparkleStormBelt`), Body: +6% to +13% max armor, −25% to −38% recoil
  - **Sparkle Storm Gloves** (`sparkleStormGloves`), Arm: +3 to +10 armor penetration, −25% to −38% pickup time for upgrades
  - **Sparkle Storm Boots** (`sparkleStormBoots`), Leg: +6% to +13% movement speed, −17% to −26% running loudness
  - **Sparkle Storm Choker** (`sparkleStormChoker`), Rings: +10 to +19 armor per second, +6% to +13% max health
  - **Sparkle Storm Grenade** (`sparkleStormGrenade`), Gadgets: +4 to +11 piercing power, −25% to −38% ammo pickup time for a primary weapon

### Gunner

#### Bastion Siege Set
- **Slug:** `bastionSiege`
- **Hero:** Bastion (`bastion`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; -29% to hero's weapon recoil
  - **4 pieces:** adds -40% to crate opening time; +3 to shield's durability of the Shield ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +10% to hero's maximum health; +1 to the duration of the Shield ability
- **Pieces** (6 of 6 known):
  - **Bastion Siege Eye** (`bastionSiegeEye`), Head: +53 to +66 vision range, −17% to −26% reloading time (Common to Divine)
  - **Bastion Siege Heart** (`bastionSiegeHeart`), Body: +6% to +13% maximum armor, +3 to +10 armor penetration (Common to Divine)
  - **Bastion Siege Gloves** (`bastionSiegeGloves`), Arm: −14% to −27% spread while moving, +4% to +11% fire rate (Common to Divine)
  - **Bastion Siege Boots** (`bastionSiegeBoots`), Leg: +6% to +13% maximum health, −17% to −26% running loudness (Common to Divine)
  - **Bastion Siege Ring** (`bastionSiegeRing`), Rings: +4% to +11% damage against health, −14% to −27% aimed fire spread (Common to Divine)
  - **Bastion Siege Sphere** (`bastionSiegeSphere`), Gadgets: +10 to +19 health per second, +6% to +13% movement speed (Common to Divine)

#### Bertha Army Set
- **Slug:** `berthaArmy`
- **Hero:** Bertha (`bertha`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; +10% to hero's maximum armor
  - **4 pieces:** adds -40% to crate opening time; -10% to weapon reloading time when the Suppression ability is activated; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +7 to weapon piercing power; +1 to weapon piercing power when the Suppression ability is activated
- **Pieces** (6 of 6 known):
  - **Bertha Army Eye** (`berthaArmyEye`), Head: +17 to +26 aimed fire range, −17% to −26% running loudness (Common to Divine)
  - **Bertha Army Bandolier** (`berthaArmyBandolier`), Body: +4 to +11 armor penetration, +6% to +13% maximum health (Common to Divine)
  - **Bertha Army Sleeve** (`berthaArmySleeve`), Arm: +10 to +19 armor per second, +53 to +66 vision range (Common to Divine)
  - **Bertha Army Boots** (`berthaArmyBoots`), Leg: −17% to −26% reloading time, +6% to +13% movement speed (Common to Divine)
  - **Bertha Army Ring** (`berthaArmyRing`), Rings: +4% to +11% damage against health, +10 to +19 health per second (Common to Divine)
  - **Bertha Army Flashlight** (`berthaArmyFlashlight`), Gadgets: +5% to +12% damage against armor, −25% to −38% ammo pickup time (Common to Divine)

#### Dragoon Outlaw Set
- **Slug:** `dragoonOutlaw`
- **Hero:** Dragoon (`dragoon`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; +10% to hero's maximum health
  - **4 pieces:** adds -40% to crate opening time; +50 to your maximum jump distance with the Blink ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +10% to weapon damage against enemy armor; -100 to enemies health upon landing after using the Blink ability (raised from 75 in the December 2026 update)
- **Pieces** (6 of 6 known):
  - **Dragoon Outlaw Hat** (`dragoonOutlawHat`), Head: +6% to +13% maximum armor, +53 to +66 vision range (Common to Divine)
  - **Dragoon Outlaw Heart** (`dragoonOutlawHeart`), Body: +4 to +11 armor penetration, −17% to −26% running loudness (Common to Divine)
  - **Dragoon Outlaw Shoulder Pad** (`dragoonOutlawShoulderPad`), Arm: +1 to +6 magazine size, +10 to +19 health per second (Common to Divine)
  - **Dragoon Outlaw Sneakers** (`dragoonOutlawSneakers`), Leg: −14% to −27% spread while moving, +6% to +13% movement speed (Common to Divine)
  - **Dragoon Outlaw Chain** (`dragoonOutlawChain`), Rings: +4% to +11% damage against health, −25% to −38% recoil (Common to Divine)
  - **Dragoon Outlaw Rotor** (`dragoonOutlawRotor`), Gadgets: −17% to −26% reloading time, −25% to −38% ammo pickup time (Common to Divine)

#### Kwon Catchy Set
- **Slug:** `kwonCatchy`
- **Hero:** Kwon (`kwon`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; +10% to weapon damage against enemy armor
  - **4 pieces:** adds -40% to crate opening time; +20 to the range of the Hook ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +10% to weapon damage against enemy health; -10% to the max health debuff of the Hook ability
- **Pieces** (6 of 6 known):
  - **Kwon Catchy Mask** (`kwonCatchyMask`), Head: −25% to −38% recoil, +53 to +66 vision range (Common to Divine)
  - **Kwon Catchy Chain** (`kwonCatchyChain`), Body: +6% to +13% maximum health, +10 to +19 health per second (Common to Divine)
  - **Kwon Catchy Gauntlet** (`kwonCatchyGauntlet`), Arm: −14% to −27% spread while moving, +6% to +13% fire rate (Common to Divine)
  - **Kwon Catchy Boots** (`kwonCatchyBoots`), Leg: +6% to +13% movement speed, −17% to −26% running loudness (Common to Divine)
  - **Kwon Catchy Trinket** (`kwonCatchyTrinket`), Rings: +3 to +10 armor penetration, +10 to +19 armor per second (Common to Divine)
  - **Kwon Catchy Hook** (`kwonCatchyHook`), Gadgets: +6% to +13% maximum armor, −17% to −26% reloading time (Common to Divine)

#### Leviathan Sapper Set
- **Slug:** `leviathanSapper`
- **Hero:** Leviathan (`leviathan`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; -18% to weapon bullet spread without aiming
  - **4 pieces:** adds -40% to crate opening time; +10% to turret's damage when using the Turret ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +10% to hero's movement speed; +9% to turret's armor and health when using the Turret ability
- **Pieces** (6 of 6 known):
  - **Leviathan Sapper Beanie** (`leviathanSapperBeanie`), Head: −14% to −27% spread while moving, +4 to +9 piercing power (Common to Divine)
  - **Leviathan Sapper Implant** (`leviathanSapperImplant`), Body: +6% to +13% maximum armor, −25% to −38% recoil (Common to Divine)
  - **Leviathan Sapper Shoulder Pad** (`leviathanSapperShoulderPad`), Arm: +3% to +10% weapon damage, −17% to −26% reloading time (Common to Divine)
  - **Leviathan Sapper Boots** (`leviathanSapperBoots`), Leg: +6% to +13% fire rate, +6% to +13% maximum health (Common to Divine)
  - **Leviathan Sapper Ring** (`leviathanSapperRing`), Rings: +5% to +12% damage against health, +10 to +19 armor per second (Common to Divine)
  - **Leviathan Sapper Exploder** (`leviathanSapperExploder`), Gadgets: +53 to +66 vision range, +3 to +10 armor penetration (Common to Divine)

#### Ramsay Overheated Set
- **Slug:** `ramsayOverheated`
- **Hero:** Ramsay (`ramsay`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; +10% to weapon damage against enemy armor
  - **4 pieces:** adds -40% to crate opening time; +10% to maximum barrier on using the Rampage ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +10% to hero's movement speed; +10% to the damage of the Rampage ability
- **Pieces** (6 of 6 known):
  - **Ramsay Overheated Horns** (`ramsayOverheatedHorns`), Head: −14% to −27% spread without aiming, +53 to +66 vision range (Common to Divine)
  - **Ramsay Overheated Belt** (`ramsayOverheatedBelt`), Body: +6% to +13% maximum health, −17% to −26% primary weapon cooling time (Common to Divine)
  - **Ramsay Overheated Gloves** (`ramsayOverheatedGloves`), Arm: +3 to +10 armor penetration, +5% to +12% shooting time before overheat (Common to Divine)
  - **Ramsay Overheated Boots** (`ramsayOverheatedBoots`), Leg: +6% to +13% movement speed, +10 to +19 armor per second (Common to Divine)
  - **Ramsay Overheated Ring** (`ramsayOverheatedRing`), Rings: +5% to +12% damage against health, +6% to +13% fire rate (Common to Divine)
  - **Ramsay Overheated Stim** (`ramsayOverheatedStim`), Gadgets: +6% to +13% maximum armor, −25% to −38% recoil (Common to Divine)

#### Smog Cursed Set
- **Slug:** `smogCursed`
- **Hero:** Smog (`smog`)
- **Bonuses:**
  - **2 pieces:** +10% to maximum armor and health after using the Battle Kit ability; +10% to hero's maximum armor
  - **4 pieces:** adds -40% to crate opening time; +50 to the explosion radius of the Rocket ability; +10% to restore health and armor when the Battle Kit ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +10% to the maximum damage for the Rocket ability
- **Pieces** (6 of 6 known):
  - **Smog Cursed Mask** (`smogCursedMask`), Head: +53 to +66 vision range, +17 to +26 health per second (Common to Divine)
  - **Smog Cursed Heart** (`smogCursedHeart`), Body: +6% to +13% maximum health, +4 to +11 armor penetration (Common to Divine)
  - **Smog Cursed Gloves** (`smogCursedGloves`), Arm: +17 to +26 firing range, +17 to +26 aimed fire range (Common to Divine)
  - **Smog Cursed Boots** (`smogCursedBoots`), Leg: +6% to +13% movement speed, −17% to −26% running loudness (Common to Divine)
  - **Smog Cursed Tag** (`smogCursedTag`), Rings: −14% to −27% spread without aiming, −17% to −26% reloading time (Common to Divine)
  - **Smog Cursed Rocket** (`smogCursedRocket`), Gadgets: +5% to +12% damage against armor, −14% to −27% spread while moving (Common to Divine)

### Sniper

#### Alter's Illusive Set
- **Slug:** `alterIllusive`
- **Hero:** Alter (`alter`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; +10% to hero's maximum armor
  - **4 pieces:** adds -40% to crate opening time; +1 sec. to decoy duration; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +10 to weapon armor penetration; +1 sec. to decoy blind duration
- **Pieces** (6 of 6 known, Common to Divine):
  - **Alter's Illusive Mask** (`alterIllusiveMask`), Head: +53 to +66 vision range, −25% to −38% weapon recoil
  - **Alter's Illusive Holster** (`alterIllusiveHolster`), Body: +6% to +13% maximum health, +10 to +20 armor per second
  - **Alter's Illusive Gloves** (`alterIllusiveGloves`), Arm: +10 to +20 health per second, +17 to +26 aimed fire range
  - **Alter's Illusive Boots** (`alterIllusiveBoots`), Leg: +6% to +13% movement speed, +4 to +11 weapon piercing power
  - **Alter's Illusive Wallet** (`alterIllusiveWallet`), Rings: +6% to +13% weapon fire rate, +6% to +13% damage against health
  - **Alter's Illusive Pad** (`alterIllusivePad`), Gadgets: −17% to −26% reloading time, +5% to +12% damage against armor

#### Blizzard Cryo Set
- **Slug:** `blizzardCryo`
- **Hero:** Blizzard (`blizzard`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; +9% to weapon damage against enemy armor
  - **4 pieces:** adds -40% to crate opening time; +5 sec. to the duration of the landmine; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +100 to the health frozen by the explosion of Freezing Mine ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Blizzard Cryo Eye** (`blizzardCryoEye`), Head: +53 to +66 vision range, +10 to +19 health per second
  - **Blizzard Cryo Chip** (`blizzardCryoChip`), Body: +6% to +13% maximum armor, −25% to −38% weapon recoil
  - **Blizzard Cryo Gloves** (`blizzardCryoGloves`), Arm: +4 to +11 weapon piercing power, +17 to +26 aimed fire range
  - **Blizzard Cryo Boots** (`blizzardCryoBoots`), Leg: +6% to +13% movement speed, +10 to +19 armor per second
  - **Blizzard Cryo Toy** (`blizzardCryoToy`), Rings: +6% to +13% maximum health, +3 to +10 armor penetration
  - **Blizzard Cryo Landmines** (`blizzardCryoLandmines`), Gadgets: −14% to −27% aimed fire spread, −17% to −26% running loudness

#### Blot Twilight Set
- **Slug:** `blotTwilight`
- **Hero:** Blot (`blot`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; +9% to weapon damage against enemy armor
  - **4 pieces:** adds -40% to crate opening time; +7 to the durability of the wall of energy of the Force Field ability; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +9% to weapon damage against enemy health; +15 to weapon fire range when the Force Field ability is activated
- **Pieces** (6 of 6 known, Common to Divine):
  - **Blot Twilight Brainpan** (`blotTwilightBrainpan`), Head: −14% to −27% bullet spread without aiming, +10 to +19 health per second
  - **Blot Twilight Heart** (`blotTwilightHeart`), Body: −25% to −38% weapon recoil, +6% to +13% maximum health
  - **Blot Twilight Shoulder** (`blotTwilightShoulder`), Arm: +17 to +26 aimed fire range, −14% to −27% aiming time
  - **Blot Twilight Legs** (`blotTwilightLegs`), Leg: −14% to −27% fire spread while moving, +6% to +13% movement speed
  - **Blot Twilight Ring** (`blotTwilightRing`), Rings: +4 to +11 weapon piercing power, −17% to −26% running loudness
  - **Blot Twilight Device** (`blotTwilightDevice`), Gadgets: +3 to +10 armor penetration, +53 to +66 vision range

#### Firefly Stylish Set
- **Slug:** `fireflyStylish`
- **Hero:** Firefly (`firefly`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; +10% to hero's maximum health
  - **4 pieces:** adds -40% to crate opening time; +50 to the explosion radius of the Grenade ability; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +8 to weapon piercing power; +10% to the maximum damage dealt with the Grenade ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Firefly Stylish Glasses** (`fireflyStylishGlasses`), Head: −17% to −26% weapon reloading time, +53 to +66 vision range
  - **Firefly Stylish Heart** (`fireflyStylishHeart`), Body: +17 to +26 aimed fire range, +10 to +19 health per second
  - **Firefly Stylish Knuckles** (`fireflyStylishKnuckles`), Arm: +5% to +12% weapon fire rate, +3 to +10 armor penetration
  - **Firefly Stylish Boots** (`fireflyStylishBoots`), Leg: −14% to −27% aimed fire spread, +6% to +13% movement speed
  - **Firefly Stylish Necklace** (`fireflyStylishNecklace`), Rings: −14% to −27% weapon aiming time, −25% to −38% weapon recoil
  - **Firefly Stylish Grenade** (`fireflyStylishGrenade`), Gadgets: +5% to +12% damage against health, −14% to −27% fire spread while moving

#### Lynx Composite Set
- **Slug:** `lynxComposite`
- **Hero:** Lynx (`lynx`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; +10% to hero's maximum armor
  - **4 pieces:** adds -40% to crate opening time; +25 to the radius of the Rain of Arrows ability; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +7 to weapon piercing power; +10% to damage of the Rain of Arrows ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Lynx Composite Visor** (`lynxCompositeVisor`), Head: +53 to +66 vision range, −14% to −27% fire spread while moving
  - **Lynx Composite Quiver** (`lynxCompositeQuiver`), Body: +6% to +13% max health, −25% to −38% weapon recoil
  - **Lynx Composite Gloves** (`lynxCompositeGloves`), Arm: +3 to +10 armor penetration, +17 to +26 aimed fire range
  - **Lynx Composite Knee Pads** (`lynxCompositeKneePads`), Leg: +6% to +13% movement speed, +10 to +19 armor per second
  - **Lynx Composite Arrowhead** (`lynxCompositeArrowhead`), Rings: +10 to +19 health per second, +4% to +11% damage against health
  - **Lynx Composite Earbuds** (`lynxCompositeEarbuds`), Gadgets: −14% to −27% aimed fire spread, −17% to −26% mode switching time

#### Mirage Glamour Set
- **Slug:** `mirageGlamour`
- **Hero:** Mirage (`mirage`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +50 to your jump distance using the Breakaway ability; +30 to restore health when the Bandage ability is activated
  - **6 pieces:** adds +10% to hero's maximum armor; +5% to hero's movement speed after using the Breakaway ability
- **Pieces** (6 of 6 known, Common to Divine):
  - **Mirage Glamour Eye** (`mirageGlamourEye`), Head: +6% to +13% max health, −17% to −26% running loudness
  - **Mirage Glamour Belt** (`mirageGlamourBelt`), Body: +3% to +10% movement speed, +10 to +19 armor per second
  - **Mirage Glamour Knuckles** (`mirageGlamourKnuckles`), Arm: −25% to −38% pickup time for upgrades, +17 to +26 aimed fire range
  - **Mirage Glamour High Boots** (`mirageGlamourHighBoots`), Leg: +2 to +7 magazine size, +6% to +13% fire rate
  - **Mirage Glamour Choker** (`mirageGlamourChoker`), Rings: +10 to +19 health per second, +4% to +11% damage against health
  - **Mirage Glamour Antigrav** (`mirageGlamourAntigrav`), Gadgets: +53 to +66 vision range, +3% to +8% max armor

#### Spetsnaz Slayer Set
- **Slug:** `slayerSpetsnaz`
- **Hero:** Slayer (`slayer`)
- **Bonuses:**
  - **2 pieces:** -20% to hero's movement loudness after using the Bandage ability; -21% to hero's weapon reloading time
  - **4 pieces:** adds -40% to crate opening time; +1 to the duration of the Thermal Vision ability; +10 to restore health when the Bandage ability is activated
  - **6 pieces:** adds -18% to weapon aiming time; +2 to weapon piercing power when the Thermal Vision ability is activated
- **Pieces** (6 of 6 known, Common to Divine):
  - **Spetsnaz Slayer Headphones** (`spetsnazSlayerHeadphones`), Head: −14% to −27% bullet spread without aiming, −25% to −38% pickup time for upgrades
  - **Spetsnaz Slayer Pouch** (`spetsnazSlayerPouch`), Body: +17 to +26 aimed fire range, −25% to −38% weapon recoil
  - **Slayer Bandage** (`spetsnazSlayerBandage`), Arm: −14% to −27% aimed fire spread, +6% to +13% movement speed
  - **Spetsnaz Slayer Boots** (`spetsnazSlayerBoots`), Leg: −14% to −27% fire spread while moving, +4 to +11 piercing power
  - **Spetsnaz Slayer Tags** (`spetsnazSlayerTags`), Rings: +4% to +11% damage against health, +53 to +66 vision range
  - **Spetsnaz Slayer Radar** (`spetsnazSlayerRadar`), Gadgets: +10 to +19 armor per second, −17% to −26% running loudness

## Squad sets

Each hero has one squad set: an injector, a generator and an exploder, plus a bonus for wearing all 3. Every hero is listed.

The 3 squad pieces look the same for every hero. Health, Armor and Weapon Damage follow the same steps for every hero; Armor Resistance depends on the hero's class (see [Squad gear](#squad-gear)). The Enforcer values, from Arnie's full tables:
- **Prototype H Injector:** +1% → +11% Health and +3 → +8 Armor Resistance
- **Prototype A Generator:** +1% → +11% Armor and +3 → +8 Armor Resistance
- **Prototype D Exploder:** +1% → +11% Weapon Damage

The sets of the other classes were read from the gears recordings; under "Seen" are the piece values the recordings show.

### Rapture in Battle Set
- **Slug:** `arnieRaptureInBattle`
- **Hero:** Arnie (`arnie`)
- **Pieces:** Arnie's Prototype H Injector (`arniePrototypeHInjector`), Arnie's Prototype A Generator (`arniePrototypeAGenerator`), Arnie's Prototype D Exploder (`arniePrototypeDExploder`)
- **3 pieces:** When hitting an enemy: +10 health to the hero and allies within a range of 450

### Siege Expert Set
- **Slug:** `cyclopsSiegeExpert`
- **Hero:** Cyclops (`cyclops`)
- **Pieces:** Cyclops's Prototype H Injector (`cyclopsPrototypeHInjector`), Cyclops's Prototype A Generator (`cyclopsPrototypeAGenerator`), Cyclops' Prototype D Exploder (`cyclopsPrototypeDExploder`)
- **3 pieces:** +10% to movement speed when aiming for the hero and allies within a range of 400

### Adaptive Armor Set
- **Slug:** `hurricaneAdaptiveArmor`
- **Hero:** Hurricane (`hurricane`)
- **Pieces:** Hurricane's Prototype H Injector (`hurricanePrototypeHInjector`), Hurricane's Prototype A Generator (`hurricanePrototypeAGenerator`), Hurricane's Prototype D Exploder (`hurricanePrototypeDExploder`)
- **3 pieces:** When hitting an enemy: +10 armor to the hero and allies within a range of 400

### Jackie's Knives Out Set
- **Slug:** `jackieKnivesOut`
- **Hero:** Jackie (`jackie`)
- **Pieces:** Jackie's Prototype H Injector (`jackiePrototypeHInjector`), Jackie's Prototype A Generator (`jackiePrototypeAGenerator`), Jackie's Prototype D Exploder (`jackiePrototypeDExploder`)
- **3 pieces:** Hitting an enemy with a throwing knife restores +50 health to the hero and allies within a range of 400

### Underground Fighter Set
- **Slug:** `mollyUndergroundFighter`
- **Hero:** Molly (`molly`)
- **Pieces:** Molly's Prototype H Injector (`mollyPrototypeHInjector`), Molly's Prototype A Generator (`mollyPrototypeAGenerator`), Molly's Prototype D Exploder (`mollyPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: -10% to fire rate for enemies within a range of 400 (for 3.5 s)

### Scratch's Bulletproof Set
- **Slug:** `scratchBulletproof`
- **Hero:** Scratch (`scratch`)
- **Pieces:** Scratch's Prototype H Injector (`scratchPrototypeHInjector`), Scratch's Prototype A Generator (`scratchPrototypeAGenerator`), Scratch's Prototype D Exploder (`scratchPrototypeDExploder`)
- **3 pieces:** If the hero doesn't shoot or take damage for 5 sec, he restores +60 armor per second to himself and allies within 400

### Burning Fury Set
- **Slug:** `shenjiBurningFury`
- **Hero:** Shenji (`shenji`)
- **Pieces:** Shenji's Prototype H Injector (`shenjiPrototypeHInjector`), Shenji's Prototype A Generator (`shenjiPrototypeAGenerator`), Shenji's Prototype D Exploder (`shenjiPrototypeDExploder`)
- **3 pieces:** When killing an enemy: -150 enemy armor within a range of 400

### Healer Set
- **Slug:** `sparkleHealer`
- **Hero:** Sparkle (`sparkle`)
- **Pieces:** Sparkle's Prototype H Injector (`sparklePrototypeHInjector`), Sparkle's Prototype A Generator (`sparklePrototypeAGenerator`), Sparkle's Prototype D Exploder (`sparklePrototypeDExploder`)
- **3 pieces:** When hero takes damage: +10% to weapon fire rate for the hero and allies within a range of 275 (for 3 s)


### Wave Set
- **Slug:** `aliceWave`
- **Hero:** Alice (`alice`), Scout
- **Pieces:** Alice's Prototype H Injector (`alicePrototypeHInjector`), Alice's Prototype A Generator (`alicePrototypeAGenerator`), Alice's Prototype D Exploder (`alicePrototypeDExploder`)
- **3 pieces:** +10% to weapon damage against enemy armor for the hero and allies within a range of 300
- **Seen:** Alice's Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Recycle Set
- **Slug:** `angelRecycle`
- **Hero:** Angel (`angel`), Scout
- **Pieces:** Angel's Prototype H Injector (`angelPrototypeHInjector`), Angel's Prototype A Generator (`angelPrototypeAGenerator`), Angel's Prototype D Exploder (`angelPrototypeDExploder`)
- **3 pieces:** -10% to reloading time for the hero and allies within a range of 400
- **Seen:** Angel's Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Combat Medic Set
- **Slug:** `bonnieCombatMedic`
- **Hero:** Bonnie (`bonnie`), Scout
- **Pieces:** Bonnie's Prototype H Injector (`bonniePrototypeHInjector`), Bonnie's Prototype A Generator (`bonniePrototypeAGenerator`), Bonnie's Prototype D Exploder (`bonniePrototypeDExploder`)
- **3 pieces:** +200 health restored to allies revived within a range of 400
- **Seen:** Bonnie's Prototype A Generator +3% maximum armor, +2 armor resistance (Epic)

### Influence Set
- **Slug:** `freddieInfluence`
- **Hero:** Freddie (`freddie`), Scout
- **Pieces:** Freddie's Prototype H Injector (`freddiePrototypeHInjector`), Freddie's Prototype A Generator (`freddiePrototypeAGenerator`), Freddie's Prototype D Exploder (`freddiePrototypeDExploder`)
- **3 pieces:** When hitting an enemy: -10 health per second to enemies within a range of 325 (for 1 s)
- **Seen:** Freddie's Prototype H Injector +1% to +11% health, +1 to +6 armor resistance; Freddie's Prototype A Generator +1% to +11% maximum armor, +1 to +6 armor resistance; Freddie's Prototype D Exploder +1% to +11% weapon damage (all Common to Divine)

### King of Thieves Set
- **Slug:** `ghostKingOfThieves`
- **Hero:** Ghost (`ghost`), Scout
- **Pieces:** Ghost's Prototype H Injector (`ghostPrototypeHInjector`), Ghost's Prototype A Generator (`ghostPrototypeAGenerator`), Ghost's Prototype D Exploder (`ghostPrototypeDExploder`)
- **3 pieces:** -15% to ammo pickup time for the hero and allies within a range of 450
- **Seen:** Ghost's Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Tactician Set
- **Slug:** `ravenTactician`
- **Hero:** Raven (`raven`), Scout
- **Pieces:** Raven's Prototype H Injector (`ravenPrototypeHInjector`), Raven's Prototype A Generator (`ravenPrototypeAGenerator`), Raven's Prototype D Exploder (`ravenPrototypeDExploder`)
- **3 pieces:** +10 to weapon aimed firing range for the hero and allies within a range of 400
- **Seen:** Raven's Prototype D Exploder +3% weapon damage (Epic)

### Pyrotechnics Set
- **Slug:** `twinklePyrotechnics`
- **Hero:** Twinkle (`twinkle`), Scout
- **Pieces:** Twinkle's Prototype H Injector (`twinklePrototypeHInjector`), Twinkle's Prototype A Generator (`twinklePrototypeAGenerator`), Twinkle's Prototype D Exploder (`twinklePrototypeDExploder`)
- **3 pieces:** +10% to weapon damage against enemy armor for the hero and allies within a range of 400
- **Seen:** Twinkle's Prototype A Generator +3% maximum armor, +2 armor resistance (Epic)

### Combat Readiness Set
- **Slug:** `docCombatReadiness`
- **Hero:** Doc (`doc`), Trooper
- **Pieces:** Doc's Prototype H Injector (`docPrototypeHInjector`), Doc's Prototype A Generator (`docPrototypeAGenerator`), Doc's Prototype D Exploder (`docPrototypeDExploder`)
- **3 pieces:** When hero takes damage: +10% to weapon damage for the hero and allies within a range of 400 (for 3 s)
- **Seen:** Doc's Prototype A Generator +2% maximum armor, +2 armor resistance (Rare)

### Healing Factor Set
- **Slug:** `flyntHealingFactor`
- **Hero:** Flynt (`flynt`), Trooper
- **Pieces:** Flynt's Prototype H Injector (`flyntPrototypeHInjector`), Flynt's Prototype A Generator (`flyntPrototypeAGenerator`), Flynt's Prototype D Exploder (`flyntPrototypeDExploder`)
- **3 pieces:** If the hero doesn't shoot or take damage for 5 sec, he restores +40 health per second to himself and allies within 400 radius
- **Seen:** Flynt's Prototype D Exploder +4% weapon damage (Legendary)

### Heal Block Set
- **Slug:** `gravielHealBlock`
- **Hero:** Graviel (`graviel`), Trooper
- **Pieces:** Graviel's Prototype H Injector (`gravielPrototypeHInjector`), Graviel's Prototype A Generator (`gravielPrototypeAGenerator`), Graviel's Prototype D Exploder (`gravielPrototypeDExploder`)
- **3 pieces:** When killing an enemy: -10% to fire rate for enemies within a range of 400 from the killed enemy (for 3.5 s)
- **Seen:** Graviel's Prototype A Generator +3% maximum armor, +3 armor resistance (Epic)

### Stun Set
- **Slug:** `leviStun`
- **Hero:** Levi (`levi`), Trooper
- **Pieces:** Levi's Prototype H Injector (`leviPrototypeHInjector`), Levi's Prototype A Generator (`leviPrototypeAGenerator`), Levi's Prototype D Exploder (`leviPrototypeDExploder`)
- **3 pieces:** -10% to weapon aiming time for the hero and allies within a range of 400
- **Seen:** Levi's Prototype A Generator +2% maximum armor, +2 armor resistance (Rare)

### Technician Set
- **Slug:** `satoshiTechnician`
- **Hero:** Satoshi (`satoshi`), Trooper
- **Pieces:** Satoshi's Prototype H Injector (`satoshiPrototypeHInjector`), Satoshi's Prototype A Generator (`satoshiPrototypeAGenerator`), Satoshi's Prototype D Exploder (`satoshiPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +150 armor to the hero and allies within a range of 400
- **Seen:** Satoshi's Prototype D Exploder +3% weapon damage (Epic)

### Ambush Set
- **Slug:** `stalkerAmbush`
- **Hero:** Stalker (`stalker`), Trooper
- **Pieces:** Stalker's Prototype H Injector (`stalkerPrototypeHInjector`), Stalker Prototype A Generator (`stalkerPrototypeAGenerator`), Stalker Prototype D Exploder (`stalkerPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +100 health to the hero and allies within a range of 400
- **Seen:** Stalker Prototype A Generator +2% maximum armor, +2 armor resistance (Rare)

### Violet Whisper Set
- **Slug:** `viVioletWhisper`
- **Hero:** Vi (`vi`), Trooper
- **Pieces:** Vi Prototype H Injector (`viPrototypeHInjector`), Vi Prototype A Generator (`viPrototypeAGenerator`), Vi Prototype D Exploder (`viPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +5 to armor penetration for allies within a range of 500 (for 5 s)
- **Seen:** all three pieces, Common to Divine: +1% to +11% health / armor / weapon damage for the hero and allies within 400; injector and generator also +2 to +7 armor resistance

### Lightning Rod Set
- **Slug:** `tessLightningRod`
- **Hero:** Tess (`tess`), Trooper
- **Pieces:** Tess' Prototype H Injector (`tessPrototypeHInjector`), Tess' Prototype A Generator (`tessPrototypeAGenerator`), Tess' Prototype D Exploder (`tessPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: -10% to armor penetration for enemies within a range of 450 (for 5 s)
- **Seen:** Tess' Prototype A Generator +2% maximum armor, +2 armor resistance (Rare)

### Defender Set
- **Slug:** `bastionDefender`
- **Hero:** Bastion (`bastion`), Gunner
- **Pieces:** Bastion's Prototype H Injector (`bastionPrototypeHInjector`), Bastion's Prototype A Generator (`bastionPrototypeAGenerator`), Bastion's Prototype D Exploder (`bastionPrototypeDExploder`)
- **3 pieces:** When hero takes damage: +10 armor per second to the hero and allies within a range of 400 (for 1.5 s)
- **Seen:** Bastion's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (Common to Divine); Bastion's Prototype A Generator +1% to +11% maximum armor, +5 to +10 armor resistance (seen at Common, Rare, Epic, Legendary, Mythic, Supreme, Ultimate, Stellar, Immortal, Divine); Bastion's Prototype D Exploder +5% weapon damage (Mythic)

### Self-Roll Set
- **Slug:** `berthaSelfRoll`
- **Hero:** Bertha (`bertha`), Gunner
- **Pieces:** Bertha's Prototype H Injector (`berthaPrototypeHInjector`), Bertha's Prototype A Generator (`berthaPrototypeAGenerator`), Bertha's Prototype D Exploder (`berthaPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +7% to incoming damage for enemies within a range of 400 (for 4.5 s)
- **Seen:** Bertha's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (Common to Divine); Bertha's Prototype A Generator +1% to +11% maximum armor, +5 to +10 armor resistance (seen at Common, Rare, Epic, Legendary, Mythic, Supreme, Ultimate, Stellar, Divine)

### Mobility Set
- **Slug:** `dragoonMobility`
- **Hero:** Dragoon (`dragoon`), Gunner
- **Pieces:** Dragoon's Prototype H Injector (`dragoonPrototypeHInjector`), Dragoon's Prototype A Generator (`dragoonPrototypeAGenerator`), Dragoon's Prototype D Exploder (`dragoonPrototypeDExploder`)
- **3 pieces:** +5 to movement speed for the hero and allies within a range of 375
- **Seen:** Dragoon's Prototype D Exploder +5% weapon damage (Mythic)

### Decay Set
- **Slug:** `kwonDecay`
- **Hero:** Kwon (`kwon`), Gunner
- **Pieces:** Kwon's Prototype H Injector (`kwonPrototypeHInjector`), Kwon's Prototype A Generator (`kwonPrototypeAGenerator`), Kwon's Prototype D Exploder (`kwonPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: +10% to weapon fire rate for the hero and allies within a range of 400 (for 5 s)
- **Seen:** Kwon's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (seen at Common, Rare, Epic, Legendary, Mythic, Supreme, Celestial, Stellar, Divine); Kwon's Prototype A Generator +3% maximum armor, +6 armor resistance (Epic)

### Overload Set
- **Slug:** `leviathanOverload`
- **Hero:** Leviathan (`leviathan`), Gunner
- **Pieces:** Leviathan's Prototype H Injector (`leviathanPrototypeHInjector`), Leviathan's Prototype A Generator (`leviathanPrototypeAGenerator`), Leviathan's Prototype D Exploder (`leviathanPrototypeDExploder`)
- **3 pieces:** When killing an enemy: -10% to fire rate for enemies within a range of 400 (for 4.5 s)
- **Seen:** Leviathan's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (Common to Divine); Leviathan's Prototype A Generator +1% to +11% maximum armor, +5 to +10 armor resistance (Common to Divine); Leviathan's Prototype D Exploder +1% to +11% weapon damage (Common to Divine)

### Brute Force Set
- **Slug:** `ramsayBruteForce`
- **Hero:** Ramsay (`ramsay`), Gunner
- **Pieces:** Ramsay's Prototype H Injector (`ramsayPrototypeHInjector`), Ramsay's Prototype A Generator (`ramsayPrototypeAGenerator`), Ramsay's Prototype D Exploder (`ramsayPrototypeDExploder`)
- **3 pieces:** When a hero has less than 50% health left: +10 health per second to allies within a range of 400
- **Seen:** Ramsay's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (Common to Divine); Ramsay's Prototype A Generator +1% to +11% maximum armor, +5 to +10 armor resistance (Common to Divine); Ramsay's Prototype D Exploder +1% to +11% weapon damage (Common to Divine)

### Tank Set
- **Slug:** `smogTank`
- **Hero:** Smog (`smog`), Gunner
- **Pieces:** Smog's Prototype H Injector (`smogPrototypeHInjector`), Smog's Prototype A Generator (`smogPrototypeAGenerator`), Smog's Prototype D Exploder (`smogPrototypeDExploder`)
- **3 pieces:** When hero takes damage: +20 health per second to the hero and allies within a range of 300 (for 3 s)
- **Seen:** Smog's Prototype H Injector +1% to +11% maximum health, +5 to +10 armor resistance (Common to Divine); Smog's Prototype A Generator +1% to +11% maximum armor, +5 to +10 armor resistance (Common to Divine)

### Hunter's Instincts Set
- **Slug:** `alterHuntersInstincts`
- **Hero:** Alter (`alter`), Sniper
- **Pieces:** Alter's Prototype H Injector (`alterPrototypeHInjector`), Alter's Prototype A Generator (`alterPrototypeAGenerator`), Alter's Prototype D Exploder (`alterPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: enemies within 400 of the target instantly lose -40 health
- **Seen:** Alter's Prototype A Generator +3% maximum armor, +2 armor resistance (Epic)

### Phase Shield Set
- **Slug:** `blizzardPhaseShield`
- **Hero:** Blizzard (`blizzard`), Sniper
- **Pieces:** Blizzard Prototype H Injector (`blizzardPrototypeHInjector`), Blizzard Prototype A Generator (`blizzardPrototypeAGenerator`), Blizzard Prototype D Exploder (`blizzardPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +150 armor to the hero and allies within a range of 400
- **Seen:** Blizzard Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Combat Advantage Set
- **Slug:** `blotCombatAdvantage`
- **Hero:** Blot (`blot`), Sniper
- **Pieces:** Blot's Prototype H Injector (`blotPrototypeHInjector`), Blot's Prototype A Generator (`blotPrototypeAGenerator`), Blot's Prototype D Exploder (`blotPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: +150 armor to the hero and allies within a range of 400
- **Seen:** Blot's Prototype H Injector +2% maximum health, +1 armor resistance (Rare)

### Vigilance Set
- **Slug:** `fireflyVigilance`
- **Hero:** Firefly (`firefly`), Sniper
- **Pieces:** Firefly's Prototype H Injector (`fireflyPrototypeHInjector`), Firefly's Prototype A Generator (`fireflyPrototypeAGenerator`), Firefly's Prototype D Exploder (`fireflyPrototypeDExploder`)
- **3 pieces:** When killing an enemy: +10% to damage against enemy health for the hero and allies within a range of 400 (for 3.5 s)
- **Seen:** Firefly's Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Keen Hearing Set
- **Slug:** `lynxKeenHearing`
- **Hero:** Lynx (`lynx`), Sniper
- **Pieces:** Lynx's Prototype H Injector (`lynxPrototypeHInjector`), Lynx's Prototype A Generator (`lynxPrototypeAGenerator`), Lynx's Prototype D Exploder (`lynxPrototypeDExploder`)
- **3 pieces:** +20 to hearing distance for the hero and allies within a range of 400
- **Seen:** Lynx's Prototype A Generator +2% maximum armor, +1 armor resistance (Rare)

### Agility Set
- **Slug:** `mirageAgility`
- **Hero:** Mirage (`mirage`), Sniper
- **Pieces:** Mirage's Prototype H Injector (`miragePrototypeHInjector`), Mirage's Prototype A Generator (`miragePrototypeAGenerator`), Mirage's Prototype D Exploder (`miragePrototypeDExploder`)
- **3 pieces:** When hitting an enemy: +10 to movement speed for the hero and allies within a range of 400 (for 3.5 s)
- **Seen:** Mirage's Prototype A Generator +1% maximum armor, +1 armor resistance (Common)

### Targeting Set
- **Slug:** `slayerTargeting`
- **Hero:** Slayer (`slayer`), Sniper
- **Pieces:** Slayer's Prototype H Injector (`slayerPrototypeHInjector`), Slayer's Prototype A Generator (`slayerPrototypeAGenerator`), Slayer's Prototype D Exploder (`slayerPrototypeDExploder`)
- **3 pieces:** When hitting an enemy: -10% to weapon aimed fire spread for the hero and allies within a range of 400 (for 5.5 s)
- **Seen:** Slayer's Prototype A Generator +1% maximum armor, +1 armor resistance (Common)
---

## Ranks and upgrading

- **11 ranks:** gear uses the same 11 rank names as hero tiers: Common → Rare → Epic → Legendary → Mythic → Supreme → Ultimate → Celestial → Stellar → Immortal → **Divine** (max).
- **Higher rank = stronger:** a higher rank means better stats and extra bonuses.
- **Upgrade cost:** each rank-up costs **copies** of the same gear piece plus **Nuts**.
- **Hero tier rule:** a gear piece's bonuses only work if the hero's tier is **equal to or higher than** the gear's rank. Below that, the game shows "Hero tier is not enough to get all bonuses".

### Upgrade costs

Cost to upgrade one piece from each rank to the next. "Copies" means copies of the same piece. Divine is the max rank, so it has no upgrade cost.

| # | From rank | Personal: copies | Personal: Nuts | Weaponry: copies | Weaponry: Nuts | Common: copies | Common: Nuts |
|---|---|---|---|---|---|---|---|
| 1 | Common | 2 | 500 | 2 | 200 | 4 | 100 |
| 2 | Rare | 5 | 1,000 | 9 | 900 | 8 | 200 |
| 3 | Epic | 10 | 2,000 | 19 | 1,900 | 18 | 450 |
| 4 | Legendary | 20 | 4,500 | 40 | 4,000 | 50 | 1,250 |
| 5 | Mythic | 30 | 9,000 | 95 | 9,500 | 140 | 3,500 |
| 6 | Supreme | 40 | 14,000 | 150 | 15,500 | 240 | 6,000 |
| 7 | Ultimate | 45 | 19,000 | 210 | 23,000 | 350 | 9,000 |
| 8 | Celestial | 50 | 29,000 | 285 | 32,000 | 470 | 15,000 |
| 9 | Stellar | 55 | 45,000 | 370 | 43,000 | 590 | 24,000 |
| 10 | Immortal | 60 | 69,000 | 470 | 59,000 | 790 | 36,000 |
| 11 | Divine | — | — | — | — | — | — |
| | **Total to max, one piece** | **317** | **193,000** | **1,650** | **189,000** | **2,660** | **95,500** |

Maxing **every** piece takes 180,654 copies and 39,801,000 Nuts in total. That figure assumes these piece counts:
- **Personal:** 162 pieces.
- **Weaponry:** 30 pieces (5 classes × 6).
- **Common:** 30 pieces (6 slots × 5).

---

## Getting gear

- **Gears Chest:** comes in personal, weaponry and regular (common gear) variants. You can get it by:
  - reaching marks on the **Bravery Road**
  - buying it with **Cryptochips** on the **Black Market**
  - playing **Sabotage** matches
- **Other chests:** gear can also drop from other chests.
- **Nuts:** come from chests, Contracts, Personal Orders and the Trophy Road.
- **Gear Rush:** a Rush event focused on gear.

---

## Related terms

- **Gear medals:**
  - **First Gear:** equip your first piece of gear.
  - **Geared Up:** 3 tiers, for 1, 3 and 6 pieces of personal gear on one hero.
- **Power:** a hero's overall rating, shown on the hero screen. Gear raises it through Health, Damage and Armor.
