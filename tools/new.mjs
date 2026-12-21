// npm run new -- <slug>  : creates episodes/<slug>/ from episodes/_modele (slug = <monde>-<NN>-<sujet>)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
// slug prefix -> theme folder (engine/themes/<theme>): the single list of worlds, also checked by `npm run check`
const worlds = JSON.parse(fs.readFileSync(path.join(root, 'engine/themes/worlds.json'), 'utf8'));
const prefixes = Object.keys(worlds);
const m = slug?.match(/^([a-z]+)-(\d{2})-[a-z0-9]+(-[a-z0-9]+)*$/);
if (!m || !worlds[m[1]]) {
  console.error(`usage: npm run new -- <monde>-<NN>-<sujet>   e.g. geo-02-nauru   (monde: ${prefixes.join(' | ')})`);
  if (m) console.error(`unknown world prefix "${m[1]}": add the world first (engine/themes/worlds.json, see .claude/skills/nouvel-episode)`);
  process.exit(1);
}
const taken = fs.readdirSync(path.join(root, 'episodes')).filter((d) => d.startsWith(`${m[1]}-${m[2]}-`));
if (taken.length) {
  console.error(`level number ${m[1]}-${m[2]} already used by episodes/${taken[0]}`);
  process.exit(1);
}
const dest = path.join(root, 'episodes', slug);
if (fs.existsSync(dest)) {
  console.error(`episodes/${slug} already exists`);
  process.exit(1);
}
const tpl = path.join(root, 'episodes/_modele');
fs.cpSync(tpl, dest, {recursive: true});
for (const d of ['voix', 'video/scenes']) fs.mkdirSync(path.join(dest, d), {recursive: true});
const theme = worlds[m[1]];
// video/index.ts is only created once the voice is aligned (timeline.json), so that the studio never loads an unfinished episode
const note = path.join(dest, 'video/README.md');
const T = '`'.repeat(3);
fs.writeFileSync(
  note,
  `# ${slug}

Thème : \`${theme}\`. Une fois la voix alignée (\`npm run align -- ${slug} <prise>\`, qui crée \`timeline.json\`),
créer \`index.ts\` ici (modèle complet : episodes/cine-01-sabre-violet/video/index.ts, mais son accroche date d'avant la règle) :

${T}ts
import {defineEpisode} from '../../../engine/core/defineEpisode';
import timeline from './timeline.json';

export default defineEpisode({
  slug: '${slug}',
  theme: '${theme}',
  voice: '../voix/final.wav',
  title: 'Titre affiché',
  hud: {level: 'Titre court', showFrom: 0},
  credits: ['source 1', 'source 2'], // sources de l'écran de fin (cf. fact-check de script.md)
  skin: {outfit: 'fisherman'}, // skin d'Uto du jour
  // texte d'accroche (6 mots max, \\n = 2e ligne), affiché dès l'image 0 pendant le beat 01 (docs/trame.md §1 bis)
  hook: {text: 'TEXTE\\nD\\'ACCROCHE'},
  // audio: {musicDb: -18, sfxDb: 0}, // optionnel
  timeline,
  beats: (t, skin) => [
    // beat 01 = l'accroche : sa scène (l'image 0 est la vignette) et ui: [] (ni mot-clé ni UI de jeu, vérifié par npm run check)
    // beat 02 : {type: 'pressFlash', at: t.T('02').start, dur: 0.3} puis la carte de niveau ; le HUD entre seul
    // ensuite, seule UI permise : un quiz {type: 'choice', …} (ni 'fact', ni 'checkpoint', ni 'keyword') ; puis l'écran de fin
    // {...t.spec('01'), scene, hl: [], ui: []}, un objet par beat de timeline.json
  ],
});
${T}

Les scènes uniques à l'épisode vont dans \`scenes/\`. L'épisode n'apparaît dans le Studio qu'une fois \`index.ts\` et \`../voix/final.wav\` présents.
`,
);
console.log(`created episodes/${slug}/ (${fs.readdirSync(dest).join(', ')}), theme ${theme}`);
