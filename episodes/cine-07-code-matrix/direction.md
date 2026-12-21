# Direction visuelle : cine-07 Le code de Matrix

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Mode **Coulisses** : « tu » es Uto, assistant du graphiste, studio Animal Logic, Sydney, 1998.

## 1. Principes

- **Du papier à l'écran.** L'histoire va du livre (chaud : bois, papier crème) au code (froid : noir-vert). Les deux se croisent à l'image 0, puis le vert gagne du terrain plan après plan.
- **Un seul objet en grand par plan** : livre, pile, page, pinceau, pluie, chiffre, assiette, livre fermé. Quand Uto est à l'écran, c'est lui la cible.
- **Droits** :
  - aucune image, logo, police ni personnage du film ;
  - le code est redessiné : des katakana en 5×5, des chiffres, la moitié en miroir ;
  - le graphiste est un personnage générique, sans ressemblance avec Simon Whiteley ; sa femme n'est pas montrée ;
  - ni lunettes noires, ni long manteau, ni pilules, ni « bullet time ».
- **Orange** : réservé à l'écharpe d'Uto et aux mots-clés. Les maki sont au thon (`roofRed`) et au concombre, sans œufs orange.

## 2. Palette

**Monde Cinéma** : inchangée.

**Épisode** (`video/scenes/palette.ts`, 4 couleurs, préfixe `mx`) : les quatre verts de l'écran, `mxNight` (fond), `mxDim` (traîne), `mxGreen` (caractère), `mxGlow` (tête de colonne). Des verts de phosphore, pas de fluo.

Le reste vient de la base et du monde : bois `wood1`–`wood3`, papier `wall`/`wallShade`, couverture `velvetRed`/`velvetDark`, riz `snow`, nori `r3`, écran et scanner `metal1`/`metal2`.

## 3. Uto : skin « Copiste de la Matrice »

- Un grand sweat gris des années 90, un **casque de walkman** autour du cou, un **pinceau** à la main.
- **Écharpe orange** par-dessus le col du sweat.
- Geste signature : il **dessine un caractère, puis retourne la feuille**, qui le montre à l'envers (le miroir du beat 07).

## 4. Liste des scènes

Réutilisé :
- kit Cinéma : `drawBig` (Uto au zoom 2), `drawCinemaHall` (beat 10) ;
- core : `endScene`, rig d'Uto, `vignette`, `ambient`, `specks`.

| # | Beat | Une seule idée, en grand | Origine |
|---|---|---|---|
| S1 | 01 | **Le livre de recettes** ouvert, des maki sur la page ; les caractères s'envolent vers la pluie verte | **nouvelle** (✅ codée pour le still) |
| S2 | 02 | **L'écran vide** : studio de nuit, gros moniteur cathodique avec un curseur qui clignote ; Uto au premier plan, le graphiste assis, en retrait | **nouvelle** |
| S3 | 03 | **La pile de livres de cuisine** qui tombe sur la table à dessin | **nouvelle** |
| S4 | 04 | **La page** en grand, entre un scanner et un pinceau | **nouvelle** |
| S5 | 05 | **Le pinceau** trace un grand katakana ; l'abécédaire d'enfant s'ouvre (grille de caractères) | **nouvelle** |
| S6 | 06 | **Le code plein cadre** : il défile de côté, bascule d'un quart de tour, puis tombe en pluie | **nouvelle** (réutilise `codeRain`) |
| S7 | 07 | **Un « 4 » géant** qui se retourne comme une feuille, en miroir | **nouvelle** |
| S8 | 08 | **L'assiette vide** : Uto en toque devant l'écran, le code illisible | **nouvelle** |
| S9 | 09 | **Le livre qui se referme**, couverture sans titre, scintillement | **nouvelle** |
| S10 | 10 | **La salle de cinéma vue de derrière Uto**, assis dans son fauteuil face à la pluie verte, liseré de l'écran sur sa tête ; à « ce code », les makis tombent à l'écran et Uto en lève un au bout de ses baguettes ; puis écran de fin | kit + core `endScene` |

