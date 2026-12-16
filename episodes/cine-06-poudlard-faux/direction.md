# Direction visuelle : cine-06 Tout est faux à Poudlard

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Sixième épisode du monde : on réutilise le kit Cinéma (`drawBig`, Uto au zoom 2) et le core (écran de fin, rig d'Uto, `vignette`, `ambient`, `specks`).

## 1. Principes

- **Le mode Easter egg se joue en inventaire.** Chaque faux est un objet « magique » montré en grand. Sur le mot qui le démasque, Uto colle son **étiquette FAUX** et l'objet rejoint une **barre d'inventaire** en haut de la zone d'action.
- **Deux lumières.**
  - **Le « magique »** : pénombre chaude, bougies, halo doré (bibliothèque, Grande Salle, cachots, lac).
  - **Le « vrai »** : la lumière froide et plate de l'atelier et du hangar du studio, sous les néons.
  - La chute fait passer de l'une à l'autre : le château de nuit devient une maquette sous les projecteurs de travail.
- **Une seule cible par plan** : l'objet du faux quand Uto n'est pas là (image 0, sablier, bougies), puis Uto dès qu'il entre pour coller l'étiquette.
- **Droits** :
  - aucun personnage, acteur, blason de maison, police de titre ni plan des films ;
  - la saga se reconnaît par **ses objets** (demande de l'utilisateur, 2026-12-16), dessinés de façon générique : bougies flottantes, chouette blanche, lunettes rondes, baguette, et le titre écrit dans le texte d'accroche ;
  - le château est un **château gothique générique** sur une falaise, pas la silhouette de Poudlard ;
  - la main palmée est une main générique, sans visage ;
  - pas de cicatrice en éclair, pas de train rouge, pas de logo.
- **Orange** : il reste réservé à l'écharpe d'Uto, au sablier du HUD et aux mots-clés. Les flammes sont en `spot1`/`spot2`, les « rubis » en `roofRed`/`redShade`.

## 2. Palette

**Monde Cinéma** : inchangée.

**Épisode** (`video/scenes/palette.ts`, 4 couleurs, préfixe `pf` parce que le registre est commun à tous les épisodes) :
- `pfLeather1`, `pfLeather2` : le cuir des reliures et le tablier d'Uto ;
- `pfPage`, `pfPageShade` : le papier d'annuaire.

Le reste vient de la base et du monde :

| Élément | Couleurs |
|---|---|
| Bibliothèque, bureau | `wood1`–`wood3`, dorures `blond`, dos `velvetDark`, `navy`, `g4` |
| Rubis, perles de verre | `roofRed`, `redShade`, reflets `snow` |
| Verre des bocaux et du sablier | `sky1`/`sky3` en transparence (`aRect`) |
| Flammes, halo | `spot1`, `spot2` |
| Eau du lac | `nightB`, `nightC`, `navy`, bulles `sky2` |
| Pierre du château | `slate`, `r4`, `rockFar` ; fenêtres `spot2` |
| Hangar, atelier | `stage1`–`stage3`, `metal1`/`metal2` |

## 3. Uto : skin « Faussaire de Poudlard »

- Il porte un tablier de cuir (`pfLeather1`/`pfLeather2`) sur des vêtements sombres, avec des cheveux bruns et sans chapeau. La tenue est déclarée par `registerOutfit('pfFaker')` (codé).
- Accessoires dessinés par les scènes : un **pistolet à colle** à la main, un **crayon** derrière l'oreille et des **lunettes de protection** relevées sur le front.
- **Écharpe orange** nouée au cou, sous le tablier : elle brille à chaque FAIT DÉBLOQUÉ.
- Geste signature : il **colle l'étiquette FAUX**, une étiquette crème bordée de rouge, en 3 images (bras levé, plaqué, petit rebond de l'étiquette).

## 4. Liste des scènes

Réutilisé :
- kit Cinéma : `drawBig` (Uto au zoom 2) ;
- core : `endScene`, rig d'Uto, `vignette`, `ambient`, `specks`.

Aucun décor du kit ne convient (salle de cinéma, plateau sur fond bleu ou vert) : on n'est ni dans une salle ni devant un écran d'incrustation.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **L'annuaire ouvert** | 01 | Une bibliothèque de livres anciens dans la pénombre. Sur le bureau, un livre relié en cuir, ouvert. Ses pages portent des colonnes « nom ……… numéro » sous un combiné de téléphone. Un halo chaud et de la poussière dans la lumière | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **L'atelier** | 02 | Un établi sous un néon, une pile d'annuaires blancs et un grimoire de cuir debout. Uto (zoom 2), pistolet à colle en main. Sur « annuaires », la couverture s'ouvre sur un annuaire blanc au combiné, et l'étiquette FAUX s'y colle ; sur « relie », la couverture se referme (scintillement) et le livre entre dans la 1ʳᵉ case de l'inventaire | **nouvelle**, épisode |
| S3 | **Le sablier** | 03, 04 | Beat 03 : un grand sablier en laiton, rempli de pierres rouges qui scintillent (générique, sans blason), sur fond de pierre et de bougies floues. Beat 04 : zoom sur le verre, où les « rubis » deviennent des perles percées d'un trou. Uto entre et colle FAUX | **nouvelle**, épisode |
| S4 | **Les bougies flottantes** | 05 | Un plafond étoilé avec sept bougies qui flottent au-dessus d'une longue table. Sur « fils », les fils qui les tiennent apparaissent ; juste avant « jusqu'à », le feu remonte un fil, le fil casse et la bougie tombe sur la table (petit éclat). Pas d'Uto : la bougie reste la seule cible | **nouvelle**, épisode |
| S5 | **Les bocaux** | 06 | Une étagère de cachot chargée de bocaux en verre (formes variées, contenus troubles). Uto en ouvre un et en sort un os, avec une étiquette de boucherie à rayures | **nouvelle**, épisode |
| S6 | **Le lac** | 07 | Sous l'eau, une main générique aux doigts palmés, avec des bulles. Sur « collants », la case se retourne : une paire de collants posée sur l'établi, et Uto colle FAUX | **nouvelle**, épisode |
| S7 | **Le château, puis la maquette** | 08, 09 | Beat 08 : un château gothique générique sur une falaise, de nuit, avec des centaines de fenêtres allumées, et la caméra qui commence à reculer. Beat 09 : le recul continue. La falaise repose sur des tréteaux, dans un hangar sous des projecteurs de travail. Uto, sur un **escabeau**, colle FAUX au sommet de la plus haute tour : la vraie échelle, une personne à côté de la maquette. Étiquettes : 1/24 · 15 M · 2 500 LUMIÈRES | **nouvelle**, épisode |
| S8 | Écran de fin | 10 | Inventaire complet (6 cases FAUX), NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Faussaire de Poudlard », logo | core `endScene` |

**Barre d'inventaire** (option à valider) :
- 6 cases en haut de la zone d'action (y ≈ 74–88, sous la bannière), dessinées par les scènes : annuaire, perles, bougie, os, collants, château ;
- une case se remplit, avec un petit pop, quand Uto colle FAUX ;
- elle ne double pas le HUD : le HUD compte les faits débloqués (5), l'inventaire montre les objets (6, annuaire compris) ;
- si elle encombre l'image, on la remplace par la seule étiquette FAUX.

**Promotion à surveiller** : l'étiquette FAUX et la barre d'inventaire pourraient servir à d'autres « Tout est faux » (série possible, voir le brief). Le château gothique et le sablier pourraient servir à cine-05, l'autre épisode Harry Potter, en cours : si c'est le cas, ils montent dans le thème Cinéma.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « HARRY POTTER : / « TOUT EST FAUX » » seul, aucun HUD | bannière |
| 02 | PRESS START (0,3 s), carte de niveau « MONDE 3 · CINÉMA · Tout est faux à Poudlard » ; le HUD entre (⏳ 0/5) | plein écran · bannière |
| 03 | checkpoint « GRANDE SALLE », choix « PLASTIQUE / VERRE » (réponse révélée au beat 04 sur « verre ») | bannière |
| 04 | aucun pop de plus : la réponse du choix compte comme fait (perles) | — |
| 05 | ⏳ FAIT DÉBLOQUÉ « SUR DES FILS » (sur « fils » : la chute vient trop tard dans le beat pour y caler le pop et son vol vers le HUD) | bannière |
| 06 | checkpoint « CACHOTS », ⏳ FAIT DÉBLOQUÉ « OS DE BOUCHER » | bannière |
| 07 | checkpoint « LE LAC », ⏳ FAIT DÉBLOQUÉ « DES COLLANTS » | bannière |
| 08 | checkpoint « LE CHÂTEAU » | bannière |
| 09 | ⏳ FAIT DÉBLOQUÉ « UNE MAQUETTE » | bannière |
| 10 | écran de fin | plein écran |

4 FAIT DÉBLOQUÉ, 1 choix A/B et 4 checkpoints. Le compteur affiche ⏳ 5 (le choix compte comme un fait, comme dans cine-03 et cine-04). Le script prévoyait aussi un pop au beat 04 : il est retiré pour ne pas compter les perles deux fois.

## 6. Son

- Musique du monde Cinéma, rien des films.
- SFX existants : `start`, `checkpoint`, `fact`, `select` (choix), `pop` (case d'inventaire, étiquette FAUX).
- À ajouter si besoin : feuilles qu'on tourne (S1), fil qui grésille et bougie qui tombe (S4).

## 7. Image 0 (vignette)

[cine-06-poudlard-faux_f0.png](../../out/cine-06-poudlard-faux/cine-06-poudlard-faux_f0.png) :
- en grand dans la bannière : « HARRY POTTER : / « TOUT EST FAUX » », mot pour mot le début de la voix ;
- au centre, un gros livre relié en cuir, ouvert, avec un signet rouge : ses pages sont des colonnes de noms et de numéros sous un combiné de téléphone à l'ancienne ;
- autour, ce qui dit la saga sans personnage : des **bougies flottantes** dans la pénombre, une **chouette blanche** perchée sur le coin du livre, des **lunettes rondes** et une **baguette** posées sur le bureau (dessinées au double de la grille pour se lire sur la vignette) ;
- derrière, une bibliothèque de livres anciens.

Test du pouce :
- le titre et les objets disent « Harry Potter » en une seconde, sans son ;
- l'écart grimoire / annuaire se lit sans le son, et la voix le confirme dans les 4 premières secondes.

Le still est produit avec un `video/index.ts` **provisoire** (voix muette `voix/_tmp.wav`, minutage fictif `_tmp_timeline.json`), remplacé à l'étape 6.

## 8. Références visuelles

Vérifiées avant de dessiner (règle du 2026-12-16), photos du Warner Bros. Studio Tour London sur Wikimedia Commons, jamais de fan art :
- **Bureau de Dumbledore** : [Dumbledore's Office (46445782005).jpg](https://commons.wikimedia.org/wiki/File:Dumbledore%27s_Office_(46445782005).jpg) : rayonnages de vieux livres reliés, dos bruns et beiges → S1 ;
- **Maquette du château** : [Hogwarts Castle Model (40395351793).jpg](https://commons.wikimedia.org/wiki/File:Hogwarts_Castle_Model_(40395351793).jpg), [Hogwarts Castle model, geograph 3264619](https://commons.wikimedia.org/wiki/File:Hogwarts_Castle_model_-_geograph.org.uk_-_3264619.jpg) : flèches coniques fines, tours hautes, éperon rocheux, viaduc à arches, fenêtres allumées, salle noire et projecteurs → S7 (château gothique générique : flèches en rang, pas la silhouette de Poudlard) ;
- **Grande Salle** : [Great Hall (46637544234).jpg](https://commons.wikimedia.org/wiki/File:Great_Hall_(46637544234).jpg), [Hogwart's Great Hall 04](https://commons.wikimedia.org/wiki/File:Hogwart%E2%80%98s_Great_Hall,_Warner_Bros_Harry_Potter_Studio,_London_04.jpg) : murs de pierre, longues tables, plats dorés → S3, S4 (sablier générique en laiton, sans blason) ;
- **Classe de potions** : [Potions Classroom (40395286203).jpg](https://commons.wikimedia.org/wiki/File:Potions_Classroom_(40395286203).jpg), [Potions Classroom (47307949392).jpg](https://commons.wikimedia.org/wiki/File:Potions_Classroom_(47307949392).jpg) : hauts bocaux cylindriques, bouchons de verre en pointe, étiquettes crème, étagères sombres → S5.
