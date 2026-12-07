import {
  ballotScene, constitutionScene, drawArchipelago, eightScene, eveningScene, floodScene, fongafaleScene, footballScene, FUNAFUTI,
  lagoonScene, rulerScene, saveScene, sunsetScene, tideScene, UTO_X, UTO_Y,
} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit} from '../../../engine/core/timing';
import type {ActorSpec} from '../../../engine/core/types';
import {mapScene} from '../../../engine/themes/geographie';
import timeline from './timeline.json';

/** Funafuti on the world map (lon, lat); the zoom starts west of it (Australia in frame) and only pans a little. */
const FUNAFUTI_MAP = {lon: 179.2, lat: -8.5};
const OCEANIA = {lon: 160, lat: -18};

export default defineEpisode({
  slug: 'geo-03-tuvalu',
  theme: 'geographie',
  voice: '../voix/final.wav',
  title: 'Tuvalu',
  hud: {level: 'Tuvalu', total: 5, showFrom: 0},
  audio: {musicDb: -18},
  skin: {outfit: 'funafuti', skin: 3},
  credits: ['Wikipédia', 'CIA World Factbook', 'NASA Sea Level Change Team (2023)', 'PNUD', 'Banque mondiale', 'Oxfam', 'Devpolicy (2025)', 'SBS', 'Constitute Project'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const UTO = (age: 'child' | 'teen' | 'adult' | 'old', x: number, y: number, o: Partial<ActorSpec> = {}) => utoActor(skin, age, x, y, o);
    const MINI = (id: string, x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
      id, x, y, rig: 'mini', outfit: 'blue', skin: 3, age: 'adult', phase: Math.round(x * 3), ...o,
    });
    const MOTHER: ActorSpec = {...UTO('adult', 72, 197), id: 'mother', outfit: 'tuvaluDress', longHair: true, holdBaby: true, mascot: false};
    const OUTFITS = ['red', 'green', 'blue', 'grey', 'tuvaluDress'];

    const walkIn = {start: at('06', 'entre') + 0.1, end: limit(T('06')) - 0.1};

    return [
      {
        ...spec('01'),
        scene: rulerScene({rise: {start: at('01', 'dont'), end: at('01', 'quatre') + 0.5}}),
        actors: [MOTHER],
        hl: ['quatre', 'mètres', 'soixante'],
        ui: [
          {type: 'keyword', at: -0.2, dur: limit(T('01')) + 0.2, text: 'SOMMET : 4,6 m'},
          {type: 'pressFlash', at: 0.25, dur: 0.3},
        ],
      },
      {
        ...spec('02'),
        scene: mapScene({
          zoom: {start: 0, end: 2.4}, target: FUNAFUTI_MAP, from: OCEANIA, marker: 'land', maxScale: 24,
          // the islands start popping right at the swap, so the ocean is never empty
          then: (ctx, e) => drawArchipelago(ctx, e, {start: T('02').start + 2.6, end: at('02', 'neuf') + 0.6}),
        }),
        hl: ['tuvalu', 'neuf', 'vingt-six'],
        ui: [
          {type: 'levelCard', at: T('02').start, dur: at('02', 'neuf') - T('02').start, title: 'Tuvalu'},
          {type: 'checkpoint', at: at('02', 'neuf'), dur: CHECKPOINT_DUR, label: 'AN 1995'},
        ],
      },
      {
        ...spec('03'),
        scene: eightScene({eightAt: at('03', 'huit'), nineAt: at('03', 'on')}),
        hl: ['talofa', 'huit', 'neuf'],
        ui: [
          {type: 'bubble', at: at('03', 'talofa'), dur: at('03', 'tuvalu') - at('03', 'talofa'), x: FUNAFUTI.x, y: FUNAFUTI.y - 12, text: 'Talofa !'},
          {type: 'keyword', at: at('03', 'huit'), dur: limit(T('03')) - at('03', 'huit'), text: 'HUIT ENSEMBLE'},
        ],
      },
      {
        ...spec('04'),
        scene: fongafaleScene({oceanAt: at('04', "l'oc"), lagoonAt: at('04', 'lagon')}),
        hl: ['fine', 'océan', 'lagon'],
        ui: [{type: 'fact', at: at('04', 'fine'), label: 'LA MER DES 2 CÔTÉS'}],
      },
      {
        ...spec('05'),
        scene: footballScene({ball: [64, 112]}),
        actors: [
          MINI('k1', 112, 197, {kid: true, outfit: 'red', flip: true}),
          MINI('k2', 140, 192, {kid: true, outfit: 'green', flip: true}),
          MINI('k3', 30, 192, {kid: true, outfit: 'grey'}),
          UTO('child', 64, 197),
        ],
        hl: ['foot', 'piste', 'aéroport'],
        ui: [
          {type: 'checkpoint', at: T('05').start, dur: CHECKPOINT_DUR, label: '8 ANS'},
          {type: 'choice', at: at('05', 'terrain'), dur: limit(T('05')) - at('05', 'terrain'), options: ['UN STADE', 'LA PISTE'], correct: 1, revealAt: at('05', 'piste')},
        ],
      },
      {
        ...spec('06'),
        scene: eveningScene({plane: {start: T('06').start + 0.1, end: at('06', 'entre')}, netAt: at('06', 'entre')}),
        actors: [
          MINI('v1', 186, 194, {outfit: 'red', flip: true, walk: {to: 110, ...walkIn}}),
          MINI('v2', 196, 199, {outfit: 'green', flip: true, walk: {to: 160, ...walkIn}}),
          MINI('w1', -8, 200, {outfit: 'tuvaluDress', walk: {to: 44, ...walkIn}}),
          MINI('w2', -18, 200, {outfit: 'grey', walk: {to: 30, ...walkIn}}),
          MINI('k1', -12, 192, {kid: true, outfit: 'blue', walk: {to: 70, ...walkIn}}),
        ],
        hl: ['trois', 'avions', 'monde'],
        ui: [],
      },
      {
        ...spec('07'),
        scene: lagoonScene({items: [at('07', 'pêches'), at('07', 'famille'), at('07', 'pulaka')]}),
        actors: [UTO('teen', 104, 196)],
        hl: ['pirogue', 'pulaka', 'taro'],
        ui: [{type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: '16 ANS'}],
      },
      {
        ...spec('08'),
        scene: tideScene({tide: {start: T('08').start, end: at('08', 'mer')}, seep: {start: at('08', 'elle') - 0.3, end: limit(T('08')) - 0.05}, greyAt: at('08', 'remonte') + 0.4, shownAt: T('08').start}),
        hl: ['grandes', 'marées', 'sol'],
        ui: [{type: 'fact', at: at('08', 'remonte'), label: 'LA MER SORT DU SOL'}],
      },
      {
        ...spec('09'),
        scene: ballotScene({visasAt: at('09', 'deux'), count: {start: at('09', 'plus'), end: at('09', 'tirage')}}),
        actors: [
          UTO('adult', 46, 191),
          ...Array.from({length: 8}, (_, i) =>
            MINI(`q${i}`, 124 + (i % 4) * 14, 182 + Math.floor(i / 4) * 8, {outfit: OUTFITS[i % OUTFITS.length], skin: 3 + (i % 2), flip: true})),
        ],
        hl: ['australie', 'visas', 'huit', 'mille'],
        ui: [{type: 'checkpoint', at: T('09').start, dur: CHECKPOINT_DUR, label: '30 ANS · 2025'}],
      },
      {
        ...spec('10'),
        scene: floodScene({flood: {start: at('10', 'deux'), end: at('10', 'inondée')}, zoom: {start: T('10').start, end: at('10', 'moitié')}}),
        hl: ['moitié', 'capitale', 'inondée'],
        ui: [{type: 'checkpoint', at: T('10').start, dur: CHECKPOINT_DUR, label: '2050'}],
      },
      {
        ...spec('11'),
        scene: constitutionScene({
          rise: {start: T('11').start + 0.1, end: at('11', 'jure')},
          pauseAt: at('11', 'jure'),
          unroll: {start: at('11', 'pays'), end: at('11', 'pays') + 0.8},
        }),
        actors: [UTO('adult', UTO_X, UTO_Y)],
        hl: ['constitution', 'toujours', 'terre'],
        ui: [{type: 'fact', at: at('11', 'toujours'), label: 'UN ÉTAT POUR TOUJOURS'}],
      },
      {
        ...spec('12'),
        scene: saveScene({copy: {start: at('12', 'copie'), end: at('12', 'comme')}}),
        hl: ['copie', 'numérique', 'sauvegarde'],
        ui: [{type: 'fact', at: at('12', 'île'), label: 'PAYS SAUVEGARDÉ'}],
      },
      {
        ...spec('13'),
        scene: sunsetScene(),
        actors: [UTO('old', 70, 200)],
        hl: ['soixante-dix', 'lagon'],
        ui: [{type: 'checkpoint', at: T('13').start, dur: CHECKPOINT_DUR, label: '70 ANS'}],
      },
      {
        ...spec('14'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [UTO('adult', 90, 180)],
        hl: ['sauvegardé', 'prochaine', 'naître'],
        ui: [{type: 'endCard', at: T('14').start, logoAt, title: 'NIVEAU SAUVEGARDÉ'}],
      },
    ];
  },
});
