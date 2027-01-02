# Money Quest: project handoff

This document is for whoever continues this project (a person or another AI assistant). It describes what the app is, where everything is, how the code is organised, how changes have been made and shipped, and what is still open. It was written on 14 Dec 2026 at **v50** and last updated on 26 Dec 2026 for **v85**.

---

## 1. What the app is

**Money Quest** is a personal-finance PWA in one HTML file. It has two halves.

1. **Money.** Salary ticking up live, net worth (assets minus liabilities), EMIs, bonuses, a 10-year projection, a trend chart, a monthly recap, payment reminders, and a global AED/INR currency switch. A "hide amounts" mode blurs money.
2. **Quests.** Quests are countdowns (Workday, Workweek, One day, One week, 15 days, Payday, EMIs, plus user-made ones). Each quest page is a living scene: **a journey on a real Indian (or international concept) train, bus, metro, truck or ship, where distance covered equals time passed**. The ride runs in real time with real speeds, stops, terrain, stations, signals, traffic, sounds and announcements.

Most of the work since v9 has gone into the journey simulator.

- **Live site:** https://sp2591996.github.io/money-clock/
- **Repository:** https://github.com/sp2591996/money-clock, branch `main`. GitHub Pages serves the root of `main`.
- **Owner's standing rule:** *every push must ship with dummy values as the defaults.* No real salary, names or personal data in the file, and the test browser's storage is cleared before shipping. See section 9.

---

## 2. Files

### In the repository

| File | What it is |
|---|---|
| `index.html` | The whole app: HTML, CSS (lines ~24–2030) and one big script (lines ~2370–8350). About 1.4 MB and 8,350 lines; many lines are very long. Most of the size is ride data (hundreds of routes with every station in English and Marathi) and the scene-drawing code. It all loads once and is then cached, so it costs nothing on later opens. |
| `sw.js` | Service worker. Network-first for the app, cache when offline; fonts cached; exchange rates (frankfurter.dev) always live. Cache name `money-quest-vNN` must match `MQV` in `index.html` (see section 9). Asks the site for a fresh copy every time (`cache: 'no-cache'`), and never caches `sw.js` itself. |
| `manifest.webmanifest` | PWA manifest (standalone, portrait, theme `#151A35`). |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons. |
| `ride3d.js` | **Built file, do not edit.** The 3D ride view (v57 to v81), about 880 KB, three.js included. Loaded only when someone opens 3D; `sw.js` then keeps it for offline use. |
| `livemap.js` | The live map screen (v82), hand-written, about 50 KB. Loaded only when someone opens the map. |
| `map.js` | **Built data, do not edit.** Track, road, coast, border, lake and place data for the live map, about 425 KB (250 KB sent). OpenStreetMap, ODbL: the credit on the map must stay. |
| `3d/ride3d.src.js` | Source of the 3D ride view. Edit this, then run `tools/build-3d.js`. |
| `scenery/*.glb` | **Built models, do not edit.** v86: houses, town buildings and trees, made with Blender outside this repo. Loaded once by `ride3d.js` (`ready3`, `land3`); if loading fails, the older drawn ones are used. |
| `vehicles/*.glb` | **Built models, do not edit.** v84: light 3D models of engines, coaches, train sets, buses and vans, each under 1 MB, made with Blender outside this repo. `ride3d.js` loads only the ones the open ride needs; `sw.js` keeps them for offline use. Battery saver uses the older drawn vehicles. |
| `3d/insides.src.js` | v84: source of the coach and bus insides. Built into `ride3d.js` with `3d/ride3d.src.js`. |
| `stations.js` | **Built data, do not edit.** v80: 4,048 real stations and their distance along the track for every pair of stops on the real rail routes, 238 KB (87 KB compressed). Loaded together with `ride3d.js` for trains only; `sw.js` keeps it for offline use. |
| `tools/build-3d.js` | Builds `ride3d.js` from the source with three.js 0.187.0 and esbuild, which are installed in a folder outside the repo (steps at the top of the file). |
| `tools/check.js` | Release check (v51, v57 also checks that `ride3d.js` was built from the current source). `node tools/check.js` checks scripts parse, no test hooks, no personal words, versions match, no stray test pages. |
| `tools/install-hook.js` | Run once per clone: installs a git pre-commit hook that runs `tools/check.js` and refuses the commit if it fails. |
| `.gitignore` | Keeps `.checkwords` out of the repo. |
| `HANDOFF.md` | This document. |
| `docs/route-terrain-map.md` | Generated table: terrain along every leg of the international routes, checked against the map. |

### In this folder (the working copy)

| File | What it is |
|---|---|
| `index.html` | The working copy. It is identical to the repo at v86. **Edit here first, then copy to the repo clone.** |
| `index.before-vNN.html` | Old backups from v13–v28. Not needed any more; safe to delete. |
| `route-terrain-map.md` | Same as `docs/route-terrain-map.md` in the repo. |
| `.claude/launch.json` | Preview server config: `python -m http.server 5173`, named `money-quest`. |
| `tools/`, `3d/`, `ride3d.js`, `sw.js`, `.gitignore` | Same as the repo. |
| `.checkwords` | **Not in the repo.** The personal words `tools/check.js` searches for, one per line. Each clone needs its own copy; ask the owner for the words. |
| `HANDOFF.md` | This document. |

Later patch scripts and backups (v41–v50) were kept in a temporary scratch folder outside this one, and they may be gone. Nothing in them is needed: every change is already in `index.html` and in git history.

**To start fresh anywhere:** `git clone https://github.com/sp2591996/money-clock`, then serve the folder with any static server (`python -m http.server 5173`) and open http://localhost:5173/.

---

## 3. Code map (`index.html`)

Code is grouped by section comments. Many comments start with the version that added them (`/* v41: ... */`), so searching for `vNN:` finds any feature. Approximate line numbers at v50 (from v51 on, add ~45 lines before line 2375 and ~130 after it). v51 landmarks: `MQV` ~2375; battery, version notice and data sharing ~3340–3460; `qdTick` ~4197; home ticker ~8268.

