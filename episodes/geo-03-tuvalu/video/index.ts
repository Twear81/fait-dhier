import {rulerScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit, MARGIN_END} from '../../../engine/core/timing';
import {mapScene} from '../../../engine/themes/geographie';
import timeline from './timeline.json';

/** Funafuti on the world map (lon, lat); the zoom starts over the central Pacific. */
const FUNAFUTI = {lon: 179.2, lat: -8.5};
const PACIFIC = {lon: -160, lat: 0};

// Direction visuelle (étape 4) : seuls les beats 01, 02 et 14 sont en place ; les autres reprennent S1 provisoirement.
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
    const rise = {start: at('01', 'dont'), end: at('01', 'quatre') + 0.5};
    const MOTHER = {...utoActor(skin, 'adult', 72, 197), id: 'mother', outfit: 'tuvaluDress', skin: 3, longHair: true, holdBaby: true, mascot: false};
    const placeholder = (id: string) => ({...spec(id), scene: rulerScene({rise: {start: T(id).start, end: T(id).start + 0.1}}), actors: [MOTHER], hl: [], ui: []});

    return [
      {
        ...spec('01'),
        scene: rulerScene({rise}),
        actors: [MOTHER],
        hl: ['quatre', 'mètres', 'soixante'],
        ui: [
          {type: 'keyword', at: -0.2, dur: limit(T('01')) + 0.2, text: 'SOMMET : 4,6 m'},
          {type: 'pressFlash', at: 0.25, dur: 0.3},
        ],
      },
      {
        ...spec('02'),
        scene: mapScene({zoom: {start: 0, end: 2.6}, target: FUNAFUTI, from: PACIFIC, snow: false, then: () => {}}),
        hl: ['tuvalu', 'pacifique'],
        ui: [
          {type: 'levelCard', at: T('02').start, dur: at('02', 'neuf') - T('02').start, title: 'Tuvalu'},
          {type: 'checkpoint', at: at('02', 'neuf'), dur: CHECKPOINT_DUR, label: 'AN 1995'},
        ],
      },
      ...['03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13'].map(placeholder),
      {
        ...spec('14'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['prochaine', 'naître'],
        ui: [{type: 'endCard', at: T('14').start, logoAt, title: 'NIVEAU SAUVEGARDÉ'}],
      },
    ];
  },
});

void MARGIN_END;
