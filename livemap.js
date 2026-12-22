/* Money Quest live map (v82): every train, metro, bus and truck a quest can run, at its real place right now.
   index.html loads this only when the map is opened: open(host) builds the screen, host gives the rides and the app's own clockwork
   (route10, prof12, pos12), so the map and the ride view always agree. map.js holds the tracks, roads, coast and places. */
const RAD = Math.PI / 180, KM = 6371;
const X = lo => lo * RAD;
let M = null, H = null, D = null, S = null, st80 = null, geo = null;
const RT = {}; // built route lines

const CSS = `
dialog.lm{position:fixed;inset:0;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:var(--lm-sea);color:var(--ink);font-family:var(--body);overflow:hidden;font-variant-numeric:tabular-nums;--lm-sea:#CBDFEA}
:root[data-theme=dark] dialog.lm{--lm-sea:#0E1822}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) dialog.lm{--lm-sea:#0E1822}}
.lm canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.lm .lm-0{will-change:transform}.lm .lm-t{touch-action:none;cursor:grab}.lm .lm-t:active{cursor:grabbing}.lm .lm-t:focus-visible{outline:3px solid var(--lav);outline-offset:-3px}
.lm button{font-family:inherit;color:inherit;cursor:pointer;border:0;background:none}
.lm button:focus-visible,.lm input:focus-visible,.lm a:focus-visible{outline:2px solid var(--lav);outline-offset:2px}
.lm svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lm-p{background:var(--surface-solid);box-shadow:0 1px 2px rgba(0,0,0,.12),0 6px 20px rgba(0,0,0,.16)}
.lm-h{position:absolute;left:12px;top:max(12px,env(safe-area-inset-top));width:min(400px,calc(100vw - 24px));border-radius:16px;display:flex;flex-direction:column;max-height:calc(100dvh - 24px);overflow:hidden}
.lm-r{display:flex;align-items:center;gap:4px;padding:6px}
.lm-i{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:11px}.lm-i svg{width:20px;height:20px}.lm-i:hover{background:var(--tint)}
.lm-q{flex:1;min-width:0;height:44px;border:0;background:transparent;color:var(--ink);font:500 16px/1.2 var(--body);padding:0 4px;outline:0;-webkit-appearance:none;appearance:none}
.lm-q::placeholder{color:var(--muted);opacity:1}
.lm-h:focus-within:has(.lm-q:focus-visible){outline:2px solid var(--lav);outline-offset:1px}.lm .lm-q:focus-visible{outline:0}
.lm-f{display:flex;gap:6px;overflow-x:auto;padding:0 10px 10px;scrollbar-width:none}.lm-f::-webkit-scrollbar{display:none}
.lm-f button{flex:none;min-height:36px;padding:0 12px;border-radius:999px;background:var(--tint);font:600 13px/1 var(--body);white-space:nowrap;display:flex;align-items:center;gap:7px;position:relative}
.lm-f button::after{content:'';position:absolute;inset:-4px 0}
.lm-f button i{width:9px;height:9px;border-radius:50%}
.lm-f button[aria-pressed=true]{background:var(--ink);color:var(--surface-solid)}
.lm-l{overflow-y:auto;border-top:1px solid var(--line);overscroll-behavior:contain;max-height:min(56dvh,480px)}
.lm-l[hidden]{display:none}
.lm-l button{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center;width:100%;min-height:56px;padding:8px 14px;text-align:left}
.lm-l button:hover,.lm-l button:focus-visible{background:var(--tint)}.lm-l button:focus-visible{outline-offset:-2px}
.lm-l b{display:block;font:600 14px/1.3 var(--body)}.lm-l small{display:block;font:400 13px/1.35 var(--body);color:var(--muted)}
.lm-l p{margin:0;padding:16px;color:var(--muted);font-size:14px;line-height:1.45}
.lm-g{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff}.lm-g svg{width:18px;height:18px}
.lm-z{position:absolute;right:12px;bottom:calc(34px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;transition:transform .2s ease-out}
.lm-z div{border-radius:13px;overflow:hidden;display:flex;flex-direction:column}
.lm-z div button+button{border-top:1px solid var(--line)}
.lm-c{position:absolute;left:12px;bottom:calc(34px + env(safe-area-inset-bottom));width:min(400px,calc(100vw - 24px));border-radius:16px;max-height:calc(100dvh - 160px);display:flex;flex-direction:column;overflow:hidden}
.lm-c[hidden]{display:none}
.lm-cb{padding:12px 16px 0;overflow-y:auto;overscroll-behavior:contain;min-height:0}
.lm-ch{display:grid;grid-template-columns:64px 1fr 44px;gap:12px;align-items:start}
.lm-ch>svg{width:64px;height:30px;stroke:none;margin-top:3px}
.lm-ch h2{margin:0;font:600 17px/1.25 var(--head);text-wrap:balance}
.lm-ch p{margin:2px 0 0;font-size:13px;line-height:1.4;color:var(--muted)}
.lm-ch .lm-i{margin:-8px -10px 0 0}
.lm-n{margin:8px 0 0;font:600 15px/1.35 var(--body)}
.lm-nx{margin:2px 0 0;font-size:14px;line-height:1.4;color:var(--muted)}
.lm-b{height:6px;border-radius:3px;background:var(--tint-2);margin:10px 0 5px;overflow:hidden}.lm-b i{display:block;height:100%;border-radius:3px;background:var(--lm-k)}
.lm-m{display:flex;justify-content:space-between;gap:12px;font-size:13px;color:var(--muted)}
.lm-s{margin:8px 0 0;border-top:1px solid var(--line)}
.lm-s summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;font:600 14px/1 var(--body);cursor:pointer;list-style:none}.lm-s summary::-webkit-details-marker{display:none}
.lm-s summary svg{width:18px;height:18px;transition:transform .15s}.lm-s[open] summary svg{transform:rotate(180deg)}
.lm-s ol{list-style:none;margin:0;padding:0 0 10px;max-height:min(32dvh,280px);overflow-y:auto;padding-right:14px}
.lm-s li{display:grid;grid-template-columns:14px 1fr auto;gap:10px;align-items:center;min-height:32px;font-size:14px}
.lm-s li::before{content:'';width:10px;height:10px;border-radius:50%;border:2px solid var(--muted);box-sizing:border-box}
.lm-s li.p{color:var(--muted)}.lm-s li.p::before{background:var(--muted)}.lm-s li.x{font-weight:600}.lm-s li.x::before{border-color:var(--lm-k);background:var(--lm-k)}
.lm-s li small{font-size:13px;color:var(--muted);font-weight:400}
.lm-a{display:flex;gap:8px;padding:8px 16px 14px}.lm-a .lm-go{flex:1.7}
.lm-a button{flex:1;min-height:46px;border-radius:12px;font:600 15px/1.1 var(--body);background:var(--tint);padding:0 10px}
.lm-a button:hover{background:var(--tint-2)}
.lm-a .lm-go,.lm-a .lm-go:hover{background:var(--ink);color:var(--surface-solid)}
.lm-a [aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--ink)}
.lm-cr{position:absolute;right:8px;bottom:calc(4px + env(safe-area-inset-bottom));font-size:11px;line-height:24px;padding:0 6px;border-radius:6px;color:var(--ink);background:color-mix(in srgb,var(--surface-solid) 78%,transparent);text-decoration:none}
.lm-sc{position:absolute;left:14px;bottom:calc(8px + env(safe-area-inset-bottom));font:500 11px/1 var(--body);color:var(--ink);pointer-events:none;border-left:1.5px solid;border-right:1.5px solid;border-bottom:1.5px solid;height:12px;text-align:center;white-space:nowrap}
.lm-v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (min-width:760px){.lm-c{bottom:auto;top:134px;max-height:calc(100dvh - 176px)}.lm.list .lm-c{display:none}}
@media (max-width:759px){.lm.card .lm-z{flex-direction:row}.lm.card .lm-z div{flex-direction:row}.lm.card .lm-z div button+button{border-top:0;border-left:1px solid var(--line)}.lm.card .lm-z{transform:translateY(calc(-1*var(--lm-ch,0px)))}.lm.list .lm-c{display:none}.lm-c{max-height:62dvh}}
@media (prefers-reduced-motion:reduce){.lm *{transition:none!important}}`;

