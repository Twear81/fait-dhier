# Direction visuelle : cine-08 Les coulisses de Game of Thrones

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).

## 1. Principes

- **Un gros objet par plan** : tête, trône, cape, tapis, visage, cœur, porte, bobine. Rien à lire, sauf le tampon du beat 08.
- **Deux lumières** : le « Westeros » froid (ciel d'hiver, pierre, neige) pour ce qu'on voit à l'écran, l'atelier chaud (cône de projecteur, bois) pour les coulisses.
- **Droits** : aucun personnage, acteur, blason, police de titre ni plan de la série. La série se reconnaît par ses objets (trône d'épées, cape de fourrure noire, neige).
- **La tête** : un accessoire, de profil comme dans le plan de la série, yeux clos, sans sang, profil générique sans caricature.
- **Orange** : écharpe d'Uto, texte d'accroche, quiz, logo.

## 2. Palette

Base et monde Cinéma, sans couleur propre à l'épisode pour l'instant.

## 3. Uto : skin « Accessoiriste de Westeros »

Parka sombre, tablier à outils, pinceau à la main, **écharpe orange**. Zoom 2 (`drawBig` du kit Cinéma). Geste signature : il souffle sur un accessoire pour le dépoussiérer (petit nuage).

## 4. Scènes

Réutilisé : kit Cinéma (`drawBig`), core (`endScene`, `vignette`, `ambient`, `specks`). Tout le reste est nouveau et reste dans l'épisode.

| # | Scène | Beats | L'idée unique, en grand | Mouvement |
|---|---|---|---|---|
| S1 | La pique | 01 | La tête de profil sur sa pique, perruque brune, deux piques voisines dont une au turban de toile (✅ codée) | neige |
| S2 | L'atelier | 02 | Le trône d'épées sur des planches, Uto le dépoussière | nuage de poussière |
| S3 | La cape | 03, 04 | Une grande cape de fourrure noire sur un mannequin ; au beat 04 elle tombe à plat et devient un tapis, Uto passe la tondeuse | la cape tombe, les touffes volent |
| S4 | L'audition | 05 | Un visage en très gros plan (brun bouclé, type), le coquard apparaît sur « œil » | flash du coquard |
| S5 | Le cœur | 06 | Un cœur rouge géant sur un plateau, qui tremblote comme une gelée | tremblement |
| S6 | La porte | 07 | La porte d'une cabine de plateau, traînée rouge collante ; elle est secouée de l'intérieur | secousses |
| S7 | La bobine | 08 | Une bobine géante, tampon « À REFAIRE » | le tampon s'abat |
| S8 | Le frère et la sœur | 09 | Deux silhouettes blondes couronnées (types), un grand « ? » entre elles | le « ? » surgit |
| S9 | La réserve de têtes | 10 | Une étagère de têtes à perruque ; Uto en prend une et la plante sur la pique ; la caisse de têtes louées porte l'étiquette « G. W. BUSH » quand la voix dit son nom | il attrape, il plante |
| S10 | Fin | 11 | `endScene` : NIVEAU TERMINÉ, skin débloqué, logo | |

## 5. Interface

Texte d'accroche (01), PRESS START et carte de niveau (02), **quiz PEAU D'OURS / TAPIS IKEA** (03, réponse au 04), écran de fin (11). Aucun autre pop-up.

## 6. Son

Musique du monde Cinéma. SFX existants : `start`, `select`, `fact`, `pop` (coquard, tampon).

## 7. Image 0 (vignette)

[cine-08-thrones-coulisses_f0.png](../../out/cine-08-thrones-coulisses/cine-08-thrones-coulisses_f0.png) : « GAME OF THRONES : / UN PRÉSIDENT ? », la tête de profil sur sa pique, ciel pâle, rempart. Le trône n'est plus derrière (il brouillait la tête), c'est donc le texte qui nomme la série.

Le still est produit avec un `video/index.ts` **provisoire** (voix muette `voix/_tmp.wav`, minutage fictif `_tmp_timeline.json`), remplacé à l'étape 6.

## 8. Références visuelles (Wikimedia Commons, vérifiées avant de dessiner)

- **Trône** : [Poznań Pyrkon 2015, The Throne](https://commons.wikimedia.org/wiki/File:Pozna%C5%84_Pyrkon_2015_Game_of_Thrones_The_Throne.JPG) : dossier haut en ogive hérissé de pointes, lames grises entrecroisées, gardes dorées → S1, S2.
- **Cape** : [Oslo exhibition 2014, Ygritte, Jon and Tormund](https://commons.wikimedia.org/wiki/File:Game_of_Thrones_Oslo_exhibition_2014_-_Ygritte,_Jon_and_Tormund_costumes.jpg) : épaisse fourrure noire sur les épaules, longue cape noire à plis jusqu'au sol, sangles de cuir croisées → S3.
- **Têtes sur piques** : [plan de la saison 1, épisode 10 (Gizmodo)](https://gizmodo.com/george-w-bushs-severed-head-appeared-on-game-of-throne-5918114) : têtes de profil, longue perruque brune en bataille, linge sur la voisine, piques fines rouillées, ciel bleu pâle → S1, S9.
- **À chercher avant de dessiner** : le cœur de cheval (S5), les coiffures des silhouettes (S4, S8).
