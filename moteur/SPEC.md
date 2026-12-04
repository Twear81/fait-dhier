# Spec moteur Remotion — « Fait d'hier »

Read first: `../PLAN.md` (§2 DA, palette), `../da/habillage.md` (UI grammar), `../script/episode-01.md` (beats).

## Hard rules
- Project lives in this folder (`moteur/`). Remotion 4 + TypeScript + React. Node 24 is installed.
- Composition: **1080×1920, 30 fps**. All art is drawn on a **180×320 logical pixel grid** and scaled ×6
  with nearest-neighbour (`image-rendering: pixelated`, or draw on a 180×320 `<canvas>` and CSS-scale it).
  No anti-aliasing on art: integer coordinates only (`Math.round` every position at the logical scale).
  Camera moves snap to whole logical pixels.
- **Palette lock**: every art color comes from `src/palette.ts` (values in PLAN.md §2). UI text uses palette too.
- Deterministic: animation driven only by `useCurrentFrame()`; any randomness via seeded PRNG (`random(seed)` from remotion).
- Art is generated **in code** (no external image assets yet): sprites as string matrices
  (e.g. `[".OO.", "OXXO"]` + legend → palette keys), scenery drawn procedurally (pixel-perfect shapes,
  banded sky gradients, dithering allowed but sparingly).
- Font: **Pixelify Sans** via `@remotion/google-fonts/PixelifySans` (must render é è ê à ç œ « » correctly).
  Text is rendered at final resolution (not in the 180×320 canvas), sized to multiples of 6 px where possible.
- Safe zones: keep captions and key UI out of the bottom 20 % and the right 12 % (TikTok/Reels UI).

## Style target
"Celeste mood, real-world light": tiny expressive characters, parallax layers, particles (sea spray,
snow on the volcano peak, drifting clouds), hue-shifted shading (cool shadows, warm lights), natural
desaturated colors (Atlantic heath green, basalt brown-black, grey-blue ocean, white-blue sky).
Do NOT copy any Celeste asset or UI. Quality bar: it should look like a polished indie pixel-art game screenshot.

## Components to build (src/)
1. `palette.ts`, `pixel/` helpers: `PixelCanvas` (draws a callback on a 180×320 canvas per frame), `drawSprite(ctx, sprite, x, y, flip?)`, seeded noise.
2. **Mascot** `sprites/mascot.ts`: ~12×18 logical px character, base body + **orange scarf `#f2a43a` (signature, always present)**,
   skins as overlays. Episode-1 skin: fisherman (yellow oilskin, wool beanie). Animations: idle (2–4 frames, 8 fps, breathing/blink, scarf flutter), walk (4 frames).
   Also an `age` variant: baby (held), child, adult, old (slightly hunched, grey hair).
   Generic villagers = same rig with palette swaps (skin tones, clothes).
3. **Scenes** `scenes/`:
   - `IslandScene`: Tristan da Cunha — big conical volcano with snowy cap and cloud collar, green heath slopes, dark basalt cliffs,
     a small village of white houses with red/blue/green roofs on the coastal plain, grey-blue ocean with animated pixel waves and foam, parallax clouds, sea spray particles.
     Props/camera params so it can be framed wide or close on the village.
   - `WorldMapScene`: simple pixel world map (oceans + continents silhouettes, stylized, not geo-accurate), a blinking cursor that travels to the South Atlantic.
   - `OceanScene`: open ocean, distance circle, tiny islands (for "2 400 km").
4. **Game UI** `ui/` (rendered at full res, pixel-style borders built from 6 px blocks):
   - `PressStart`: black screen, chunky "FAIT D'HIER" logo with an hourglass ⏳ as apostrophe (draw the hourglass as pixel sprite), blinking "▶ PRESS START".
   - `LevelCard`: slides in: "MONDE 1 · GÉOGRAPHIE" small + "Tristan da Cunha" big, world color band (ocean blue).
   - `Hud`: top-left level name, top-right hourglass counter "⏳ n/5" that pops when incremented.
   - `FactUnlocked`: banner "⏳ FAIT DÉBLOQUÉ !" + short label, sparkle particles, scale-pop easing, ~1.5 s.
   - `Checkpoint`: flag sprite + "CHECKPOINT · 6 ANS".
   - `Choice`: two dialogue-box options "A) 240 km  B) 2 400 km", cursor, correct one flashes.
   - `Caption`: subtitle box (dark `#1d1b1a` rounded-pixel box, cream text), keyword(s) highlighted in accent `#f2a43a`; word-by-word reveal if word timings are provided, else whole sentence.
   - `Keyword`: big accent word at top (like the reference's orange titles), pop-in with slight tilt.
5. **Timeline** `episodes/ep01.ts`: data-driven list of beats `{id, start, end, scene, camera, ui[], caption, keywords[]}` → a generic `Episode` composition renders it. Adding an episode = new data file + scenes.

## Deliverables for this iteration
- `npx remotion still` → `../rendu/test-da.png`: frame of beat 04 (island village, mascot baby with parents + villagers, HUD, FactUnlocked "7 noms de famille", caption).
- `npx remotion render` → `../rendu/test-15s.mp4`: beats 01–05 using temp voice `../audio/voix/bakeoff/01_elevenlabs-v4_george.mp3`
  (~22.9 s; derive beat boundaries with `ffmpeg -af silencedetect`). Music/SFX optional: use files in `../audio/musique` and `../audio/sfx` if present at that time (voice must stay on top; music ≈ −18 dB under voice).
- H.264, CRF ≤ 16 or high bitrate, yuv420p.
- `README.md` here: how to preview (`npx remotion studio`), render, add an episode.