| Lines | Section |
|---|---|
| 20–23 | Pre-paint script: applies saved theme and privacy mode before render. |
| 24–2007 | CSS. Base layout, then layers per version (`v3` masthead … `v43` full-screen close-up, `v49` presentation). |
| 2008–2329 | HTML body, SVG icon sprite (`#i-*`), dialogs. |
| 2330 | Main script: one IIFE, `"use strict"`. Helpers `$`, `esc`, `icon`, `DAY`, `YEAR`. |
| 2339 | Storage. `store.get/set`, main state `S` under localStorage key `moneyQuest:v1`. Also migrates the old Money Clock and Chronos keys. |
| 2383–2463 | FX rates, formatting, salary maths. |
| 2463–2733 | Assets, liabilities, EMIs, net worth, break-even. |
| 2735 | Quests: `nextPayday`, `workView` (Workday/Workweek, 09:30–18:30 Mon–Fri), `fixView` (One day / One week / 15 days; ids `fx-day`, `fx-week`, `fx-15`), `questView` (the ordered list). |
| 2769–2833 | Daily ride picks: v41 base, v48 duration bands (`rcGen41`, `bands48`, `cat48`, key `mq:rec48`). |
| 2832–2963 | Journey planner (v42/v43): RAPTOR route search over each quest's "world", saved journeys `mq:jp42:<quest>`. |
| 2961–3113 | Live journey view, coach doors (v46), bus-side stop platform (v47). |
| 3305–3343 | Full screen: `fsMenu49`, `pr49` (presentation), `fs43` (scene close-up). |
| 3494–3693 | Greeting, main loop, settings, sounds, toasts, boot. |
| 3687–3893 | History/trend/recap, payment reminders, hide amounts, install prompt. |
| 3889–4518 | Quest detail page: scenes, postcards, movers. |
| 4518 | **`J9`**: the journey engine state for the open quest page (vehicle, route, km, speed, camera, halts). |
| 4565–4858 | Sound (Web Audio, generated live, off by default). |
| 4858–5523 | Drawing kit, the train, ships, motorbike, rail stock and front ends, wagons, road fleet and liveries. |
| 4895 | **`TRG`**: terrain palettes and scenery by region key (`city`, `mumbai`, `plains`, `deccan`, `hills`, `coast`, `desert`, `east`, …). |
| 5346 | **`RRG10`**: road region code → `TRG` key. |
| 5519 | v41 road formats (lane counts, highway kinds per route). |
| 5724 | **`RT10`**: routes (stations and terrain). |
| 5761 | **`TR10`**: rides (vehicles running on routes). The catalog grows in blocks per version down to ~6700. |
| 5989 | **`RHX`**: real journey hours for later-added rides. |
| 6124–6158 | v41 small private vehicles (`SV41`, helper `P`), then the **v50 corridors**. |
| 6536 | **`RH15`**: real journey hours (older rides). Merged with `RHX` and applied to every ride shortly after (`T.rh`, and `T.vr` derived from it). |
| 6675 | v22: rides sharing a line get their own stopping pattern (`ss`). |
| 6711 | v40 Grand Tour sleeper coaches. |
| 6805–6849 | v38 longer halts if a ride doesn't fit; v39 direction carry-over between quest windows. |
| 6850–7023 | Stop types and halts. **`PKP16`** (big private pickup points), **`sty16(T,R,i)`** (what kind of stop station *i* is for ride *T*). |
| 7023–7073 | Terrain-aware speed zones. |
| 7244–7263 | **3D ride hook (v57):** `can57`, `btn57`, `get57`, `info57` (v58, the trip panel's figures), `open57`, `shut57`, `end57`. |
| 7286–7563 | Buses on the road, bus skins, private shared vans and buses (`shr56`, v56). |
| 7585–7793 | Scenery placed by real distance: stations, platforms, level crossings, bridges, signals, city roads, **elevated metro** (`mcar13`, `metro13`, v50 `stp50` liveries). |
| 7794–7873 | Spoken announcements; trip timetable. |
| 7874–8033 | Route maps (international, Parikrama, routes over 300 km). |
| 8032–8143 | Engine: corridor exclusivity between quests, trucks, **picker** (`PK16` groups, `cat16` categoriser, favourites, sort). |
| 8145 | UAE workdays and holidays. |
| 8162+ | Parikrama scenery and map data. |

---

## 4. Data model

### Main state `S` (localStorage `moneyQuest:v1`)

The fields are `salary`, `salCur`, `start`, `payday`, `bonuses[]`, `assets[]`, `liabs[]`, `exp`, `expCur`, `cur` (display currency), `quests[]`, `pins[]`, `streak`, `lastVisit`, `level`, `sound`, `theme`, `hide`, `saver` (v51: `'on'`, `'off'`, or absent for Auto).

With empty storage the defaults are dummy values: salary 10000 and no assets, loans or quests. **Keep it that way.**

### Other localStorage keys (all prefixed `mq:`)

| Key | Holds |
|---|---|
| `mq:rec48`, `mq:rec41`, `mq:rech41` | Daily ride picks and re-rolls, plus pick history. |
| `mq:pick:<q>`, `mq:pickq:<q>` | Ride chosen for a quest. |
| `mq:fav:<q>`, `mq:sort:<q>` | Picker favourites and sort per quest. |
| `mq:jp42:<q>`, `mq:jpa42:<q>` | Journey planner: saved journeys. |
| `mq:dir:<q>` | Out-and-back direction carry-over. |
| `mq:scn:<q>`, `mq:shake:` | Scene state. |
| `mq:snd` | Sound on or off. |
| `mq:tapped`, `mq:ntf:seen`, `mq:ntf:arch` | Notifications and UI hints. |
| `mq:undo51` | Copy of the data taken before the last "Load data from a file", for Undo. Never exported. |

sessionStorage `mq:msg51` carries the "Data loaded" message across the reload after a load or undo.

---

## 5. The ride system (where most new work happens)

### Routes: `RT10[routeId]`

```js
RT10.myroute = {
  st: [ ['Swargate','स्वारगेट',0], ['Katraj','कात्रज',8], ... ],   // [English, Marathi/Devanagari, km from start (, tag)]
  rg: [ [0,'city'], [8,'hills'], [20,'deccan'] ]                    // terrain from km X onward
};
```

- **Rail** terrain codes are `TRG` keys: `city`, `mumbai`, `plains`, `deccan`, `hills`, `coast`, `desert`, …
- **Road** terrain codes are `rcity`, `rghat`, `rdeccan`, `rcoast`, `rplains`, `rtemple`, …, mapped through `RRG10`.
- Km values must increase. Every station needs a Devanagari name.

### Rides: `TR10[rideId]`

| Field | Meaning |
|---|---|
| `name` | Shown in the picker and the trip card. |
| `m` | Mode: `'rail'`, `'road'`, `'sea'`, … |
| `v` | Vehicle kind: `emu`, `bus`, `truck`, `bullet`, … |
| `sv` | Sub-kind, e.g. `'metro'`. |
| `sk` | Skin, e.g. `tmp` (classic van), `tvan` (touring van), `evan` (electric van), `mb` (minibus), `midi` (midi bus), `tbus` (touring bus) for private shared rides. |
| `r` | Route id in `RT10`. |
| `u` | Unit, `'km'`. |
| `vr` | Speed range; recomputed from `rh`. |
| `lp` | `'shuttle'` means out and back. |
| `sp` | Top speed on the dial. |
| `dw` | Halt minutes. |
| `amb` | Background sound layers. |
| `tx` | Second tap sound. |
| `op:'private'` | Private operator (stops only at big pickup points, `PKP16`). |
| `ns:1` | **Non-stop**: passes every intermediate stop. |
| `allst` | Stops everywhere. |
| `ss` | Stopping pattern on a shared line. |
| `cl`, `lb` | Livery colours and side label (road). |
| `vmx` | Top speed (road). |
| `gt` | Grand Tour coach. |
| `fut` | Future/planned mode (goes to its own picker group). |
| `cm:1` | Concept metro (v50). |
| `md:{c:[col,col2], s:style, b:[body grad 3 stops], f:front colour, nm:line name}` | Metro livery. Styles are `band`, `twin`, `skirt`, `roof`, `split`, `wave` (drawn by `stp50`). |

### Journey time: `RHX[rideId] = hours`

Real end-to-end time. It must be set **before** the RH15 merge (≈ line 6671). That merge sets `T.rh` and `T.vr` from route length / hours.

### Picker grouping

- `PK16` is the list of groups and subgroups.
- `cat16(id)` returns `[group, subgroup]`. For example, metros return `[1, T.cm?3:2]` (group "Mumbai and Pune locals", subgroups Metro / Concept metro), and private road rides return `[4, …]` by length.
- Groups are split into pages of 5–6, longest first.

The picker currently holds **386 rides**: about 125 long-distance trains, 28 locals and metros (10 concept), 24 MSRTC, 60 city buses, 49 private (incl. 20 shared vans and buses), 11 freight, 17 trucks, 43 domestic high-speed, and 29 international.

### Recipe: adding a corridor (exactly how v50 did it)

1. Add `RT10` route(s) with stations and `rg` terrain.
2. Add `TR10` ride(s) pointing at them.
3. Add `RHX` hours.
4. Insert all of this in the v41/v50 block (~line 6121–6155) so it comes before the RH15 merge.
5. If it needs a new picker home, extend `PK16` and `cat16`.
6. If it needs a new look, extend the relevant draw function (`mcar13`, the bus skins at ~7313, the small vehicles at ~7458).
7. Reload the preview. Open a quest, pick the ride (button `#stPick`, picker dialog `#pk15`, rows `[data-id]`), and check the console for errors.

---

## 6. Other features worth knowing

- **Daily picks (v48).** Each quest shows 3 suggested rides, one per duration band (short / medium / long tercile of rides that fit the quest). There are 3 re-rolls a day, and picks carry over across days until they no longer fit.
- **Journey planner (v42–v44).** For quests 1–5, a RAPTOR search builds multi-leg journeys with changes. Every ride runs on a real timetable in that quest's world.
- **Full screen (v43, v49).** On phones the button gives the scene close-up. On desktop (fine pointer, ≥761 px) it offers a menu: **Scene close-up** or **Presentation** (the whole quest card scaled to fill the screen like a slide; Esc exits).
- **Stops (v16, v45–v47).** Station types, meal halts, platform-1 buildings with stalls, door queues, and a bus-side stop platform. Halts freeze the scenery (`J9.v=0` while `halt>=0`).
- **Scenery speed (v17).** Scenery moves at the true km/h on one fixed px-per-km scale per trip.
- **Share or back up your data (v51).** Settings → *Share my data* writes `money-quest-data-<date>.json`: `{app:'money-quest',kind:'data',v:1,ver,at,S,mq:{every mq: key}}`. Phones get the share sheet (`navigator.share` with a file); computers download it. *Load data from a file* validates it, shows a summary, and offers **Add to my data** (adds assets, loans, quests and bonuses not already there; keeps salary and settings; `mq:` keys only where missing) or **Replace my data** (everything except theme, hide, sound and saver). Both snapshot first to `mq:undo51`; *Undo last load* (tap twice) restores it. Loading cleans bad entries (unknown asset types become cash). Code: `share51`, `read51`, `addData51`, `replaceData51`, `undo51`, `ask51`.
- **New-version notice (v51).** `ver51()` fetches `sw.js` (4 s after load, every 10 min, and on return to the tab, at most every 5 min), reads `money-quest-vNN`, and if it differs from `MQV` shows a bar with **Refresh**. This only works if every release bumps both numbers.
- **Battery (v51).** The quest scene used to redraw at the screen's full rate (60–120 fps) on two canvases at 2× density. Now `qdTick` is gated by `pwFps51()`: 30 fps on touch screens, 60 on computers, 1 fps while the scene is scrolled out of view (IntersectionObserver on `#qdStage`), 0 when the tab is hidden. `pwDpr51()` sets canvas density: 1.5× on phones, 2× on computers. The home ticker runs at 10/s only when visible, 1/s behind an open quest. With a quest open, the home screen and its blurred backdrop are hidden. **Battery saver** (Settings: Auto/On/Off): 15 fps, 1× density, no `backdrop-filter`, no backdrop, and infinite CSS animations paused through `document.getAnimations()`. Auto turns it on below 20% battery when not charging (`navigator.getBattery`, Chrome/Android only). Measured at phone size: drawing work fell to about half; with saver on, to about a quarter.
- **Suburban locals (v52).** `car52` draws every local coach; `LV52` holds the three liveries (`cl` maroon and cream, `bl` blue and white, `ac` white and purple) and `LOC52` maps route id to livery (default `cl`). `even52` spreads windows evenly between door frames. Doors stay at 27% and 73% of the coach because boarding, queues and `DO44` depend on it. MEMU, DEMU and metro trains have their own drawers.
- **Coaches, wagons and buses (v53).** `coach53` draws Indian Railways coaches from the types in `CH53`: `sl` ICF sleeper, `gen` general with four open doorways, `ac3` red LHB, `cc` light-blue chair car, `vis` Vistadome, `dd` double-decker. `RK53` says which type runs at each position for `icf`, `mail`, `lhb`, `raj`, `shat`, `vista`, `jan`, `dd`. `wag53` draws covered (`bcn`), hopper (`boxn`), tank (`tank`) and container (`ds`) wagons; `wagon10` still draws the car carrier, cement and parcel wagons. `bus53` draws four bodies: `ord`, `ac`, `ev`, `slp`; `ROAD10.bus/lux/ecity/msl` only choose the body, colours and label. Doors must keep calling `door46`/`rec46`, because boarding snaps to them.
- **Locomotives (v54).** `loco54` draws main-line engines from `LC54`: `wap7` (white and blue, flat front), `wap5` (white and blue, rounded nose), `wag` (navy with a yellow line), `wdm` (maroon and cream diesel, one cab), `wdp` (blue, white and yellow diesel, two cabs), plus `dq` and `ody`, which keep those trains' own colours. `el54` picks the engine for a ride: ordinary blue trains get a diesel (`wdm` under 350 km, `wdp` above), goods trains go by route. `DO44` holds the boarding-door distance and must match the engine length (4.9h). The small toy-train engines still use `loco10` or their own drawing. The steam engine in the reference picture was left out at the owner's request.
- **Train make-up and couplings (v55).** Hauled trains have a fixed length (`n55`): since v66 14 coaches or 24 wagons, and 20 or 40 on routes of 350 km or more. `van55` puts the guard's brake van last on every train and a luggage van just ahead of it on the long ones; the owner does not want vans or pantry cars in the middle, so the v53 pantry car was removed. Each train keeps one colour family (`RK53` for coaches, `LV55` for its vans). Goods wagons of one kind run together and `brk55` draws the goods brake van. `cpl55` draws buffers, coupling, air hose and (between coaches) the gangway bellows; `tail55` draws the tail lamp and LV board. The gap `GP55` is part of the `DO44` boarding distances. Locals, MEMU/DEMU, Tejas, Vande Bharat and bullet-train sets have no brake van but do have couplers. Metros are unchanged.
- **Private shared vans and buses (v56).** One drawer, `shr56`, with sizes in `SH56`, draws six vehicles from the owner's picture: classic van, touring van, electric van, minibus, midi bus and touring bus. They replace the v41 tempo, jeep, van and minibus on all 20 private shared rides (`s_*` and `sj_*`; ride ids are unchanged, names were updated). The owner asked to leave out the autos in that picture. The two shared vans and the minibus run with the door open; the electric van, midi and touring bus open theirs only at stops (`J9.ds46`). `dr56` gives the door position, so people board at the real door. The electric van has no exhaust and uses the electric sound.
- **Sound.** Everything is generated live with Web Audio and is off until the user turns it on. Announcements use the browser's speech voices.

---

### 3D ride view (v57 to v81)

- **What it is.** A "Ride in 3D" button in the scene's chip row (`#st3d`, just "3D" on phones) opens a full-screen 3D view of the same ride. 2D stays the default. **Every ride since v64**: all trains, goods trains and road vehicles (`can57`; only when WebGL 2 works).
- **How it connects.** `open57()` imports `ride3d.js?v=MQV` and calls `open({get, livery, close, q})`. The view calls `get57()` on every frame for position, speed, stops, regions, bridges, doors, daylight and quest progress, so the ride is never simulated twice. `livery` is the ride's 2D colour scheme, so both views match. A new `key` (ride, lap, direction) makes the view rebuild its route.
- **While it is open**, `PW51.r3` is set: the 2D journey keeps its timing but skips drawing, the engine runs at 30 fps (15 in Battery saver), the rest of the page is `inert`, and a history entry makes the phone's Back button close 3D only. Forward does not reopen it.
- **Quality.** Computer 60 fps, phone 30, Battery saver 20 with no shadows, shorter view and fewer trees. Reduced motion: no camera glide.
- **Inside the source:** regions are in `RG` (city, plains, deccan, coast, hills, desert, south, east), the land is made in 120 m pieces around the train from seeded noise, so the same place looks the same each time. Everything is our own geometry; nothing is copied from other sites, and there are no image or model files.
- **Train (v58).** `coach()`, `bogie()`, `wheelset()`, `gangway()` build the set. Wheels turn with the distance covered (`roll`), capped at .42 radian a frame so they never seem to stand still or run backwards.
- **Cameras (v58).** Chase, front, side, aerial, orbit (v64 added three, see below). Orbit drifts until touched. Zoomed in, the side view aims at a bogie; at a station it shows two doors and sits above the panel (`lift`).
- **Screen layout (v59).** The scene comes first: one slim strip at the bottom (speed, next stop, progress line, cameras). Trip details (same figures as the 2D panel, read by `info57`) are a small card under the top-right buttons; open by default on windows wider than 900 px, closed on phones, remembered in `mq:r3dt`. A tap on the scene hides all controls; another tap, Esc or Tab brings them back (`clean`). "Timetable" opens the app's own dialog over 3D.
- **Light (v58).** Follows the real time of day by default; the button steps Live, Day, Night.
- **Passengers (v58).** `folk()` places everyone from the seconds since the train stopped, so opening 3D in mid-halt shows the right moment. Order as in 2D: doors open, people get off, the queue boards one by one, doors close. Nobody gets off at the first stop or boards at the last. Battery saver uses every second door. The user's own named figure and the tea stall of the 2D view are not in 3D.
- **Not there yet:** real map terrain (the land follows the region names, not the true landscape).
- **Trains pulled by an engine (v60).** `rake60(T)` in `index.html` lists the engine and coaches from the same tables as the 2D drawing (`LC54`, `CH53`, `RK53`, `LV55`/`van55`), so a change there shows in both views. In the source, `engine()` draws four body kinds (box, aero, hood, dual), `hcoach()` every coach type and the luggage and brake vans, `bellows()` the passage between coaches, and `hauled()` puts the train together with shared shapes.
- **Land that matches the trip (v61).** `WK61` in `index.html` lists named tunnels and viaducts by station and offset; `works61` adds them to `J9.F.tn` / `J9.F.br`, which 2D and 3D both draw. Regions are in `RG` (3D source), with `like` / `al` aliases for lands abroad.
- **Locals and metros (v61).** `unit60(T)` hands the 2D livery to `ucar()` (one car) and `units()` (the set): 12-car locals, 3 or 4-car metros. `o.metro` sets `EV`, which lowers the ground so the metro runs on a viaduct with a road, moving traffic and raised stations.
- **Tejas, Amrit Bharat, MEMU, DEMU (v62).** Tejas is a hauled rake (`HS60`). Amrit Bharat has an engine at each end: `rake60().rear` in 3D, `abh62` in 2D, engine colours in `LC54.abh`. MEMU and DEMU use `ucar()` with `kind:'mu'` (8 cars, yellow cab from `S.cab`; `diesel` means no pantograph and an exhaust on the roof).
- **Bullet and semi-high-speed trains (v62).** `hsr62(T)` in `index.html` turns the 2D colours (`lv` over `HD18`, or `cs`) into a livery and names the nose. `NOSE` in the 3D source holds each nose as two curves (height and width along the length); `shape()` sets nose, car length and height before the train is built, and resets them for Vande Bharat. `o.hsr` puts the line on a viaduct like a metro, with full-length stations and a service track instead of the road.
- **Checked (v62), on a desktop browser only:** all the trains above, all 16 nose shapes in use, two-level bullet train, a station halt with doors open, sea bridge, undersea tunnel and its mouth, night, phone-size layout, Vande Bharat unchanged. **Not tried:** a real phone.
- **Checked (v61), on a desktop browser only:** white/blue, maroon and AC locals; Mumbai Line 1, Pune Purple and two concept metros; doors, night, phone-size layout, undersea tunnel, sea bridge, Dudhsagar, 2D tunnels. Inside metro stations the orbit and chase cameras are clamped between the walls. **Not tried:** a real phone, Nagpur and the other metros.
- **Coach spacing (v60).** The 3D track weaves, so route distance is not distance along the rails. Place anything attached to the train with `along(s, metres)`; plain `s + metres` opens gaps of up to 60 cm between coaches on bends. `HG` is the gap between coaches, `EG` the gap behind the engine (buffers touch).
- **Goods trains (v63).** Containers (also double-stack), coal, tank, covered and mixed wagons with a guard's van, in the 2D order and colours. `wagon()` in the source draws one wagon.
- **Road vehicles (v64).** `road64(T)` in `index.html` turns the 2D colours into a livery and a `kind` (ord, city, ecity, sleeper, truck, container, tanker, vans and so on); `bus64`, `lorry64` and `motor64` in the source draw them. `RD` is set when the ride is on a road.
- **Roads (v64).** `roads64()` sends the road types along the route (`rb`: city, highway, expressway, ghat, single lane, unpaved) and its flyovers, bridges and tunnels (`rx`). `prof` / `rd(s)` give the cross-section at a point and blend between types, `roadway()` builds road, median, rails, shops and lamps. `stK` decides what a stop is: bus stand, city stop, food stop, truck stop or toll plaza. A red light appears only when the 2D ride is stopped at one.
- **More cameras (v64).** Window seat (press again for the other side), Wheels and Passing (you stand beside the track or road), eight in all, keys 1-8 in button order.
- **Weather (v64).** The cloud button steps Auto, Clear, Rain, Fog. Auto uses `wx64(T)`, the weather the ride already has. It changes the picture and the rain sound only, never the ride.
- **Sound follows the camera (v64).** The view reports camera, tunnel and rain about eight times a second through `o.cam`; `cam64` in `index.html` changes the volume and tone of the app's own sounds. `end57` puts them back.
- **Checked (v64), on a desktop browser only:** every one of the 407 rides opens in 3D without an error; bus, truck, container, tanker, city bus and van seen from several cameras; bus stand with people, food stop, toll plaza, ghat road, tunnels, creek bridge, flyover, red light, rain, fog, night, phone-size layout. **Not tried:** a real phone, and the sound changes were checked as numbers, not by ear.
- **People on footpaths (v65).** `walk64()` moves walkers, runners and people eating as they walk along town footpaths; `stall64(k)` places snack carts (drawn in `roadway`) with a vendor and three people eating. Nobody on the footpath is drawn standing idle any more. People waiting at a bus stop are still `folk(rt)`.
- **Slow traffic fills the road (v65).** `jam65()` in `index.html` sends the current queue (`J9.Pf.jm20`) to 3D as `jam`; `fill64` / `jam64` pack every lane on both sides, and `cars64` hides its normal cars there. In 2D `trf20` fills our lane across the screen and the oncoming lane too (`J9.jmX` is that stretch; the normal oncoming cars skip it).
- **Windmills (v65).** The blades are a separate mesh per windmill (`THING.rotor`, list `c.T` of each chunk) and turn twice a minute; the 2D `turbine` and `windmill` use the same speed (`J9.t*.2094`).
- **Longer trains (v66).** 2D: `n55`, DEMU/MEMU 12 cars, locals 15, metros 6. 3D: Vande Bharat and bullet trains have 16 cars; other trains take the 2D count. `PLH` (half the platform length) grows with the train but never past 0.4 of the smallest gap between two stations.
- **Back view (v66).** Camera mode 8 (`CAMS`, `pose1`): from the last coach, looking back down the line. The last vehicle is hidden and more of the land behind is kept (`AH` / `BH` swap in `setCam`).
- **Ten lands around Mumbai and Pune (v66).** `creek`, `bhorghat`, `maval`, `fort`, `cane`, `vine`, `onion`, `jambha`, `cotton`, `works`; road versions have an `r` in front. Nobody types them into routes: `land66(R)` works out where each km of a route is from its station coordinates and swaps the general land for one of these inside the zones in `ZN66`. The original list stays in `R.rg0`, and `BS66` gives the older land each one behaves like (speed, sound). 2D drawings are the `TRG` entries plus the `K9.*66` pieces; 3D is `RG`, `THING` and `EXQ` (room, distance) in `3d/ride3d.src.js`. To add a land: one `TRG`, one `BS66`, one zone, one `RG`, one `RN` line. `RTX10` routes are made while the page loads and each ride keeps that object, so change them in place, never delete them.
- **Five more lands (v67).** `beach`, `estuary`, `mango`, `tirth` (temple town and river ghat), `caves`, in 2D (`TRG`, `K9.*67`) and 3D (`RG`, `THING`). The four new routes name their lands directly in `rg`; `ZN66` zones also bring `mango`, `tirth`, `caves` and some `beach` to existing routes. In 3D, `est:1` puts water on both sides of the line (sea on the right, estuary on the left), and `FL67` lists the things that stand in the water or on the bank (boats, sea fort, ghat steps).
- **Four routes (v67).** `demu_ph` (Pune–Phaltan DEMU), `odyssey` (Deccan Odyssey, coach type `ody` with its own maroon and gold engine), and two concept metros, `k_coast` (Alibag–Ratnagiri) and `ashta` (the eight Ganpati temples). Distances and times on the concept lines are estimates.
- **Three routes (v68).** `cap3` (Three Capitals Metro, Raigad–Pune–Satara–Kolhapur; `md.ft` gives its stations fort walls, bastions and flags, in `mstn13` and in the 3D station code), `rack` (Sahyadri rack train, `sk:'rack'`, four red cars; the toothed middle rail is drawn on `bhorghat`, `kaas` and `straw` only, in 3D through the land flag `rk`), `maharaja` (Maharajas' Express, coach type `ody` with `sk:'mjx'`). Distances and times are estimates.
- **Five lands (v68).** `straw`, `kaas` (3D flag `vl`: the ground drops into a deep valley on the left), `raja`, `rajwada`, `tiger`. `KB66` now also covers `desert` (`t`), so zones can replace desert. Level-crossing roads are laid in short pieces and stay above lake water.
- **Window seat (v70).** `CB70` describes one cabin per kind of vehicle (`vb`, `ac`, `slp`, `emu`, `metro`, `coach`, `cbus`, `bus`, `cab`): window pitch and size, colours, seats, curtains, bars, handles. `cab70` builds it for the right-hand side and it is mirrored for the left. The material is unlit, so the shading is baked into the colours. Raindrops are a separate mesh that slides down the glass.
- **Hill lands and city types (v71).** Lands `chai, shola, darj, deodar, garhwal, aravli, satpura, araku, hampi, khasi`; cities `ctmum, ctsub, ctpun, ctdel, ctjai, ctkol, ctblr, ctche, cthyd, ctbaz`. 2D: `TRG` with `CT71` (city table), `bld71`, `LM71`, and `stct…` for the street side seen from the road. `cty71(g)` answers "is this a city?"; do not test for `'city'` directly. `ZN66` zones pick the land from coordinates and `NM71` picks a city by name. 3D: `RG`, `CTN`, `CT`, and `bl71` which builds one building (shop fronts or plain backs).
- **Shadows (v71).** `sun` draws the sharp shadow of the train every frame (75 m to each side, 210 m along the track). `far71` is a second shadow picture of everything that stands still, 600 m each way, redrawn by `wide71` only after 45 m of travel, new land or a turn of the sun. A patch to `ShaderChunk.lights_fragment_begin` joins them; after a three.js upgrade the build throws "v71 shadow join" on opening 3D if that text changed. Battery saver has no shadows. In 2D, `metro13` paints a strip under the viaduct.
- **Halt length (v71).** `mh` on a ride is its longest halt in minutes. With it, halts stay between 3 and `mh` minutes unless the whole trip is short (then they shrink in step). Used by `odyssey` (`mh:5`).
- **Deccan Odyssey (v71).** The railhead for Ajanta is Jalgaon, not a stop called Ajanta Caves Road. The loop is 2,352 km and ends at CSMT. Stations between the tour stops are places it passes; the real train's path between them varies.
- **v72 Vande Bharat.** `SVB`, `SVBO` and `SVBS` in `index.html` carry `vb:1` and a painter `pt` (`pt72`) that draws one side of a car: 146 units = body height, nose tip at x 22. `car72` uses it in 2D; `ride3d` wraps the same picture round the 3D cars, so change colours or shapes in `pt72` and both follow. The 3D nose is `NOSE.vb`; windscreen, lights, lettering, badge, emblem and train number are placed in the same units inside `coach()`.
- **v81 turning back at the end of the line.** `prof12` gives shuttles a long last halt (`wl`, up to 100 s) and a short first one. In `3d/ride3d.src.js`: `ends81` marks the ends (`TE` = where the rails stop, `DEAD81` = names of dead-end stations, `HE81` = engine length that must go round), `head81` draws buffers, concourse and head building, `turn81` drives everything in the last halt (`T81`: engine run-round, driver changing ends, bus U-turn on `path81`), `swap81` changes the lamps, `ex81` keeps the ground clear. No turn on the last trip of a quest for road vehicles (`fin`).
- **v81 locals.** `sub81` in `index.html` gives the Mumbai suburban kilometres of a route; inside them `pick81` makes 5 of every 6 other trains a local.

### Vehicle models and duty roles (v84)
- Models are in `vehicles/`. Wheels roll with the speed and doors open at halts. The 6 high-speed trains, goods wagons and trucks still use the drawn versions.
- Duty roles are on every quest: `DU5` names the six roles. Rosters come only from the core timetable (`core51`, `duDep`); `duReal` checks each trip against it. Never invent departure times.
- `duGet(q, role)` keeps a roster filled to the end of the day after tomorrow. `duDays` draws the three days, `duTag` the Now / Next card in 2D and 3D, `duCard` the card on the quest page.
- `trp57(id)` gives trips done and total for a ride on this quest; 3D shows it next to the quest percentage (4 decimals).

### Four seats and a dashboard for each vehicle (v90)
- Camera modes: 1 Driver front, 10 Driver back (leans out on the right), 11 Rear front (leans out at the back, looks ahead), 8 Rear back. Lorries: 8 = helper leaning out on the left, 11 = passenger seat. They cut straight to the seat, no glide.
- `3d/cabs.src.js` draws the insides: tables `RAIL` and `ROAD` have one row per vehicle type (desk shape, colours, instruments). `cab9(m)` in `ride3d.src.js` picks the row. `lo9` places the leaning cameras, `in9` is how far the cab window is behind the tip.
- Amrit Bharat (`K.rear`): `amrit_engine` at both ends (`last3` is the back one), `amrit_sleeper`, `amrit_guard`.
- Namo Bharat: any metro ride with `md:{namo:1}` plus its flat colours uses `namo_front` / `namo_middle` and the `namo` desk. No ride uses it yet.

### Cameras and bus turnarounds (v83)
- Cameras: `orb[m]` is where the user wants the view, `eye[m]` glides to it (`aim`), `held[m]` = the user set it, so nothing moves it until its button is pressed again. Ground clearance is `H83` and tunnels `deep83`: both start early, so the camera never jumps.
- Every view takes a coach (`FOC`, `coach83`, `step83`, `ord83`; Front and Back lean out at that coach's door, `lean83`). The picker is hidden for road vehicles. Zoom buttons: `data-zm`.
- End of a bus route: `BIG83` names the big bus stations. There (`yt83`) the bus turns inside the yard round an island platform. City buses and roadside stops (`op83`) have a stop on both sides: down on this side, U-turn, board on the other. Path `path81`, times `tl83`, boarding spot `load83`.
- Other vehicles never go faster than they can brake from (`over74`).

### 24 new routes (v91)

- Data and script: `4_Source_Data/5_new_routes` (outside the app folder). New `RT10` routes carry `n91:1`; `RHX` holds the published end-to-end hours, and `pos12` makes everything else, as for older rides.
- **Station-name lists `B91`/`C91` and points `GEO91` are only for `n91` routes** (`new91(T)`, `geo40`). Merging them into the shared lists moved the times of about 100 older rides. After any change to those lists, compare the times of all older rides.
- `LAND91` swaps the general hills of a new route for the real kind (Aravalli, ghat, tea hills, Beas valley). Scenery only: `rgS` keeps the older list for the times.
- 3D: underground stations with glass platform doors that follow the train's doors, a tunnel under the river, ramps, Howrah and Chennai fronts, Nagpur, Kashmir and Namo Bharat stations. `ORG91` picks the bus owner's name from the number plate's state.
- `tun25` draws rock over hill tunnels; water and fish only under the sea.
- No published end-to-end time was found for the Nagpur metro lines (pace of the game's other metros) and Kolkata Green Line (scaled from Sealdah to Sector V).

### Night light only from windows (v98)

- Before, each coach laid one full-length lit strip on the ground. Now `spill3` in `3d/ride3d.src.js` draws one soft patch per window, as one mesh per coach.
- `WN3` lists the lit windows along each model (cm from the coach middle; two lists when the sides differ). `YN3` gives the glass heights. Update both when a vehicle model's windows change. Coaches drawn in code find their windows themselves (`winG`).
- The same lists limit the glow on the painted far models, so near and far coaches light the same windows, toilets included.
- `mSpillS` is the patch material for coaches where people sleep; it dims with `sT3`.

### Ride list, hideable duty box, turn-round at the last station (v97)
- **Ride list** (`pk15Open`, `rf77Draw`, `RF77`, `TAB77`, `CLS97`, `SRT77`): kind, then class, then ride. Rows show start and end only, distance and average speed. Sort order is kept in `mq:rf97`.
- **Duty box:** `DUT.off`, kept in `mq:r3du`. The cross hides it, a small Duty button brings it back.
- **Turn-round, 3D:** the way back is the same place turned half a circle (x becomes 4.7 - x). `t.rp` marks an end station whose platform is on our right; `lazy73` puts the train there and `yard77` draws the crossover to the main line.
- `rev81()` reverses the coaches when the direction changes (`RV81`): hauled trains and wagons are moved and turned, the tail lamp goes to the new last coach; train sets with a cab at both ends only swap coach numbers (`no81`). The goods brake van stays last. Goods yards are as before.
- **Turn-round, 2D:** `rv55(i,N)` gives the coach at place i. Do not use it in `rake60`/`rake63`: 3D reverses by itself.

### Platform 2 on the way back, and no trees on the line (v96)
- **Turned stations.** `t.mir` (set in `route()`, 3D) marks a station on a return trip (`MR`). `PM73` is the mirrored layout; `pl73(t)` gives a station's platforms, `pf73(t)` ours, `our73` / `no73` which one is ours and its number. `yard77`, `SW73`, `bld73`, `bridge85`, the boards, stalls, crowds, standing trains and the station camera all go through these. Never read `PL73` or `LX73` directly for a station.
- Our train then stays on the main line (`LN` = 0) with the platform on its left, so the doors did not change. No times changed.
- Goods yards are not turned. The two ends of the line (`tp` `term`) are, see the section above.
- Metro boards say "Platform 1" or "Platform 2" (`ev96`).
- 2D: `bk96(i)` in `index.html`; the far platform is number 2 with a low wall. The main building is on our side, so it is not drawn.
- End stations pick the platform from the station's name, not its distance, so both directions get the same one.
- The Namo Bharat board above the windscreen shows the last stop (`dress`, `namo_front`). It said MODIPURAM on every line. `dp` in a paint job says how far back from the nose to paint.
- **Trees.** `free()` now keeps everything 4 m away from every side track (`yard77` + `at77`). Before, only the platform area was kept clear, but side tracks run on for hundreds of metres past it.

### 20 Namo Bharat concept lines (step 21, v96)

- Data and scripts: `4_Source_Data/6_namo_bharat_lines` (outside the app folder): `lines.js` (stops, places, colours), `measure.js` (path along the real highways, smoothed to railway curves), `add_lines.js` (writes the marked block in `index.html` and the tracks in `map.js`). Never edit the block by hand.
- Ride ids `nb_*`: concept metros (`sv:'metro',cm:1`), so duty role Metro, finder tab Future. Hours are km / 90, the average of the real Delhi to Meerut line.
- Coordinates come from `GEO96` through `st.g96` in `geo40`, only for these routes. Do not merge them into `GEO26` or `GEO91`: that would move older rides.
- Lines that share stops share the same track on the map. The lines run on the ground (`grd:1`, no `psd`), on ordinary railway track with ordinary stations, level crossings and bridges. `works61` turns their `ug` stretches into railway tunnels named "Ghat tunnel". `cm` keeps their duty role (`cat16`: Metro) and gives every stop the same halt (`prof12`), so the change of station type moved no times. Delhi to Meerut (`r_rrts`) stays elevated and underground, as in real life.
- Bridges: in 2D (`brg13`) and 3D a name that ends in "bridge" or "Barrage" now crosses water. Only viaducts and Anji Khad stand over a dry valley. This also changed older rides (Ganga, Narmada, Mahanadi, Godavari, Farakka and others), looks only.
- `hd` (minutes) holds a train at the shared end, in `prof12`, so lines that share a track leave 4 minutes apart. Keep `pt:1` on all of them. Lines of different length still overtake each other on the live map now and then: within 2 km for 3 to 5% of the time they share a track. Each 3D ride shows its own train only.
- `map.js` is rebuilt from `2_Old_Versions/v94/map.js`. If another step changes `map.js`, point `BASE` at that newer copy.

## Scenery that arrives late (v95)

On a slow connection the ride starts before the scenery files are here. `make3()` in `3d/ride3d.src.js` is tried each frame until all five sets are loaded; land built after that uses them. Land already in view stays as it is (`n3` on each piece says which kind it is), and `old3` keeps new buildings and trees from reaching over the border into old land.

### 15 more buildings (v94)

Two more scenery sets, `scenery/more_houses.glb` (7) and `scenery/more_town_buildings.glb` (8). `LOOK3` says which land gets which: `h` houses, `b` town buildings, `m` landmarks. `ROW3` puts old-town houses in the city rows (Jodhpur, Jaipur, Udaipur, Goa, Guwahati, Mumbai). `WD3` is half the room a wide building needs, `WIN3` the height up to which windows glow. Dhabas stand beside open roads with their front to the traffic. All go through `bld3`, so nothing overlaps. If one set fails to load, the game draws its simple houses as before. No times changed.

### 3D and 2D agree, roster history, yourself at the station (v93)
- **3D showed a train km away from where 2D had stopped it.** Opening a quest link directly ran the ride engine before the bus record `BS66` existed, so 3D fell back to a wrong position. It is now defined before the engine starts. When testing rides, also test by reloading straight on a quest link.
- **Roster:** past days can be opened, showing what was done.
- **Between two duties in 3D:** a choice between the next train or bus and yourself at the station (eating, talking and so on), with people drawn in `ride3d.src.js`.
- **Pimpri to Pune:** the stations in between are drawn in 3D. Stops and times are unchanged. The Pune-Lonavala local (`m_pl`) still passes Kasarwadi and Dapodi, though real locals stop there: changing it would move the timetable.

### Wheel sound and underside (v92)
- `rail16` in `index.html`: wheel beats come from metres travelled (one beat per rail length: 13 m jointed, 18 m metro, 26 m others), never from a timer or chance. Nothing below 2 km/h or in a halt. Do not add ticking sounds that ignore the speed.
- `under3` in `ride3d.src.js` closes the space between the two sides under the floor of every `.glb` rail vehicle; `under4` does the same for vehicles drawn by code. New rail vehicles get it from `bogie_at`, `axles_in_bogie` and `floor` in the file. Check the Wheels camera: no land may show through.

### Live map (v82)
- Button `#qdMap` on every quest; `open82` in `index.html` loads `livemap.js` and `map.js` and hands over the ride clockwork (`route10`, `prof12`, `pos12`, `dir39`), so the map and the ride view show the same place. The ride on screen uses `J9` directly.
- `livemap.js`: `where(r, now)` gives a ride's place; `line(T)` joins `map.js` legs into one line with timetable kilometres; `labels` decides which names show at which zoom (`need`, `lim`); `drawTop` draws icons, number circles and ride names. The base picture is drawn 140 px larger than the screen and slid (`slide`) to stay smooth.
- `map.js` `R[route]` is `[stop, line, stop, line, ...]`. A route missing there (world tours, or a new corridor) falls back to `mpRoute26`: straight lines between the `GEO26` places.
- State borders only are drawn, no international ones. About 45 of 1,149 road legs and concept lines are plain curves, not surveyed roads.
- Back closes the list, then the ride card, then the map (`LM82`, history state `lm`).
- **v80 real stations and distances.** `stations.js` exports `S` (names), `P` (stretches: length, then station and km pairs) and `V` (stretches per route, minus = reversed, 0 = no data). `KM80` in `index.html` holds the corrected km of each stop and moves scenery and bridges with them. If a stop is added to or removed from a real rail route, `KM80` for that route no longer fits and is skipped, and `V` must be rebuilt. Source: OpenStreetMap stations and track (shortest path along the rails between two stops), datameet/railways, Wikidata names. The OpenStreetMap credit in the 3D details panel is a licence condition: keep it. No data: planned lines, metros, concept lines, rides abroad, Pen to Dolvi, and the parts of Bharat Parikrama without a railway; there only the route's own skipped stops are passed.
- **v73 stations.** `pass80(T,R)` in `index.html` (v80, replaces `all73`) gives `pass` (stations between stops) to the 3D view, with `rv`. In `3d/ride3d.src.js`: `tp73` sets each station's kind, `PL73`/`LX73` its platforms and extra lines, `th73` its style, `bld73` its building, `stalls73`/`stall73` the stalls. `LN(q)` is the train's sideways shift onto a loop line; `wl()` is `wp()` plus that shift and is used for the train, cameras and passengers. `MR` flips `H()` for return trips. The ST stand is in `roadway()`; its bus shift is also in `LN`.
- **v74 cameras, seated passengers, traffic.** A "Look at" picker (`.r3-foc`, `foc74`) shows in Orbit and Window: `FOC` picks the coach Orbit circles, and `wc` the coach Window sits in. Orbit zoom goes 3 m to 1500 m. Window can turn to 2.7 rad to look down the coach. `sit74` draws up to 60 seated people (instanced) in the Window coach. `over74` runs before `cars64`: cars keep their own lane index `k` and speed `cv`. A car behind a slower one changes lane if the next one is clear, otherwise it slows down. Our bus (`OVX`, added to `wl` for road) pulls out only when the passing lane is clear 110 m ahead and pulls back early if blocked. Cars just ahead of it in its lane move over or speed up.
- **v76 seasons, rain, sound, sights.** `index.html`: `tod9` sunrise/sunset follow the month; `sea76()` gives the season (monsoon Jun-Sep, post Oct, winter Nov-Feb, summer Mar-May) and goes to the 3D view as `G.sea`; `dayWx` picks weather by season; `heavy76` makes some monsoon rain `heavy`. 3D: `weather()` handles `heavy` (darker sky, closer fog, harder rain, lightning `fl76`), ghat fog (`ghat76`, bhorghat and jambha regions), and `wt76` wetness. `seaPal76` changes the RG field and leaf colours by season. `pud76` puddles in fields and in our road lane; `glass76` raindrops on the window and cab glass; walkers get umbrellas (`wU`) in rain. `snd76` makes track clicks with WebAudio, off until the speaker button (`data-snd`, saved in `mq3dSnd`). `lmk76`/`lm76` add sights by station name: city towers, Gateway of India, Sea Link, Duke's Nose, hill forts, temples, lighthouses, Konkan viaduct.
- **v77 traffic, stations, bridges.** `index.html`: route finder (`rf77*`, `tab77`), `lz()` lazy route scenery, `oth77(E)` lists the other trains, buses and lorries. The v76 track sound is gone. 3D: `T77`/`rail77` other trains, `t.p3` = we arrive on platform 3, `yard77` side tracks and crossovers, `V77`/`veh77` real models for road traffic, `WH77`/`roll77` turning wheels, `over74` = lane changes with sideways speed limits plus a last pass that never lets two vehicles overlap (nor our bus), using real widths plus a margin; traffic shifts with us when the ride jumps (`ls77`). Highway buses and lorries leave the road at stops (`LNS`: -16 at ST stands, -10.5 at food malls and dhabas); city buses stop at the kerb, `high77()` = up to 4 valley viaducts per trip on hill stretches (92-122 m, invented places, named "Sahyadri valley viaduct"), away from lakes, sea, stations and tunnels. Not done: city junctions with real turns. The road is still one path `Cx(s)`; it needs a separate heading per leg.
- **v78 chowks.** City buses only. `K78` = the junctions of the route (null on every other ride), `sg78` = straight legs and arcs, `pth(q)` = position and heading at route metre q; `wp`, `frame`, `build`, ground and cameras all use it. Turns alternate left and right so the streets never meet each other. `ok78`/`inZ` say what may stand where, `chowk()` builds the junction, `lamp78()` its lights, `go78`/`lim78`/`tz78` slow our bus and the others. Red lights of the app (`G.sg`) snap to the nearest chowk. Marine Drive (`cb_m1`) and `cb_m18` get no chowks. Traffic beyond 435 m is moved but not drawn, so newcomers are spaced before they show. **Crossing trains:** one shared rule, 5 to 10 km since the last one: `far78`/`met78`/`MT78` in `index.html` (also triggers the passing sound) and `X78` in the 3D file.
- **To change it:** edit `3d/ride3d.src.js`, run `node tools/build-3d.js <folder>`, then `node tools/check.js`.

## 7. Design conventions

- **Font:** IBM Plex Sans (https://fonts.google.com/specimen/IBM+Plex+Sans).
- Neutral surfaces, ink primary, hairline UI, light and dark themes.
- Icons are an inline SVG sprite; no emoji as icons.
- All scenery and vehicles are drawn on canvas in a flat 2D style. Liveries follow the real Indian operators (MSRTC, BEST, PMPML, Indian Railways). Concept trains and metros use original designs.
- Copy is plain, short and specific. Units are written out ("km", "h").
- The owner's global preference for web/UI work: use the **ui-ux-pro-max** and **design-resources** skills, and name the resources used, with links, in the summary.

---

## 8. How changes have been made

The file is too large and its lines too long for safe hand edits, so every version was made with a **small Node patch script**:

```js
const fs=require('fs');const F=process.argv[2];let s=fs.readFileSync(F,'utf8');
function rep(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+' for: '+a.slice(0,90));s=s.replace(a,()=>b);}
rep("exact old text", "new text");   // fails loudly unless the anchor occurs exactly once
fs.writeFileSync(F,s);
```

The loop for each version:

1. Back up `index.html`.
2. Run the patch.
3. Parse-check both `<script>` blocks:
   ```
   node -e "const s=require('fs').readFileSync('index.html','utf8');const r=/<script>([\s\S]*?)<\/script>/g;let m;while((m=r.exec(s)))new Function(m[1]);console.log('ok')"
   ```
4. Test in the preview at http://localhost:5173/:
   - Open a quest, e.g. `#q-fx-week`.
   - Pick rides.
   - Watch the console.
   - Screenshot the scene.
   - Check phone width (375 px) and desktop.

Temporary test hooks (global variables like `window.__X`) were sometimes added to inspect the closure. **They must be removed before shipping** (see the checklist).

---

## 9. Shipping checklist (do every time)

Since v51 most of this is automatic: `node tools/check.js` covers steps 2–5 and the version match, and the pre-commit hook (`node tools/install-hook.js`, once per clone) runs it on every commit. **Every release must bump `MQV` in `index.html` and the cache name in `sw.js` together**, and commit `sw.js` with it. Otherwise the new-version notice never appears.

1. In the test browser run `localStorage.clear()`, so nothing personal is cached and the dummy defaults show.
2. There must be no test files (e.g. `zz-test.html`).
3. `grep -c -i -E "<owner's real name or other personal words>" index.html` must return **0**. Ask the owner which words to check.
4. No test hooks left:
   - `grep -c '__F\|__J\|__T=\|__dl\|__pos12\|__ok16\|__horn\|__SN9\|__TR10\|__R10\|__hsr17\|__car\|__SEMU\|__RL\|window.__W\|__KM\|__NT\|__ST' index.html` must return **0**.
   - `grep -c -E "dbg45|ov46" index.html` must return **0**.
5. Both scripts parse (command above).
6. Copy `index.html` (and `sw.js`, `tools/` if changed) into the clone, commit as `vNN: <what changed, in plain words>`, and push to `main` **only when the owner says "Push it"**.
7. Check it is live: `curl -s https://sp2591996.github.io/money-clock/ | grep -c <a new function name>` until it returns ≥1 (usually under a minute).

The owner reviews each version in the preview before saying "Push it".

---

## 10. Version history (short)

| Versions | What came |
|---|---|
| Aug–Nov 2026 | Money Clock and Chronos timer merged into Money Quest. Then net worth, EMIs, AED/INR, projection, trend, recap, PWA, reminders, hide amounts. |
| v3–v8 (Dec 7–9) | Redesign (IBM Plex, masthead), quest pages with living scenes and daily postcards. |
| v9–v15 | Journeys: distance = time. Maharashtra trains and buses, sounds per vehicle, stations, signals, bridges, metro, announcements, timetable. |
| v16 (phases 1–9) | Picker groups, 35 trains, MSRTC/city/private buses, stop types, meal halts, terrain speeds, layered sound, bullet trains. |
| v17–v24 | Real-speed scenery, concept bullet/semi-high-speed corridors, 60 city bus routes, trucks, unique stopping patterns. |
| v25–v31 | International concept corridors with real geography and world map, redrawn bus skins, terrain in popups. |
| v32–v40 | Bharat Parikrama (all-India loop), station alerts, fixed One day / One week / 15 days quests, Grand Tour coaches, long-route maps. |
| v41 | Road formats, daily picks, small private vehicles (jeeps, tempos, vans). |
| v42–v44 | Journey planner, quest worlds, full-screen close-up, boarding. |
| v45–v47 | Busy platforms, sleeper berths, coach doors with queues, bus-side stop platform, countdown fit. |
| v48 | 3 daily picks by duration band, 3 re-rolls a day, picks carry over. |
| v49 | Desktop full screen: scene close-up or presentation mode. |
| v50 | 10 corridors (Mumbai→Pune/Nashik/Karjat; Pune→Baramati/Lonavala/Indapur/Lonand/Nashik/Satara/Solapur): a non-stop shared jeep or 17/20-seater van each, plus a 4-car concept metro each with its own livery. Metros follow route terrain. |
| v51 | Share or back up data (file export; load with add or replace, plus undo). New-version notice. Battery saving (frame cap, off-screen pause, lighter canvases, Battery saver setting). Release check script and pre-commit hook. The 87 kilometre-named metro stops now carry real village, phata and toll-plaza names. |
| (17 Dec) | Five terrain/horizon commits made with another tool were undone; the repo was set back to v51. |
| v52 | Suburban locals redrawn in three liveries (maroon and cream, blue and white, AC white and purple) with evenly spaced windows. |
| **v53** | Passenger coaches in eight types with realistic train make-up (general, sleeper, pantry, AC), four new goods wagons, and four new bus bodies (ordinary, AC seater, electric city, sleeper). |
| **v54** | New locomotives: three electric and two diesel designs, matched to passenger and goods trains; boarding lines up with the first coach door on these trains. |
| **v55** | Brake van last on every hauled train, luggage van near the end on long ones, one colour family per train, and matching couplings between engine, coaches and wagons. |
| **v56** | Six new private shared vehicles (three vans, three buses) on 20 rides, with open doors, visible seats and boarding at the real door. |
| **v57** | "Ride in 3D" for Vande Bharat rides: four cameras, day and night, eight kinds of land, stations with name boards. Separate file, loaded on first use. |
| **v58** | 3D ride: detailed train with turning wheels, orbit camera, trip details and timetable, live time of day by default, passengers getting on and off. |
| **v59** | 3D ride: slim bottom strip and small details card instead of the large panel, tap to hide all controls, orbit stays clear of platform roofs. |
| **v60** | 3D for all express trains pulled by an engine: engines, ICF and LHB coaches, double-decker, Vistadome, luggage and brake vans in each train's colours. Coaches join without gaps on bends, also on Vande Bharat. |
| **v61** | 3D land matches the trip (mountains, named tunnels, viaducts, Chenab arch, level crossings, regions); local trains and metros in 3D. |
| **v62** | All remaining passenger trains in 3D: Tejas, Amrit Bharat (engine at both ends, also in 2D), MEMU, DEMU, bullet and semi-high-speed trains. |
| **v63** | Goods trains in 3D: containers, double-stack, coal, tank, covered and mixed wagons, guard's van. |
| **v64** | Road vehicles in 3D (buses, trucks, containers, tankers, cars, jeeps, vans) on city streets, highways, expressways and ghat roads with toll plazas and bus stands. Window seat, Wheels and Passing cameras, rain and fog, sound that follows the camera. |
| **v65** | People on footpaths walk, run or eat, with snack carts; the road is full on both sides whenever the ride is braking for or crawling in slow traffic (2D and 3D); windmills turn at 2 rotations a minute |
| **v66** | Longer trains (2D and 3D) with longer platforms, ten new landscapes on routes around Mumbai and Pune, and a Back camera in 3D |
| **v67** | Pune–Phaltan DEMU, Deccan Odyssey, Konkan Coast Metro and Ashtavinayak Metro, with five new landscapes in 2D and 3D |
| **v68** | Three Capitals Metro with fort-style stations, Sahyadri rack train and Maharajas' Express, with five new landscapes in 2D and 3D |
| **v69** | Fort hills in 3D no longer reach the railway: they stand at least 128 m beyond the line's edge and their slopes follow the ground (`o.gy` in `THING.fort`). Every ride halts at its stops even on a short countdown: `prof12` keeps at least 6% of the trip as halt time (before, a squeezed trip lost all its halts). Ashtavinayak Metro halts 2 minutes at each temple |
| **v70** | New window view in 3D: a proper interior for each kind of train, metro, bus and lorry |
| **v71** | Ten Indian hill landscapes and ten kinds of city (train side and street side) in 2D and 3D, Deccan Odyssey route corrected with 3 to 5 minute halts, bridge shadows along the whole visible bridge |
| **v72** | Real Vande Bharat designs in 2D and 3D: white and blue, saffron and grey, and the saffron, black and grey sleeper (used by every Vande Bharat sleeper ride). |
| **v73** | Return trips mirror the scenery left and right. Stations the train passes without stopping are drawn (found from other routes that list every station). Stations have kinds (small halt, mid, big junction, terminus) and local styles (city, coastal, hill, desert, colonial, CSMT gothic). Mid and bigger stations have loop lines and island platforms; a stopping train crosses over to the platform line and back out, a passing train stays on the through line. Food stalls (tea, vada pav, fruit, juice, snacks, books) with vendors and people eating; big crowds board at the first stop and get off at the last. Rural bus stops are a set-back ST stand the bus turns into and out of. |
| **v74** | Orbit can circle any coach (Look at picker) and zoom from close up to high in the sky. Window can turn round to look along the coach, which now has people sitting in it. Road traffic no longer drives through itself: cars wait behind slower ones or change lane, and the bus overtakes when the next lane is clear. |
| **v75** | Route search matches each typed word anywhere in the name, the stations, the route id or the kind (train, bus, metro, flight), in any order. Punctuation and accents are ignored, and words written together still match (`nq75`). |
| **v76** | Weather follows the season (monsoon rain, some heavy with lightning; winter morning fog; dry summers), and ghats have their own fog. Sunrise and sunset change through the year. Fields change colour by season. Puddles appear in fields and on the road, raindrops run down the window, and people carry umbrellas. Optional track-clacking sound. Famous sights near the stations they belong to. |
| **v77** | New route finder (from, to, search, type tabs). Page starts lighter: scenery is built when needed and the 3D file is kept on the device. Track sound removed. Lifelike seated and walking people. Smooth track joints. Forts, hills and landmarks sit on the ground. Busy stations with standing, crossing and overtaking trains, arrivals on other platforms, and bus stands with several real buses. Traffic steers when overtaking, never overlaps, and all wheels turn. Highway buses and lorries pull off the road at their stops. Long valley viaducts about 100 m high on hill railways. |
| **v78** | City buses drive through real junctions (chowks): left and right turns and straight crossings, with signals, zebra crossings, side streets, waiting traffic and corner buildings. The bus slows for turns and waits at the stop line on red. Trains that cross us are now 5 to 10 km apart. |
| **v79** | Fix: in Window view, coaches picked with "Look at" stayed invisible afterwards (only their wheels showed). Every coach is now shown again each frame, except the one the camera sits in. |
| **v80** | Real stations: trains now pass the true stations between their stops, in the true order and at the true distance along the track (new `stations.js`). Stop distances of all real rail routes corrected to the track. |
| **v81** | The end of the line: at dead-end stations the track stops at buffers with the station building behind; the engine uncouples, runs round and couples at the other end; locals, metros and Vande Bharats start from the other cab; buses and lorries take a U-turn. Mostly locals on the Mumbai suburban lines. No wall across side tracks. Invented stops removed from the two concept metros beside the Central line. |
| **v82** | Live map on every quest: all its trains, metros, buses and trucks as moving icons on real tracks and roads, names that appear as you zoom, search, ride card with next stop and times, and buttons to go to the ride or open it in 3D. |
| **v83** | Steady cameras (no jumps near tunnels and hills, gentle zoom, zoom buttons, your view stays put), a coach choice in every view, buses board on the other side of the road after the U-turn, and big bus stations where the bus turns back inside. |
| **v84** | New 3D vehicle models (engines, coaches, train sets, buses, vans) with rolling wheels, opening doors and passengers in the doors. Six duty roles on every quest with a three-day roster from the core timetable, live in 2D and 3D. New 3D dashboard with trips done and a live quest percentage. Coach lights follow the hour. The rack train ride is removed. |
| **v85** | Ten new lands in 2D and 3D (orange, dhan, coal, chambal, rann, delta, brahma, saffron, ujani, mirchi). The older land list is kept as `rg.rgS`, which still sets the speeds, so no trip time changed. Better stations: benches, fans, water booths, platform numbers, tactile strips, covered footbridges. New models: two bullet trains, container and tanker wagons, container and tanker trucks. The red AC coach has its doors in the right place. |
| **v86** | Model scenery: 10 houses, 6 town buildings and 10 trees (`scenery/houses.glb`, `town_buildings.glb`, `trees.glb`) in the Indian lands, light versions far away, lit windows at night, and no building or tree standing in another. World lands and battery saver keep the older drawn ones. Five new hill lands and 20 cities. No drops on the glass in any rain, heavier rain outside. The duty box no longer hides the menu, and the roster mixes the rides. |

`git log --oneline` in the repo has all commits.

---

## 11. Open items and known limits

- **The 3D view has not been tried on a real phone** (speed, heat, memory). On the test PC a frame takes about 10 ms.
- **v51 metro stop names** (the 87 formerly named "Km NN halt") are real villages, phatas and toll plazas on each stretch, placed from general knowledge. Their order along the road was not checked against a map; their kilometre values are the old ones. Owner corrections are welcome.
- **Real fullscreen (`requestFullscreen`) is untested** in an actual desktop browser; only the in-page fallback was checked. Verify presentation mode on Chrome/Edge desktop.
- **Battery API** exists only in Chromium browsers; on iPhone, Battery saver Auto never switches on by itself (On still works).
- **Exported data files** contain real money figures. The help text warns about this; nothing is encrypted.
- The preview console shows a harmless `ERR_NAME_NOT_RESOLVED` (an external resource offline).
- **v50 ride ids:** metros are `cm_mp`, `cm_mn`, `cm_mk`, `cm_pb`, `cm_pl`, `cm_pi`, `cm_plo`, `cm_pn`, `cm_ps`, `cm_pso`. Jeeps/vans are `sj_` + the same suffix, and each route id equals its ride id. Don't reuse these prefixes.

---

## 12. Working with the owner

- They give short feature requests, often with a screenshot, then review in the preview and reply **"Push it"**.
- Ask before pushing. Never push personal data.
- They care about realism: real station names with Marathi script, real distances and journey times, terrain matching the route, real operator liveries. Concept rides get original designs.
- They like each new ride type to look distinct ("diff design for each metro").
