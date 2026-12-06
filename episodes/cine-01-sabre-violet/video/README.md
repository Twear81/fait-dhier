# cine-01-sabre-violet

Thème : `cinema`. Une fois la voix alignée (`npm run align -- cine-01-sabre-violet <prise>`, qui crée `timeline.json`),
créer `index.ts` ici (modèle complet : episodes/geo-01-tristan-da-cunha/video/index.ts) :

```ts
import {defineEpisode} from '../../../engine/core/defineEpisode';
import timeline from './timeline.json';

export default defineEpisode({
  slug: 'cine-01-sabre-violet',
  theme: 'cinema',
  voice: '../voix/final.wav',
  title: 'Titre affiché',
  hud: {level: 'Titre court', total: 5, showFrom: 0}, // total = nombre de faits à débloquer
  credits: ['source 1', 'source 2'], // sources de l'écran de fin (cf. fact-check de script.md)
  skin: {outfit: 'fisherman'}, // skin d'Uto du jour
  // audio: {musicDb: -18, sfxDb: 0}, // optionnel
  timeline,
  beats: (t, skin) => [
    // {...t.spec('01'), scene, hl: [], ui: []}, un objet par beat de timeline.json
  ],
});
```

Les scènes uniques à l'épisode vont dans `scenes/`. L'épisode n'apparaît dans le Studio qu'une fois `index.ts` et `../voix/final.wav` présents.
