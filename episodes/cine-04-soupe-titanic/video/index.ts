import {canteenScene, caseScene, chaosScene, directorScene, hookScene, hospitalScene, setScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR} from '../../../engine/core/timing';
import type {Word} from '../../../engine/core/types';
import timeline from './timeline.json';

const bare = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\s  ]/g, '');
/** Sous-titres seulement : remplace la suite de mots `from` (prononcés en lettres ou épelés) par `to`, ponctuation finale gardée. */
const show = (ws: Word[], from: string[], to: string): Word[] => {
  const i = ws.findIndex((_, k) => from.every((f, j) => ws[k + j] && bare(ws[k + j].w) === f));
  if (i < 0) throw new Error(`caption words "${from.join(' ')}" not found`);
  const last = ws[i + from.length - 1];
  const tail = last.w.match(/[.,:;?!…»\s  ]*$/)?.[0] ?? '';
  return [...ws.slice(0, i), {w: to + tail, start: ws[i].start, end: last.end}, ...ws.slice(i + from.length)];
};

export default defineEpisode({
  slug: 'cine-04-soupe-titanic',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'La soupe de Titanic',
  hook: {text: 'TITANIC :\nSOUPE DROGUÉE'},
  // Le choix A/B compte comme un fait débloqué : 4 = choix + 3 FAIT DÉBLOQUÉ.
  hud: {level: 'Titanic', total: 4, showFrom: 0},
  skin: {outfit: 'nightCrew'},
  credits: ['Global News et CTV Atlantic (2024, rapport de police)', 'Variety (2022)', 'Slashfilm (2022)', 'CBC Q (2023)', 'Canadaland (2025)'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const cardEnd = at('02', 'une') - 0.2;
    const pcp = at('05', 'pé');

    return [
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {...spec('01'), scene: hookScene(), hl: ['titanic', 'soupe'], ui: []},
      // ACTE 2 : lancement
      {
        ...spec('02'),
        words: show(spec('02').words, ['mille', 'neuf', 'cent', 'quatre-vingt-seize'], '1996'),
        scene: setScene({walk: {start: T('02').start + 0.2, end: at('02', 'canada') - 0.1}}),
        hl: ['machiniste', 'canada'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: cardEnd - T('02').start, title: 'La soupe de Titanic'},
          {type: 'checkpoint', at: cardEnd, dur: CHECKPOINT_DUR, label: 'CANTINE'},
        ],
      },
      // ACTE 3 : installation
      {...spec('03'), scene: canteenScene({refill: at('03', 'si')}), hl: ['soupe', 'ressers'], ui: []},
      {
        ...spec('04'),
        scene: setScene({reel: at('04', 'vacille')}),
        hl: ['vacille', 'coquillages'],
        ui: [{type: 'checkpoint', at: T('04').start, dur: CHECKPOINT_DUR, label: 'PLATEAU'}],
      },
      {
        ...spec('05'),
        words: show(spec('05').words, ['pé', 'cé', 'pé'], 'PCP'),
        scene: hookScene({boost: {start: pcp, end: at('05', 'halluciner')}}),
        hl: ['pcp', 'halluciner'],
        ui: [
          {type: 'choice', at: T('05').start, dur: at('05', 'drogue') - T('05').start, options: ['COQUILLAGES', 'DROGUE'], correct: 1, revealAt: pcp},
          {type: 'keyword', at: at('05', 'drogue') + 0.1, dur: 1.1, text: 'DU PCP'},
        ],
      },
      // ACTE 4 : montée
      {...spec('06'), scene: chaosScene({bag: at('06', 'sac')}), hl: ['rient', 'pleurent', 'sac'], ui: []},
      {
        ...spec('07'),
        scene: directorScene({stab: at('07', 'plante')}),
        hl: ['cameron', 'stylo'],
        ui: [{type: 'fact', at: at('07', 'plante'), dur: 1.0, label: 'UN STYLO'}],
      },
      {
        ...spec('08'),
        words: show(spec('08').words, ['cinquante'], '50'),
        scene: hospitalScene({count: {start: at('08', 'plus'), end: at('08', 'personnes') + 0.2}}),
        hl: ['50', "l'hôpital"],
        ui: [
          {type: 'checkpoint', at: T('08').start, dur: 0.8, label: 'HÔPITAL'},
          {type: 'fact', at: at('08', 'personnes'), dur: 1.0, label: '50 À L’HÔPITAL'},
        ],
      },
      // ACTE 5 : retournement
      {
        ...spec('09'),
        words: show(spec('09').words, ['trente'], '30'),
        scene: caseScene({stamp: at('09', 'personne')}),
        hl: ['coupable', 'personne'],
        ui: [
          {type: 'checkpoint', at: T('09').start, dur: CHECKPOINT_DUR, label: 'ENQUÊTE'},
          {type: 'fact', at: at('09', 'personne'), label: 'NON RÉSOLU'},
        ],
      },
      // ACTE 6 : chute
      {
        ...spec('10'),
        scene: caseScene({stamp: at('09', 'personne'), suspect: {start: at('10', 'il'), end: at('10', 'il') + 0.6}}),
        hl: ['indice', 'coin'],
        ui: [],
      },
      // ACTE 7 : boucle
      {
        ...spec('11'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['soupe'],
        ui: [{type: 'endCard', at: T('11').start, logoAt}],
      },
    ];
  },
});
