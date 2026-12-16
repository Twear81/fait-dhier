import {candlesScene, castleScene, hookScene, hourglassScene, jarsScene, lakeScene, workshopScene} from './scenes';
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
  slug: 'cine-06-poudlard-faux',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Tout est faux à Poudlard',
  hook: {text: 'HARRY POTTER :\n« TOUT EST FAUX »'},
  // Le choix A/B compte comme un fait débloqué : 5 = choix + 4 FAIT DÉBLOQUÉ.
  hud: {level: 'Poudlard', total: 5, showFrom: 0},
  skin: {outfit: 'pfFaker'},
  credits: [
    'Warner Bros. Studio Tour London (histoire, Grande Salle, accessoires, Art Department)',
    'Warner Bros. Studio Tour Tokyo',
    'Guinness World Records',
    'John Richardson, superviseur des effets spéciaux (via Yahoo)',
    'Slashfilm',
    'HuffPost',
    'HeyUGuys',
  ],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    // les 6 cases de l'inventaire : annuaire, perles, bougie, os, collants, château
    const bind = at('02', 'relie');
    const burn = at('05', "jusqu'à") - 0.1;
    const slapCastle = at('09', 'maquette') + 0.1;
    const fills = [bind + 0.25, at('04', 'perles'), burn + 0.42, at('06', 'boucher'), at('07', 'tendus'), slapCastle];

    return [
      // ACTE 1 : accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {...spec('01'), scene: hookScene(), hl: ['faux'], ui: []},
      // ACTE 2 : lancement, le premier faux
      {
        ...spec('02'),
        scene: workshopScene({reveal: at('02', 'annuaires'), bind, fills}),
        hl: ['annuaires', 'cuir'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: at('02', 'tu') - T('02').start, title: 'Tout est faux à Poudlard'},
        ],
      },
      // ACTE 3 : la montée en inventaire
      {
        ...spec('03'),
        scene: hourglassScene({fills}),
        hl: ['joyaux', 'verre'],
        ui: [
          {type: 'checkpoint', at: T('03').start, dur: CHECKPOINT_DUR, label: 'GRANDE SALLE'},
          {type: 'choice', at: at('03', 'du'), dur: T('03').end - at('03', 'du'), options: ['PLASTIQUE', 'VERRE'], correct: 1},
        ],
      },
      {
        ...spec('04'),
        // même plan que le beat 03, sans fondu : une loupe se pose sur le verre
        dissolve: false,
        scene: hourglassScene({fills, lens: {start: T('04').start, reveal: at('04', 'verre'), slap: at('04', 'perles'), inde: at('04', 'venues')}}),
        hl: ['perles', "d'inde"],
        ui: [{type: 'choice', at: T('04').start, dur: 1.4, options: ['PLASTIQUE', 'VERRE'], correct: 1, revealAt: at('04', 'verre')}],
      },
      {
        ...spec('05'),
        scene: candlesScene({wires: at('05', 'fils'), burn, fills}),
        hl: ['fils', 'brûlent'],
        ui: [{type: 'fact', at: at('05', 'fils'), dur: 1.0, label: 'SUR DES FILS'}],
      },
      {
        ...spec('06'),
        scene: jarsScene({clear: at('06', 'os'), slap: at('06', 'boucher'), fills}),
        hl: ['os', 'boucher'],
        ui: [
          {type: 'checkpoint', at: T('06').start, dur: CHECKPOINT_DUR, label: 'CACHOTS'},
          {type: 'fact', at: at('06', 'os'), dur: 1.0, label: 'OS DE BOUCHER'},
        ],
      },
      {
        ...spec('07'),
        scene: lakeScene({cut: at('07', 'collants'), slap: at('07', 'tendus'), fills}),
        hl: ['palmées', 'collants'],
        ui: [
          {type: 'checkpoint', at: T('07').start, dur: CHECKPOINT_DUR, label: 'LE LAC'},
          {type: 'fact', at: at('07', 'collants'), dur: 1.0, label: 'DES COLLANTS'},
        ],
      },
      // ACTE 4 : la chute, le château
      {
        ...spec('08'),
        scene: castleScene({pull1: {start: at('08', 'château'), end: T('08').end - 0.5}, fills}),
        hl: ['château'],
        ui: [{type: 'checkpoint', at: T('08').start, dur: CHECKPOINT_DUR, label: 'LE CHÂTEAU'}],
      },
      {
        ...spec('09'),
        words: show(show(spec('09').words, ['vingt-quatre'], '24'), ['deux', 'mille', 'cinq', 'cents'], '2 500'),
        scene: castleScene({
          pull2: {start: T('09').start, end: at('09', 'maquette')},
          utoAt: at('09', 'maquette'),
          slap: slapCastle,
          dims: at('09', 'vingt-quatre'),
          lights: at('09', 'deux'),
          fills,
        }),
        hl: ['maquette', '24'],
        ui: [{type: 'fact', at: at('09', 'maquette'), dur: 1.2, label: 'UNE MAQUETTE'}],
      },
      // ACTE 5 : boucle
      {
        ...spec('10'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['faux'],
        ui: [{type: 'endCard', at: T('10').start, logoAt}],
      },
    ];
  },
});