**Promotion à surveiller** : rien pour l'instant. La pluie de code et les katakana restent dans l'épisode.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « CODE DE MATRIX : / DES SUSHIS ? » seul, aucun HUD | bannière |
| 02 | PRESS START, carte de niveau « MONDE 3 · CINÉMA » ; le HUD entre | plein écran · bannière |
| 04 | **quiz A/B « SCANNER / REDESSINER »**, seul pop-up de la vidéo | bannière |
| 05 | réponse du quiz sur « redessine » | bannière |
| 10 | écran de fin : NIVEAU TERMINÉ, SKIN DÉBLOQUÉ « Copiste de la Matrice », logo | plein écran |

## 6. Son

- Musique du monde Cinéma, rien du film.
- SFX existants : `start`, `select` (quiz), `pop` (chiffre retourné, livre fermé).
- À ajouter si besoin : coup de pinceau, chute de livres.

## 7. Image 0 (vignette)

[cine-07-code-matrix_f0.png](../../out/cine-07-code-matrix/cine-07-code-matrix_f0.png) :
- dans la bannière : « CODE DE MATRIX : / DES SUSHIS ? » ;
- au centre, un livre de cuisine japonais ouvert : trois maki sur la page de gauche, la recette en colonnes à droite, sous l'en-tête « スシ » (sushi) ;
- des caractères quittent la page, grossissent et rejoignent la pluie de code.

Test du pouce : le titre, les maki et le vert qui tombe disent « Matrix + sushis » sans le son.

## 8. Références visuelles

Vérifiées avant de dessiner (règle du 2026-12-16) : photos réelles, jamais de fan art.

| Objet | Référence | Ce qui doit se reconnaître |
|---|---|---|
| Code du film (plan, pour le style, rien n'en est copié) | [befores & afters](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/) | fond presque noir, colonnes fines et serrées, vert sourd, têtes presque blanches |
| Maki | [Makizushi.jpg](https://commons.wikimedia.org/wiki/File:Makizushi.jpg) | cylindre de nori noir, couronne de riz, garniture au centre |
| Livre et magazine de cuisine japonais | [Tohu100.jpg](https://commons.wikimedia.org/wiki/File:Tohu100.jpg), [Eiyo-to-Ryori-1.jpg](https://commons.wikimedia.org/wiki/File:Eiyo-to-Ryori-1.jpg) | papier crème, colonnes verticales, en-tête encadré ou souligné |
| Mise en page verticale | [Heibon pp.10-11](https://commons.wikimedia.org/wiki/File:Heibon-pp.10-11.jpg) | lecture de haut en bas, de droite à gauche |
| Katakana | [tableau des cinquante sons](https://commons.wikimedia.org/wiki/File:Hiragana-Katakana-Gojuuon.jpg) | traits droits et simples |
| Abécédaire d'enfant | [Syougaku11.jpg](https://commons.wikimedia.org/wiki/File:Syougaku11.jpg) | grille de cases, un caractère par case |
| Moniteur cathodique | [Applecolor RGB Monitor](https://commons.wikimedia.org/wiki/File:Applecolor_RGB_Monitor.jpg) | boîtier beige profond, ouïes sur le côté, cadre épais (sans logo) |
| Scanner à plat | [Epson V850 ouvert](https://commons.wikimedia.org/wiki/File:Epson_V850_scanner_open_20230920.jpg) | caisse basse, vitre, capot relevé |
| Toque | [Le Chef de l'Hôtel Chatham, W. Orpen](https://commons.wikimedia.org/wiki/File:William_Orpen_Le_Chef_de_l%27H%C3%B4tel_Chatham,_Paris.jpg) | haute, à plis, bandeau sur le front |
| Pinceau | [pinceau de calligraphie](https://commons.wikimedia.org/wiki/File:CMOC_Treasures_of_Ancient_China_exhibit_-_calligraphy_brush_with_dragon_design.jpg) | long manche, touffe en pointe |
| Spectateurs vus de dos (têtes devant l'écran, oreilles, liseré de lumière) | [Sailors watch the Christmas film « Elf », Wikimedia Commons](https://commons.wikimedia.org/wiki/File:061217-N-0336C-052_Sailors_watch_the_Christmas_film_%22Elf%22.jpg) |
