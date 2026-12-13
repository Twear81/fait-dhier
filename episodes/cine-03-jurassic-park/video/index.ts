import {calfScene, dogScene, fieldScene, hookScene, loopScene, oscarsScene, realScene, studioScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit} from '../../../engine/core/timing';
import type {Word} from '../../../engine/core/types';
import timeline from './timeline.json';

/** Sous-titres seulement : rétablit l'orthographe des mots écrits phonétiquement pour la voix (« Ridstrom », « Ti-rex »). */
const SPELL: [RegExp, string][] = [
  [/Ridstrom/, 'Rydstrom'],
  [/Ti-rex/, 'T-rex'],
];
const spell = (ws: Word[]): Word[] => ws.map((w) => ({...w, w: SPELL.reduce((s, [re, to]) => s.replace(re, to), w.w)}));

export default defineEpisode({
  slug: 'cine-03-jurassic-park',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Les bruits de Jurassic Park',
  hook: {text: 'LES RAPTORS ?\nDES TORTUES'},
  hud: {level: 'Jurassic Park', total: 5, showFrom: 0},
  skin: {outfit: 'soundman'},
  credits: [
    'Gary Rydstrom, NPR « Jurassic Bark » (2013)',
    'Slashfilm ; No Film School',
    'Riede et al., Evolution (2016)',
    'Université du Texas (2016)',
  ],
  timeline,
  beats: (t, skin) => {
    const {at, T} = t;
    const spec = (id: string) => ({...t.spec(id), words: spell(t.spec(id).words)});
    const logoAt = t.voiceEnd - 0.1;
    const until = (id: string, from: number) => limit(T(id)) - from;
    const cardAt = at('02', 'problème') - 0.2;
    const cp4 = T('04').start;
    const choiceAt = cp4 + CHECKPOINT_DUR + 0.05;

    return [
      // Le choix A/B compte comme un fait débloqué : 5 = choix + 4 FAIT DÉBLOQUÉ.
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {...spec('01'), scene: hookScene(), hl: ['raptors', 'tortues'], ui: []},
      // ACTE 2 : lancement
      {
        ...spec('02'),
        scene: studioScene({askAt: at('02', 'personne')}),
        hl: ['bruiteur', 'dinosaure'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: cardAt - T('02').start, title: 'Jurassic Park'},
          {type: 'checkpoint', at: cardAt, dur: CHECKPOINT_DUR, label: 'RAPTOR'},
        ],
      },
      // ACTE 3 : installation
      {
        ...spec('03'),
        scene: fieldScene({raptorAt: at('03', 'raptors'), gooseAt: at('03', 'sifflement'), hissAt: at('03', 'une')}),
        hl: ['tortues', 'oie'],
        ui: [{type: 'fact', at: at('03', 'oie'), label: 'UNE OIE'}],
      },
      {
        ...spec('04'),
        scene: calfScene({revealAt: at('04', 'bébé'), trumpetAt: at('04', 'éléphant')}),
        hl: ['bébé', 'éléphant'],
        ui: [
          {type: 'checkpoint', at: cp4, dur: CHECKPOINT_DUR, label: 'T-REX'},
          {type: 'choice', at: choiceAt, dur: at('04', 'bébé') - 0.05 - choiceAt, options: ['LION', 'BÉBÉ ÉLÉPHANT'], correct: 1, revealAt: at('04', 'non')},
        ],
      },
      // ACTE 4 : montée
      {
        ...spec('05'),
        scene: loopScene({copy: {start: at('05', 'cri'), end: at('05', 'rugissements', 'end')}, cards: [at('05', 'fois'), at('05', 'tigre'), at('05', "d'alligator")], fall: 0.2}),
        hl: ['fois', 'tigre', "d'alligator"],
        ui: [{type: 'fact', at: at('05', 'fois'), label: 'UN SEUL CRI'}],
      },
      {
        ...spec('06'),
        scene: dogScene({lightAt: at('06', 'chien')}),
        hl: ['chien', 'corde'],
        ui: [{type: 'fact', at: at('06', 'chien'), label: 'TON CHIEN'}],
      },
      // ACTE 5 : retournement
      {
        ...spec('07'),
        scene: realScene({
          open: {start: at('07', 'rugissait'), end: at('07', 'rugissait') + 0.3},
          close: {start: at('07', 'il'), end: at('07', 'il') + 0.25},
          swell: {start: at('07', 'grondait'), end: at('07', 'bouche')},
        }),
        hl: ['rugissait', 'bouche', 'fermée'],
        ui: [
          {type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: 'LE VRAI T-REX'},
          {type: 'fact', at: at('07', 'bouche'), label: 'BOUCHE FERMÉE'},
        ],
      },
      // ACTE 6 : chute
      {
        ...spec('08'),
        scene: oscarsScene({lands: [at('08', 'deux'), at('08', 'oscars')], fall: 0.3}),
        hl: ['oscars'],
        ui: [],
      },
      // ACTE 7 : boucle
      {
        ...spec('09'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['voix'],
        ui: [{type: 'endCard', at: T('09').start, logoAt}],
      },
    ];
  },
});
