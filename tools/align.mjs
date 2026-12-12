// npm run align -- <slug> <prise> [--tempo 1.0]
// Default tempo 1.0 (no speed-up, decision 2026-12-12: the voice must not feel rushed); too long = cut the text, not speed up.
// <prise> = take number (voix/take<N>.wav) or a wav file name of voix/. Result: voix/final.wav, voix/words.json, video/timeline.json
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const ti = args.indexOf('--tempo');
const tempo = ti >= 0 ? args.splice(ti, 2)[1] : '1.0';
const [slug, take] = args;
if (!slug || !take) {
  console.error('usage: npm run align -- <slug> <prise> [--tempo 1.0]');
  process.exit(1);
}
const voix = path.join(root, 'episodes', slug, 'voix');
const srcName = /^\d+$/.test(take) ? `take${take}.wav` : take;
const src = path.join(voix, srcName);
if (!fs.existsSync(src)) {
  console.error(`missing ${src}`);
  process.exit(1);
}
const py = path.join(root, 'tools/.venv/bin/python');
const run = (cmd, a) => execFileSync(cmd, a, {cwd: root, stdio: 'inherit'});
run('ffmpeg', ['-y', '-v', 'error', '-i', src, '-filter:a', `atempo=${tempo}`, path.join(voix, 'final.wav')]);
run(py, ['tools/transcribe.py', path.join(voix, 'final.wav'), path.join(voix, 'words.json')]);
fs.mkdirSync(path.join(root, 'episodes', slug, 'video'), {recursive: true});
run(py, ['tools/align.py', slug]);
console.log(`ok: voix/final.wav, voix/words.json, video/timeline.json (atempo ${tempo})`);
