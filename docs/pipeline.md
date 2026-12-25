# Pipeline de production d'un épisode

Chaque étape a un **livrable** et une **validation**. On ne passe pas à l'étape suivante sans validation.
Le skill `/nouvel-episode` (`.claude/skills/nouvel-episode/`) guide ces étapes une par une, y compris la création d'un nouveau monde.

| # | Étape | Qui | Livrable | Validation |
|---|---|---|---|---|
| 0 | **Idée, monde et mode** | toi + Claude | quelques lignes ou les 5 questions express ([guide-sujets.md](guide-sujets.md)), puis le monde (existant ou nouveau) et le mode de jeu | toi |
| 1 | **Création** | Claude | `npm run new -- <slug>`, ce qui crée `episodes/<slug>/` | — |
| 2 | **Brief** | toi + Claude | `brief.md` rempli (angle, faits classés, « tu », mode, skin) | toi |
| 3 | **Script et fact-check** | Claude | `script.md` : le brief coulé dans la [trame](trame.md) (beats, bloc TTS, tableau des sources) | toi |
| 4 | **Direction visuelle** | Claude | **images de référence vérifiées sur internet** (personnages évoqués, décors, objets), liste des scènes (réutilisées du kit ou nouvelles), skin d'Uto, **still de l'image 0** (la vignette de l'accroche) | toi |
| 5 | **Voix** | Claude | `npm run tts -- <slug>` (3 prises), puis `npm run align -- <slug> <prise>` | toi (écoute de la prise) |
| 6 | **Animation** | Claude (+ sous-agent) | `episodes/<slug>/video/`, nouvelles scènes, `npm run check` au vert | — |
| 7 | **Revue** | Claude puis toi | stills de chaque beat relus, `npm run render`, ce qui donne `out/<slug>/<slug>_vNN.mp4` | toi |
| 8 | **Itérations** | Claude | v+1 à chaque passe de retours | toi |
| 9 | **Livraison** | Claude | commit, tag git `<slug>-final`, vidéo finale dans `out/<slug>/`, section « Publication » de `script.md` remplie (TikTok/Reels et YouTube Shorts) et donnée prête à copier | toi |

## Définition de « terminé » (rendu final)

- [ ] `npm run check` passe (types, timing, accroche, palette, zones, imports, références visuelles).
- [ ] Check-list visuelle de la [bible §13](da/00-bible.md) cochée sur les stills.
- [ ] Prononciation vérifiée à l'écoute (noms propres, sigles, Uto).
- [ ] Tous les faits ✅ ou marqués ⚠️ assumés dans `script.md`, avec leurs sources (plus affichées à l'écran ; le champ `credits` de `video/index.ts` reste rempli pour la description de la vidéo).
- [ ] Durée conforme au mode (35–45 s par défaut), accroche conforme à [trame.md](trame.md) §1 bis, lisible sans le son.
- [ ] Section « Publication » de `script.md` remplie.
- [ ] Commit fait. Les vidéos restent dans `out/`, qui n'est pas versionné.

## Où va quoi ?

| J'ai… | Je le mets dans |
|---|---|
| une scène qui ne sert qu'à cet épisode | `episodes/<slug>/video/scenes/` |
| une scène utile à d'autres épisodes du même monde | `engine/themes/<monde>/` (règle de promotion) |
| un composant utile à tous les mondes | `engine/core/` |
| une musique ou un SFX | `assets/musique/` ou `assets/sfx/<nom>.wav` (nom exact : start, fact, checkpoint, pop, select, ship) |
| un test, un essai de voix | `lab/` |
| une vidéo ou un still rendu | `out/<slug>/` (automatique) |
| une décision de DA | `docs/da/` (bible si transversale, fiche de monde sinon) |
