# Direction visuelle : cine-02 Le plateau-repas

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Deuxième épisode du monde : on réutilise le kit Cinéma (salle, plateau, personnages zoom 2, PNJ types) et on surveille la promotion.

## 1. Principes

- **Références** : trois captures du plan (Slashfilm 2022, Screen Rant 2024, extrait YouTube « Scene City »), consultées le 2026-12-13, non versionnées (droits).
  Relevé : **plateau noir** ; **brique de lait bleue** à pignon blanc avec, posé dessus, **un bol blanc de gelée verte** ; **pomme rouge** ; **sandwich carré** (deux tranches de pain de mie) sur une **assiette en carton blanche** ;
  l'acteur en **t-shirt bleu nuit à col bleu clair**, cheveux châtains, sans lunettes ; l'actrice en **t-shirt rose à fleurs bleues**, longs cheveux roux ;
  cantine aux **murs beiges**, plafond gris, suspensions, grandes baies lumineuses, affiche orange au mur.
- **Deux lumières** : le « film dans le film » (la cantine : murs beiges, plafond gris, suspensions, baies lumineuses) est clair ; les coulisses (passerelle, projecteurs, Uto) sont sombres, découpées par un cône chaud.
- **Les cinq objets sont les héros** : plateau noir, pomme rouge, sandwich sur son assiette, brique de lait bleue, bol de gelée verte. Toujours dessinés au **zoom 2** (au moins), lisibles en vignette. Le décor est assombri derrière eux.
- **Une seule cible par plan** : le plateau et ce qui tombe dessus, ou Uto quand il est à l'écran.
- **Droits** : pas de costume, pas de toile, pas de logo, pas de plan reproduit. « L'acteur » = cheveux châtains, t-shirt bleu nuit ; « l'actrice » = cheveux roux longs, t-shirt rose à fleurs. Des types, jamais des sosies.
- L'orange accent reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés (l'affiche orange de la cantine prend `dusk2`, plus terne).

## 2. Palette

**Monde Cinéma** : inchangée (`engine/themes/cinema/palette.ts`).
**Épisode** (`video/scenes/palette.ts`, 4 couleurs) : `jello`, `jelloShade` (la gelée), `pink`, `pinkShade` (le t-shirt de l'actrice).
Plateau `stage1`–`stage3` + `metal1` (monde) ; pomme `roofRed`/`redShade`, lait `chromaBlue`/`navy`/`snow`, pain `blond`/`sep3`, assiettes et bol `snow`/`snow2`, cantine `hazeWarm`, `wallShade`, `sky1` : base.

## 3. Uto : skin « Lanceur de pommes »

- casquette bleue (`roofBlue`), chemise de travail olive (`g2`/`g3`), pantalon sombre ;
- **gants de travail** et **talkie-walkie** à la ceinture (dessinés par la scène) ; un **panier** de nourriture à côté de lui ;
- **écharpe orange** au cou ;
- geste signature (beat 03) : il **ferme un œil pour viser**, puis lâche la pomme.

## 4. Liste des scènes

Réutilisé : kit Cinéma (`hallScene`, `drawStage` pour les projecteurs et la caméra, `drawBig`), core (`endScene`, rig d'Uto, bulle PNJ, `vignette`).

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **La salle, l'écran** | 01 | salle du kit ; sur l'écran : la cantine, le plateau incliné tenu par une main, les quatre aliments en l'air qui flottent au ralenti | kit `hallScene` + écran **nouveau** (✅ codé pour le still) |
| S2 | **Le plateau en coupe** | 02, 03 | la cantine (même décor, plein cadre) vue depuis les coulisses : projecteurs sur pied sur les côtés, caméra en bas à gauche ; en haut, **une passerelle** avec Uto (zoom 2) et son panier ; en bas, l'acteur (zoom 2) main tendue. Beat 03 : trajectoires en pointillés de chaque aliment jusqu'à la main | **nouvelle**, épisode (décor de cantine déjà codé) |
| S3 | **L'actrice** | 04 | après le choix OUI / NON : l'actrice (cheveux roux, zoom 2) dans la cantine, bulle « C'est tout Tobey ! » | **nouvelle**, épisode (PNJ `redhead`) |
| S4 | **Les ratés** | 05 | trois mini-plans enchaînés au rythme des mots : un **clap** claque (« PRISE 1 », « PRISE 50 », « PRISE 100 »), puis le plateau tombe et les aliments rebondissent ; Uto recharge son panier entre deux | **nouvelle**, épisode ; le **clap** est un candidat au kit (la fiche du monde le prévoit) |
| S5 | **Prise 156** | 06, 08 | gros plan comme l'accroche, hors de la salle : le plateau tenu, chaque aliment **retombe et claque dessus** l'un après l'autre (« pop ») ; clap « 156 » dans un coin. Beat 08 : même plan, la pomme et le lait retombent au ralenti, « !! » de réflexe | **nouvelle**, épisode (réutilise `food.ts`) |
| S6 | **La main collée** | 07 | gros plan ×4 sous le plateau : la paume, des **fils de colle** qui s'étirent quand le plateau bouge ; un **tube de colle** en objet légendaire (cadre doré, scintillement) | **nouvelle**, épisode |
| S7 | Écran de fin | 09 | NIVEAU TERMINÉ, ⏳ 4/4, SKIN DÉBLOQUÉ « Lanceur de pommes », logo | core `endScene` |

**Promotion à surveiller** : le **clap** (S4, servira à d'autres épisodes de tournage) et la **cantine** restent dans l'épisode pour l'instant. Les PNJ `student` et `redhead` aussi.
Rien de cine-01 n'est réutilisé tel quel (atelier, arène, plateau télé sont propres au sabre).

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « 156 PRISES / POUR UN PLATEAU » seul, aucun HUD | bannière |
| 02 | PRESS START (0,3 s) · carte de niveau « MONDE 3 · CINÉMA · Le plateau-repas » · checkpoint « PRISE 1 » ; le HUD entre (⏳ 0/4) | plein écran · bannière |
| 03 | mot-clé « D'UNE MAIN » | bannière |
| 04 | choix « NUMÉRIQUE ? OUI / NON » (réponse NON sur « Aucun ») · ⏳ FAIT DÉBLOQUÉ « 0 % NUMÉRIQUE » · bulle de l'actrice | bannière · action |
| 05 | checkpoints « PRISE 50 », « PRISE 100 » (le clap dans la scène porte le numéro) | bannière |
| 06 | checkpoint « PRISE 156 » · ⏳ FAIT DÉBLOQUÉ « TOUT RATTRAPÉ » | bannière |
| 07 | ⏳ FAIT DÉBLOQUÉ « MAIN COLLÉE » (l'écharpe d'Uto n'est pas à l'écran : le sablier suffit) | bannière |
| 08 | ⏳ FAIT DÉBLOQUÉ « VRAI RÉFLEXE » | bannière |
| 09 | écran de fin | plein écran |

## 6. Image 0 (vignette)

`out/cine-02-plateau-repas/cine-02-plateau-repas_f0.png` : la salle de cinéma, le texte d'accroche en grand, et sur l'écran le plateau tenu à bout de bras avec les quatre aliments en l'air.
Test du pouce : on lit « 156 PRISES POUR UN PLATEAU » et on voit le plateau et la nourriture en vol en moins d'une seconde.
