// npm run render -- <slug> [options remotion...]  : check, then out/<slug>/<slug>_vNN.mp4 (NN auto-increment)
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, ...extra] = process.argv.slice(2);
if (!slug) {
  console.error('usage: npm run render -- <slug> [remotion options]');
  process.exit(1);
}
const sh = (cmd, args) => spawnSync(cmd, args, {cwd: root, stdio: 'inherit'}).status ?? 1;
if (sh(process.execPath, ['tools/check.mjs'])) {
  console.error('check failed: render cancelled');
  process.exit(1);
}
const dir = path.join(root, 'out', slug);
fs.mkdirSync(dir, {recursive: true});
// the highest vN found in the folder counts, legacy names (episode-01-v4.mp4) included
const last = Math.max(0, ...fs.readdirSync(dir).map((f) => /v(\d+)\.mp4$/.exec(f)?.[1]).filter(Boolean).map(Number));
const file = path.join(dir, `${slug}_v${String(last + 1).padStart(2, '0')}.mp4`);
const code = sh(process.execPath, [path.join(root, 'node_modules/@remotion/cli/remotion-cli.js'), 'render', 'engine/entry/index.ts', slug, file, ...extra]);
if (!code) console.log(`\nrendered: ${path.relative(root, file)}`);
process.exit(code);
