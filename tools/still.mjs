// npm run still -- <slug> <frame> [options remotion...]  : out/<slug>/<slug>_f<frame>.png
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, frame, ...extra] = process.argv.slice(2);
if (!slug || !/^\d+$/.test(frame ?? '')) {
  console.error('usage: npm run still -- <slug> <frame>');
  process.exit(1);
}
const sh = (cmd, args) => spawnSync(cmd, args, {cwd: root, stdio: 'inherit'}).status ?? 1;
if (sh(process.execPath, ['tools/sync-assets.mjs'])) process.exit(1);
fs.mkdirSync(path.join(root, 'out', slug), {recursive: true});
const file = path.join(root, 'out', slug, `${slug}_f${frame}.png`);
const code = sh(process.execPath, [path.join(root, 'node_modules/@remotion/cli/remotion-cli.js'), 'still', 'engine/entry/index.ts', slug, file, `--frame=${frame}`, ...extra]);
if (!code) console.log(`still: ${path.relative(root, file)}`);
process.exit(code);
