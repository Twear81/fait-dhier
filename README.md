# Fait d'hier

Chaîne de reels / TikTok / Shorts d'anecdotes (histoire, cinéma, culture G, géographie…) en pixel art,
habillée comme un jeu rétro : chaque vidéo est un niveau, Uto est la mascotte.

Les règles du projet (DA, 3 couches de code, commandes) sont dans [CLAUDE.md](CLAUDE.md). Le plan et la DA sont dans [docs/](docs/).

**Sous Windows, sans rien connaître à la technique : suivre [docs/demarrage-windows.md](docs/demarrage-windows.md).**

## Commandes

Depuis la racine, après `npm install`. Pour l'alignement (`npm run align`), il faut aussi l'environnement Python (qui apporte `ffmpeg` s'il est absent) :

```
uv venv -p 3.12 tools/.venv && uv pip install -p tools/.venv -r tools/requirements.txt
```

| Commande | Rôle |
|---|---|
| `npm run new -- <slug>` | crée `episodes/<slug>/` depuis le modèle |
| `npm run tts -- <slug> [--takes 3]` | nouvelles prises TTS, numérotées après les existantes (`GEMINI_API_KEY`, gratuite, ou `OPENROUTER_API_KEY`, dans l'environnement ou `.env`) |
| `npm run align -- <slug> <prise>` | atempo, Whisper, `voix/words.json`, `video/timeline.json` |
| `npm run studio` | prévisualisation de tous les épisodes |
| `npm run still -- <slug> <frame>` | image fixe dans `out/<slug>/` |
| `npm run render -- <slug>` | `out/<slug>/<slug>_vNN.mp4` (après `check`) |
| `npm run doctor` | vérifie l'installation et dit quoi réparer |
| `npm run check` | typecheck, frontières d'import, palette, zones, timing de tous les épisodes |

Un nouvel épisode est détecté automatiquement (`tools/sync-assets.mjs`) : aucune modification de `engine/`.

## Structure

```
engine/core/        commun à toutes les vidéos (pixel, UI de jeu, Uto, rendu, timing, audio)
engine/themes/<monde>/   thème, palette et kit de scènes d'un monde
engine/entry/       point d'entrée Remotion (Root)
episodes/<slug>/    brief, script, voix/, video/ (index.ts, scenes/, timeline.json)
assets/             musiques (par monde) et SFX
tools/              scripts (tts, align, check, render, still, new, sync-assets)
docs/  lab/  out/   documentation, explorations, rendus (out/ non versionné)
```