// type: colour, name, one and many
const KIND = {
  t: ['#1D5FBF', 'Trains', 'Train'], l: ['#0E7C62', 'Local trains', 'Local train'], m: ['#8A3FA8', 'Metro', 'Metro'], b: ['#C23A1C', 'Buses', 'Bus'],
  c: ['#8A6100', 'City buses', 'City bus'], k: ['#4A5262', 'Trucks and goods', 'Goods'], f: ['#0B7285', 'Future trains', 'Future train']
};
const kind = r => { const k = H.tab(r.id), T = r.T; return k === 'f' ? 'f' : T.sv === 'metro' || /metro|monorail/i.test(T.name) && T.m === 'rail' ? 'm' : k === 'l' && !/metro|monorail/i.test(T.name) ? 'l' : k; };
const GL = {
  t: '<rect x="6" y="3.5" width="12" height="13.5" rx="3"/><path d="M6 11h12M9 20.5l1.6-3.5M15 20.5L13.4 17"/><path d="M9.4 14h.01M14.6 14h.01"/>',
  m: '<rect x="5.5" y="4" width="13" height="13" rx="5"/><path d="M8.5 8.500h7v3.500h-7zM8 20.500h8M12 17v3.5"/>',
  b: '<rect x="5" y="4" width="14" height="13" rx="2.5"/><path d="M5 11.500h14M7.5 17v2.500M16.5 17v2.500M8.4 14.300h.01M15.6 14.300h.01"/>',
  k: '<path d="M2.5 6.500h11v9.500h-11zM13.5 10h4l3.5 3.500V16h-7.500z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'
};
const glyph = r => r.k === 'k' && r.T.m === 'rail' ? 't' : ({ l: 't', f: 't', c: 'b' })[r.k] || r.k;
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const badge = r => `<span class="lm-g" style="background:${KIND[r.k][0]}">${svg(GL[glyph(r)])}</span>`;

