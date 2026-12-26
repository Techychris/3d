# Dusk Isles: an isometric roguelite

Play: https://techychris.github.io/3d/

Browser game built with three.js r187. Fight through 3 floors of floating-island rooms, pick 1 of 3 blessings at each shrine, and beat three of four bosses (Slime King, Stone Golem, Necromancer, Dragon Whelp).

**Controls**
- Desktop: WASD to move, mouse to aim, J or left click to attack, Space or K to dodge, L to bash, I or Tab for inventory, Q for a potion, E for a fire bomb, Esc to pause.
- Phone: play in landscape, with an on-screen stick and buttons.

## What's in v1.7.2
- Every enemy and boss has a red aura on the ground beneath it (a soft disc and a bright ring sized to its body), so foes are easy to pick out. It stays on the floor when the enemy hops or flies.

## What's in v1.7.1
- Longer bridges: islands in a bridged room now sit 4 to 6 tiles apart side to side and 3 to 5 tiles apart front to back (was 2 to 3 and 2). Bridged rooms can be up to 20 by 16 tiles; the camera follows you across.

## What's in v1.7
- Inventory (press I or Tab, the bag button in the HUD, or Inventory in the pause menu). It pauses the game.
- Gear: three slots (weapon, armour, trinket), 12 base pieces in Common, Rare and Epic versions, and an 8-slot bag. Treasure chests, elite rooms and bosses drop gear straight into the bag; with a full bag the piece is scrapped for 10 embers. Equip, unequip or drop from the inventory. Gear lasts for the run.
- Consumables: health potions (Q, restore 40% of max health) and fire bombs (E, 40 damage to every foe within 3 tiles). You hold up to 3 of each and start with one potion. Foes sometimes drop them; chests and bosses give a potion.
- On a phone, the potion, bomb and bag buttons sit under the health bar.

## What's in v1.6
- A fourth boss, the Dragon Whelp: a wide fire-breath cone, fans of fireballs along red lines, and a tail sweep that hits all around when you stand close.
- Random bosses: each run meets three of the four bosses, one per floor, in an order drawn from the run's seed. A boss met on a different floor is scaled to it (300, 450 or 600 health; damage x1, x1.2 or x1.4).
- The "Reached the spire's heart" ending now needs a win against whichever boss guards floor 3.

## What's in v1.5.1
- Treasure rooms: the chest no longer opens by itself. Clear the guards, then walk up to the chest to open it. Touching it early says it is sealed.
- Rest rooms: you now heal by walking up to the campfire (35% of max health, once), not on entering the room.

## What's in v1.5
- Four classes, picked at camp: Warrior (sword and shield, Bash), Rogue (twin daggers, fast, crits often, Flurry hits all around), Ranger (bow, fights from range, Volley fires five arrows), Mage (staff, heavy bolts, Nova freezes everything close). Each has its own jointed model and animations.
- A saved run keeps its class. Camp now shows Resume run and New run when a run is saved.
- Phones: on short screens the HUD shrinks into the corners, touch buttons are smaller and see-through, and the camera pulls back and shifts the room left so the HUD stops covering the action.

## What's in v1.4.1
- Door signs redrawn: flat medallions that face the camera, with the same line icons the HUD uses (crossed swords, skull, chest, campfire, crown, stairs), a ring in the room type's colour and a pointer down at the door. See [`screenshots/door-signs-v1.4.1.png`](https://github.com/Techychris/3d/blob/gh-pages/screenshots/door-signs-v1.4.1.png).

