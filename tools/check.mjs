// npm run check : sync, typecheck, import boundaries, palette, layout, visual references, timing and hook of ALL episodes. Exit code 1 on failure.
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildSync} from 'esbuild';
import {checkReferences} from './check-references.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const step = (name, fn) => {
  const errs = fn();
  if (errs.length) {
    failed++;
    console.log(`FAIL ${name}`);
    errs.slice(0, 40).forEach((e) => console.log('  ' + e));
    if (errs.length > 40) console.log(`  ... ${errs.length - 40} more`);
  } else console.log(`ok   ${name}`);
};
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, {cwd: root, encoding: 'utf8'});
  return {code: r.status, out: (r.stdout || '') + (r.stderr || '')};
};
const walk = (dir, exts, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'generated' || e.name === 'node_modules') continue;
      walk(p, exts, out);
    } else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
};
const rel = (p) => path.relative(root, p);
const codeFiles = [...walk(path.join(root, 'engine'), ['.ts', '.tsx']), ...walk(path.join(root, 'episodes'), ['.ts', '.tsx'])];

execFileSync(process.execPath, [path.join(root, 'tools/sync-assets.mjs')], {cwd: root, stdio: 'ignore'});

// 1. typecheck
step('tsc', () => {
  const r = run(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '--noEmit', '-p', '.']);
  return r.code ? r.out.split('\n').filter(Boolean) : [];
});

// 2. import boundaries: core -> nothing else; themes -> core/themes only (never episodes); episodes -> core + own theme (never another episode)
step('import boundaries', () => {
  const errs = [];
  const re = /(?:from|import)\s*\(?\s*['"](\.[^'"]*)['"]/g;
  for (const f of codeFiles) {
    const r = rel(f).split(path.sep);
    const layer = r[0] === 'engine' ? (r[1] === 'core' ? 'core' : r[1] === 'themes' ? 'themes' : 'other') : 'episode';
    if (layer === 'other') continue;
    const src = fs.readFileSync(f, 'utf8');
    src.split('\n').forEach((line, i) => {
      for (const m of line.matchAll(re)) {
        const target = rel(path.resolve(path.dirname(f), m[1])).split(path.sep);
        const inTheme = target[0] === 'engine' && target[1] === 'themes';
        const inEpisodes = target[0] === 'episodes';
        const where = `${rel(f)}:${i + 1}`;
        if (layer === 'core' && (inTheme || inEpisodes)) errs.push(`${where} core must not import ${m[1]}`);
        if (layer === 'themes' && inEpisodes) errs.push(`${where} a theme must not import ${m[1]}`);
        if (layer === 'themes' && inTheme && target[2] !== r[2] && r[2] !== 'index.ts' && target[2] !== 'index.ts') errs.push(`${where} a theme must not import another theme (${m[1]})`);
        if (layer === 'episode' && inEpisodes && target[1] !== r[1]) errs.push(`${where} an episode must not import another episode (${m[1]})`);
        if (layer === 'episode' && inTheme) {
          const theme = fs.readFileSync(path.join(root, 'episodes', r[1], 'video/index.ts'), 'utf8').match(/theme:\s*['"]([^'"]+)['"]/)?.[1];
          if (theme && target[2] !== theme) errs.push(`${where} episode of theme "${theme}" imports theme "${target[2]}"`);
        }
      }
    });
  }
  return errs;
});

// 3. palette: no hex literal outside palette files
step('palette (no hex outside palette.ts)', () => {
  const errs = [];
  for (const f of codeFiles) {
    if (path.basename(f) === 'palette.ts') continue;
    fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, '');
      const m = code.match(/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/);
      if (m) errs.push(`${rel(f)}:${i + 1} hex literal ${m[0]}`);
    });
  }
  return errs;
});

// 4. layout: zones consistent, symmetric margins
step('layout (zones)', () => {
  const src = fs.readFileSync(path.join(root, 'engine/core/layout.ts'), 'utf8');
  const num = (re) => Number(re.exec(src)?.[1]);
  const CANVAS_W = 1080;
  const z = (n) => ({y: num(new RegExp(`${n}:\\s*\\{y:\\s*(\\d+)`)), h: num(new RegExp(`${n}:\\s*\\{y:\\s*\\d+,\\s*h:\\s*(\\d+)`))});
  const hud = z('hud'), banner = z('banner'), action = z('action'), caption = z('caption');
  const margin = num(/MARGIN\s*=\s*(\d+)/), cw = CANVAS_W - 2 * margin;
  const cx = /CX\s*=\s*CANVAS\.w\s*\/\s*2/.test(src) ? CANVAS_W / 2 : NaN;
  const errs = [];
  if (hud.y + hud.h > banner.y) errs.push('HUD overlaps the banner');
  if (banner.y + banner.h > action.y) errs.push('banner overlaps the action zone');
  if (action.y + action.h > caption.y) errs.push('action zone overlaps the captions');
  if (caption.y + caption.h > 1920 * 0.76 + 1) errs.push('captions go below 76 % of the height');
  if (margin * 2 + cw !== 1080) errs.push(`margins not symmetric: 2x${margin} + ${cw} != 1080`);
  if (cx !== 540) errs.push(`CX is ${cx}, expected 540`);
  if (!/BANNER = \{y: ZONE\.banner\.y \+ \d+ \* U, h: ZONE\.banner\.h - \d+ \* U\}/.test(src)) errs.push('BANNER must stay derived from ZONE.banner');
  return errs;
});

