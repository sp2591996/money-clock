# Route micro-terrain plan

The Canvas scene now changes within a route instead of using one backdrop for the entire journey. The renderer reads the current route id and kilometre position, then paints a local scene behind the train or road vehicle.

## Implemented scene beats

| Route | Scene progression |
| --- | --- |
| Mumbai local (`local`) | Mumbai skyline and tall sign bands → suburban density → creek/bridge edge → red laterite coast → Virar-side suburban land |
| Mumbai–Pune rail (`dq`) | urban towers / Thane transition → industrial Central-line edge → Karjat foothills → close Bhore Ghat rock walls and waterfall → Deccan fields → Pune skyline |
| Dadar–Pune road (`pune`) | Mumbai/Navi Mumbai towers → Panvel/Khalapur industrial edge → Khopoli–Khandala ghat valley → plateau fields → Pune skyline |
| Mumbai–Madgaon (`vb_kkn`) | Mumbai skyline → Sahyadri foothills → red Konkan laterite → bridge valley → long green Konkan/coastal run → Goa palms |
| Dadar–Nashik (`nashik`) | urban edge → Kasara foothills → close Kasara/Igatpuri ghat → Nashik plateau |
| Mumbai–Nagpur (`vidarbha`) | Mumbai skyline → Kasara ghat → Nashik plateau → dry Deccan fields |

## Visual cues

- Urban scenes use varied high-rise silhouettes, window rhythm and generic sign blocks (`INFRA`, `TECH`, `FINANCE`, `MEDIA`) to suggest the branded tower walls seen beside Mumbai rail lines without copying a real company mark.
- Ghat scenes use close rock faces, strata, a valley floor and a waterfall so the mountains are not only distant triangular silhouettes.
- Bridge scenes add a visible viaduct deck, piers and water/valley below.
- Konkan scenes switch to red laterite banks and coconut-like palms; plateau and Deccan scenes switch to field geometry and drier colour.

The scene definitions and drawing code live in `index.html` under `MICRO10`, `microSeg10`, and `microTerrain10`. The rail call is in `DRAW10.rail`; the road calls are in `roadMtn10` and `DRAW10.road`.

## Research references

The visual direction was checked against representative Western Ghats and Konkan railway imagery:

- [Hills of the Western Ghats seen from a Konkan Railway train](https://commons.wikimedia.org/wiki/File%3AThe_hills_of_the_western_Ghats%2C_seen_from_a_Konkan_Railway_train.jpg) — CC BY-SA 4.0
- [Konkan Landscape](https://commons.wikimedia.org/wiki/File%3AKonkan_Landscape.jpg) — public domain
- [Konkan railway bridge](https://commons.wikimedia.org/wiki/File%3AKonkan_railway_bridge.jpg) — CC BY 2.0
- [West Ghats in monsoon](https://commons.wikimedia.org/wiki/File%3AWestghats_India_Monsoon.jpg) — CC BY-SA 3.0
- [Konkan Railway](https://commons.wikimedia.org/wiki/File%3AKonkan_Railway.jpg) — CC BY-SA 4.0