## What's in v1.4
- Rebuilt character models with jointed limbs: the hero, skeleton grunt, skeleton knight, goblin archer, armoured brute, cultist, Stone Golem and Necromancer. See [`screenshots/pose-sheet-v1.4.png`](https://github.com/Techychris/3d/blob/gh-pages/screenshots/pose-sheet-v1.4.png).
- Real animation: characters walk with a leg and arm cycle, raise their weapon through the windup, strike, and recover. The hero swings the sword arm, punches with the shield on a bash and tucks into the dodge.
- The other creatures (slimes, rats, bat, spider, wisp, mushroom, scorpion, imp, totem, ghost) now react to what they are doing: they crouch, swell, flare or cock a tail before an attack and scuttle faster while moving.
- Not changed: props, tiles, pickups, and the unused heroes.

## What's in v1.3
- Bridged islands: a room can now be 2 to 4 small islands joined by stone bridges (2 tiles wide), generated from the seed. See [`screenshots/bridged-room-v1.3.png`](https://github.com/Techychris/3d/blob/gh-pages/screenshots/bridged-room-v1.3.png).
- About 47% of combat rooms are bridged (chance 0.4, 0.5, 0.6 on floors 1, 2, 3). The first room of a run and boss rooms stay one island.
- Bridges never hold props, hazards, spawns or exits. The start and the exits sit on outer edges, so most rooms make you cross.
- Walls stand only on edges that face open sky, so they never hide a gap or a bridge.
- Known limit: walking enemies do not path across bridges. They wait on their island until you come to them; ranged enemies shoot across the gap.

## What's in v1.2.1
- Restored two things the v1.2 build had dropped: the frameless HUD with minimap, and room dressing (banners, battlements, glowing guide lines, waterfalls).
- State that moves through stages now lives in explicit tables ([`source/src/core/fsm.js`](https://github.com/Techychris/3d/blob/gh-pages/source/src/core/fsm.js)): game flow, room, player, sword swing, enemies, bosses, telegraphs. See "State machines" in [`source/CONTRACT.md`](https://github.com/Techychris/3d/blob/gh-pages/source/CONTRACT.md).
- The death pause runs on the game clock, and the hero now falls over when defeated.

## What's in v1.2
- 14 new props (74 assets in total): dusk tree, lantern post, crates, glowcap mushrooms, sarcophagus, burial urns, bone pile, crystal cluster, rune stone, telescope, well, banner, signpost, anvil. See [`screenshots/new-props-v1.2.png`](https://github.com/Techychris/3d/blob/gh-pages/screenshots/new-props-v1.2.png).
- Each floor now draws from 6 or 7 props instead of 3, so rooms repeat less: ruins get trees, lanterns, crates and mushrooms; the crypt gets sarcophagi, urns and bones; the spire gets crystals, rune stones, telescopes and bookshelves.
- The camp has a well, an anvil, two banners by the portal, a signpost, a lantern, a tree and crates.
- 3 new enemies, using models that were built but never spawned: Ruin scorpion (floors 1 and 2; circles, then stings along a short line), Fire imp (floors 2 and 3; one fireball straight at you and one wide), Hex totem (floor 3; never moves, pulses a circle around itself).
- Seeded rooms and waves differ from v1.1 for the same seed, because the prop and enemy pools grew.

## What's in v1.1
- Procedurally generated rooms (seeded): irregular shapes, pits, props, hazards; every spawn and exit reachable.
- Branching route: after each room pick a Battle, Elite, Treasure or Rest portal.
- Immersive backdrop: animated cloud sea, distant floating islands, drifting motes, per-floor skies.
- HUD v2, effect lines on shrine cards, double-tap zoom blocked on phones.
- Add `?q=low` to the URL to force the low-quality preset on slow devices.

## UI design system
The UI looks come from the Dusk Isles UI design system: `src/ui/design-system/tokens.css` and `components.css` are the same files the design system publishes; `src/ui/layout.css` only positions them over the game. Icons live in `src/ui/icons.js` (38 line icons, `currentColor`). `node tests/gate.cjs <url>` runs the component gate (contrast, 4px grid, radii, motion, focus, hover, keyboard) on the UI demo pages (`tests/ui-demo.html?s=hub|hud|shrine|recap|settings|codex|pause`).

## Source and tests
The `gh-pages` branch holds the built site at the root (`index.html`, `game.js`) and everything else in `source/`.

```
cd source
npm install
npm run build      # esbuild -> dist/game.js (copy it and index.html to the root to publish)
npm test           # 1,105 unit tests (node:test, jsdom)
npm run coverage   # fails below 100% lines, branches or functions; see tests/COVERAGE.txt
python3 tests/play.py god   # headless bot playthrough (needs playwright + Chrome)
```
Coverage covers every file in `src/` except `main.js` (the boot file), which the headless playthrough exercises.
