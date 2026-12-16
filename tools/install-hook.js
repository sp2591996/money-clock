#!/usr/bin/env node
/* Installs a git pre-commit hook that runs tools/check.js, so a commit with a failed check is refused.
   Run once in each clone:  node tools/install-hook.js */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), dir = path.join(root, '.git', 'hooks');
if (!fs.existsSync(dir)) { console.error('No .git/hooks folder here. Run this inside a git clone of the repo.'); process.exit(1); }
const hook = path.join(dir, 'pre-commit');
fs.writeFileSync(hook, '#!/bin/sh\n# Money Quest: refuse the commit if the release check fails\nnode tools/check.js || exit 1\n');
try { fs.chmodSync(hook, 0o755); } catch (e) {}
console.log('Installed .git/hooks/pre-commit. Every commit now runs node tools/check.js first.');
