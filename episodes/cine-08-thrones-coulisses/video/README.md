# cine-08-thrones-coulisses

Thème : `cinema`. Une fois la voix alignée (`npm run align -- cine-08-thrones-coulisses <prise>`, qui crée `timeline.json`),
créer `index.ts` ici (modèle complet : episodes/cine-01-sabre-violet/video/index.ts, mais son accroche date d'avant la règle) :

```ts
import {defineEpisode} from '../../../engine/core/defineEpisode';
import timeline from './timeline.json';

export default defineEpisode({
  slug: 'cine-08-thrones-coulisses',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Titre affiché',
  hud: {level: 'Titre court', showFrom: 0},
  credits: ['source 1', 'source 2'], // sources de l'écran de fin (cf. fact-check de script.md)
  skin: {outfit: 'fisherman'}, // skin d'Uto du jour
  // texte d'accroche (6 mots max, \n = 2e ligne), affiché dès l'image 0 pendant le beat 01 (docs/trame.md §1 bis)
  hook: {text: 'TEXTE\nD\'ACCROCHE'},
  // audio: {musicDb: -18, sfxDb: 0}, // optionnel
  timeline,
  beats: (t, skin) => [
    // beat 01 = l'accroche : sa scène (l'image 0 est la vignette) et ui: [] (ni mot-clé ni UI de jeu, vérifié par npm run check)
    // beat 02 : {type: 'pressFlash', at: t.T('02').start, dur: 0.3} puis la carte de niveau ; le HUD entre seul
    // ensuite, seule UI permise : un quiz {type: 'choice', …} (ni 'fact', ni 'checkpoint', ni 'keyword') ; puis l'écran de fin
    // {...t.spec('01'), scene, hl: [], ui: []}, un objet par beat de timeline.json
  ],
});
```

Les scènes uniques à l'épisode vont dans `scenes/`. L'épisode n'apparaît dans le Studio qu'une fois `index.ts` et `../voix/final.wav` présents.
