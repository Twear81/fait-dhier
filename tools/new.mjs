// npm run new -- <slug>  : creates episodes/<slug>/ from episodes/_modele (slug = <monde>-<NN>-<sujet>)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
const worlds = {geo: 'geographie', hist: 'histoire', cine: 'cinema', cg: 'culture-g'};
if (!slug || !/^(geo|hist|cine|cg)-\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('usage: npm run new -- <monde>-<NN>-<sujet>   e.g. geo-02-nauru   (monde: geo | hist | cine | cg)');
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
const theme = worlds[slug.split('-')[0]];
// video/index.ts is only created once the voice is aligned (timeline.json), so that the studio never loads an unfinished episode
const note = path.join(dest, 'video/README.md');
fs.writeFileSync(
  note,
  `# ${slug}\n\nTheme : \`${theme}\`. Apres \`npm run align -- ${slug} <prise>\`, creer \`index.ts\` avec\n\`defineEpisode({slug: '${slug}', theme: '${theme}', voice: '../voix/final.wav', skin, timeline, beats})\`\n(voir episodes/geo-01-tristan-da-cunha/video/index.ts). Les scenes uniques vont dans \`scenes/\`.\n`,
);
console.log(`created episodes/${slug}/ (${fs.readdirSync(dest).join(', ')}), theme ${theme}`);
