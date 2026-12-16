# Direction visuelle : cine-04 La soupe droguée de Titanic

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Quatrième épisode du monde : on réutilise le kit Cinéma (personnages au zoom 2, PNJ « le réalisateur », fauteuil) et le core (écran de fin, rig d'Uto).

## 1. Principes

- **Une seule nuit, trois lumières.**
  - Le plateau sur le quai est bleu nuit, découpé par le cône chaud d'un projecteur.
  - La tente-cantine est en lumière chaude.
  - L'hôpital et l'enquête sont froids, sous le bleu et le rouge des gyrophares.
- **Le violet, c'est la drogue.** La vapeur de la soupe vire au violet (`haze1`/`haze2`), puis le violet contamine l'image (spirales, étoiles au-dessus des têtes, léger roulis) jusqu'à l'hôpital. Ensuite, il disparaît : l'enquête est grise et froide.
- **Une seule cible par plan** : la marmite à l'image 0, puis Uto dès qu'il est à l'écran. Pour les beats 06–07, la cible est le personnage qui fait l'action.
- **Personnes réelles** : Cameron et Paxton sont des types en silhouette ou au zoom 2 sans traits ressemblants (PNJ « le réalisateur » du kit pour Cameron), jamais des caricatures. Aucun suspect n'est montré.
- **Ton** : la confusion se montre (rires, larmes, spirales), sans jamais présenter la drogue comme une fête. Pas de bouteille ni de seringue, pas de visage « défoncé » grimaçant.
- **Le paquebot en arrière-plan** (demande de l'utilisateur, 2026-12-16) : un paquebot générique à quatre cheminées, de nuit, hublots allumés, posé sur l'eau du port derrière le quai, pour qu'on reconnaisse le film d'un coup d'œil. C'est une licence : à Dartmouth, on tournait les scènes modernes, et la réplique du navire était au Mexique. Le fact-check n'en dépend pas.
- **Droits** : pas d'iceberg, pas de pose de la proue, pas d'affiche ni de logo *Titanic*, aucune image du film reprise.
- L'orange reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés. Les crevettes de la soupe sont en `roofRed`, les gyrophares en `roofRed` et `chromaBlue`.

## 2. Palette

**Monde Cinéma** : inchangée.

**Épisode** (`video/scenes/palette.ts`, 4 couleurs) :
- `soup1` et `soup2` : la soupe crème ;
- `haze1` et `haze2` : la vapeur violette.

Les autres couleurs viennent de la base et du monde :

| Élément | Couleurs |
|---|---|
| Nuit, eau du port | `nightA`–`nightC` |
| Marmite, louche | `metal1`, `metal2`, `stage3` |
| Projecteur | `spot1`, `spot2` |
| Quai | `stage2`, `stage3` |
| Table | `ply1`, `ply2`, `wood2` |
| Silhouettes | `stage1` |

## 3. Uto : skin « Rescapé de la soupe »

- Machiniste de l'équipe de nuit (`registerOutfit('nightCrew')`, codé) : sweat noir d'équipe (`stage2`/`stage1`), pantalon sombre, cheveux bruns, sans chapeau.
- Accessoires dessinés par les scènes : une **lampe frontale** (point `spot1` sur le front), des **gants de travail** (`ply2`), un **talkie-walkie** à la ceinture et un **bol de soupe** fumant.
- **Écharpe orange** nouée au cou : elle brille à chaque FAIT DÉBLOQUÉ.
- Geste signature : il **tend son bol** pour se resservir. Après la drogue, **des étoiles tournent au-dessus de sa tête**.

## 4. Liste des scènes

Réutilisé :
- kit Cinéma : `drawBig` (Uto et les PNJ au zoom 2), PNJ type `director`, `chairBack`/`chairFront` ;
- core : `endScene`, rig d'Uto, `vignette`, `ambient`.

Le plateau à fond bleu ou vert du kit ne convient pas : le tournage se fait en extérieur, de nuit, sur un quai.
La cantine de cine-02 ne convient pas non plus : c'était la cantine d'un lycée, dessinée dans l'écran.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **La marmite** | 01, 05 | Gros plan sur la marmite et la louche. La vapeur violette monte en spirale. Derrière, sur le quai, trois silhouettes d'équipe penchées qui vacillent dans le cône du projecteur. Beat 05 : même plan, mais la spirale grossit et accélère, et des spirales pixel se détachent sur le mot « halluciner » | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **Le plateau de nuit sur le quai** | 02, 04 | Décor de S1 sans la marmite : quai, eau du port, paquebot en fond, projecteur sur pied, caméra sur trépied. Beat 02 : Uto (zoom 2) traverse avec un câble enroulé sur l'épaule. Beat 04 : **tout le plateau tangue** (roulis de ±1 px du décor, l'horizon qui penche), des étoiles tournent au-dessus des têtes, et Uto se tient au pied du projecteur | **nouvelle**, épisode (le décor est codé) |
| S3 | **La tente-cantine** | 03 | Tente blanche éclairée de l'intérieur, comptoir, marmite. Le cuisinier (générique, toque et tablier) sert Uto. Sur « tu te ressers », Uto revient, tend son bol, et une deuxième louche tombe, avec un petit cœur au-dessus du bol | **nouvelle**, épisode |
| S4 | **Le chaos** | 06 | Trois membres de l'équipe au zoom 2 : l'un rit (secousses), l'autre pleure (larmes pixel). Une silhouette de Paxton, de profil, souffle dans un **sac en papier** qui se gonfle et se dégonfle | **nouvelle**, épisode |
| S5 | **Le fauteuil du réalisateur** | 07 | Fauteuil du kit, moniteur sur pied. Le PNJ « le réalisateur » (casquette, sans barbe ni sosie) tangue sur sa chaise. Sur « stylo », un **stylo pixel** surgit de la gauche, avec un « AÏE » en bulle | **nouvelle**, épisode (avec le kit) |
| S6 | **L'hôpital** | 08 | Façade d'un hôpital de nuit, enseigne générique « URGENCES », file de trois ambulances aux gyrophares rouge et bleu. Un compteur pixel grimpe de 0 à « 50+ » | **nouvelle**, épisode |
| S7 | **Le dossier** | 09, 10 | Bureau d'enquête sous une lampe : dossier « SOUPE · 1996 », une photo de la marmite agrafée. Beat 09 : le tampon rouge **« NON RÉSOLU »** claque. Beat 10 : une fiche « SUSPECT » avec une silhouette vide et un « ? », et une flèche en pointillés qui sort du cadre (le coupable « pas du coin ») | **nouvelle**, épisode |
| S8 | Écran de fin | 11 | NIVEAU TERMINÉ, ⏳ 4/4, SKIN DÉBLOQUÉ « Rescapé de la soupe », logo | core `endScene` |

**Promotion à surveiller** : la silhouette d'équipe (`crewSilhouette`) et le tampon de dossier pourront servir à d'autres anecdotes de tournage. On les laisse dans l'épisode tant qu'un second épisode du monde ne les réutilise pas.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « TITANIC : / SOUPE DROGUÉE » seul, aucun HUD | bannière |
| 02 | PRESS START (0,3 s), carte de niveau « MONDE 3 · CINÉMA · La soupe de Titanic », checkpoint « CANTINE » ; le HUD entre (⏳ 0/4) | plein écran · bannière |
| 03 | aucun pop | — |
| 04 | checkpoint « PLATEAU » | bannière |
| 05 | choix « COQUILLAGES / DROGUE » (réponse sur « PCP »), puis mot-clé « DU PCP » | bannière |
| 06 | aucun pop | — |
| 07 | ⏳ FAIT DÉBLOQUÉ « UN STYLO » | bannière |
| 08 | checkpoint « HÔPITAL », ⏳ FAIT DÉBLOQUÉ « 50 À L'HÔPITAL » | bannière |
| 09 | checkpoint « ENQUÊTE », ⏳ FAIT DÉBLOQUÉ « NON RÉSOLU » | bannière |
| 10 | aucun pop (on laisse respirer) | — |
| 11 | écran de fin | plein écran |

3 FAIT DÉBLOQUÉ, 1 choix A/B et 4 checkpoints. Le compteur affiche ⏳ 4 : le choix compte comme un fait, comme dans cine-03. Le choix est dans le beat 05 (un pop ne peut pas chevaucher deux beats) et « DU PCP » devient un mot-clé.

## 6. Image 0 (vignette)

[cine-04-soupe-titanic_f0.png](../../out/cine-04-soupe-titanic/cine-04-soupe-titanic_f0.png) :
- au premier plan, une marmite de cantine sur la table, avec la louche ;
- la vapeur **violette** qui monte en spirale ;
- derrière, le paquebot à quatre cheminées, hublots allumés, sur l'eau du port ;
- sur le quai de nuit, trois silhouettes penchées dans le cône du projecteur ;
- en grand dans la bannière, le texte « TITANIC : / SOUPE DROGUÉE ».

Test du pouce :
- on lit « TITANIC : SOUPE DROGUÉE » et on voit tout de suite la soupe qui « fume violet » ;
- les silhouettes qui titubent racontent la suite sans un mot ;
- les quatre cheminées du paquebot font reconnaître le film sans logo.