// 4b. the UI must place itself from layout.ts: no frame size literal anywhere else
step('layout literals (no 1080 / 1920 outside layout.ts)', () => {
  const errs = [];
  for (const f of codeFiles) {
    if (rel(f) === path.join('engine', 'core', 'layout.ts')) continue;
    fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      const m = line.replace(/\/\/.*$/, '').match(/\b(1080|1920)\b/);
      if (m) errs.push(`${rel(f)}:${i + 1} literal ${m[1]}: use CANVAS.w / CANVAS.h / ZONE`);
    });
  }
  return errs;
});

// 4c. worlds: engine/themes/worlds.json is the single list (slug prefix -> theme folder); every world is complete and
//    every episode belongs to a listed world, with the matching `theme:`
step('worlds (themes, fiches, episode prefixes)', () => {
  const errs = [];
  const worlds = JSON.parse(fs.readFileSync(path.join(root, 'engine/themes/worlds.json'), 'utf8'));
  const registry = fs.readFileSync(path.join(root, 'engine/themes/index.ts'), 'utf8');
  const dirs = fs.readdirSync(path.join(root, 'engine/themes'), {withFileTypes: true}).filter((d) => d.isDirectory()).map((d) => d.name);
  const numbers = new Map();
  for (const [prefix, id] of Object.entries(worlds)) {
    if (!/^[a-z]+$/.test(prefix)) errs.push(`worlds.json: prefix "${prefix}" must be lowercase letters`);
    const dir = path.join(root, 'engine/themes', id);
    const theme = path.join(dir, 'theme.ts');
    if (!fs.existsSync(theme)) {
      errs.push(`worlds.json: ${prefix} -> engine/themes/${id}/theme.ts missing`);
      continue;
    }
    const src = fs.readFileSync(theme, 'utf8');
    if (!src.includes(`id: '${id}'`)) errs.push(`engine/themes/${id}/theme.ts: id must be '${id}'`);
    const n = src.match(/number:\s*(\d+)/)?.[1];
    if (n && numbers.has(n)) errs.push(`engine/themes/${id}/theme.ts: world number ${n} already used by ${numbers.get(n)}`);
    if (n) numbers.set(n, id);
    if (!registry.includes(`'./${id}'`)) errs.push(`engine/themes/index.ts: missing import './${id}'`);
    if (!fs.existsSync(path.join(root, `docs/da/theme-${id}.md`))) errs.push(`docs/da/theme-${id}.md missing (fiche de monde)`);
  }
  for (const d of dirs) if (!Object.values(worlds).includes(d)) errs.push(`engine/themes/${d} is not listed in worlds.json`);
  for (const e of fs.readdirSync(path.join(root, 'episodes'), {withFileTypes: true})) {
    if (!e.isDirectory() || e.name.startsWith('_')) continue;
    const m = e.name.match(/^([a-z]+)-\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/);
    if (!m) {
      errs.push(`episodes/${e.name}: slug must be <monde>-<NN>-<sujet>`);
      continue;
    }
    if (!worlds[m[1]]) {
      errs.push(`episodes/${e.name}: unknown world prefix "${m[1]}" (worlds.json)`);
      continue;
    }
    const idx = path.join(root, 'episodes', e.name, 'video/index.ts');
    if (fs.existsSync(idx)) {
      const t = fs.readFileSync(idx, 'utf8').match(/theme:\s*'([^']+)'/)?.[1];
      if (t !== worlds[m[1]]) errs.push(`episodes/${e.name}/video/index.ts: theme '${t}' but the prefix ${m[1]} means '${worlds[m[1]]}'`);
    }
  }
  return errs;
});

// 4d. visual references: photos listed in direction.md before drawing
step('références visuelles (direction.md)', () => checkReferences(root));

// 5-6. timing and hook of every episode (esbuild bundle of a tools/check-*.ts script, run with node)
const bundled = (script) => {
  const out = path.join(root, `out/.${path.basename(script, '.ts')}.cjs`);
  fs.mkdirSync(path.dirname(out), {recursive: true});
  try {
    buildSync({entryPoints: [path.join(root, script)], bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', logLevel: 'silent', outfile: out});
  } catch (e) {
    return String(e.message).split('\n').filter(Boolean);
  }
  const r = run(process.execPath, [out]);
  console.log(r.out.trim().split('\n').map((l) => '       ' + l).join('\n'));
  return r.code ? ['violations (see above)'] : [];
};
step('timing (all episodes)', () => bundled('tools/check-timing.ts'));
step('hook et UI (docs/trame.md, §1 bis et §2 bis)', () => bundled('tools/check-hook.ts'));

console.log(failed ? `\ncheck: ${failed} step(s) failed` : '\ncheck: all good');
process.exit(failed ? 1 : 0);
