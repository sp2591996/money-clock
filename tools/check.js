#!/usr/bin/env node
/* Money Quest release check. Run before every commit:  node tools/check.js
   The git pre-commit hook runs it too (see tools/install-hook.js) and stops the commit if anything fails.

   Checks:
   1. Both <script> blocks in index.html parse.
   2. No test hooks were left behind (debug globals used while testing).
   3. No personal words. Put one word per line in a file named .checkwords next to index.html
      (your real name, employer, account numbers...). That file is git-ignored, so the words never reach GitHub.
   4. The version in index.html (const MQV='vNN') matches the cache name in sw.js (money-quest-vNN).
   4b. ride3d.js was built from the current 3d/ride3d.src.js.
   5. No stray test pages (zz-*.html).
   What it cannot check: that the browser you tested in had its storage cleared. Do that by hand (localStorage.clear()). */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const fails = [], notes = [];

const html = read('index.html');

// 1. scripts parse
const re = /<script>([\s\S]*?)<\/script>/g; let m, i = 0;
while ((m = re.exec(html))) { try { new Function(m[1]); } catch (e) { fails.push(`Script block ${i} does not parse: ${e.message}`); } i++; }
if (i < 2) fails.push(`Expected 2 script blocks in index.html, found ${i}`);

for (const f of ['livemap.js', 'map.js']) { if (!fs.existsSync(path.join(root, f))) fails.push(`${f} is missing: the live map needs it`); else try { new Function(read(f).replace(/^export /gm, '')); } catch (e) { fails.push(`${f} does not parse: ${e.message}`); } }

// 2. test hooks
const hooks = ['__F', '__J', '__T=', '__dl', '__pos12', '__ok16', '__horn', '__SN9', '__TR10', '__R10', '__hsr17', '__car', '__SEMU', '__RL', 'window.__W', '__KM', '__NT', '__ST', 'dbg45', 'ov46', 'window.__'];
for (const h of hooks) { const n = html.split(h).length - 1; if (n) fails.push(`Test hook "${h}" appears ${n}× in index.html`); }

// 3. personal words
const cw = path.join(root, '.checkwords');
if (fs.existsSync(cw)) {
  const words = fs.readFileSync(cw, 'utf8').split(/\r?\n/).map(w => w.trim()).filter(w => w && !w.startsWith('#'));
  const files = ['index.html', 'sw.js', 'manifest.webmanifest', 'HANDOFF.md', 'ride3d.js', 'stations.js', 'livemap.js', 'map.js', '3d/ride3d.src.js', '3d/insides.src.js', '3d/cabs.src.js', 'tools/build-3d.js'].filter(f => fs.existsSync(path.join(root, f)));
  for (const f of files) { const t = read(f).toLowerCase(); for (const w of words) if (f === 'stations.js' || f === 'map.js' ? t.split(/[^\p{L}\p{M}\d]+/u).includes(w.toLowerCase()) /* place names can contain a word by chance: whole words only */ : t.includes(w.toLowerCase())) fails.push(`A word from .checkwords appears in ${f} (line ${t.slice(0, t.indexOf(w.toLowerCase())).split('\n').length})`); }
  notes.push(`Checked ${words.length} personal word(s) from .checkwords`);
} else notes.push('No .checkwords file, so personal words were NOT checked. Create it (one word per line).');

// 4. versions match
const v1 = (html.match(/const MQV='(v[\w.]+)'/) || [])[1], v2 = (read('sw.js').match(/money-quest-(v[\w.]+)/) || [])[1];
if (!v1) fails.push("index.html has no const MQV='vNN'");
else if (v1 !== v2) fails.push(`Version mismatch: index.html MQV is ${v1}, sw.js cache is money-quest-${v2}. Bump both.`);
else notes.push(`Version ${v1} in index.html and sw.js`);

// 4b. the 3D view (ride3d.js) is built from its source
if (!fs.existsSync(path.join(root, 'ride3d.js'))) fails.push('ride3d.js is missing: run tools/build-3d.js');
else if (fs.existsSync(path.join(root, '3d/ride3d.src.js'))) {
  const h = require('crypto').createHash('sha1').update((read('3d/ride3d.src.js') + read('3d/insides.src.js') + read('3d/cabs.src.js')).replace(/\r\n/g, '\n')).digest('hex').slice(0, 12);
  if (!read('ride3d.js').slice(0, 400).includes(h)) fails.push('ride3d.js is older than 3d/ride3d.src.js: run tools/build-3d.js'); else notes.push('ride3d.js matches its source');
}

// 5. stray test pages
if (/<title>[^<]*test copy/i.test(html)) fails.push('The tab title still says "test copy"');
for (const f of fs.readdirSync(root)) if (/^zz-.*\.html$/i.test(f)) fails.push(`Remove the test page ${f}`);

notes.forEach(n => console.log('  · ' + n));
if (fails.length) { console.error('\nRelease check FAILED:\n' + fails.map(f => '  ✗ ' + f).join('\n') + '\n'); process.exit(1); }
console.log('Release check passed. Remember: clear the test browser\'s storage (localStorage.clear()) before pushing.');
