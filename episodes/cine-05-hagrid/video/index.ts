import {fittingScene, hallScene, headScene, hookScene, hutScene, perspectiveScene, rulerScene, twoHutsScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR} from '../../../engine/core/timing';
import type {Word} from '../../../engine/core/types';
import timeline from './timeline.json';

const bare = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\s  ]/g, '');
/** Sous-titres seulement : remplace la suite de mots `from` (prononcés en lettres) par `to`, ponctuation finale gardée. */
const show = (ws: Word[], from: string[], to: string): Word[] => {
  const i = ws.findIndex((_, k) => from.every((f, j) => ws[k + j] && bare(ws[k + j].w) === f));
  if (i < 0) throw new Error(`caption words "${from.join(' ')}" not found`);
  const last = ws[i + from.length - 1];
  const tail = last.w.match(/[.,:;?!…»\s  ]*$/)?.[0] ?? '';
  return [...ws.slice(0, i), {w: to + tail, start: ws[i].start, end: last.end}, ...ws.slice(i + from.length)];
};

export default defineEpisode({
  slug: 'cine-05-hagrid',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Les deux Hagrid',
  hook: {text: 'HAGRID ÉTAIT\nDEUX HOMMES'},
  // Le choix A/B compte comme un fait débloqué : 5 = choix + 4 FAIT DÉBLOQUÉ.
  hud: {level: 'Les deux Hagrid', total: 5, showFrom: 0},
  skin: {outfit: 'sizeDouble'},
  credits: ['Warner Bros. Studio Tour London', 'Chris Columbus (Entertainment Weekly)', 'The Leaky Cauldron (2016)', 'Looper (2024)', 'Wikipédia (Martin Bayfield)'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const cardEnd = at('02', 'un') - 0.2;
    const choiceAt = T('03').start + CHECKPOINT_DUR;

    return [
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {...spec('01'), scene: hookScene(), hl: ['hagrid', 'deux', 'hommes'], ui: []},
      // ACTE 2 : lancement
      {
        ...spec('02'),
        words: show(spec('02').words, ['deux', 'mètres', 'huit'], '2,08 m'),
        scene: rulerScene({mark: at('02', 'doublure'), big: at('02', 'rugbyman')}),
        hl: ['doublure', 'rugbyman', '2,08'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: cardEnd - T('02').start, title: 'Les deux Hagrid'},
        ],
      },
      // ACTE 3 : installation
      {
        ...spec('03'),
        scene: hutScene(),
        hl: ['cabane', 'deux'],
        ui: [
          {type: 'checkpoint', at: T('03').start, dur: CHECKPOINT_DUR, label: 'LA CABANE'},
        ],
      },
      {
        ...spec('04'),
        scene: twoHutsScene({small: at('04', 'petite'), big: at('04', 'géante')}),
        hl: ['petite', 'géante', 'minuscules'],
        ui: [
          // Le choix est posé pendant le beat 03 (juste après le checkpoint) mais rattaché ici :
          // la réponse « Deux » ouvre le beat 04, le dévoilement doit tomber sur ce mot.
          {type: 'choice', at: choiceAt, dur: at('04', 'deux') + 1.2 - choiceAt, options: ['1 FOIS', '2 FOIS'], correct: 1, revealAt: at('04', 'deux')},
          {type: 'fact', at: at('04', 'minuscules') - 0.3, label: '2 CABANES'},
        ],
      },
      // ACTE 4 : montée
      {
        ...spec('05'),
        scene: perspectiveScene({back: {start: at('05', 'reculent'), end: at('05', 'caméra')}, cut: at('05', "l'image")}),
        hl: ['reculent', 'rapetissent'],
        ui: [
          {type: 'checkpoint', at: T('05').start, dur: CHECKPOINT_DUR, label: 'LE PLATEAU'},
          {type: 'fact', at: at('05', 'rapetissent'), label: 'PERSPECTIVE FORCÉE'},
        ],
      },
      {
        ...spec('06'),
        words: show(spec('06').words, ['vingt-cinq', 'pour', 'cent'], '25 %'),
        scene: fittingScene({drop: at('06', 'enfiles'), xray: at('06', 'tuyaux')}),
        hl: ['25', 'tuyaux', 'froide'],
        ui: [
          {type: 'checkpoint', at: T('06').start, dur: CHECKPOINT_DUR, label: "L'ESSAYAGE"},
          {type: 'fact', at: at('06', 'tuyaux'), label: 'EAU FROIDE'},
        ],
      },
      // ACTE 5 : retournement
      {
        ...spec('07'),
        scene: headScene({light: T('07').start + 0.1}),
        hl: ['visage'],
        ui: [{type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: 'LA TÊTE'}],
      },
      {
        ...spec('08'),
        scene: headScene({light: T('07').start, blink: {start: at('08', 'cligne'), end: at('08', 'yeux', 'end')}, reveal: at('08', 'dessous')}),
        hl: ['robot', 'cligne', 'toi'],
        ui: [{type: 'fact', at: at('08', 'robot'), label: 'TÊTE ROBOT'}],
      },
      // ACTE 6 : chute
      {...spec('09'), scene: hallScene(), hl: ['adolescent', 'découvert'], ui: []},
      // ACTE 7 : boucle
      {
        ...spec('10'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['doublure'],
        ui: [{type: 'endCard', at: T('10').start, logoAt}],
      },
    ];
  },
});
