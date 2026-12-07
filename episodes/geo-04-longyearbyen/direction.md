# Direction visuelle : geo-04 Longyearbyen

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Géographie](../../docs/da/theme-geographie.md).
> Premier épisode **polaire** du monde Géo : on réutilise le kit (carte du monde), et les décors arctiques sont codés dans l'épisode (règle de promotion).

## 1. Principes

- **La lumière raconte l'âge** : nuit polaire bleu nuit avec aurore verte (naissance, 8 ans, accroche), soleil de minuit doré (16 et 25 ans), pénombre bleutée (vieillesse et fin). Pas de coucher de soleil final : la fin de vie se passe dans le bleu.
- **Le rouge = le malus.** Chaque modificateur arrive en rouge (`roofRed`). L'orange reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés ; le vert sapin de la parka sert à détacher Uto du décor bleu.
- **Le jeu parle.** Les écrans système (menu de difficulté, malus, GAME OVER qui bugue) portent l'humour ; les décors restent sobres et justes.
- **Respect** : jamais de corps. Cercueils fermés, croix blanches, coupe du sol stylisée. Les tombes de 1918 sont montrées de loin, sans gag.
- **Clichés évités** : ni igloo, ni Inuits (pas de population autochtone au Svalbard), ni squelette qui sort de terre.

## 2. Palette

**Bloc polaire de l'épisode** (`video/scenes/palette.ts`, 4 couleurs, à la place du bloc végétation) : `polarIce` (neige au clair de lune), `polarIceDeep` (son ombre), `aurora1`, `aurora2`.
Le reste vient de la base : nuit `nightA–C`, neige `snow`/`snow2`, soleil de minuit `sun`/`dusk1–2`, maisons `roofRed`, `oilskin`, `roofGreen`, `roofBlue`, `wall`.
**Promotion à prévoir** : geo-05 (Oïmiakon), en cours en parallèle, a déjà son bloc « grand froid » (`frost1–3`, `iceFog`, `larch1–2`), et `frost3` est presque identique à `polarIce`.
Deux épisodes du même monde : la règle de promotion demande de monter un bloc froid commun dans `engine/themes/geographie/palette.ts`.
Je ne touche pas à geo-05 maintenant (travail en cours ailleurs). Je propose de faire la fusion à l'étape 6, une fois geo-05 commité : `frost*` + `aurora1–2` dans le thème, et geo-04 réutilise `frost3` à la place de `polarIce`.

## 3. Uto : skin « Habitant du Grand Nord »

- parka **vert sapin** (`roofGreen`/`g3`), pantalon de neige sombre (`r2`), grosses bottes (`r3`) ;
- **bonnet de laine blanc** à revers vert, gardé à tous les âges (`hatAlways`) ;
- **écharpe orange** par-dessus le col de la parka ;
- pas d'arme ; sa motoneige apparaît à 16 ans ;
- geste signature : il **souffle dans ses moufles** (petit nuage de buée), puis démarre la motoneige ;
- peau 1 ; la mère : parka rouge, bonnet bleu.

## 4. Liste des scènes

Kit Géo réutilisé : `mapScene` (zoom de la carte du monde). Core : `endScene`, le rig d'Uto et les PNJ, `ridge`, `specks`, `vignette`.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **Menu de difficulté** | 01 | panneau de jeu « CHOISIS TA DIFFICULTÉ » devant la rue assombrie ; le curseur descend FACILE → NORMAL → DIFFICILE → EXTRÊME, qui s'allume en rouge avec deux têtes de mort | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **Carte du monde → Svalbard** | 02 | zoom depuis l'Europe vers l'archipel tout en haut ; trait pointillé jusqu'au pôle, étiquette « PÔLE NORD : 1 300 km » | **kit Géo** (`mapScene`) ; ⚠️ à vérifier : la carte doit afficher proprement 78° N |
| S3 | **L'avion** | 03, 14 | petit avion à hélices au-dessus de la mer arctique ; 03 : il part vers le sud puis revient, la mère descend avec Uto bébé (`holdBaby`) ; 14 : le même avion décolle dans la pénombre bleue | **nouvelle** ; l'avion de geo-03 (piste de Funafuti) devient un 2ᵉ usage dans le monde Géo → **promotion de l'avion dans le kit Géo** à l'étape 6 |
| S4 | **La rue principale** | 04, 05, 06 | maisons colorées sur pilotis, montagnes enneigées, neige ; 04 : nuit polaire, aurore, horloge qui défile sans que le soleil monte ; 05-06 : Uto enfant devant sa maison, un chien et un chat de chaque côté, le chat barré | **nouvelle**, épisode (✅ décor codé : `town.ts`) |
| S5 | **La sortie de la ville** | 07 | soleil de minuit ; panneau triangulaire « ours polaire », Uto ado sur sa motoneige, silhouette d'ours au loin | **nouvelle**, épisode |
| S6 | **Coupe de la maison** | 08 | soleil de minuit doré ; la maison d'Uto sur ses pilotis, et sous la neige une couche « PERGÉLISOL » bleu glacier, vue en coupe façon jeu de plateforme | **nouvelle**, épisode (partage le dessin du pergélisol avec S9) |
| S7 | **Maison de retraite introuvable** | 09 | pénombre bleue ; Uto vieux, voûté, devant un terrain vide avec un panneau « MAISON DE RETRAITE ? » et un point d'interrogation qui clignote | **nouvelle**, épisode |
| S8 | **GAME OVER qui bugue** | 10 | écran noir, « GAME OVER » qui s'écrit lettre par lettre, se fige, pixels qui sautent, puis « INDISPONIBLE » | **nouvelle**, épisode (surtout de l'overlay) |
| S9 | **Le sol en coupe** | 11 | coupe façon jeu de plateforme : neige, couche active, puis blocs « PERGÉLISOL » incassables ; un cercueil fermé bloqué au-dessus | **nouvelle**, épisode |
| S10 | **Le cimetière** | 12, 13 | pente enneigée, croix blanches en rangs, vieille installation minière derrière ; 12 : « 1950 » et une petite urne à part ; 13 : tente de chercheurs, pelles, fiole qui scintille, « 1918 → 1998 » | **nouvelle**, épisode |
| S11 | Écran de fin | 15 | NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ, logo | **core** (`endScene`) |

