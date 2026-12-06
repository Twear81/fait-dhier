import {
  buttonScene, chestScene, directorScene, engraveScene, foundScene, guardScene, rackScene, requestScene, scoreScene, searchScene,
  swatchScene, talkShowScene,
} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit, MARGIN_END} from '../../../engine/core/timing';
import type {Word} from '../../../engine/core/types';
import timeline from './timeline.json';

const bare = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\s\u00a0\u202f]/g, '');
/** Sous-titres seulement : remplace la suite de mots `from` (prononcés en lettres) par `to` (en chiffres), ponctuation finale gardée. */
const show = (ws: Word[], from: string[], to: string): Word[] => {
  const i = ws.findIndex((_, k) => from.every((f, j) => ws[k + j] && bare(ws[k + j].w) === f));
  if (i < 0) throw new Error(`caption words "${from.join(' ')}" not found`);
  const last = ws[i + from.length - 1];
  const tail = last.w.match(/[.,:;?!…»\s\u00a0\u202f]*$/)?.[0] ?? '';
  return [...ws.slice(0, i), {w: to + tail, start: ws[i].start, end: last.end}, ...ws.slice(i + from.length)];
};

export default defineEpisode({
  slug: 'cine-01-sabre-violet',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Le sabre violet',
  hud: {level: 'Sabre violet', total: 4, showFrom: 0},
  skin: {outfit: 'propmaker'},
  credits: ['Graham Norton Show (2013)', 'ScreenCrush', 'Atlanta Black Star (2022)', 'Slashfilm', 'Far Out Magazine', "Yahoo / Men's Health"],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const until = (id: string, from: number) => limit(T(id)) - from;

    return [
      // ACTE 1 : accroche
      {
        ...spec('01'),
        scene: requestScene(),
        hl: ['violet'],
        ui: [
          {type: 'keyword', at: -0.2, dur: T('01').end - MARGIN_END + 0.2, text: 'UN SABRE\nVIOLET ?'},
          {type: 'pressFlash', at: 0.25, dur: 0.3},
        ],
      },
      {
        ...spec('02'),
        words: show(spec('02').words, ['deux', 'mille'], '2000'),
        scene: rackScene({ignite: {start: at('02', 'atelier'), end: at('02', 'bleus')}}),
        hl: ['bleus', 'verts'],
        ui: [
          {type: 'levelCard', at: T('02').start, dur: at('02', 'ton') - T('02').start, title: 'Le sabre violet'},
          {type: 'checkpoint', at: at('02', 'ton'), dur: CHECKPOINT_DUR, label: 'TOURNAGE 2000'},
        ],
      },
      // ACTE 2 : le problème
      {
        ...spec('03'),
        scene: guardScene({cardAt: at('03', 'mace'), fill: {start: at('03', 'mace') + 0.3, end: limit(T('03'))}}),
        hl: ['mace', 'windu'],
        ui: [],
      },
      {
        ...spec('04'),
        scene: searchScene({start: at('04', 'centaines'), end: limit(T('04'))}),
        hl: ['centaines', 'chaos'],
        ui: [{type: 'keyword', at: at('04', 'centaines'), dur: until('04', at('04', 'centaines')), text: 'OÙ ES-TU ?'}],
      },
      {
        ...spec('05'),
        scene: swatchScene({fill: {start: at('05', 'violet') - 0.45, end: at('05', 'violet') - 0.15}}),
        hl: ['violet'],
        ui: [{type: 'fact', at: at('05', "qu'"), label: 'UNE COULEUR INÉDITE'}],
      },
      // ACTE 3 : la négociation
      {
        ...spec('06'),
        scene: directorScene({crossAt: at('06', 'refuse')}),
        hl: ['refuse'],
        ui: [{type: 'checkpoint', at: T('06').start, dur: CHECKPOINT_DUR, label: 'LA DEMANDE'}],
      },
      {
        ...spec('07'),
        scene: scoreScene({blinkAt: at('07', 'deuxième')}),
        hl: ['classe', 'yoda'],
        ui: [{type: 'keyword', at: at('07', 'deuxième'), dur: until('07', at('07', 'deuxième')), text: 'N°2'}],
      },
      {
        ...spec('08'),
        scene: directorScene({withUto: true}),
        hl: ['peut-être'],
        ui: [{type: 'bubble', at: at('08', 'lâcher'), dur: until('08', at('08', 'lâcher')), x: 126, y: 148, text: 'Tu auras peut-être du violet…'}],
      },
      // ACTE 4 : le retournement
      {
        ...spec('09'),
        scene: chestScene({openAt: at('09', 'surprise'), igniteAt: at('09', 'violet'), grow: 0.3, webAt: at('09', 'internet')}),
        hl: ['surprise', 'violet'],
        ui: [
          {type: 'checkpoint', at: T('09').start, dur: CHECKPOINT_DUR, label: 'REPRISES'},
          {type: 'fact', at: at('09', 'violet'), label: 'SABRE VIOLET OBTENU'},
        ],
      },
      {
        ...spec('10'),
        words: show(spec('10').words, ['trois', 'cents'], '300'),
        scene: foundScene({start: T('10').start + 0.2, end: at('10', 'repère')}),
        hl: ['300'],
        ui: [{type: 'keyword', at: at('10', 'repère'), dur: until('10', at('10', 'repère')), text: 'ME VOILÀ !'}],
      },
      // ACTE 5 : le bonus
      {
        ...spec('11'),
        scene: engraveScene({gogglesAt: at('11', 'trois'), sparks: {start: at('11', 'gravées'), end: Math.min(at('11', 'bouton', 'end'), limit(T('11')))}}),
        hl: ['cadeau'],
        ui: [{type: 'checkpoint', at: T('11').start, dur: CHECKPOINT_DUR, label: 'LE CADEAU'}],
      },
      {
        ...spec('12'),
        words: show(spec('12').words, ['mother'], 'Motherf'),
        scene: buttonScene({walletAt: at('12', 'comme'), bipAt: at('12', 'mother', 'end')}),
        hl: ['pulp', 'fiction'],
        ui: [{type: 'fact', at: at('12', 'b'), label: 'B.M.F.'}],
      },
      {
        ...spec('13'),
        words: show(spec('13').words, ['deux', 'mille', 'vingt-deux'], '2022'),
        scene: talkShowScene(),
        hl: ['non'],
        ui: [
          {type: 'choice', at: T('13').start, dur: at('13', 'en') - 0.05 - T('13').start, options: ['OUI', 'NON'], correct: 1, revealAt: at('13', 'non')},
          {type: 'checkpoint', at: at('13', 'en'), dur: CHECKPOINT_DUR, label: '2022'},
          {type: 'bubble', at: at('13', 'ils'), dur: until('13', at('13', 'ils')), x: 66, y: 126, text: "Parce qu'ils m'aimaient !"},
        ],
      },
      // ACTE 7 : la question finale
      {
        ...spec('14'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['saga'],
        ui: [{type: 'endCard', at: T('14').start, logoAt}],
      },
    ];
  },
});
