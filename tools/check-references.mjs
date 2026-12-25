// Visual references check (run by `npm run check`): an episode with video/index.ts needs a filled references table in direction.md.
// It proves that the photos are listed, not that the drawing looks like them: that is judged on the stills.
import fs from 'node:fs';
import path from 'node:path';

/** Episodes made before this check (2026-12-25): never failed. Do not add new episodes here. */
const LEGACY = new Set([
  'geo-01-tristan-da-cunha',
  'geo-02-pitcairn',
  'geo-03-tuvalu',
  'geo-04-longyearbyen',
  'cine-01-sabre-violet',
  'cine-02-plateau-repas',
  'cine-03-jurassic-park',
  'cine-04-soupe-titanic',
  'cine-05-hagrid',
  'cine-06-poudlard-faux',
  'cine-07-code-matrix',
  'cine-08-thrones-coulisses',
]);
const COLUMNS = ['élément', 'lien', 'ce qui doit se reconnaître', 'beats'];

/** Errors of one direction.md (its text, or null when the file is missing). */
export const referenceErrors = (md) => {
  if (md === null) return ['direction.md missing (model: episodes/_modele/direction.md)'];
  const section = md.split(/^## /m).find((s) => /^[^\n]*Références visuelles/i.test(s));
  if (!section) return ['direction.md: section « Références visuelles » missing'];
  const rows = section.split(/\r?\n/).filter((l) => l.trim().startsWith('|')).slice(2); // header + separator
  if (!rows.length) return ['direction.md: the references table is empty'];
  return rows.flatMap((row, i) => {
    const cells = row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    const name = `direction.md, reference ${i + 1}${cells[0] && !cells[0].startsWith('[') ? ` (${cells[0]})` : ''}`;
    // a cell still in [brackets] is the text of the model; a markdown link [text](url) is not
    const empty = COLUMNS.filter((_, c) => !cells[c] || /^\[[^\]]*\]$/.test(cells[c]));
    if (empty.length) return [`${name}: to fill: ${empty.join(', ')}`];
    return /https?:\/\/[^\s/]+\.[^\s/]+/.test(cells[1]) ? [] : [`${name}: no link to the photo`];
  });
};

export const checkReferences = (root) => {
  const dir = path.join(root, 'episodes');
  return fs
    .readdirSync(dir)
    .filter((e) => !e.startsWith('_') && !LEGACY.has(e) && fs.existsSync(path.join(dir, e, 'video/index.ts')))
    .flatMap((e) => {
      const f = path.join(dir, e, 'direction.md');
      return referenceErrors(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null).map((m) => `episodes/${e}/${m}`);
    });
};
