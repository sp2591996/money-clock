# Money Quest: project handoff

This document is for whoever continues this project (a person or another AI assistant). It describes what the app is, where everything is, how the code is organised, how changes have been made and shipped, and what is still open. It was written on 14 Dec 2026 at **v50**.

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
| `index.html` | The whole app: HTML, CSS (lines ~24–2004) and one big script (lines ~2327–8219). About 1.4 MB and 8,200 lines; many lines are very long. |
| `sw.js` | Service worker. Network-first for the app, cache when offline; fonts cached; exchange rates (frankfurter.dev) always live. Cache name `money-quest-v1`. |
| `manifest.webmanifest` | PWA manifest (standalone, portrait, theme `#151A35`). |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons. |
| `docs/route-terrain-map.md` | Generated table: terrain along every leg of the international routes, checked against the map. |

### In this folder (the working copy)

| File | What it is |
|---|---|
| `index.html` | The working copy. It is identical to the repo at v50. **Edit here first, then copy to the repo clone.** |
| `index.before-vNN.html` | Old backups from v13–v28. Not needed any more; safe to delete. |
| `route-terrain-map.md` | Same as `docs/route-terrain-map.md` in the repo. |
| `.claude/launch.json` | Preview server config: `python -m http.server 5173`, named `money-quest`. |
| `HANDOFF.md` | This document. |

Later patch scripts and backups (v41–v50) were kept in a temporary scratch folder outside this one, and they may be gone. Nothing in them is needed: every change is already in `index.html` and in git history.

**To start fresh anywhere:** `git clone https://github.com/sp2591996/money-clock`, then serve the folder with any static server (`python -m http.server 5173`) and open http://localhost:5173/.

---

## 3. Code map (`index.html`)

Code is grouped by section comments. Many comments start with the version that added them (`/* v41: ... */`), so searching for `vNN:` finds any feature. Approximate line numbers at v50:

| Lines | Section |
|---|---|
| 20–23 | Pre-paint script: applies saved theme and privacy mode before render. |
| 24–2004 | CSS. Base layout, then layers per version (`v3` masthead … `v43` full-screen close-up, `v49` presentation). |
| 2005–2326 | HTML body, SVG icon sprite (`#i-*`), dialogs. |
| 2327 | Main script: one IIFE, `"use strict"`. Helpers `$`, `esc`, `icon`, `DAY`, `YEAR`. |
| 2336 | Storage. `store.get/set`, main state `S` under localStorage key `moneyQuest:v1`. Also migrates the old Money Clock and Chronos keys. |
| 2380–2460 | FX rates, formatting, salary maths. |
| 2460–2730 | Assets, liabilities, EMIs, net worth, break-even. |
| 2732 | Quests: `nextPayday`, `workView` (Workday/Workweek, 09:30–18:30 Mon–Fri), `fixView` (One day / One week / 15 days; ids `fx-day`, `fx-week`, `fx-15`), `questView` (the ordered list). |
| 2766–2830 | Daily ride picks: v41 base, v48 duration bands (`rcGen41`, `bands48`, `cat48`, key `mq:rec48`). |
| 2829–2960 | Journey planner (v42/v43): RAPTOR route search over each quest's "world", saved journeys `mq:jp42:<quest>`. |
| 2958–3110 | Live journey view, coach doors (v46), bus-side stop platform (v47). |
| 3302–3340 | Full screen: `fsMenu49`, `pr49` (presentation), `fs43` (scene close-up). |
| 3491–3690 | Greeting, main loop, settings, sounds, toasts, boot. |
| 3684–3890 | History/trend/recap, payment reminders, hide amounts, install prompt. |
| 3886–4515 | Quest detail page: scenes, postcards, movers. |
| 4515 | **`J9`**: the journey engine state for the open quest page (vehicle, route, km, speed, camera, halts). |
| 4562–4855 | Sound (Web Audio, generated live, off by default). |
| 4855–5520 | Drawing kit, the train, ships, motorbike, rail stock and front ends, wagons, road fleet and liveries. |
| 4892 | **`TRG`**: terrain palettes and scenery by region key (`city`, `mumbai`, `plains`, `deccan`, `hills`, `coast`, `desert`, `east`, …). |
| 5343 | **`RRG10`**: road region code → `TRG` key. |
| 5516 | v41 road formats (lane counts, highway kinds per route). |
| 5721 | **`RT10`**: routes (stations and terrain). |
| 5758 | **`TR10`**: rides (vehicles running on routes). The catalog grows in blocks per version down to ~6700. |
| 5986 | **`RHX`**: real journey hours for later-added rides. |
| 6121–6155 | v41 small private vehicles (`SV41`, helper `P`), then the **v50 corridors**. |
| 6533 | **`RH15`**: real journey hours (older rides). Merged with `RHX` and applied to every ride shortly after (`T.rh`, and `T.vr` derived from it). |
| 6672 | v22: rides sharing a line get their own stopping pattern (`ss`). |
| 6708 | v40 Grand Tour sleeper coaches. |
| 6802–6846 | v38 longer halts if a ride doesn't fit; v39 direction carry-over between quest windows. |
| 6847–7020 | Stop types and halts. **`PKP16`** (big private pickup points), **`sty16(T,R,i)`** (what kind of stop station *i* is for ride *T*). |
| 7020–7070 | Terrain-aware speed zones. |
| 7263–7540 | Buses on the road, bus skins, v41 small vehicles (jeep, tempo, van, minibus). |
| 7562–7770 | Scenery placed by real distance: stations, platforms, level crossings, bridges, signals, city roads, **elevated metro** (`mcar13`, `metro13`, v50 `stp50` liveries). |
| 7771–7850 | Spoken announcements; trip timetable. |
| 7851–8010 | Route maps (international, Parikrama, routes over 300 km). |
| 8009–8120 | Engine: corridor exclusivity between quests, trucks, **picker** (`PK16` groups, `cat16` categoriser, favourites, sort). |
| 8122 | UAE workdays and holidays. |
| 8139+ | Parikrama scenery and map data. |

