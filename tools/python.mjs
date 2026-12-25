// Runs a Python script with the project venv, on Linux, macOS and Windows: node tools/python.mjs <script.py> [args...]
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PYTHON = path.join(root, 'tools/.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');

/** Exit code of the script. PYTHONUTF8: accents are read and printed as UTF-8 on Windows too. */
export const python = (args) => {
  if (!fs.existsSync(PYTHON)) {
    console.error('Python environment missing (tools/.venv): see README.md, or run `npm run doctor`');
    return 1;
  }
  const r = spawnSync(PYTHON, args, {cwd: root, stdio: 'inherit', env: {...process.env, PYTHONUTF8: '1'}});
  if (r.error) console.error(r.error.message);
  return r.status ?? 1;
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(python(process.argv.slice(2)));
