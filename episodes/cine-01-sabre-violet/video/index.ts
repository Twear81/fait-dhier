import {buttonScene, chestScene, directorScene, engraveScene, foundScene, hookScene, rackScene, searchScene, talkShowScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit} from '../../../engine/core/timing';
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
  hook: {text: 'LE SABRE VIOLET\nCACHE UNE INSULTE'},
  hud: {level: 'Sabre violet', total: 3, showFrom: 0},
  skin: {outfit: 'propmaker'},
  credits: ['Graham Norton Show (2013)', 'ScreenCrush', 'Atlanta Black Star (2022)', 'Slashfilm', 'Far Out Magazine'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const until = (id: string, from: number) => limit(T(id)) - from;

    return [
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {
        ...spec('01'),
        scene: hookScene(),
        hl: ['violet', 'insulte'],
        ui: [],
      },
      // ACTE 2 : lancement
      {
        ...spec('02'),
        words: show(spec('02').words, ['deux', 'mille'], '2000'),
        scene: rackScene({ignite: {start: at('02', 'accessoiriste'), end: at('02', 'clones')}}),
        hl: ["l'attaque", 'clones'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: at('02', "l'attaque") - 0.2 - T('02').start, title: 'Le sabre violet'},
          {type: 'checkpoint', at: at('02', "l'attaque") - 0.2, dur: CHECKPOINT_DUR, label: 'TOURNAGE 2000'},
        ],
      },
      // ACTE 3 : installation
      {
        ...spec('03'),
        scene: searchScene({start: at('03', 'dans'), end: limit(T('03'))}),
        hl: ['mace', 'windu', 'centaines'],
        ui: [{type: 'keyword', at: at('03', 'centaines'), dur: until('03', at('03', 'centaines')), text: 'OÙ ES-TU ?'}],
      },
      {
        ...spec('04'),
        scene: directorScene({crossAt: at('04', 'refuse')}),
        hl: ['violet', 'refuse'],
        ui: [],
      },
      // ACTE 4 : montée
      {
        ...spec('05'),
        scene: chestScene({openAt: at('05', 'surprise'), igniteAt: at('05', 'un'), grow: 0.3}),
        hl: ['surprise', 'violet'],
        ui: [
          {type: 'checkpoint', at: T('05').start, dur: CHECKPOINT_DUR, label: 'REPRISES'},
          {type: 'fact', at: at('05', 'sabre'), label: 'SABRE VIOLET OBTENU'},
        ],
      },
      {
        ...spec('06'),
        words: show(spec('06').words, ['trois', 'cents'], '300'),
        scene: foundScene({start: T('06').start + 0.2, end: at('06', 'repère')}),
        hl: ['300'],
        ui: [{type: 'keyword', at: at('06', 'repère'), dur: until('06', at('06', 'repère')), text: 'ME VOILÀ !'}],
      },
      // ACTE 5 : retournement
      {
        ...spec('07'),
        scene: engraveScene({gogglesAt: at('07', 'trois'), sparks: {start: at('07', 'gravé'), end: Math.min(at('07', 'bouton', 'end'), limit(T('07')))}}),
        hl: ['b', 'm', 'f'],
        ui: [{type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: 'LE CADEAU'}],
      },
      {
        ...spec('08'),
        words: show(spec('08').words, ['mother'], 'Motherf'),
        scene: buttonScene({walletAt: at('08', 'comme'), bipAt: at('08', 'mother', 'end')}),
        hl: ['pulp', 'fiction'],
        ui: [{type: 'fact', at: at('08', 'comme'), label: 'B.M.F.'}],
      },
      // ACTE 6 : chute
      {
        ...spec('09'),
        scene: talkShowScene(),
        hl: ['non'],
        ui: [
          {type: 'choice', at: T('09').start, dur: at('09', 'ils') - 0.05 - T('09').start, options: ['OUI', 'NON'], correct: 1, revealAt: at('09', 'non')},
          {type: 'bubble', at: at('09', 'ils'), dur: until('09', at('09', 'ils')), x: 66, y: 126, text: "Parce qu'ils m'aimaient !"},
        ],
      },
      // ACTE 7 : boucle
      {
        ...spec('10'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['couleur'],
        ui: [{type: 'endCard', at: T('10').start, logoAt}],
      },
    ];
  },
});
