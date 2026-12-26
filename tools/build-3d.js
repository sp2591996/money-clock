#!/usr/bin/env node
/* Builds ride3d.js (the 3D ride view) from 3d/ride3d.src.js and three.js.
   Once, in any empty folder outside the repo:  npm i three@0.187.0 esbuild
   Then, from the repo:                         node tools/build-3d.js <that folder>
   Nothing is installed in this repo; only the built ride3d.js is committed. */
const path = require('path'), fs = require('fs'), { createRequire } = require('module');
const root = path.resolve(__dirname, '..'), lib = path.resolve(process.argv[2] || '.');
const hash = require('crypto').createHash('sha1').update((fs.readFileSync(path.join(root, '3d/ride3d.src.js'), 'utf8') + fs.readFileSync(path.join(root, '3d/insides.src.js'), 'utf8') + fs.readFileSync(path.join(root, '3d/cabs.src.js'), 'utf8')).replace(/\r\n/g, '\n')).digest('hex').slice(0, 12); // tools/check.js compares this
const out = path.join(root, 'ride3d.js');
createRequire(path.join(lib, 'x.js'))('esbuild').buildSync({
  entryPoints: [path.join(root, '3d/ride3d.src.js')], outfile: out, bundle: true, format: 'esm', minify: true, target: 'es2020', legalComments: 'none',
  alias: { three: path.join(lib, 'node_modules/three/build/three.module.js') },
  banner: { js: '/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js ' + hash + '. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */' },
});
console.log('ride3d.js', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
