import {actressScene, aimScene, catchScene, crewScene, failsScene, glueScene, hookScene, REDHEAD_HEAD} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit} from '../../../engine/core/timing';
import type {Word} from '../../../engine/core/types';
import timeline from './timeline.json';

const bare = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\s  ]/g, '');
/** Sous-titres seulement : remplace la suite de mots `from` (prononcés en lettres) par `to` (en chiffres), ponctuation finale gardée. */
const show = (ws: Word[], from: string[], to: string): Word[] => {
  const i = ws.findIndex((_, k) => from.every((f, j) => ws[k + j] && bare(ws[k + j].w) === f));
  if (i < 0) throw new Error(`caption words "${from.join(' ')}" not found`);
  const last = ws[i + from.length - 1];
  const tail = last.w.match(/[.,:;?!…»\s  ]*$/)?.[0] ?? '';
  return [...ws.slice(0, i), {w: to + tail, start: ws[i].start, end: last.end}, ...ws.slice(i + from.length)];
};

export default defineEpisode({
  slug: 'cine-02-plateau-repas',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Le plateau-repas',
  hook: {text: '156 PRISES\nPOUR UN PLATEAU'},
  hud: {level: 'Plateau-repas', total: 4, showFrom: 0},
  skin: {outfit: 'grip'},
  credits: ['Commentaire audio du DVD (John Dykstra, Kirsten Dunst)', 'Snopes (2024)', 'Screen Rant (2024)', 'Slashfilm (2022)'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T, words} = t;
    const logoAt = t.voiceEnd - 0.1;
    const until = (id: string, from: number) => limit(T(id)) - from;
    const takes = words('05').filter((w) => bare(w.w) === 'prise').map((w) => w.start);

    return [
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {
        ...spec('01'),
        words: show(spec('01').words, ['cent', 'cinquante-six'], '156'),
        scene: hookScene(),
        hl: ['156', 'spider-man'],
        ui: [],
      },
      // ACTE 2 : lancement
      {
        ...spec('02'),
        words: show(spec('02').words, ['deux', 'mille', 'un'], '2001'),
        scene: crewScene(),
        hl: ['technicien'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: at('02', 'en') - 0.2 - T('02').start, title: 'Le plateau-repas'},
          {type: 'checkpoint', at: at('02', 'en') - 0.2, dur: CHECKPOINT_DUR, label: 'PRISE 1'},
        ],
      },
      // ACTE 3 : installation
      {
        ...spec('03'),
        scene: aimScene({drop: {start: at('03', 'lâcher'), end: at('03', 'haut', 'end')}}),
        hl: ['tobey', 'maguire', 'main'],
        ui: [{type: 'keyword', at: at('03', 'rattraper'), dur: until('03', at('03', 'rattraper')), text: "D'UNE MAIN"}],
      },
      {
        ...spec('04'),
        scene: actressScene(),
        hl: ['aucun'],
        ui: [
          {type: 'choice', at: T('04').start, dur: at('04', 'kirsten') - 0.05 - T('04').start, options: ['OUI', 'NON'], correct: 1, revealAt: at('04', 'aucun')},
          {type: 'bubble', at: at('04', 'kirsten'), dur: until('04', at('04', 'kirsten')), x: REDHEAD_HEAD.x, y: REDHEAD_HEAD.y, text: "C'est tout Tobey !"},
        ],
      },
      // ACTE 4 : montée
      {
        ...spec('05'),
        words: show(show(show(spec('05').words, ['un'], '1'), ['cinquante'], '50'), ['cent'], '100'),
        scene: failsScene({takes: takes.map((a, i) => ({at: a, n: [1, 50, 100][i]})), dur: 0.8}),
        hl: ['raté'],
        ui: [
          {type: 'checkpoint', at: takes[1], dur: CHECKPOINT_DUR, label: 'PRISE 50'},
          {type: 'checkpoint', at: takes[2], dur: CHECKPOINT_DUR, label: 'PRISE 100'},
        ],
      },
      {
        ...spec('06'),
        words: show(spec('06').words, ['cent', 'cinquante-six'], '156'),
        scene: catchScene({id: 'tray:catch', lands: [at('06', 'pomme'), at('06', 'sandwich'), at('06', 'lait'), at('06', 'gelée')], fall: 0.35}),
        hl: ['156', 'rattrapé'],
        ui: [
          {type: 'checkpoint', at: T('06').start, dur: CHECKPOINT_DUR, label: 'PRISE 156'},
          {type: 'fact', at: at('06', 'gelée'), label: 'TOUT RATTRAPÉ'},
        ],
      },
      // ACTE 5 : retournement
      {
        ...spec('07'),
        scene: glueScene({stretch: {start: at('07', 'sa'), end: limit(T('07'))}, tubeAt: at('07', 'collée')}),
        hl: ['collée'],
        ui: [{type: 'fact', at: at('07', 'main'), label: 'MAIN COLLÉE'}],
      },
      // ACTE 6 : chute
      {
        ...spec('08'),
        scene: catchScene({id: 'tray:reflex', lands: [at('08', 'pomme', 'end'), null, at('08', 'lait', 'end'), at('08', 'lait', 'end') + 0.2], fall: 0.6}),
        hl: ['vraiment'],
        ui: [{type: 'fact', at: at('08', 'il'), label: 'VRAI RÉFLEXE'}],
      },
      // ACTE 7 : boucle
      {
        ...spec('09'),
        words: show(spec('09').words, ['vingt-quatre'], '24'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['prises'],
        ui: [{type: 'endCard', at: T('09').start, logoAt}],
      },
    ];
  },
});