---

## 4. Data model

### Main state `S` (localStorage `moneyQuest:v1`)

The fields are `salary`, `salCur`, `start`, `payday`, `bonuses[]`, `assets[]`, `liabs[]`, `exp`, `expCur`, `cur` (display currency), `quests[]`, `pins[]`, `streak`, `lastVisit`, `level`, `sound`, `theme`, `hide`.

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
| `sk` | Skin, e.g. `jeep`, `urb` (van), `tmp` (tempo), `mb` (minibus) for small vehicles. |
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

The picker currently holds **386 rides**: about 125 long-distance trains, 28 locals and metros (10 concept), 24 MSRTC, 60 city buses, 49 private (incl. 10 v50 jeeps/vans), 11 freight, 17 trucks, 43 domestic high-speed, and 29 international.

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
- **Sound.** Everything is generated live with Web Audio and is off until the user turns it on. Announcements use the browser's speech voices.

---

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

1. In the test browser run `localStorage.clear()`, so nothing personal is cached and the dummy defaults show.
2. There must be no test files (e.g. `zz-test.html`).
3. `grep -c -i -E "<owner's real name or other personal words>" index.html` must return **0**. Ask the owner which words to check.
4. No test hooks left:
   - `grep -c '__F\|__J\|__T=\|__dl\|__pos12\|__ok16\|__horn\|__SN9\|__TR10\|__R10\|__hsr17\|__car\|__SEMU\|__RL\|window.__W\|__KM\|__NT\|__ST' index.html` must return **0**.
   - `grep -c -E "dbg45|ov46" index.html` must return **0**.
5. Both scripts parse (command above).
6. Copy `index.html` into the clone, commit as `vNN: <what changed, in plain words>`, and push to `main` **only when the owner says "Push it"**.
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
| **v50** | 10 corridors (Mumbai→Pune/Nashik/Karjat; Pune→Baramati/Lonavala/Indapur/Lonand/Nashik/Satara/Solapur): a non-stop shared jeep or 17/20-seater van each, plus a 4-car concept metro each with its own livery. Metros follow route terrain. |

`git log --oneline` in the repo has all 97 commits.

---

## 11. Open items and known limits

- **87 placeholder metro stops** on the v50 concept lines are named by kilometre ("Km 80 halt" / "कि.मी. ८० थांबा"). They were auto-inserted where real villages could not be placed with confidence: mostly Kurkumbh–Bhigwan and Indapur–Mohol (Pune–Solapur) and Pune–Nashik. The owner may supply real names. They are generated in the v50 block of `RT10`; search for `Km ` in the `cm_*` routes.
- **Real fullscreen (`requestFullscreen`) is untested** in an actual desktop browser; only the in-page fallback was checked. Verify presentation mode on Chrome/Edge desktop.
- **Service worker cache:** after a push a user may see the old version until one reload. The cache name has never been bumped.
- The preview console shows a harmless `ERR_NAME_NOT_RESOLVED` (an external resource offline).
- **v50 ride ids:** metros are `cm_mp`, `cm_mn`, `cm_mk`, `cm_pb`, `cm_pl`, `cm_pi`, `cm_plo`, `cm_pn`, `cm_ps`, `cm_pso`. Jeeps/vans are `sj_` + the same suffix, and each route id equals its ride id. Don't reuse these prefixes.

---

## 12. Working with the owner

- They give short feature requests, often with a screenshot, then review in the preview and reply **"Push it"**.
- Ask before pushing. Never push personal data.
- They care about realism: real station names with Marathi script, real distances and journey times, terrain matching the route, real operator liveries. Concept rides get original designs.
- They like each new ride type to look distinct ("diff design for each metro").