## 5. Les malus : nouvel élément d'interface

Le brief prévoyait une liste de malus dans un coin du HUD. Elle encombrerait le HUD, qui est commun à tout le moteur. Je propose une version plus lisible :

- **La barre de malus** : 7 cases alignées tout en haut de la zone d'action (comme des cœurs de vie). Chaque malus remplit sa case d'une icône rouge barrée : bébé, soleil, chat, ours, flocon (sol gelé), maison, tête de mort (GAME OVER). La barre reste visible du beat 03 au beat 13 : c'est le fil secondaire.
- **Le ruban** : au moment où une case se remplit, un ruban rouge « MALUS · MATERNITÉ DÉSACTIVÉE » apparaît 1,5 s sous la barre, puis disparaît.
- **Ordre dans un beat chargé** (03, 04, 06) : checkpoint d'âge au début (bannière), puis ruban de malus (zone d'action), puis ⏳ FAIT DÉBLOQUÉ (bannière). Les deux éléments de la bannière ne se chevauchent jamais.
- **Code** : dessiné par les scènes de l'épisode (overlay), sans toucher au HUD du core. S'il sert à un autre monde, il montera dans `core` comme type d'UI.

## 6. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | PRESS START (0,3 s) · menu de difficulté (scène) · mot-clé « DIFFICULTÉ EXTRÊME » | plein écran · action · bannière |
| 02 | carte de niveau « MONDE 1 · GÉOGRAPHIE · Longyearbyen » ; étiquette « PÔLE NORD : 1 300 km » | bannière · action |
| 03 | checkpoint « NAISSANCE » · malus 1 MATERNITÉ : DÉSACTIVÉE · ⏳ FAIT DÉBLOQUÉ « NÉ AILLEURS » | bannière · action |
| 04 | checkpoint « 8 ANS » · malus 2 SOLEIL : DÉSACTIVÉ (≈ 110 J) · ⏳ FAIT DÉBLOQUÉ « NUIT POLAIRE » | bannière · action |
| 05 | choix « LE CHIEN / LE CHAT » (réponse au beat 06, mot « chat ») | bannière |
| 06 | malus 3 CHATS : INTERDITS · ⏳ FAIT DÉBLOQUÉ « PAS DE CHAT » | action · bannière |
| 07 | checkpoint « 16 ANS » · malus 4 OURS : ACTIVÉS HORS DE LA VILLE | bannière · action |
| 08 | checkpoint « 25 ANS » · malus 5 SOL : GELÉ EN PERMANENCE | bannière · action |
| 09 | checkpoint « VIEUX » · malus 6 MAISON DE RETRAITE : INTROUVABLE | bannière · action |
| 10 | malus 7 GAME OVER : INDISPONIBLE (la scène entière est l'écran de jeu) | plein écran |
| 11 | ⏳ FAIT DÉBLOQUÉ « CE N'EST PAS UNE LOI » | bannière |
| 12 | mot-clé « 1950 » | bannière |
| 13 | ⏳ FAIT DÉBLOQUÉ « LES TOMBES DE 1918 » | bannière |
| 14 | aucun pop : on laisse respirer | — |
| 15 | écran de fin : NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Habitant du Grand Nord », logo | plein écran |

HUD : « LONGYEARBYEN », compteur ⏳ 0/5.

## 7. Son

- Ambiance : vent arctique léger, crissement de neige, motoneige au beat 07.
- Menu (01) : `select` à chaque ligne, `pop` sur EXTRÊME.
- Malus : il n'existe pas de SFX « malus ». Je propose `bleep` (le bip de censure de cine-01) en attendant. S'il sert à un autre monde, on ajoutera un vrai nom de SFX dans le core.
- Avion (03, 14) : `ship`, comme l'avion de geo-03.
- GAME OVER (10) : le jingle se coupe net (silence, puis `bleep`).

## 8. Still clé de l'accroche

`out/geo-04-longyearbyen/geo-04-longyearbyen_f110.png` (EXTRÊME choisi) et `_f55.png` (le curseur sur DIFFICILE).
Code provisoire : timeline estimée et voix muette, remplacées à l'étape 6.
