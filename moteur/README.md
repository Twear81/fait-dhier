# Moteur Remotion — Fait d'hier

Remotion 4 + TypeScript. Canvas logique 180x320 (x6 -> 1080x1920, 30 fps), tout l'art est généré en code.

## Commandes (depuis `moteur/`)
- `npm install`
- `npm run studio` : prévisualisation (`npx remotion studio`). La composition `Guides` affiche les zones sûres (bas 20 %, droite 12 %).
- `npm run still` : image fixe -> `../rendu/test-da-v2.png` (frame 558, beat 04).
- `npm run render` : `../rendu/episode-01-v2.mp4` (H.264, CRF 14, yuv420p, voix + musique + sfx).
- `npm run sync` : copie voix/musique/sfx de `../audio` vers `public/audio` et régénère `src/generated/audio.ts` (appelé automatiquement par studio/still/render, sauf si on lance `npx remotion` à la main).
- `npm run typecheck`

## Structure
- `src/palette.ts` : palette verrouillée. `src/pixel/` : `PixelCanvas`, `drawSprite`, bruit seedé, dither.
- `src/sprites/` : mascotte (rig 12x18, skins/âges), accessoires. `src/scenes/` : Island, WorldMap, Ocean.
- `src/ui/` : PressStart, LevelCard, Hud, FactUnlocked, Checkpoint, Choice, Caption, Keyword, NameTags.
- `src/episodes/ep01.ts` : beats data-driven (`types.ts` décrit le format). `src/Episode.tsx` rend n'importe quel épisode.

## Ajouter un épisode
1. Créer `src/episodes/epXX.ts` exportant un `EpisodeData` (beats : temps en secondes calés sur la voix, scène, caméra, acteurs, `ui`, `caption`).
2. Si besoin, ajouter une scène dans `src/scenes/` et un cas dans `Episode.tsx`.
3. Déclarer une `<Composition>` dans `src/Root.tsx`, et pointer `scripts/sync-assets.mjs` vers la voix de l'épisode.
