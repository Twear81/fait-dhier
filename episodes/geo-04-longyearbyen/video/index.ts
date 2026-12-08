import {
  arrivalScene, cemeteryScene, departureScene, difficultyScene, gameOverScene, groundScene, Malus, petsScene, polarNightScene,
  poleMapScene, researchScene, retirementScene, slopeY, stiltScene, townExitScene, withMalus,
} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
import {CHECKPOINT_DUR, limit} from '../../../engine/core/timing';
import type {ActorSpec} from '../../../engine/core/types';
import timeline from './timeline.json';

/** Longyearbyen sur la carte du monde (lon, lat) ; le zoom part de l'Europe du Nord. */
const LONGYEARBYEN = {lon: 15.6, lat: 78.2};
const EUROPE = {lon: 10, lat: 52};

export default defineEpisode({
  slug: 'geo-04-longyearbyen',
  theme: 'geographie',
  voice: '../voix/final.wav',
  title: 'Longyearbyen',
  hud: {level: 'Longyearbyen', total: 5, showFrom: 0},
  audio: {musicDb: -18},
  skin: {outfit: 'arctic', skin: 1},
  credits: [
    'Klikk.no', 'UNN (hôpital universitaire de Tromsø)', 'Svalbard Museum', 'Polarjournal', 'Polarpedia', 'regjeringen.no',
    'SINTEF', 'High North News', 'Norden.org', 'Sysselmesteren på Svalbard', 'Snopes', 'sunrise-sunset.org',
  ],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const UTO = (age: 'child' | 'teen' | 'adult' | 'old', x: number, y: number, o: Partial<ActorSpec> = {}) => utoActor(skin, age, x, y, o);
    const MINI = (id: string, x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
      id, x, y, rig: 'mini', outfit: 'blue', skin: 1, age: 'adult', phase: Math.round(x * 3), ...o,
    });
    const MOTHER: ActorSpec = {...UTO('adult', 66, 201), id: 'mother', outfit: 'arcticMother', longHair: true, holdBaby: true, mascot: false};

    const MALUS: Malus[] = [
      {at: at('03', 'malus'), icon: 'baby', label: 'MATERNITÉ : DÉSACTIVÉE'},
      {at: at('04', 'soleil'), icon: 'sun', label: 'SOLEIL : DÉSACTIVÉ'},
      {at: at('06', 'chat'), icon: 'cat', label: 'CHATS : INTERDITS'},
      {at: at('07', 'sortir'), icon: 'bear', label: 'OURS HORS DE LA VILLE'},
      {at: at('08', 'chaleur'), icon: 'frost', label: 'SOL : GELÉ EN PERMANENCE'},
      {at: at('09', 'pas'), icon: 'house', label: 'MAISON DE RETRAITE : AUCUNE'},
      {at: at('10', 'refuse'), icon: 'skull', label: 'GAME OVER : INDISPONIBLE', ribbon: false},
    ];
    const M = withMalus(MALUS);

    return [
      {
        ...spec('01'),
        scene: difficultyScene({steps: {start: at('01', 'difficult'), end: at('01', 'extrême')}, pickAt: at('01', 'extrême')}),
        hl: ['extrême', 'mourir', 'compliqué'],
        ui: [
          {type: 'pressFlash', at: 0.25, dur: 0.3},
          {type: 'keyword', at: at('01', 'ici'), dur: limit(T('01')) - at('01', 'ici'), text: 'DIFFICULTÉ\nEXTRÊME'},
        ],
      },
      {
        ...spec('02'),
        scene: poleMapScene({
          target: LONGYEARBYEN, from: EUROPE, zoom: {start: 0.1, end: 2.2},
          line: {start: at('02', 'kilomètres'), end: at('02', 'pôle') + 0.1},
        }),
        hl: ['svalbard', 'pôle', 'nord'],
        ui: [{type: 'levelCard', at: T('02').start, dur: at('02', 'mille') - T('02').start, title: 'Longyearbyen'}],
      },
      {
        ...spec('03'),
        scene: M(arrivalScene({land: {start: T('03').start + 0.1, end: at('03', 'maternité')}, outAt: at('03', 'ta')})),
        actors: [MOTHER],
        hl: ['malus', 'maternité', 'continent'],
        ui: [
          {type: 'checkpoint', at: T('03').start, dur: CHECKPOINT_DUR, label: 'NAISSANCE'},
          {type: 'fact', at: at('03', 'mère'), label: 'NÉ AILLEURS'},
        ],
      },
      {
        ...spec('04'),
        scene: M(polarNightScene({count: {start: at('04', 'disparaît'), end: at('04', 'mi') + 0.1}})),
        actors: [UTO('child', 90, 202)],
        hl: ['soleil', 'octobre', 'février'],
        ui: [
          {type: 'checkpoint', at: T('04').start, dur: CHECKPOINT_DUR, label: '8 ANS'},
          {type: 'fact', at: at('04', 'octobre'), label: 'NUIT POLAIRE'},
        ],
      },
      {
        ...spec('05'),
        scene: M(petsScene()),
        actors: [UTO('child', 84, 202)],
        hl: ['interdit', 'chien', 'chat'],
        // la question reste ouverte : la réponse tombe au beat 06
        ui: [{type: 'choice', at: at('05', 'animaux'), dur: limit(T('05')) - at('05', 'animaux'), options: ['LE CHIEN', 'LE CHAT'], correct: 1}],
      },
      {
        ...spec('06'),
        scene: M(petsScene({banAt: at('06', 'chat'), bird: {start: at('06', 'protéger'), end: limit(T('06')) - 0.05}})),
        actors: [UTO('child', 84, 202)],
        hl: ['chat', 'oiseaux'],
        ui: [{type: 'choice', at: T('06').start, dur: at('06', 'chat') + 1 - T('06').start, options: ['LE CHIEN', 'LE CHAT'], correct: 1, revealAt: at('06', 'chat')}],
      },
      {
        ...spec('07'),
        scene: M(townExitScene({bear: {start: at('07', 'effrayer'), end: limit(T('07')) - 0.05}})),
        actors: [UTO('teen', 72, 201)],
        hl: ['seize', 'effrayer', 'ours'],
        ui: [{type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: '16 ANS'}],
      },
      {
        ...spec('08'),
        scene: M(stiltScene({pilotisAt: at('08', 'pilotis'), heat: {start: at('08', 'chaleur'), end: limit(T('08')) - 0.1}, frostAt: at('08', 'sol')})),
        actors: [UTO('adult', 136, 159)],
        hl: ['pilotis', 'fondre', 'gelé'],
        ui: [{type: 'checkpoint', at: T('08').start, dur: CHECKPOINT_DUR, label: '25 ANS'}],
      },
      {
        ...spec('09'),
        scene: M(retirementScene({signAt: at('09', 'maison')})),
        actors: [UTO('old', 64, 202)],
        hl: ['vieillis', 'retraite', 'seul'],
        ui: [{type: 'checkpoint', at: T('09').start, dur: CHECKPOINT_DUR, label: 'VIEUX'}],
      },
      {
        ...spec('10'),
        scene: M(gameOverScene({type: {start: at('10', 'quand'), end: at('10', 'fin', 'end')}, glitchAt: at('10', 'jeu'), refuseAt: at('10', 'refuse')})),
        hl: ['fin', 'refuse', 'over'],
        ui: [],
      },
      {
        ...spec('11'),
        scene: M(groundScene({drop: {start: at('11', 'mourir'), end: at('11', 'sol')}, frostAt: at('11', 'gelé')})),
        hl: ['loi', 'sol', 'gelé'],
        ui: [{type: 'fact', at: at('11', 'sol'), label: "CE N'EST PAS UNE LOI"}],
      },
      {
        ...spec('12'),
        scene: M(cemeteryScene({urnAt: at('12', 'seulement')})),
        hl: ['cinquante', 'cercueils', 'urnes'],
        ui: [{type: 'keyword', at: at('12', 'mille'), dur: at('12', 'seulement') - at('12', 'mille'), text: '1950'}],
      },
      {
        ...spec('13'),
        scene: M(researchScene({tagAt: at('13', 'mille')})),
        actors: [MINI('r1', 100, slopeY(100) + 4, {outfit: 'red'}), MINI('r2', 118, slopeY(118) + 4, {outfit: 'blue', flip: true})],
        hl: ['chercheurs', 'tombes', 'espagnole'],
        ui: [{type: 'fact', at: at('13', 'tombes'), label: 'LES TOMBES DE 1918'}],
      },
      {
        ...spec('14'),
        scene: departureScene({takeoff: {start: T('14').start + 0.2, end: limit(T('14')) - 0.1}}),
        hl: ['dernier', 'avion', 'sud'],
        ui: [],
      },
      {
        ...spec('15'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [UTO('adult', 90, 180)],
        hl: ['terminé', 'partie'],
        ui: [{type: 'endCard', at: T('15').start, logoAt}],
      },
    ];
  },
});

