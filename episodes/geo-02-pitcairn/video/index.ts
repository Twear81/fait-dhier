import {drawPitcairn, islandScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, MARGIN_END} from '../../../engine/core/timing';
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
    const ids = ['03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13'];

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
      // placeholders until the other scenes exist (step 6)
      ...ids.map((id) => ({...spec(id), scene: islandScene({era: id === '13' ? 'today' : '1790'}), camera: {x: 90, y: 152, s: 1}, actors: [utoActor(skin, 'adult', 120, 190, {longHair: true})], hl: [], ui: []})),
      {
        ...spec('14'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180, {longHair: true})],
        hl: ['prochaine', 'naître'],
        ui: [{type: 'endCard', at: T('14').start, logoAt, continueAt}],
      },
    ];
  },
});
