import {
  adamstownScene, bibleScene, burnScene, canoeScene, chartScene, cliffScene, departScene, drawPitcairn, islandScene, lossScene,
  mutinyScene, nameScene, villageScene,
} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit, MARGIN_END} from '../../../engine/core/timing';
import type {ActorSpec} from '../../../engine/core/types';
import {mapScene} from '../../../engine/themes/geographie';
import timeline from './timeline.json';

/** Position of Pitcairn on the world map (lon, lat); the zoom starts over the eastern Pacific. */
const PITCAIRN = {lon: -130.1, lat: -25.07};
const PACIFIC = {lon: -105, lat: -12};

export default defineEpisode({
  slug: 'geo-02-pitcairn',
  theme: 'geographie',
  voice: '../voix/final.wav',
  title: 'Pitcairn',
  hud: {level: 'Pitcairn', total: 5, showFrom: 0},
  audio: {musicDb: -18},
  skin: {outfit: 'tapa', skin: 2},
  credits: ['Wikipédia', 'Royal Museums Greenwich', 'Pitcairn Islands Study Center', 'OMS (2024)', 'Project Pitcairn', 'visitpitcairn.pn'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const continueAt = t.voiceEnd + 0.15;
    const UTO = (age: 'child' | 'teen' | 'adult', x: number, y: number, o: Partial<ActorSpec> = {}) => utoActor(skin, age, x, y, {longHair: age !== 'child', ...o});
    const MINI = (id: string, x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
      id, x, y, rig: 'mini', outfit: 'tapaMan', skin: 3, age: 'adult', phase: Math.round(x * 3), ...o,
    });
    const fireAt = at('05', 'brûlé');

    return [
      {
        ...spec('01'),
        scene: mapScene({zoom: {start: 0, end: 2.6}, target: PITCAIRN, from: PACIFIC, snow: false, then: (ctx, e) => drawPitcairn(ctx, e, '1790')}),
        camera: {x: 90, y: 152, s: 1},
        hl: ['mutins', 'bounty'],
        ui: [
          {type: 'keyword', at: -0.2, dur: T('01').end - MARGIN_END + 0.2, text: 'LE BÉBÉ\nDES MUTINS'},
          {type: 'pressFlash', at: 0.25, dur: 0.3},
        ],
      },
      {
        ...spec('02'),
        scene: islandScene({era: '1790'}),
        dissolve: false,
        camera: {from: {x: 90, y: 152, s: 1}, to: {x: 40, y: 160, s: 1.6}, ease: 'inOut'},
        hl: ['pitcairn', 'pacifique'],
        ui: [
          {type: 'levelCard', at: T('02').start, dur: at('02', 'un') - T('02').start, title: 'Pitcairn'},
          {type: 'checkpoint', at: at('02', 'un'), dur: CHECKPOINT_DUR, label: 'AN 1790'},
        ],
      },
      {
        ...spec('03'),
        scene: mutinyScene({drift: {start: T('03').start + 0.3, end: limit(T('03'))}}),
        sepia: true,
        hl: ['fletcher', 'christian', 'bounty'],
        ui: [
          {type: 'checkpoint', at: T('03').start, dur: CHECKPOINT_DUR, label: 'AN 1789', clock: true},
          {type: 'keyword', at: at('03', 'volé'), dur: limit(T('03')) - at('03', 'volé'), text: 'MUTINERIE !'},
        ],
      },
      {
        ...spec('04'),
        scene: chartScene({reveal: {start: at('04', 'placée'), end: at('04', 'trop')}}),
        sepia: true,
        hl: ['trois', 'cents', 'kilomètres'],
        ui: [{type: 'fact', at: at('04', 'trois'), label: "300 KM D'ERREUR"}],
      },
      {
        ...spec('05'),
        scene: burnScene({fireAt, burn: Math.min(2, limit(T('05')) - fireAt)}),
        sepia: true,
        hl: ['brûlé'],
        ui: [{type: 'choice', at: T('05').start, dur: limit(T('05')) - T('05').start, options: ['CACHÉ', 'BRÛLÉ'], correct: 1, revealAt: fireAt}],
      },
      {
        ...spec('06'),
        scene: nameScene({nameAt: at('06', 'thursday'), transAt: at('06', 'jeudi')}),
        actors: [
          MINI('v1', 40, 178, {outfit: 'tapaDress', skin: 3}),
          MINI('v2', 140, 180, {outfit: 'tapaMan', skin: 4, flip: true}),
          {...UTO('adult', 92, 194), id: 'mauatua', outfit: 'tapaDress', skin: 3, longHair: true, holdBaby: true, mascot: false},
        ],
        hl: ['thursday', 'october', 'jeudi', 'octobre'],
        ui: [{type: 'fact', at: at('06', 'jeudi'), label: 'JEUDI OCTOBRE'}],
      },
      {
        ...spec('07'),
        scene: lossScene({fade: {start: at('07', 'tu'), end: limit(T('07'))}}),
        actors: [UTO('child', 80, 192)],
        hl: ['drame'],
        ui: [{type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: '2 ANS'}],
      },
      {
        ...spec('08'),
        scene: bibleScene(),
        // Adams teaches all the island's children (the same kids as beat 09), not Uto alone
        actors: [
          UTO('child', 76, 192),
          {id: 'adams', x: 114, y: 192, rig: 'full', outfit: 'sailorOld', skin: 1, age: 'old', flip: true},
          MINI('k1', 44, 196, {kid: true}),
          MINI('k2', 140, 198, {kid: true, outfit: 'tapaDress', flip: true}),
          MINI('k3', 58, 200, {kid: true, skin: 4}),
          MINI('k4', 154, 194, {kid: true, outfit: 'tapaDress', skin: 4, flip: true}),
        ],
        hl: ['mutin', 'bible'],
        ui: [{type: 'checkpoint', at: T('08').start, dur: CHECKPOINT_DUR, label: '10 ANS'}],
      },
      {
        ...spec('09'),
        scene: villageScene(),
        actors: [
          UTO('child', 64, 192),
          MINI('k1', 98, 186, {kid: true, flip: true}),
          MINI('k2', 120, 184, {kid: true, outfit: 'tapaDress', flip: true}),
          MINI('k3', 142, 188, {kid: true, skin: 4, flip: true}),
        ],
        hl: ['pitkern'],
        ui: [
          {type: 'fact', at: at('09', 'pitkern'), label: 'LE PITKERN'},
          {type: 'bubble', at: at('09', 'pitkern'), dur: limit(T('09')) - at('09', 'pitkern'), x: 120, y: 174, text: 'Wut a way ye?', sub: {at: at('09', 'mélange'), text: '= Comment ça va ?'}},
        ],
      },
      {
        ...spec('10'),
        scene: cliffScene({sail: {start: at('10', 'deux'), end: limit(T('10'))}}),
        actors: [UTO('adult', 66, 184)],
        hl: ['guerre', 'anglais'],
        ui: [{type: 'checkpoint', at: T('10').start, dur: CHECKPOINT_DUR, label: '23 ANS · 1814'}],
      },
      {
        ...spec('11'),
        scene: canoeScene(),
        actors: [
          ...[112, 126, 140].map((x, i) => MINI(`off${i}`, x, 172, {outfit: 'officer', skin: 1, flip: true, phase: i * 9})),
          UTO('adult', 4, 201, {walk: {to: 60, start: T('11').start + 0.1, end: at('11', 'parles')}}),
        ],
        hl: ['anglais', 'paix'],
        ui: [{type: 'bubble', at: at('11', 'parles'), dur: at('11', 'ils') - at('11', 'parles') + 0.6, x: 62, y: 174, text: 'Good morning!'}],
      },
      {
        ...spec('12'),
        scene: departScene({leave: {start: T('12').start, end: limit(T('12'))}}),
        hl: ['tahiti', 'épidémie'],
        ui: [{type: 'checkpoint', at: T('12').start, dur: CHECKPOINT_DUR, label: '40 ANS · 1831'}],
      },
      {
        ...spec('13'),
        scene: adamstownScene(),
        hl: ['christian', 'quarante', 'enfant'],
        ui: [
          {type: 'checkpoint', at: T('13').start, dur: CHECKPOINT_DUR, label: "AUJOURD'HUI"},
          {type: 'fact', at: at('13', 'plus'), label: '0 ENFANT'},
        ],
      },
      {
        ...spec('14'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [UTO('adult', 90, 180)],
        hl: ['prochaine', 'naître'],
        ui: [{type: 'endCard', at: T('14').start, logoAt, continueAt}],
      },
    ];
  },
});
