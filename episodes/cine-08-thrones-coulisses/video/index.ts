import {atelierScene, auditionScene, capeScene, hookScene, reelScene, screeningScene, shelfScene, templeScene, toiletScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import {endScene} from '../../../engine/core/scenes';
import {utoActor} from '../../../engine/core/sprites/utoSkin';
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
  slug: 'cine-08-thrones-coulisses',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Les coulisses de Game of Thrones',
  hook: {text: 'GAME OF THRONES :\nUN PRÉSIDENT ?'},
  hud: {level: 'Game of Thrones', showFrom: 0},
  skin: {outfit: 'propMaster'},
  credits: ['CBS News', 'RTÉ', 'SYFY', 'HuffPost UK', 'Time', 'Looper'],
  timeline,
  beats: (t, skin) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const cardEnd = at('02', 'en') - 0.2;
    const quizAt = at('03', 'peau') - 0.2;
    const reveal = at('04', 'tapis');

    return [
      {...spec('01'), scene: hookScene(), hl: ['président'], ui: []},
      {
        ...spec('02'),
        words: show(spec('02').words, ['deux', 'mille', 'dix'], '2010'),
        scene: atelierScene({blow: at('02', 'série')}),
        hl: ['accessoiriste', '2010'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: cardEnd - T('02').start, title: 'Game of Thrones'},
        ],
      },
      {...spec('03'), scene: capeScene(), hl: ['capes', 'ikea'], ui: []},
      {
        ...spec('04'),
        scene: capeScene({fall: T('04').start + 0.15, shave: at('04', 'rasés') - 0.1}),
        hl: ['ikea', 'rasés'],
        ui: [{type: 'choice', at: quizAt, dur: reveal + 1.2 - quizAt, options: ["PEAU D'OURS", 'TAPIS IKEA'], correct: 1, revealAt: reveal}],
      },
      {
        ...spec('05'),
        words: show(spec('05').words, ['snow'], 'Snow (Kit Harington)'),
        scene: auditionScene({punch: at('05', 'œil')}),
        hl: ['œil', 'noir', 'bagarre'],
        ui: [],
      },
      {
        ...spec('06'),
        words: show(spec('06').words, ['daenerys'], 'Daenerys (Emilia Clarke)'),
        scene: templeScene({jelly: at('06', 'gros')}),
        hl: ['cœur', 'bonbon'],
        ui: [],
      },
      {...spec('07'), scene: toiletScene({pull: at('07', 'colle'), pull2: at('07', 'scotchée') - 0.2}), hl: ['sang', 'scotchée'], ui: []},
      {
        ...spec('08'),
        words: show(spec('08').words, ['quatre-vingt-dix', 'pour', 'cent'], '90 %'),
        scene: reelScene({stamp: at('08', 'refait')}),
        hl: ['raté', '90'],
        ui: [],
      },
      {...spec('09'), scene: screeningScene({ask: at('09', 'compris'), link: at('09', 'cersei')}), hl: ['frère', 'sœur'], ui: []},
      {
        ...spec('10'),
        words: show(show(spec('10').words, ['double', 'vé'], 'W.'), ['bush'], 'Bush (ex-président américain)'),
        scene: shelfScene({name: at('10', 'george'), grab: at('10', 'on'), plant: at('10', 'celles')}),
        hl: ['george', 'bush', 'gros'],
        ui: [],
      },
      {
        ...spec('11'),
        scene: endScene({hideUtoAt: logoAt}),
        actors: [utoActor(skin, 'adult', 90, 180)],
        hl: ['tournage'],
        ui: [{type: 'endCard', at: T('11').start, logoAt}],
      },
    ];
  },
});
