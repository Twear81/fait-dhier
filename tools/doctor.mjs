// npm run doctor : checks that this computer has everything needed to make a video. Exit code 1 if something is missing.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {PYTHON} from './python.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const has = (p) => fs.existsSync(path.join(root, p));
const py = (args) => spawnSync(PYTHON, args, {cwd: root, encoding: 'utf8', env: {...process.env, PYTHONUTF8: '1'}});
const envFile = has('.env') ? fs.readFileSync(path.join(root, '.env'), 'utf8') : '';
const major = Number(process.versions.node.split('.')[0]);

const checks = [
  ['Node 22 ou plus récent', major >= 22, `version ${process.versions.node} : installer Node LTS`],
  ['dépendances npm', has('node_modules/@remotion/cli/remotion-cli.js') && has('node_modules/esbuild/lib/main.js'), 'lancer `npm ci`'],
  ['git', spawnSync('git', ['--version']).status === 0, 'installer Git'],
  ['environnement Python', fs.existsSync(PYTHON), 'uv venv -p 3.12 tools/.venv, puis uv pip install -p tools/.venv -r tools/requirements.txt'],
  ['transcription (faster-whisper)', py(['-c', 'import faster_whisper']).status === 0, 'réinstaller tools/requirements.txt ; sous Windows, installer aussi Microsoft Visual C++ Redistributable x64'],
  ['ffmpeg', py(['tools/ffmpeg_bin.py', '-version']).status === 0, 'réinstaller tools/requirements.txt'],
  ['clé de la voix (GEMINI_API_KEY, gratuite, ou OPENROUTER_API_KEY)', !!(process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY) || /^(GEMINI|OPENROUTER)_API_KEY=[ \t]*\S+/m.test(envFile), 'la mettre dans le fichier .env (modèle : .env.example)'],
];
let missing = 0;
for (const [name, ok, fix] of checks) {
  if (!ok) missing++;
  console.log(ok ? `ok     ${name}` : `MANQUE ${name} -> ${fix}`);
}
console.log(missing ? `\n${missing} élément(s) à régler` : '\nTout est prêt.');
process.exit(missing ? 1 : 0);
