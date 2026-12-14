// Development only. The finished viewer includes all runtime code in viewer.min.js.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import { copyFileSync, readFileSync } from 'node:fs';
const viewer = fileURLToPath(new URL('./', import.meta.url));
const require = createRequire(import.meta.url);
export const three = resolve(process.env.THREE_DIR || join(viewer, '../../../../代码区/ThreeJS唱机/node_modules/three'));
const pkg = JSON.parse(readFileSync(join(three, 'package.json'), 'utf8'));
if (pkg.version !== '0.180.0') throw new Error('Expected Three.js 0.180.0, got ' + pkg.version);
let esbuild;
try { esbuild = require('esbuild'); }
catch { esbuild = require(resolve(process.env.ESBUILD_DIR || join(viewer, '../../../../../qingmao-demo/src/threejs/node_modules/esbuild'))); }
export function build(entryPoint, outfile, options = {}) {
  return esbuild.build({
    absWorkingDir: viewer,
    entryPoints: [entryPoint], outfile, bundle: true, format: 'iife',
    target: 'es2022', charset: 'utf8', minify: true, legalComments: 'none',
    banner: { js: '/*! Three.js r180 | Copyright 2010-2025 three.js authors | MIT | THREE-LICENSE.txt */' },
    plugins: [{
      name: 'local-three',
      setup(builder) {
        builder.onResolve({filter: /^three$/}, () => ({path:join(three, 'build/three.module.js')}));
        builder.onResolve({filter: /^three\/addons\//}, ({path}) => ({path:join(three, 'examples/jsm', path.slice(13))}));
      }
    }],
    ...options
  });
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build('viewer.mjs', 'viewer.min.js');
  copyFileSync(join(three, 'LICENSE'), join(viewer, 'THREE-LICENSE.txt'));
  console.log('Built viewer.min.js with Three.js ' + pkg.version);
}
