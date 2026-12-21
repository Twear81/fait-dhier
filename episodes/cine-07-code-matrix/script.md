# Épisode 07 (Cinéma) : le code de Matrix sort de la cuisine

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> Relecture avant validation : trame §6.

Monde : 🎬 Cinéma · Mode : « Coulisses » · Durée visée : ≈ 43 s (120 mots, 10 beats)
Accroche : « Le code vert de Matrix ? Des recettes de sushi. Enfin, presque. » · texte à l'écran : `CODE DE MATRIX :\nDES SUSHIS ?`
Avatar : **Uto**, assistant du graphiste. Skin « Copiste de la Matrice » (sweat large, casque de baladeur autour du cou, pinceau à la main ; écharpe orange). Il n'apparaît qu'à partir du beat 02.
Fil (étapes) : la commande → le dessin → la verticale → le miroir → le film.

## Choix d'écriture

- **Accroche** : variante A, validée avec le brief. « Des recettes de sushi » reprend la formule du graphiste ; « Enfin, presque » est tenu au beat 08. Le beat 01 doit tenir en 4 s (`npm run check`). Prise retenue : la 3, avec 0,26 s de silences retirés de l’accroche (`voix/take3-court.wav`), sans accélération.
- **Quiz** : « scanner ou redessiner ? ». La version répandue dit que les caractères ont été numérisés depuis le livre : la bonne réponse corrige donc une croyance.
- **Crescendo de la montée** : la verticale et la pluie, puis le miroir.
- **Coupés pour le budget** : l'essai en lettres 3D refusé et la couleur des vieux écrans IBM (le premier part dans le commentaire épinglé).
- **Nom du graphiste** : il n'est pas dit à la voix (prononciation incertaine) ; il est dans les crédits et la description.
- **Formulations prudentes** :
  - « Des recettes de sushi. Enfin, presque. » : le code vient des livres et magazines de cuisine **et** des abécédaires japonais, sans aucune recette lisible.
  - « Aucune recette lisible. Surtout des katakana » : le code mêle aussi des chiffres et des lettres latines.
  - « Refuse de le nommer » : c'est sa position dans l'interview reprise par Snopes, pas une promesse pour toujours.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[?]` quiz (**une fois par vidéo, seul pop-up**, trame §2 bis)

| # | Acte | Voix off | Visuel (une idée par plan) | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Le code vert de Matrix ? Des recettes de sushi. Enfin, presque. | Image 0 : gros plan d'un livre de cuisine japonais ouvert, un maki posé sur la page ; des caractères verts se détachent de la page et montent | texte d'accroche seul |
| 02 | 2. Lancement | Sydney, 1998. Tu assistes le graphiste qui doit créer ce code. | Studio d'effets visuels la nuit : Uto et le graphiste devant un grand moniteur cathodique encore vide, un curseur qui clignote | PRESS START, `[CARTE]` MONDE 3 · CINÉMA, le HUD entre |
| 03 | 3. Installation | Les Wachowski veulent du japonais. Il sort les livres de cuisine japonais de sa femme. | Une grosse pile de livres et de magazines de cuisine tombe sur la table à dessin | |
| 04 | 3. Installation | Les caractères : il les scanne, ou il les redessine ? | Une page de livre en grand, entre un scanner et un pinceau | `[?]` SCANNER / REDESSINER |
| 05 | 3. Installation | Il les redessine à la main. Les abécédaires japonais de ses enfants servent aussi. | Gros plan : la main et le pinceau tracent un grand caractère ; un abécédaire d'enfant s'ouvre à côté | réponse du quiz |
| 06 | 4. Montée | D'abord, le code défile de côté. Puis il tombe, comme l'écriture japonaise : une pluie. | Plein cadre : les lignes vertes défilent à l'horizontale, pivotent d'un quart de tour, puis pleuvent | |
| 07 | 4. Montée | Et les chiffres ? À l'envers, parce que Neo est à l'intérieur du code. | Un très grand chiffre vert se retourne en miroir, d'un coup | |
| 08 | 5. Retournement | Mais n'essaie pas de cuisiner avec : aucune recette lisible. Surtout des katakana, aux traits simples. | Uto en toque devant l'écran, une assiette vide à la main ; le code tombe, illisible | |
| 09 | 6. Chute | Et le livre de recettes ? Le graphiste refuse de le nommer. Dernier bout de magie. | Le livre se referme en grand : couverture sans titre, qui scintille | |
| 10 | 7. Boucle | Maintenant, ce code va te donner faim. | Salle de cinéma du kit, la pluie verte à l'écran ; Uto, baguettes à la main | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ « Copiste de la Matrice », logo |

Mots par acte : accroche 11 · lancement 11 · installation 36 · montée 25 · retournement 15 · chute 15 · boucle 7 = **120 mots** (l'année comptée pour un mot, mais longue à dire), soit ≈ 43 s. Si la prise dépasse 45 s, on coupe « Les Wachowski veulent du japonais » (beat 03).

## Texte envoyé au TTS

(« Uto » s'écrit « Uteau » ; sigles épelés ; nombres en lettres. Une ligne par beat.)
À l'alignement, `voix/display.txt` affiche « 1998 » en chiffres dans le sous-titre du beat 02.

```
Le code vert de Matrix ? Des recettes de sushi. Enfin, presque.
Sydney, mille neuf cent quatre-vingt-dix-huit. Tu assistes le graphiste qui doit créer ce code.
Les Wachowski veulent du japonais. Il sort les livres de cuisine japonais de sa femme.
Les caractères : il les scanne, ou il les redessine ?
Il les redessine à la main. Les abécédaires japonais de ses enfants servent aussi.
D'abord, le code défile de côté. Puis il tombe, comme l'écriture japonaise : une pluie.
Et les chiffres ? À l'envers, parce que Neo est à l'intérieur du code.
Mais n'essaie pas de cuisiner avec : aucune recette lisible. Surtout des katakana, aux traits simples.
Et le livre de recettes ? Le graphiste refuse de le nommer. Dernier bout de magie.
Maintenant, ce code va te donner faim.
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-07-code-matrix 0`).

### TikTok / Reels
- **Légende** : Matrix : le code vert vient des livres de cuisine japonais de la femme de son graphiste. Impossible pourtant d'y lire une recette. Tu le savais ?
- **Hashtags** : #matrix #codematrix #cinema #anecdote #film
- **Commentaire épinglé** : Sources : interview de Simon Whiteley (befores & afters, 2019) ; Snopes, qui cite CNET et Wired. Bonus : la première version du code était faite de lettres en 3D qui basculaient, et les Wachowski (réalisatrices) l'ont refusée.

### YouTube Shorts
- **Titre** : Le code vert de Matrix vient-il vraiment de recettes de sushi ?
- **Description** : Le code vert de Matrix a été dessiné à partir de livres de cuisine japonais, mais aucune recette n'y est lisible.
  Sources : befores & afters, « Secrets of The Matrix code » (2019) ; Snopes (via Yahoo, 2025), qui cite CNET (2017) et Wired ; Vice (2017) ; National Film and Sound Archive of Australia.
- **Hashtags** : #matrix #cinema #anecdote

## Fact-check
| Fait | Statut (✅ / ⚠️) | Source |
|---|---|---|
| Simon Whiteley, chez Animal Logic, a créé le code ; il le dit « fait de recettes de sushi » | ✅ (formule de l'auteur, pas littérale) | [Vice, 2017](https://www.vice.com/en/article/that-trippy-green-code-in-the-matrix-is-just-a-bunch-of-sushi-recipes) ; [Snopes via Yahoo](https://www.yahoo.com/entertainment/fact-check-matrix-rain-green-190000010.html) |
| Le film a été tourné à Sydney en 1998 ; Animal Logic y était installé ; le code a été préparé tôt, pour les écrans du plateau | ✅ | [NFSA](https://www.nfsa.gov.au/collection/curated/filming-matrix) ; [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Les Wachowski voulaient une touche japonaise ancienne dans le code | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Sa femme est japonaise ; la source : ses livres et magazines de cuisine, et les abécédaires japonais des enfants | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Tous les graphismes ont été dessinés à la main, puis les dessins scannés | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Le code défilait d'abord à l'horizontale ; la verticale suit l'écriture japonaise et donne un effet de pluie | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Les chiffres et les symboles sont en miroir, parce que Neo est à l'intérieur du code | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
| Surtout des katakana (traits simples), avec des chiffres ; aucune recette lisible | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) ; [Snopes via Yahoo](https://www.yahoo.com/entertainment/fact-check-matrix-rain-green-190000010.html) ; [Wikipédia](https://en.wikipedia.org/wiki/Digital_rain) |
| Il refuse de dire quel est le livre : « le dernier bout de magie » | ✅ (au moment de l'interview Wired, connue par Snopes) | [Snopes via Yahoo](https://www.yahoo.com/entertainment/fact-check-matrix-rain-green-190000010.html) |
| Première version en lettres 3D, refusée (commentaire épinglé seulement) | ✅ | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) |
