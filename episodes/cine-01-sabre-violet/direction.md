# Direction visuelle : cine-01 Le sabre violet

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Premier épisode du monde : il pose le kit Cinéma (palette, décors, PNJ types), codé d'abord dans l'épisode (règle de promotion).

## 1. Principes

- **Coulisses = plateau sombre + cône de projecteur chaud** (fiche du monde). Le « film dans le film » (l'arène) est plus coloré que l'atelier.
- **Droits** : aucun logo, aucune musique, aucun vrai son de sabre. On évoque par des **types** : « l'acteur » (robe beige, crâne rasé), « le réalisateur » (chemise à carreaux, barbe grise, fauteuil de réalisateur), « le maître vert » (petite silhouette verte, oreilles pointues, jamais détaillée).
- **La couleur raconte** : bleu et vert = la règle ; rouge = les méchants ; **violet = la seule exception à l'écran**. Le violet n'apparaît qu'en pointillés (« imaginé ») jusqu'au beat 09, puis en lame pleine.
- L'orange accent reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés.

## 2. Palette

**Monde Cinéma** (`engine/themes/cinema/palette.ts`, complétée d'après la fiche) : plateau `stage1–3`, velours `velvetRed`/`velvetDark`, contreplaqué `ply1`/`ply2`, métal `metal1`/`metal2`, projecteur `spot1`/`spot2`, écrans `chromaGreen`/`chromaBlue`, noir et blanc `bw1–3`.

**Épisode** (`video/scenes/palette.ts`, 4 couleurs maximum pour le film évoqué) : `saberBlue`, `saberGreen`, `saberViolet`, `saberVioletDeep`. Le cœur d'une lame est toujours `spot1` ; le rouge reprend `roofRed`.

## 3. Uto : skin « Accessoiriste de la galaxie »

- tablier de cuir (`wood1`/`wood2`), pantalon sombre (`stage3`) ;
- casquette sombre avec **lunettes de protection relevées** (bandeau `metal1`) ;
- **écharpe orange** au cou, sous le tablier ;
- geste signature (beat 11) : il baisse ses lunettes, grave, puis **souffle sur la gravure** et lève la poignée vers la lampe.

Dans l'atelier, Uto et l'acteur sont dessinés **au double** (plans héros, comme le prévoit le rig). Dans l'arène, les Jedi sont des mini-silhouettes.

## 4. Liste des scènes

Kit Géo : rien de réutilisable. Core : `endScene`, le rig d'Uto, les PNJ, `vignette`, `specks`.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **L'atelier d'accessoires** | 01, 02, 08, 11 | mur sombre, panneau à outils, 2 râteliers de sabres bleus et verts allumés, établi, lampe suspendue et son cône, plancher. Variantes : Uto et l'acteur (01), plan large sur les râteliers (02), Uto qui note (08), gros plan de la gravure, lunettes baissées, étincelles (11) | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **Le plateau, fond bleu** | 03, 06 | écran bleu (`chromaBlue`), projecteurs sur pied, rails de travelling, caméra, perche ; l'acteur en garde (03) ; le réalisateur dans son fauteuil, de profil (06) | **nouvelle**, épisode → candidate au kit Cinéma |
| S3 | **L'arène, vue de haut** | 04, 10 | arène ocre au crépuscule (`ply1`/`ply2`, `dusk1–3`), une marée de ~60 mini-Jedi avec des lames bleues et vertes qui s'agitent ; curseur de jeu qui cherche (04), puis se pose sur l'unique lame violette (10) | **nouvelle**, épisode |
| S4 | **Le nuancier** | 05 | 4 cases de couleur façon menu de jeu : bleu, vert, rouge, puis une 4ᵉ vide qui se remplit de violet | **nouvelle**, épisode |
| S5 | **Le classement** | 07 | tableau des meilleurs scores « MAÎTRES JEDI » : 1. le maître vert (mini-silhouette), 2. l'acteur | **nouvelle**, épisode |
| S6 | **Le coffre** | 09 | coffre de jeu sur l'établi qui s'ouvre, lame violette qui s'allume en plein ; autour, 3 petits écrans d'ordinateur rétro qui clignotent (Internet qui s'enflamme) | **nouvelle**, épisode |
| S7 | **Le bouton gravé** | 12 | gros plan sur la poignée (pixel ×4) : « BMF » sur le bouton, cadre doré d'objet légendaire ; un portefeuille apparaît à côté avec les mêmes trois lettres | **nouvelle**, épisode |
| S8 | **Le plateau télé** | 13 | décor de talk-show rétro (bureau, micro, rideau `velvetRed`, skyline peinte), l'acteur qui rit dans le fauteuil des invités | **nouvelle**, épisode |
| S9 | Écran de fin | 14 | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ, crédits, CONTINUE ? | **core** (`endScene`) |

**Fiche RPG (03)** et **curseur de recherche (04, 10)** : dessinés dans la scène, pas en composant d'UI (un seul usage pour l'instant).

**Promotion à surveiller** : l'atelier, le plateau fond bleu et les PNJ types (acteur, réalisateur) sont des candidats au kit Cinéma dès le 2ᵉ épisode du monde. La lame de sabre reste dans l'épisode : elle est propre au film.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | PRESS START (0,3 s) · mot-clé « UN SABRE VIOLET ? » | plein écran · bannière |
| 02 | carte de niveau « MONDE 3 · CINÉMA · Le sabre violet », puis checkpoint « TOURNAGE 2000 » | bannière |
| 03 | fiche RPG « MAÎTRE JEDI » dans la scène | action |
| 04 | mot-clé « OÙ ES-TU ? » | bannière |
| 05 | ⏳ FAIT DÉBLOQUÉ « UNE COULEUR INÉDITE » | bannière |
| 06 | checkpoint « LA DEMANDE » ; croix sur la case violette (dans la scène) | bannière |
| 07 | mot-clé « N°2 » | bannière |
| 08 | bulle « Tu auras peut-être du violet… » au-dessus du réalisateur (bulle du core) | action |
| 09 | checkpoint « REPRISES » · ⏳ FAIT DÉBLOQUÉ « SABRE VIOLET OBTENU » | bannière |
| 10 | mot-clé « ME VOILÀ ! » | bannière |
| 11 | checkpoint « LE CADEAU » | bannière |
| 12 | ⏳ FAIT DÉBLOQUÉ « B.M.F. » ; bip de jeu sur « …ther » | bannière |
| 13 | choix « OUI / NON » (« Il l'avait réclamé ? », réponse au mot « Non »), puis ⏳ FAIT DÉBLOQUÉ « UN CADEAU SURPRISE » et checkpoint « 2022 » ; bulle de la citation | bannière · action |
| 14 | écran de fin : NIVEAU TERMINÉ, ⏳ 4/4, SKIN DÉBLOQUÉ « Accessoiriste de la galaxie », crédits, CONTINUE ? | plein écran |

HUD : « SABRE VIOLET », compteur ⏳ 0/4.

## 6. Ce que l'épisode ajoute au moteur

- **Icône du monde Cinéma** : aujourd'hui un rond rouge (stub). On la remplace par un **clap** 8×8 (fiche du monde) dans `engine/themes/cinema/theme.ts`.
- **SFX « bip »** (censure, beat 12) : absent de la liste fermée (start, fact, checkpoint, pop, select, ship). Proposition : réutiliser `select` en version aiguë, sans toucher au core. Si le bip sert à d'autres épisodes, on ajoutera un vrai nom de SFX dans le core.
- **Musique** : `theme-cinema.wav` n'existe pas ; le moteur prend une autre piste en attendant. À fournir plus tard (chiptune « orchestrale », fiche du monde).
- **Transition signature** du monde (clap ou iris) : pas dans cet épisode, le fondu pixel du core suffit. À décider pour le kit.

## 7. Son

- Ambiance : bourdonnement de lampe (atelier), rumeur de plateau.
- Allumage de sabre : bruit **chiptune original** (pas le vrai son) ; à défaut de SFX dédié, `pop`.
- Beat 12 : bip sur la fin de « Bad Mother… ».

## 8. Still clé de l'accroche

`out/cine-01-sabre-violet/cine-01-sabre-violet_f45.png` (code provisoire : timeline estimée et voix muette, remplacées à l'étape 6).