/* ---------- map lines ---------- */
function dec(s) { const o = []; let i = 0, a = 0, b = 0; const g = () => { let r = 0, h = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << h; h += 5; } while (c >= 32); return r & 1 ? ~(r >> 1) : r >> 1; }; while (i < s.length) { a += g(); b += g(); o.push(X(b / 1e4), H.y(a / 1e4)); } return o; }
function shape(a, close) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const p = new Path2D(); for (let i = 0; i < a.length; i += 2) { const x = a[i], y = a[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (i) p.lineTo(x * SC, y * SC); else p.moveTo(x * SC, y * SC); } if (close) p.closePath(); return { p, x0, x1, y0, y1 }; }
const SC = 4096; // paths are kept in larger units so the canvas keeps its precision
function base() {
  if (geo) return geo;
  return geo = { world: H.land().map(l => shape(l.a, 1)), land: M.A.map(s => shape(dec(s), 1)), lake: M.W.map(s => shape(dec(s), 1)), bord: M.B.map(s => shape(dec(s))), leg: [], place: M.P.map(p => ({ n: p[0], x: X(p[2]), y: H.y(p[1]), r: p[3] })), state: Object.keys(M.N).map(n => ({ n, x: X(M.N[n][1]), y: H.y(M.N[n][0]) })) };
}
const leg = i => geo.leg[i] || (geo.leg[i] = (a => Object.assign(shape(a), { a, k: M.K[i] }))(dec(M.L[i])));
/* a route's whole line with the timetable's kilometres along it: x, y, km */
function line(T) {
  if (RT[T.r]) return RT[T.r];
  const r = M.R[T.r], st = H.route(T.r).st, P = { x: [], y: [], k: [], legs: [] };
  if (!r) { const m = H.world(T, H.dir(T).f); return RT[T.r] = { x: m.X, y: m.Y, k: m.K, legs: [], own: shape(m.X.flatMap((x, i) => [x, m.Y[i]])), n: m.X.length }; }
  for (let i = 1; i < r.length; i += 2) {
    const v = r[i], L = leg(Math.abs(v) - 1), n = L.a.length / 2, k0 = st[r[i - 1]][2], k1 = st[r[i + 1]][2], c = [0]; P.legs.push(Math.abs(v) - 1);
    const at = j => { const q = v > 0 ? j : n - 1 - j; return [L.a[2 * q], L.a[2 * q + 1]]; };
    for (let j = 1; j < n; j++) { const a = at(j - 1), b = at(j); c.push(c[j - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    for (let j = i === 1 ? 0 : 1; j < n; j++) { const q = at(j); P.x.push(q[0]); P.y.push(q[1]); P.k.push(k0 + (k1 - k0) * c[j] / (c[n - 1] || 1)); }
  }
  P.n = P.x.length; return RT[T.r] = P;
}
function at(P, km) {
  const k = P.k; let a = 0, b = P.n - 1; if (km <= k[0]) b = 1; else if (km >= k[b]) a = b - 1; else while (b - a > 1) { const m = (a + b) >> 1; if (k[m] <= km) a = m; else b = m; }
  const t = Math.max(0, Math.min(1, (km - k[a]) / ((k[b] - k[a]) || 1))); return [P.x[a] + (P.x[b] - P.x[a]) * t, P.y[a] + (P.y[b] - P.y[a]) * t, Math.atan2(P.y[b] - P.y[a], P.x[b] - P.x[a]), a];
}

/* ---------- where a ride is ---------- */
const PF = {};
function where(r, now) {
  const q = H.q, T = r.T, RR = H.dir(T), cur = H.cur(r.id); let n = r.n, R, P, km, o = null, base0 = null, lap = 0, LhMs;
  if (cur) { R = cur.R; P = cur.P; km = cur.km; o = cur.o; lap = cur.lap; n = cur.n; LhMs = cur.Lh * 36e5; base0 = cur.base; }
  else {
    const f = H.free ? H.f() : Math.max(0, Math.min(1, (now - q.created) / Math.max(1, q.t - q.created))), kt = f * n, Lh = Math.max(.25, (q.t - q.created) / 36e5) / n;
    lap = Math.min(n - 1, Math.floor(kt + 1e-9)); const u = Math.min(1, kt - lap), rev = T.lp === 'shuttle' && (lap + r.o) % 2 === 1; R = rev ? RR.b : RR.f; LhMs = Lh * 36e5; if (!H.free) base0 = q.created + lap * LhMs;
    const ck = r.id + (rev ? 'b' : 'f') + Lh.toFixed(5); P = PF[ck]; if (P === undefined) { try { P = H.prof(T, R, Lh); } catch (e) { P = null; } PF[ck] = P || null; }
    if (P && u < 1) { o = H.pos(P, u); km = o.km; } else km = u * R.tot;
  }
  const L = line(T), rv = R === RR.b, A = at(L, rv ? R.tot - km : km), run = H.running(now);
  const halt = !run && km >= R.tot - .001 ? R.st.length - 1 : o && o.halt >= 0 ? o.halt : -1;
  r.w = { x: A[0], y: A[1], h: rv ? A[2] + Math.PI : A[2], km, R, P, o, lap, n, base: base0, LhMs, halt, rv, run, v: !run || halt >= 0 ? 0 : cur && cur.v ? cur.v : o ? (o.spf || 0) * (o.vk || 0) : R.tot / (LhMs / 36e5) };
  return r.w;
}
function times(w) { const a = w.R.st.map(s => ({ n: s[0], k: s[2], a: null, d: null })); if (w.base == null) return a; if (w.P) w.P.seg.forEach(g => { a[g.i].d = w.base + g.t0 * 36e5; a[g.j].a = w.base + (g.t0 + g.dur) * 36e5; }); else a.forEach((s, i) => { s.a = s.d = w.base + s.k / w.R.tot * w.LhMs; }); return a; }
const clock = t => { const d = new Date(t), n = new Date(); return d.toLocaleString([], d.toDateString() === n.toDateString() ? { hour: 'numeric', minute: '2-digit' } : { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };
const inn = ms => ms < 6e4 ? 'less than a minute' : H.dur(ms / 36e5);
function nowTxt(r) {
  const w = r.w, st = w.R.st; if (!w.run && w.km >= w.R.tot - .001) return ['Finished at ' + st[st.length - 1][0], '']; let i = w.halt >= 0 ? w.halt : st.findIndex(s => s[2] > w.km + .001) - 1; if (i < 0) i = w.halt >= 0 ? w.halt : 0;
  const nx = st[i + 1], tm = nx && times(w)[i + 1]; const now = Date.now();
  const a = w.halt >= 0 ? `At ${st[i][0]}${w.o && w.o.left > 0 && w.o.left < 60 && nx ? ', leaves in ' + inn(w.o.left * 36e5) : ''}` : nx ? `Between ${st[i][0]} and ${nx[0]}` : `At ${st[i][0]}`;
  return [a, nx ? `Next ${nx[0]}, ${H.num(Math.max(0, nx[2] - w.km), nx[2] - w.km < 10 ? 1 : 0)} km${tm && tm.a && tm.a > now ? `, ${clock(tm.a)} (in ${inn(tm.a - now)})` : ''}` : ''];
}

/* ---------- stations of the rides on the map ---------- */
function stations() {
  const m = new Map(), add = (n, p, k, e) => { const key = n + '|' + Math.round(p[0] * 500) + '|' + Math.round(p[1] * 500), o = m.get(key); if (o) { o.r = Math.max(o.r, e); o.c++; if (k < o.k) { o.k = k; o.x = p[0]; o.y = p[1]; } } else m.set(key, { n, x: p[0], y: p[1], k, r: e, c: 1 }); };
  const seen = new Set();
  for (const r of S.rides) {
    if (S.kind && r.k !== S.kind) continue; const ck = r.T.r + '|' + (r.T.ss ? r.T.ss.length : ''); if (seen.has(ck)) continue; seen.add(ck);
    const R = H.dir(r.T).f, L = line(r.T), g = r.T.m === 'road' ? 2 : r.k === 'm' || r.k === 'l' ? 1 : 0;
    R.st.forEach((s, i) => add(s[0], at(L, s[2]), g, i === 0 || i === R.st.length - 1 ? 3 : g ? 1 : 2));
    if (g < 2 && r.T.m === 'rail' && !r.T.intl) H.pass(r.T, R).forEach(s => add(s[0], at(L, s[2]), g, 0));
  }
  // one name once: a place with its rail station and bus stop side by side keeps the station
  const by = {}; for (const o of m.values()) (by[o.n] = by[o.n] || []).push(o); const out = [];
  for (const n in by) { const a = by[n].sort((p, q) => q.r - p.r || p.k - q.k), keep = []; for (const o of a) { const s = keep.find(z => Math.hypot(z.x - o.x, z.y - o.y) * KM < 6); if (s) { s.c += o.c; s.r = Math.max(s.r, o.r); } else keep.push(o); } out.push(...keep); }
  S.stn = out.sort((a, b) => b.r - a.r || b.c - a.c); S.use = new Set(); S.own = []; for (const r of S.rides) if (!S.kind || r.k === S.kind) { const L = line(r.T); L.legs.forEach(i => S.use.add(i)); if (L.own && !S.own.includes(L.own)) S.own.push(L.own); }
}

/* ---------- drawing ---------- */
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
const PAL = [
  { sea: '#CBDFEA', land: '#F6F3EC', bord: '#C2B8A6', lake: '#B5D3E3', r: '#7F8794', m: '#B27CC8', h: '#4E9CAB', x: '#B08A4A', d: '#E3A75C', dc: '#C98B3F', ink: '#1B1F27', st: '#8B8475', halo: 'rgba(250,248,243,.94)', sub: '#4C5361', dot: '#fff', dotb: '#3C4350', bs: '#A05A12' },
  { sea: '#0E1822', land: '#1D232B', bord: '#46505E', lake: '#152738', r: '#7C8696', m: '#9C6BB2', h: '#3F8593', x: '#91713C', d: '#7D5F36', dc: '#A07A42', ink: '#EEF1F5', st: '#7F8A99', halo: 'rgba(20,25,31,.92)', sub: '#B4BCC8', dot: '#1D232B', dotb: '#C6CDD8', bs: '#D9A05B' }];
const px = () => S.v.k / (KM * .94); // screen pixels in one kilometre (at India's latitudes)
const sx = x => (x - S.v.x) * S.v.k + S.W / 2, sy = y => (y - S.v.y) * S.v.k + S.Hh / 2;
function clamp() { const v = S.v; v.k = Math.max(Math.max(S.W, 320) / (2 * Math.PI) * .9, Math.min(KM * .94 * 160, v.k)); v.y = Math.max(-2.2, Math.min(2.2, v.y)); v.x = Math.max(-3.4, Math.min(6.4, v.x)); }
/* the map picture is drawn EDGE pixels larger than the screen on every side. Moving and zooming slide that picture; it is drawn again
   when the view leaves it, when the zoom is far from it, or a moment after the last change */
const EDGE = 140;
function slide() { const b = S.bv, v = S.v; if (!b) return false; const z = v.k / b.k, dx = (b.x - v.x) * v.k, dy = (b.y - v.y) * v.k; if (z > 1.6 || z < .8) return false; const ex = (S.W / 2 + EDGE) * z - S.W / 2, ey = (S.Hh / 2 + EDGE) * z - S.Hh / 2; if (Math.abs(dx) > ex || Math.abs(dy) > ey) return false; E('.lm-0').style.transform = `translate(${dx}px,${dy}px) scale(${z})`; return true; }
function drawBase() {
  S.bv = { ...S.v }; E('.lm-0').style.transform = '';
  const c = S.bc, v = S.v, W = S.W + 2 * EDGE, Hh = S.Hh + 2 * EDGE, C = PAL[dark() ? 1 : 0], s = px(), hx = W / 2 / v.k, hy = Hh / 2 / v.k, z = v.k / SC, vis = (o, dx = 0) => o.x1 + dx > v.x - hx && o.x0 + dx < v.x + hx && o.y1 > v.y - hy && o.y0 < v.y + hy;
  const T = (dx = 0) => c.setTransform(S.dpr * z, 0, 0, S.dpr * z, S.dpr * (W / 2 + (dx - v.x) * v.k), S.dpr * (Hh / 2 - v.y * v.k));
  c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.fillStyle = C.sea; c.fillRect(0, 0, W, Hh); c.lineJoin = c.lineCap = 'round';
  c.fillStyle = C.land; for (const dx of [0, 2 * Math.PI]) { if (v.x - hx > Math.PI + dx || v.x + hx < dx - Math.PI) continue; T(dx); geo.world.forEach(o => { if (vis(o, dx)) c.fill(o.p); }); }
  // our own finer coast around India
  T(); if (v.x + hx > X(60) && v.x - hx < X(101)) { const R = (a, b, lo, hi) => c.fillRect(X(a) * SC, H.y(hi) * SC, (X(b) - X(a)) * SC, (H.y(lo) - H.y(hi)) * SC); c.fillStyle = C.sea; R(66.45, 98.5, 5.6, 25.55); R(98.5, 101, 8, 25.55); c.fillStyle = C.land; geo.land.forEach(o => { if (vis(o) && (o.x1 - o.x0) * v.k > 1.5) c.fill(o.p); }); c.strokeStyle = C.land; c.lineWidth = 1 / z; c.strokeRect(X(60) * SC, H.y(40) * SC, (X(101) - X(60)) * SC, 0); }
  if (s > .5) { c.fillStyle = C.lake; geo.lake.forEach(o => { if (vis(o)) c.fill(o.p); }); }
  if (s > .05) { c.strokeStyle = C.bord; c.lineWidth = Math.min(1.4, .6 + s * .3) / z; if (s > .4) c.setLineDash([5 / z, 3.5 / z]); geo.bord.forEach(o => { if (vis(o)) c.stroke(o.p); }); c.setLineDash([]); }
  // tracks and roads the quest's rides use
  const lw = Math.min(4, .8 + Math.sqrt(s) * .75), draw = (k, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w / z; if (dash) c.setLineDash(dash.map(d => d / z)); S.use.forEach(i => { if (M.K[i] === k) { const o = leg(i); if (vis(o)) c.stroke(o.p); } }); c.setLineDash([]); };
  if (s > 2.5) draw('d', C.dc, lw + 1.6); draw('d', C.d, lw); draw('x', C.x, lw); if (s > 4) { draw('r', C.r, lw + 1.2); draw('r', C.land, lw - .8, [5, 5]); } else draw('r', C.r, lw); draw('m', C.m, lw); draw('h', C.h, lw, s > .4 && [7, 4 + lw]);
  c.strokeStyle = C.r; c.lineWidth = 1.3 / z; S.own.forEach(o => { if (vis(o)) c.stroke(o.p); });
  labels(c, C, s);
}
const F = (w, n) => `${w} ${n}px 'IBM Plex Sans',system-ui,sans-serif`;
function boxes() { const g = new Map(), key = (a, b) => a * 1000 + b; return { hit(x0, y0, x1, y1) { for (let a = x0 >> 6; a <= x1 >> 6; a++) for (let b = y0 >> 6; b <= y1 >> 6; b++) { const l = g.get(key(a, b)); if (l) for (const r of l) if (x0 < r[2] && x1 > r[0] && y0 < r[3] && y1 > r[1]) return true; } return false; }, add(...r) { for (let a = r[0] >> 6; a <= r[2] >> 6; a++) for (let b = r[1] >> 6; b <= r[3] >> 6; b++) { const k = key(a, b); g.has(k) ? g.get(k).push(r) : g.set(k, [r]); } } }; }
const TW = new Map(), tw = (c, t, f) => { const k = f + t; let w = TW.get(k); if (!w) { c.font = f; TW.set(k, w = c.measureText(t).width); } return w; };
function labels(c, C, s) {
  c.setTransform(S.dpr, 0, 0, S.dpr, S.dpr * EDGE, S.dpr * EDGE); const B = boxes(), W = S.W, Hh = S.Hh; S.big = []; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const on = (x, y, p = 0) => x > -EDGE - p && x < W + EDGE + p && y > -EDGE - 20 && y < Hh + EDGE + 20;
  const text = (n, x, y, f, col, h, a = 'left') => { c.font = f; c.textAlign = a; c.strokeStyle = C.halo; c.lineWidth = 3.4; c.strokeText(n, x, y); c.fillStyle = col; c.fillText(n, x, y); };
  const put = (n, x, y, f, h, col, off) => { const w = tw(c, n, f); for (const [dx, dy] of off ? [[off, 0], [-off - w, 0], [-w / 2, -h * .5 - off], [-w / 2, h * .5 + off]] : [[-w / 2, 0]]) { const a = x + dx, b = y + dy; if (B.hit(a - 3, b - h / 2, a + w + 3, b + h / 2)) continue; B.add(a - 3, b - h / 2, a + w + 3, b + h / 2); text(n, a, b, f, col, h); return true; } return false; };
  const need = [1e9, 1e9, 9, 2.4, 1.2, .62, .3, .14, .1, .04], done = new Set();
  // the ride you picked: its stops come first
  const f = S.sel && S.byId[S.sel]; if (f && f.w && s > .5) { const L = line(f.T), R = H.dir(f.T).f, st = R.st, l = st.length - 1; st.map((q, i) => i).sort((a, b) => (b === 0 || b === l) - (a === 0 || a === l)).forEach(i => { const p = at(L, st[i][2]), x = sx(p[0]), y = sy(p[1]); if (on(x, y)) { if (put(st[i][0], x, y, F(600, 12.5), 16, C.ink, 9)) done.add(st[i][0]); } }); }
  for (const p of geo.place) { if (s < need[p.r] || p.r < 7 && s > 60 && p.r > 3) continue; const x = sx(p.x), y = sy(p.y); if (!on(x, y, 60)) continue; if (done.has(p.n) && s > 4) continue; if (p.r >= 7 && s < 20) { const w = tw(c, p.n, F(600, 15)); if (B.hit(x + 2, y - 10, x + 9 + w, y + 10)) continue; B.add(x + 2, y - 10, x + 9 + w, y + 10); S.big.push(p); done.add(p.n); continue; } const z = p.r >= 7 ? 15 : p.r >= 5 ? 13.5 : 12.5; if (put(p.n, x, y, F(p.r >= 5 ? 600 : 500, z), z + 5, p.r === 2 ? C.sub : C.ink, s < 6 ? 5 : 0)) { if (s < 6) { c.fillStyle = C.ink; c.beginPath(); c.arc(x, y, p.r >= 7 ? 2.6 : 2, 0, 7); c.fill(); } if (p.r > 3) done.add(p.n); } }
  if (s > .055 && s < .9) for (const p of geo.state) { const x = sx(p.x), y = sy(p.y); if (on(x, y, 40)) { const n = p.n.toUpperCase(); put(n, x, y, F(600, 11), 14, C.st, 0); } }
  // stations: ends of routes first, then stops, then the ones trains pass
  for (const p of S.stn) {
    const lim = p.r === 3 ? .9 : p.r === 2 ? 2 : p.r === 1 ? 4.5 : 5; if (s < lim) continue; const x = sx(p.x), y = sy(p.y); if (!on(x, y)) continue; const r = p.r === 3 ? 4.2 : p.r ? 3.4 : 2.6;
    if (B.hit(x - 4, y - 4, x + 4, y + 4) && s < 14) continue; c.fillStyle = p.k === 2 ? C.bs : C.dot; c.strokeStyle = p.k === 2 ? C.halo : C.dotb; c.lineWidth = 1.7; c.beginPath(); if (p.k === 2) c.rect(x - r * .85, y - r * .85, r * 1.7, r * 1.7); else c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); B.add(x - r, y - r, x + r, y + r);
    if (s > lim * 1.15) put(p.n, x, y, F(p.r === 3 ? 600 : 500, p.r ? 12 : 11.5), 15, p.r ? C.ink : C.sub, 7 + r / 2);
  }
}
const ICON = {}; for (const k in GL) ICON[k] = null;
function icon(c, r, x, y, R, sel) {
  const g = glyph(r), col = KIND[r.k][0], w = r.w;
  if (w.run && w.halt < 0) { c.save(); c.translate(x, y); c.rotate(w.h); c.beginPath(); c.moveTo(R + 7, 0); c.lineTo(R - 1.5, -6.5); c.lineTo(R - 1.5, 6.5); c.closePath(); c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); c.fill(); c.restore(); }
  c.beginPath(); c.arc(x, y, R, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = sel ? 3 : 2; c.strokeStyle = '#fff'; c.stroke(); if (r.me) { c.beginPath(); c.arc(x, y, R + 4, 0, 7); c.lineWidth = 2.5; c.strokeStyle = '#E0A100'; c.stroke(); }
  if (!ICON[g]) { const im = new Image(); im.onload = () => { S && (S.dirty = 1); }; im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GL[g]}</svg>`); ICON[g] = im; }
  const z = R * 1.36; if (ICON[g].complete && ICON[g].naturalWidth) c.drawImage(ICON[g], x - z / 2, y - z / 2, z, z);
}
function drawTop() {
  const c = S.tc, W = S.W, Hh = S.Hh, s = px(), dk = dark(), C = PAL[dk ? 1 : 0]; c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, W, Hh); c.lineJoin = c.lineCap = 'round';
  const f = S.sel && S.byId[S.sel]; if (f && f.w) { const L = line(f.T), w = f.w, A = at(L, w.rv ? w.R.tot - w.km : w.km), col = KIND[f.k][0], part = (a, b) => { c.beginPath(); for (let i = a; i <= b; i++) c.lineTo(sx(L.x[i]), sy(L.y[i])); }; const draw = (first, done) => { c.beginPath(); if (first) { for (let i = 0; i <= A[3]; i++) c.lineTo(sx(L.x[i]), sy(L.y[i])); c.lineTo(sx(A[0]), sy(A[1])); } else { c.moveTo(sx(A[0]), sy(A[1])); for (let i = A[3] + 1; i < L.n; i++) c.lineTo(sx(L.x[i]), sy(L.y[i])); } c.strokeStyle = C.halo; c.lineWidth = 7; c.stroke(); c.globalAlpha = done ? .42 : 1; c.strokeStyle = dk ? mix(col) : col; c.lineWidth = 4; c.stroke(); c.globalAlpha = 1; }; draw(true, !w.rv); draw(false, w.rv);
    if (s > .5) { const n = L.n; w.R.st.forEach((q, i, a) => { const p = at(L, w.rv ? w.R.tot - q[2] : q[2]), x = sx(p[0]), y = sy(p[1]); if (x < -9 || x > W + 9 || y < -9 || y > Hh + 9) return; c.beginPath(); c.arc(x, y, i && i < a.length - 1 ? 3.4 : 5, 0, 7); c.fillStyle = C.dot; c.fill(); c.lineWidth = 2; c.strokeStyle = dk ? mix(col) : col; c.stroke(); }); } }
  const R = s < .5 ? 12 : s < 6 ? 14 : 16, hit = S.hit = [], left = []; const see = r => { const x = sx(r.w.x), y = sy(r.w.y); return x > -R && x < W + R && y > -R && y < Hh + R ? [x, y] : null; };
  const show = S.rides.filter(r => r.w && (!S.kind || r.k === S.kind || r.id === S.sel)), first = show.filter(r => r.id === S.sel || r.me), G = [];
  first.forEach(r => { const p = see(r); if (p) G.push({ x: p[0], y: p[1], a: [r], solo: 1 }); });
  // rides closer together than their icons share one circle with their number
  const D2 = (R * 2.35) ** 2, grid = new Map(), cell = R * 2.4; for (const r of show) { if (first.includes(r)) continue; const p = see(r); if (!p) continue; const a = Math.floor(p[0] / cell), b = Math.floor(p[1] / cell); let g = null; for (let i = -1; i < 2 && !g; i++) for (let j = -1; j < 2 && !g; j++) { const l = grid.get((a + i) + ',' + (b + j)); if (l) g = l.find(q => (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2 < D2); } if (g) g.a.push(r); else { g = { x: p[0], y: p[1], a: [r] }; G.push(g); const k = a + ',' + b; grid.has(k) ? grid.get(k).push(g) : grid.set(k, [g]); } }
  const B = boxes(), B0 = boxes(); G.forEach(g => { const z = g.a.length > 1 ? R + 6 : R + 2, q = [g.x - z, g.y - z, g.x + z, g.y + z]; B.add(...q); B0.add(...q); });
  G.sort((a, b) => (a.solo || 0) - (b.solo || 0) || (a.a[0].id === S.sel) - (b.a[0].id === S.sel));
  for (const g of G) {
    if (g.a.length > 1) { const ks = [...new Set(g.a.map(r => r.k))], Rn = R + Math.min(7, Math.log2(g.a.length) * 1.6); c.beginPath(); c.arc(g.x, g.y, Rn, 0, 7); c.fillStyle = dk ? '#2B323C' : '#fff'; c.fill(); const n = g.a.length; let t = -Math.PI / 2; ks.forEach(k => { const e = t + 2 * Math.PI * g.a.filter(r => r.k === k).length / n; c.beginPath(); c.arc(g.x, g.y, Rn - 1.5, t, e); c.strokeStyle = KIND[k][0]; c.lineWidth = 4; c.lineCap = 'butt'; c.stroke(); t = e; }); c.lineCap = 'round'; c.fillStyle = dk ? '#fff' : '#1B1F27'; c.font = F(700, n > 99 ? 11.5 : 13); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, g.x, g.y + .5); hit.push({ ...g, R: Math.max(22, Rn) }); }
    else { const r = g.a[0], sel = r.id === S.sel; icon(c, r, g.x, g.y, sel ? R + 3 : R, sel); hit.push({ ...g, R: 22 }); }
  }
  // the big cities are written last, beside the icons and never under them
  c.textBaseline = 'middle'; c.textAlign = 'left'; const fb = F(600, W < 760 ? 14 : 15); for (const p of S.big) { const x = sx(p.x), y = sy(p.y), w = tw(c, p.n, fb); let ok = null; for (const o of [6, 20, 30, 42, 56, 70]) { for (const [dx, dy] of [[o, 0], [-o - w, 0], [-w / 2, -8 - o], [-w / 2, 8 + o], [o * .7, 8 + o * .7], [-o * .7 - w, 8 + o * .7], [o * .7, -8 - o * .7], [-o * .7 - w, -8 - o * .7], [-w * .2, 8 + o], [-w * .8, 8 + o]]) { const a = x + dx, b = y + dy; if (a > 2 && a + w < W - 2 && !B.hit(a - 2, b - 9, a + w + 2, b + 9)) { ok = [a, b]; break; } } if (ok) break; } if (!ok) continue; B.add(ok[0] - 2, ok[1] - 9, ok[0] + w + 2, ok[1] + 9); if (!B0.hit(x - 2, y - 2, x + 2, y + 2)) { c.fillStyle = C.ink; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); } c.font = fb; c.strokeStyle = C.halo; c.lineWidth = 3.6; c.strokeText(p.n, ok[0], ok[1]); c.fillStyle = C.ink; c.fillText(p.n, ok[0], ok[1]); }
  // names beside the icons, with speed and next stop once there is room
  c.textBaseline = 'middle'; c.textAlign = 'left'; const big = s > 3.5;
  for (let i = G.length - 1; i >= 0; i--) { const g = G[i], r = g.a[0]; if (g.a.length > 1 || s < .35 && !g.solo) continue; const sel = r.id === S.sel, t1 = r.T.name.length > 34 ? r.T.name.slice(0, 32).trim() + '…' : r.T.name, two = big || sel, w = r.w; let t2 = ''; if (two) { const e = w.halt >= 0 ? 'At ' + w.R.st[w.halt][0] : H.num(w.v, 0) + ' km/h, next ' + ((w.R.st.find(q => q[2] > w.km + .001) || w.R.st[w.R.st.length - 1])[0]); t2 = e; }
    const f1 = F(600, 12), f2 = F(500, 11.5), wd = Math.max(tw(c, t1, f1), t2 ? tw(c, t2, f2) : 0) + 14, h = t2 ? 35 : 21, o = R + (sel ? 12 : 9); let P = null; for (const p of [[o, -h / 2], [-o - wd, -h / 2], [-wd / 2, -o - h], [-wd / 2, o]]) { const a = g.x + p[0], b = g.y + p[1]; if (a < 2 || a + wd > W - 2 || B.hit(a, b, a + wd, b + h)) continue; P = [a, b]; break; } if (!P) continue; B.add(P[0], P[1], P[0] + wd, P[1] + h);
    c.beginPath(); c.roundRect(P[0], P[1], wd, h, 6); c.fillStyle = dk ? 'rgba(34,40,48,.95)' : 'rgba(255,255,255,.95)'; c.fill(); c.strokeStyle = dk ? 'rgba(255,255,255,.16)' : 'rgba(20,24,32,.16)'; c.lineWidth = 1; c.stroke(); c.fillStyle = C.ink; c.font = f1; c.fillText(t1, P[0] + 7, P[1] + (t2 ? 11.5 : 11)); if (t2) { c.fillStyle = C.sub; c.font = f2; c.fillText(t2, P[0] + 7, P[1] + 25); } hit.push({ x: P[0] + wd / 2, y: P[1] + h / 2, a: g.a, box: [P[0], P[1], P[0] + wd, P[1] + h] }); }
}
const mix = h => { const n = parseInt(h.slice(1), 16), f = v => Math.round(v + (255 - v) * .42); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };

/* ---------- the screen ---------- */
const E = s => D.querySelector(s), esc = t => H.esc(t);
function build() {
  if (!document.getElementById('lmCss')) { const y = document.createElement('style'); y.id = 'lmCss'; y.textContent = CSS; document.head.appendChild(y); }
  D = document.createElement('dialog'); D.className = 'lm'; D.setAttribute('aria-label', 'Live map');
  D.innerHTML = `<canvas class="lm-0" aria-hidden="true"></canvas><canvas class="lm-t" tabindex="0" role="application" aria-label="Map. Arrow keys move, plus and minus zoom. Use the search box to list every ride."></canvas>
  <a class="lm-cr" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a><div class="lm-sc" aria-hidden="true"></div>
  <div class="lm-z"><div class="lm-p"><button type="button" class="lm-i" data-a="me" aria-label="Show my ride" title="My ride">${svg('<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.5"/><path d="M12 2v3.500M12 18.500V22M2 12h3.500M18.5 12H22"/>')}</button><button type="button" class="lm-i" data-a="all" aria-label="Show all rides. Press again for the whole world" title="All rides">${svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')}</button></div><div class="lm-p"><button type="button" class="lm-i" data-a="in" aria-label="Zoom in">${svg('<path d="M12 5v14M5 12h14"/>')}</button><button type="button" class="lm-i" data-a="out" aria-label="Zoom out">${svg('<path d="M5 12h14"/>')}</button></div></div>
  <section class="lm-c lm-p" hidden aria-label="Ride details"></section>
  <div class="lm-h lm-p"><div class="lm-r"><button type="button" class="lm-i" data-a="x" aria-label="Close map">${svg('<path d="M19 12H5M11 6l-6 6 6 6"/>')}</button><input class="lm-q" type="search" autocomplete="off" enterkeyhint="search" aria-label="Find a ride or station"><button type="button" class="lm-i" data-a="clr" aria-label="Clear search" hidden>${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div><div class="lm-f" role="group" aria-label="Show on the map"></div><div class="lm-l" hidden></div></div><div class="lm-v" aria-live="polite"></div>`;
  document.body.appendChild(D);
  D.addEventListener('cancel', e => { e.preventDefault(); back(); });
  D.addEventListener('keydown', e => { if (e.key === 'Escape') e.stopPropagation(); });
  D.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
    if (a === 'x') return S.listing ? listOff(true) : close(); if (a === 'clr') { E('.lm-q').value = ''; list(); E('.lm-q').focus(); return; } if (a === 'in' || a === 'out') return zoom(a === 'in' ? 2 : .5); if (a === 'all') { S.follow = 0; const A = S.rides.filter(r => !S.kind || r.k === S.kind), I = A.filter(r => !r.T.intl); S.world = I.length && I.length < A.length && !S.world && S.last === 'all'; S.last = 'all'; return fit(S.world || !I.length ? A : I); } S.last = '';
    if (a === 'me') { const m = S.rides.find(r => r.me); return m && pick(m.id, true); } if (a === 'off') { unpick(); E('.lm-t').focus({ preventScroll: true }); return; }
    if (a === 'go') return H.go(S.sel, false); if (a === '3d') return H.go(S.sel, true); if (a === 'fol') { S.follow = S.follow ? 0 : 1; if (S.follow) fly(S.byId[S.sel]); b.setAttribute('aria-pressed', !!S.follow); return; }
    if ('k' in b.dataset) { S.kind = b.dataset.k; if (S.sel && S.kind && S.byId[S.sel].k !== S.kind) unpick(); chips(); stations(); S.bv = null; if (S.listing) list(); else if (!S.sel) fit(S.rides.filter(r => !S.kind || r.k === S.kind)); S.base = 1; const n = D.querySelector(`.lm-f [data-k="${S.kind}"]`); if (n) n.focus({ preventScroll: true }); return; }
    if (b.dataset.id) { listOff(); return pick(b.dataset.id, true); } if (b.dataset.s) { const p = S.stn[+b.dataset.s]; listOff(); S.follow = 0; go(p.x, p.y, KM * .94 * 14); } });
  const q = E('.lm-q'); q.addEventListener('focus', list); q.addEventListener('input', list);
  const cv = E('.lm-t'), P = new Map(); let mv = 0, pin = 0;
  cv.addEventListener('pointerdown', e => { listOff(); cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.offsetX, e.offsetY]); if (P.size === 1) mv = 0; else { const [a, b] = [...P.values()]; pin = Math.hypot(a[0] - b[0], a[1] - b[1]); mv = 99; } S.an = null; });
  cv.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') cv.style.cursor = near(e.offsetX, e.offsetY) ? 'pointer' : ''; return; }
    const dx = e.offsetX - p[0], dy = e.offsetY - p[1]; mv += Math.hypot(dx, dy); P.set(e.pointerId, [e.offsetX, e.offsetY]); if (mv < 6) { P.set(e.pointerId, p); mv = Math.hypot(dx, dy); if (mv < 6) return; }
    S.follow = 0; const fb = D.querySelector('[data-a=fol]'); if (fb) fb.setAttribute('aria-pressed', 'false'); S.v.x -= dx / S.v.k / P.size; S.v.y -= dy / S.v.k / P.size;
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin && d) scale(d / pin, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pin = d; } clamp(); S.base = 1; });
  const up = e => { const had = P.delete(e.pointerId); pin = 0; if (had && !P.size && mv < 6 && e.type === 'pointerup') tap(e.offsetX, e.offsetY); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); S.an = null; scale(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * .0028), e.offsetX, e.offsetY); if (!S.sel) S.follow = 0; }, { passive: false });
  cv.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { S.follow = 0; S.v.x += m[0] * 80 / S.v.k; S.v.y += m[1] * 80 / S.v.k; clamp(); S.base = 1; e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoom(1.7); else if (e.key === '-') zoom(1 / 1.7); });
  new ResizeObserver(size).observe(D);
}
function chips() { const n = {}; S.rides.forEach(r => { n[r.k] = (n[r.k] || 0) + 1; }); E('.lm-f').innerHTML = [['', 'All ' + S.rides.length]].concat(Object.keys(KIND).filter(k => n[k]).map(k => [k, KIND[k][1] + ' ' + n[k]])).map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${S.kind === k}">${k ? `<i style="background:${KIND[k][0]}"></i>` : ''}${t}</button>`).join(''); }
function size() { if (!S) return; const W = D.clientWidth, Hh = D.clientHeight; if (!W) return; S.W = W; S.Hh = Hh; S.dpr = Math.min(devicePixelRatio || 1, 2); for (const [c, e] of [[E('.lm-0'), EDGE], [E('.lm-t'), 0]]) { c.width = Math.round((W + 2 * e) * S.dpr); c.height = Math.round((Hh + 2 * e) * S.dpr); if (e) c.style.cssText = `inset:auto;left:${-e}px;top:${-e}px;width:${W + 2 * e}px;height:${Hh + 2 * e}px`; } S.bv = null; S.base = 1; }
// the part of the screen not covered by the search box or the card
function pad() { const c = E('.lm-c'), up = c.hidden ? 0 : c.offsetHeight + 52; return S.W >= 760 ? [430, 30, 70, 40] : [40, 130, 70, 50 + (up ? up + 10 : 0)]; }
function scale(f, x, y) { const v = S.v, a = v.x + (x - S.W / 2) / v.k, b = v.y + (y - S.Hh / 2) / v.k; v.k *= f; clamp(); v.x = a - (x - S.W / 2) / v.k; v.y = b - (y - S.Hh / 2) / v.k; clamp(); S.base = 1; }
function zoom(f) { const p = pad(), r = S.sel && S.follow ? S.byId[S.sel] : null; if (r) return go(r.w.x, r.w.y, S.v.k * f); const cx = (p[0] + S.W - p[2]) / 2, cy = (p[1] + S.Hh - p[3]) / 2, v = S.v; go(v.x + (cx - S.W / 2) / v.k, v.y + (cy - S.Hh / 2) / v.k, v.k * f); }
function go(x, y, k) { const p = pad(), v = S.v, t = { x: v.x, y: v.y, k }; const kk = Math.max(S.W / 7, Math.min(KM * .94 * 160, k)); t.k = kk; t.x = x - ((p[0] + S.W - p[2]) / 2 - S.W / 2) / kk; t.y = y - ((p[1] + S.Hh - p[3]) / 2 - S.Hh / 2) / kk; if (H.reduced || document.hidden) { Object.assign(v, t); clamp(); S.base = 1; return; } S.an = { t0: performance.now(), a: { ...v }, b: t, d: 420 }; }
function fit(a, line1) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const add = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }; const A = a.filter(r => r.w); if (!A.length) return; if (line1) { const L = line(A[0].T); for (let i = 0; i < L.n; i++) add(L.x[i], L.y[i]); } else A.forEach(r => add(r.w.x, r.w.y)); const p = pad(), w = Math.max(60, S.W - p[0] - p[2]), h = Math.max(60, S.Hh - p[1] - p[3]); go((x0 + x1) / 2, (y0 + y1) / 2, Math.min(w / Math.max(1e-5, x1 - x0), h / Math.max(1e-5, y1 - y0), KM * .94 * 60)); }
const fly = r => go(r.w.x, r.w.y, Math.max(S.v.k, KM * .94 * (r.T.intl ? .5 : 7)));
function near(x, y) { let b = null, d = 1e9; for (const h of S.hit || []) { if (h.box) { if (x >= h.box[0] && x <= h.box[2] && y >= h.box[1] && y <= h.box[3] && d > 400) { d = 400; b = h; } continue; } const e = (h.x - x) ** 2 + (h.y - y) ** 2; if (e < h.R * h.R && e < d) { d = e; b = h; } } return b; }
function tap(x, y) { const h = near(x, y); if (!h) { if (S.sel) unpick(); return; } if (h.a.length === 1) return pick(h.a[0].id, px() < 1.5);
  let sp = 0; h.a.forEach(r => { sp = Math.max(sp, Math.hypot(r.w.x - h.a[0].w.x, r.w.y - h.a[0].w.y)); }); if (sp * KM < .35 || S.v.k > KM * .94 * 110) { S.group = h.a.map(r => r.id); list(); const b = E('.lm-l button'); if (b) b.focus({ preventScroll: true }); } else fit(h.a); }
function pick(id, near1) { const r = S.byId[id]; if (!r) return; S.sel = id; S.follow = near1 ? 1 : 0; if (S.kind && r.k !== S.kind) { S.kind = ''; chips(); stations(); } card(true); S.bv = null; S.base = 1; if (near1) fly(r); E('.lm-v').textContent = r.T.name + '. ' + nowTxt(r).filter(Boolean).join('. '); }
function unpick() { S.sel = ''; S.follow = 0; E('.lm-c').hidden = true; D.classList.remove('card'); S.bv = null; S.base = 1; }
function card(full) {
  const r = S.byId[S.sel], c = E('.lm-c'); if (!r) return; const w = r.w, st = w.R.st, pc = Math.max(0, Math.min(1, w.km / w.R.tot)), [a, b] = nowTxt(r), tm = times(w), end = tm[tm.length - 1].a, col = KIND[r.k][0], key = r.id + '|' + w.lap + '|' + w.rv; c.style.setProperty('--lm-k', dark() ? mix(col) : col);
  if (full || c.dataset.key !== key) {
    c.dataset.key = key; const can = H.can3d(r.id);
    c.innerHTML = `<div class="lm-cb"><div class="lm-ch">${H.pic(r.T, H.tab(r.id))}<div><h2>${esc(r.T.name)}</h2><p>${esc(st[0][0])} to ${esc(st[st.length - 1][0])}</p></div><button type="button" class="lm-i" data-a="off" aria-label="Close ride details">${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div><p class="lm-n"></p><p class="lm-nx"></p><div class="lm-b"><i></i></div><div class="lm-m"><span></span><span></span></div><details class="lm-s"><summary><span></span>${svg('<path d="M6 9l6 6 6-6"/>')}</summary><ol></ol></details></div><div class="lm-a"><button type="button" class="lm-go" data-a="go">${r.me ? 'Back to ride' : 'Go to ' + word(r)}</button>${can ? '<button type="button" data-a="3d">3D view</button>' : ''}<button type="button" data-a="fol" aria-pressed="${!!S.follow}">Follow</button></div>`;
    c.hidden = false; D.classList.add('card'); if (full) c.querySelector('.lm-cb').scrollTop = 0; c.querySelector('.lm-s').addEventListener('toggle', e => { card(); if (e.target.open) { const x = c.querySelector('.lm-s .x'), o = c.querySelector('ol'); if (x) o.scrollTop = x.offsetTop - o.offsetTop - 70; } });
  }
  const set = (s, t, i = 0) => { const e = c.querySelectorAll(s)[i]; if (e && e.textContent !== t) e.textContent = t; }; set('.lm-n', a); set('.lm-nx', b); c.querySelector('.lm-b i').style.width = (pc * 100).toFixed(2) + '%'; set('.lm-m span', `${H.num(w.km, w.R.tot < 100 ? 1 : 0)} of ${H.num(w.R.tot, 0)} km`, 0); set('.lm-m span', `${Math.floor(pc * 100)}%, ${!w.run ? 'finished' : w.halt >= 0 ? 'stopped' : H.num(w.v, 0) + ' km/h'}`, 1);
  set('.lm-s summary span', `${st.length} stops${w.n > 1 ? `, trip ${w.lap + 1} of ${w.n}` : ''}${!w.run ? '' : end ? ', ends ' + clock(end) : ''}`);
  const o = c.querySelector('.lm-s'); if (o && o.open) { let nx = -1; const h = tm.map((s, i) => { const p = w.halt === i ? 'x' : s.k < w.km + .001 ? 'p' : nx < 0 && w.halt < 0 ? (nx = i, 'x') : ''; return `<li class="${p}"><span>${esc(s.n)}</span><small>${w.halt === i ? 'Here now' : s.a || s.d ? clock(s.a || s.d) : H.num(s.k, 0) + ' km'}</small></li>`; }).join(''); if (o._h !== h) { o._h = h; o.querySelector('ol').innerHTML = h; } }
  D.style.setProperty('--lm-ch', c.offsetHeight + 8 + 'px');
}
const word = r => ({ t: 'train', l: 'train', m: 'metro', b: 'bus', c: 'bus', f: 'train' })[r.k] || (r.T.m === 'road' ? 'truck' : 'train');
function list() {
  const q = E('.lm-q'), v = H.norm(q.value), l = E('.lm-l'); S.listing = 1; D.classList.add('list'); E('[data-a=clr]').hidden = !q.value; if (v) S.group = null;
  let R = S.rides.filter(r => (!S.kind || r.k === S.kind) && (!S.group || S.group.includes(r.id))), T = []; const W = v ? v.split(' ') : [];
  if (v) { R = R.filter(r => W.every(w => r.s.includes(w))).sort((a, b) => b.nn.startsWith(v) - a.nn.startsWith(v) || W.every(w => b.nn.includes(w)) - W.every(w => a.nn.includes(w))); T = S.stn.map((s, i) => [s, i]).filter(([s]) => { const n = s.z || (s.z = H.norm(s.n)); return n.startsWith(v) || n.includes(' ' + v); }).slice(0, 4); }
  const n = R.length; R = R.slice(0, 60);
  l.innerHTML = T.map(([s, i]) => `<button type="button" data-s="${i}"><span class="lm-g" style="background:var(--muted)">${svg('<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2"/>')}</span><span><b>${esc(s.n)}</b><small>${s.k === 2 ? 'Bus stop' : 'Station'}</small></span></button>`).join('') + R.map(r => `<button type="button" data-id="${esc(r.id)}">${badge(r)}<span><b>${esc(r.T.name)}</b><small>${esc((r.me ? 'Your ride. ' : '') + nowTxt(r)[0])}</small></span></button>`).join('') + (n > 60 ? `<p>${n - 60} more. Type a name or a station to find them.</p>` : !n && !T.length ? '<p>No ride or station matches. Try a shorter name.</p>' : ''); l.hidden = false; l.scrollTop = 0;
}
function listOff(f) { if (!S || !S.listing) return; S.listing = 0; S.group = null; D.classList.remove('list'); E('.lm-l').hidden = true; const q = E('.lm-q'); q.value = ''; E('[data-a=clr]').hidden = true; if (f) E('.lm-t').focus({ preventScroll: true }); else q.blur(); }

/* ---------- moving ---------- */
function loop(t) {
  if (!S || !D.open) return; S.raf = requestAnimationFrame(loop); const v = S.v; if (S.an) { const a = S.an, u = Math.min(1, (t - a.t0) / a.d), e = 1 - (1 - u) ** 3, lk = Math.log(a.a.k) + (Math.log(a.b.k) - Math.log(a.a.k)) * e; v.k = Math.exp(lk); const g = Math.abs(a.b.k - a.a.k) < a.a.k * .01 ? e : (1 / v.k - 1 / a.a.k) / (1 / a.b.k - 1 / a.a.k); v.x = a.a.x + (a.b.x - a.a.x) * g; v.y = a.a.y + (a.b.y - a.a.y) * g; if (u >= 1) S.an = null; clamp(); S.base = 1; }
  // rides near enough to be seen moving are redrawn smoothly, the rest once a second
  const now = Date.now(), s = px(), fast = !H.reduced && s > 3 ? 66 : H.reduced ? 2000 : s > .6 ? 250 : 1000; const due = t - S.at > fast;
  if (due) { const full = t - S.atAll > 1000; if (full) S.atAll = t; S.rides.forEach(r => { if (full || !r.w || r.id === S.sel || onscreen(r)) where(r, now); }); S.at = t; S.dirty = 1; if (full) { S.rides.forEach(r => { r.me = !!H.cur(r.id); }); if (S.sel && !E('.lm-c').hidden) card(); } if (S.follow && S.sel && !S.an) { const r = S.byId[S.sel], p = pad(), x = r.w.x - ((p[0] + S.W - p[2]) / 2 - S.W / 2) / v.k, y = r.w.y - ((p[1] + S.Hh - p[3]) / 2 - S.Hh / 2) / v.k; if (Math.hypot(x - v.x, y - v.y) * v.k > .4) { v.x = x; v.y = y; S.base = 1; } } }
  const th = dark(); if (th !== S.th) { S.th = th; S.bv = null; S.base = 1; }
  if (S.base) { S.base = 0; S.dirty = 1; if (slide()) S.idle = t; else { S.idle = 0; drawBase(); } bar(); } else if (S.idle && t - S.idle > 160 && !S.an) { const b = S.bv; S.idle = 0; if (b.k !== v.k || Math.abs(b.x - v.x) * v.k > 60 || Math.abs(b.y - v.y) * v.k > 60) { drawBase(); S.dirty = 1; } } if (S.dirty) { S.dirty = 0; drawTop(); }
}
const onscreen = r => { const x = sx(r.w.x), y = sy(r.w.y); return x > -60 && x < S.W + 60 && y > -60 && y < S.Hh + 60; };
function bar() { const la = 2.5 * (Math.atan(Math.exp(-S.v.y / 1.25)) - Math.PI / 4), k = S.v.k / (KM * Math.cos(la)); let n = 5000; for (const q of [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000]) if (q * k > 56) { n = q; break; } const e = E('.lm-sc'), t = n < 1 ? n * 1000 + ' m' : n + ' km'; e.style.width = Math.min(160, n * k) + 'px'; if (e.textContent !== t) e.textContent = t; }

export function open(host, data) {
  H = host; M = data; base(); if (!D) build(); const v = { x: X(76.5), y: H.y(20), k: 1000 };
  S = { v, W: 1, Hh: 1, dpr: 1, rides: [], byId: {}, sel: '', kind: '', follow: 0, at: 0, atAll: 0, stn: [], use: new Set(), own: [], hit: [], bc: E('.lm-0').getContext('2d'), tc: E('.lm-t').getContext('2d'), th: dark() };
  S.rides = H.rides.map(r => { const o = { ...r, T: H.T(r.id) }; o.k = kind(o); o.me = !!H.cur(r.id); const st = H.route(o.T.r).st; o.nn = H.norm(o.T.name); o.s = o.nn + ' ' + H.norm(st.map(s => s[0]).join(' ')); return o; }); S.rides.forEach(r => { S.byId[r.id] = r; });
  const now = Date.now(); S.rides = S.rides.filter(r => { try { where(r, now); return isFinite(r.w.x + r.w.y); } catch (e) { console.error('map', r.id, e); return false; } });
  chips(); E('.lm-q').value = ''; E('.lm-q').placeholder = innerWidth < 760 ? 'Find a ride or station' : 'Find a train, bus or station'; E('.lm-l').hidden = true; E('.lm-c').hidden = true; D.classList.remove('card', 'list'); D.showModal(); size(); stations(); E('.lm-t').focus({ preventScroll: true });
  // opens on the rides in India; world tours are one tap on "all rides" away
  const home = S.rides.filter(r => !r.T.intl), m = S.rides.find(r => r.me); const rd = H.reduced; H.reduced = true; if (m) { pick(m.id, false); if (m.T.intl) fit([m], true); else fit([m], true); } else fit(home.length ? home : S.rides); H.reduced = rd; S.raf = requestAnimationFrame(loop);
  return { back, close: end, get S() { return S; }, pick };
}
// phone Back: the list, then the card, then the map. True while something was closed inside the map.
export function back(only) { if (S.listing) { listOff(true); return true; } if (S.sel) { unpick(); return true; } if (!only) close(); return false; }
function close() { end(); H.closed(); }
function end() { if (S) cancelAnimationFrame(S.raf); if (D && D.open) D.close(); }
