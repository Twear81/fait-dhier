import {chefScene, choiceScene, closingScene, drawingScene, hallEndScene, hookScene, mirrorScene, pileScene, studioScene, turnScene} from './scenes';
import {defineEpisode} from '../../../engine/core/defineEpisode';
import timeline from './timeline.json';

export default defineEpisode({
  slug: 'cine-07-code-matrix',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Le code de Matrix',
  hook: {text: 'CODE DE MATRIX :\nDES SUSHIS ?'},
  hud: {level: 'Code de Matrix', showFrom: 0},
  skin: {outfit: 'mxCopyist'},
  credits: ['befores & afters, « Secrets of The Matrix code »', 'Snopes (via Yahoo)', 'Vice', 'National Film and Sound Archive of Australia'],
  timeline,
  beats: (t) => {
    const {at, spec, T} = t;
    const logoAt = t.voiceEnd - 0.1;
    const options = ['SCANNER', 'REDESSINER'];
    return [
      // Accroche (le texte d'accroche est placé par le moteur, aucune UI de jeu)
      {...spec('01'), scene: hookScene(), hl: ['sushi'], ui: []},
      // Lancement
      {
        ...spec('02'),
        scene: studioScene(),
        hl: ['1998', 'code'],
        ui: [
          {type: 'pressFlash', at: T('02').start, dur: 0.3},
          {type: 'levelCard', at: T('02').start, dur: at('02', 'tu') - T('02').start, title: 'Le code de Matrix'},
        ],
      },
      // Installation
      {...spec('03'), scene: pileScene({stamp: at('03', 'japonais'), drop: at('03', 'il'), gap: 0.2}), hl: ['japonais', 'cuisine'], ui: []},
      {
        ...spec('04'),
        scene: choiceScene({scan: at('04', 'scanne'), draw: at('04', 'redessine') - 0.15}),
        hl: ['scanne', 'redessine'],
        ui: [{type: 'choice', at: at('04', 'caractères'), dur: T('04').end - at('04', 'caractères'), options, correct: 1}],
      },
      {
        ...spec('05'),
        scene: drawingScene({start: T('05').start + 0.25, end: at('05', 'main', 'end') + 0.3, open: at('05', 'abécédaires'), lit: at('05', 'servent')}),
        hl: ['redessine', 'abécédaires'],
        ui: [{type: 'choice', at: T('05').start, dur: 1.8, options, correct: 1, revealAt: at('05', 'redessine')}],
      },
      // Montée
      {...spec('06'), scene: turnScene({turn: at('06', 'puis'), fall: at('06', 'comme')}), hl: ['pluie'], ui: []},
      {...spec('07'), scene: mirrorScene({flip: at('07', "l'envers"), others: at('07', 'neo')}), hl: ["l'envers"], ui: []},
      // Retournement
      {
        ...spec('08'),
        scene: chefScene({no: at('08', 'aucune'), marks: [at('08', 'surtout'), at('08', 'katakana'), at('08', 'traits')]}),
        hl: ['lisible', 'katakana'],
        ui: [],
      },
      // Chute
      {...spec('09'), scene: closingScene({shut: at('09', 'refuse') - 0.1, ask: at('09', 'nommer'), shine: at('09', 'dernier')}), hl: ['magie'], ui: []},
      // Boucle
      {...spec('10'), scene: hallEndScene({food: at('10', 'code')}), hl: ['faim'], ui: [{type: 'endCard', at: T('10').start, logoAt}]},
    ];
  },
});
