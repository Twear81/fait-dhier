# Direction visuelle : cine-05 Les deux Hagrid de Harry Potter

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Cinquième épisode du monde : on réutilise le kit Cinéma (salle, plateau, personnages au zoom 2, PNJ « le réalisateur ») et le core (écran de fin, rig d'Uto).

## 1. Principes

- **Deux lumières.**
  - **La cabane** (beats 01, 03, 04) : nuit bleue dehors, lueur d'âtre chaude dedans (`spot1`, `spot2`, `dusk1`, `dusk2`), tramée.
  - **Les coulisses** (beats 02, 05 à 08) : plateau sombre découpé par le cône du projecteur, comme le reste du monde.
- **L'échelle est le sujet.** Chaque plan compare deux tailles : la porte et la silhouette, la toise, les deux cabanes, la caméra et les enfants au loin, le manteau et Uto.
- **Une seule cible par plan** : la silhouette à l'image 0, puis Uto dès qu'il est à l'écran. Aux beats 04 et 05, la cible est le décor comparé (les deux cabanes, le schéma).
- **Hagrid est évoqué, jamais un portrait.** D'après les photos de référence (retour de l'utilisateur, 2026-12-16) : énorme crinière grise et brune qui retombe sur les épaules, barbe brune très fournie jusqu'au ventre, long manteau brun avec des fourrures pâles au col, silhouette ronde et massive, grosses mains. Du visage, seulement une bande de peau (deux yeux en points, un nez) entre crinière et barbe : aucun trait de l'acteur. Ni parapluie rose, ni détail repris plan pour plan.
- **La fausse tête** reprend la crinière et la barbe de S1, sur un support, câbles derrière, deux yeux qui clignent ; jamais de visage détaillé.
- **Personnes réelles** : Coltrane et Bayfield ne sont pas dessinés. L'acteur du beat 02 est une silhouette de dos ; Uto tient le rôle de la doublure.
- **Droits** : pas de château, pas de lettre au sceau, pas de lunettes rondes ni d'éclair, aucune typographie ni musique du film.
- L'orange reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés.

## 2. Palette

**Monde Cinéma** : inchangée. **Épisode** : aucune couleur ajoutée pour l'instant.

| Élément | Couleurs |
|---|---|
| Nuit, ciel | `nightA`–`nightC`, `sky3` (étoiles) |
| Mur de moellons | `r1`, `r4`, `r5`, `rockFar` sur joints `r2`, refroidi par `nightB` en transparence |
| Toit conique d'ardoises | `slate`, `nightC`, `navy`, joints `nightB` ; flèche `metal2` |
| Porte, linteau, bardeaux | `wood1`–`wood3` |
| Lueur de l'âtre | `spot1`, `spot2`, `dusk1`, `dusk2` |
| Le géant | crinière `r4`/`r5`/`wood3`, barbe `wood2`/`wood1`/`wood3`, manteau `wood3`/`wood2`/`r2`, fourrures `r4`/`r5`/`snow2`, peau `skin1`–`skin3`, yeux `ink` |
| Tuyaux d'eau froide | `chromaBlue`, `sky3` |

## 3. Uto : skin « Le géant de l'ombre »

- Doublure de taille (`registerOutfit('sizeDouble')`, codé) : manteau brun (`wood2`/`wood3`), pantalon sombre, cheveux bruns courts, sans chapeau.
- Accessoires dessinés par les scènes : le **manteau trop grand** (épaulettes rembourrées qui dépassent du rig), les **tuyaux bleus** aux poignets, la **fausse tête barbue** sous le bras ou sur son support.
- **Écharpe orange** nouée au cou, qui dépasse du col du manteau ; elle brille à chaque FAIT DÉBLOQUÉ.
- Geste signature : **se baisser pour passer sous un linteau**, puis soulever la fausse tête et la poser sur ses épaules (vu de dos).

## 4. Liste des scènes

Réutilisé :
- kit Cinéma : `drawStage` (plateau, projecteurs, caméra), `drawBig` (Uto et PNJ au zoom 2), `drawCinemaHall` + `HALL_SCREEN` (salle de la chute) ;
- core : `endScene`, rig d'Uto, `vignette`.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **La porte** | 01 | Cabane ronde en moellons gris de nuit, haut toit conique d'ardoises avec flèche, cheminée de pierre à droite, porte en planches ouverte, cadre en bois, lueur d'âtre. Le géant remplit l'embrasure : la crinière s'écrase sous le linteau, les mains dépassent des montants ; respiration lente, clignement des yeux, âtre qui vacille. Au sol, la lumière sort de la porte avec son ombre (fixe, sous les sous-titres) | **nouvelle**, épisode (✅ codée) |
| S2 | **La toise** | 02 | Plateau du kit. Uto (zoom 2, skin du jour) contre une toise graduée ; à côté, une silhouette plus petite de dos (« l'acteur »). Étiquettes `1,85 m` et `2,08 m` qui tombent l'une après l'autre | kit + toise **nouvelle** |
| S3 | **La cabane de nuit** | 03 | Le décor de S1 en plan large : toute la cabane, toit, cheminée qui fume, porte fermée, fenêtre allumée ; le choix A/B s'affiche dessus | **nouvelle**, réutilise `set.ts` |
| S4 | **Les deux cabanes** | 04 | Écran partagé, même intérieur à deux échelles. Gauche : la grande silhouette touche le plafond, tasse minuscule dans la main. Droite : trois petites silhouettes d'enfants de dos devant une table et une tasse énormes. Étiquettes `PETITE` / `GÉANTE` | **nouvelle**, épisode |
| S5 | **La perspective forcée** | 05 | Vue de dessus : la caméra en bas, Uto tout près, les trois enfants loin derrière, cône de visée en pointillés. Puis bascule sur le cadre de la caméra (bord de viseur) : Uto énorme, les enfants minuscules à côté de lui | **nouvelle**, épisode |
| S6 | **L'essayage** | 06 | Atelier des costumes (portants, mannequin). Uto enfile le manteau géant ; vue « rayons X » : tuyaux bleus qui pulsent dans la doublure, un thermomètre qui redescend | **nouvelle**, épisode |
| S7 | **La tête** | 07, 08 | Atelier sombre, la tête barbue sur un support, projecteur qui s'allume dessus (07). Elle cligne des yeux, câbles à l'arrière ; puis, sur « Dessous », le géant entier apparaît et devient translucide : Uto est dedans, la tête sous la fausse tête (08) | **nouvelle**, épisode |
| S8 | **La salle** | 09 | Salle de cinéma du kit. Sur l'écran : une silhouette d'adolescent très grand, sans barbe, avec l'écharpe orange (Uto dans le rôle). Dans la salle, la fausse tête posée sur le siège voisin | kit + évocation **nouvelle** |
| S9 | Écran de fin | 10 | NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Le géant de l'ombre », logo | core `endScene` |

**Promotion à surveiller** : la silhouette en contre-jour et la toise peuvent servir à d'autres anecdotes d'échelle (série « doublures », perspective forcée du *Seigneur des anneaux*). On les laisse dans l'épisode tant qu'un second épisode du monde ne les réutilise pas.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « HAGRID ÉTAIT / DEUX HOMMES » seul, aucun HUD | bannière |
| 02 | PRESS START (0,3 s), carte de niveau « MONDE 3 · CINÉMA · Les deux Hagrid » ; le HUD entre (⏳ 0/5) | plein écran · bannière |
| 03 | checkpoint « LA CABANE », choix « 1 FOIS / 2 FOIS » (réponse au beat 04, sur « Deux ») | bannière |
| 04 | ⏳ FAIT DÉBLOQUÉ « 2 CABANES » | bannière |
| 05 | checkpoint « LE PLATEAU », ⏳ FAIT DÉBLOQUÉ « PERSPECTIVE FORCÉE » | bannière |
| 06 | checkpoint « L'ESSAYAGE », ⏳ FAIT DÉBLOQUÉ « EAU FROIDE » | bannière |
| 07 | checkpoint « LA TÊTE » | bannière |
| 08 | ⏳ FAIT DÉBLOQUÉ « TÊTE ROBOT » | bannière |
| 09 | aucun pop (on laisse respirer) | — |
| 10 | écran de fin | plein écran |

4 FAIT DÉBLOQUÉ, 1 choix A/B, 4 checkpoints. Le compteur affiche ⏳ 5 : le choix compte comme un fait, comme dans cine-03 et cine-04 (le script disait 4/4, corrigé).

## 6. Image 0 (vignette)

[cine-05-hagrid_f0.png](../../out/cine-05-hagrid/cine-05-hagrid_f0.png) :
- une porte en bois dans une cabane ronde en grosses pierres grises, sous un toit conique d'ardoises, de nuit ;
- le géant qui remplit toute l'embrasure : crinière grise écrasée sous le linteau, barbe brune jusqu'au ventre, manteau brun et fourrures au col, mains qui dépassent des montants ;
- la lueur d'âtre derrière lui ;
- la lumière qui sort de la porte sur le sol, avec l'ombre du géant ;
- en grand dans la bannière, « HAGRID ÉTAIT / DEUX HOMMES ».

Test du pouce :
- on lit « Hagrid » et on reconnaît la crinière, la barbe et le manteau d'un géant trop grand pour sa porte : le sujet se comprend sans le son ;
- « deux hommes » contre un seul personnage ouvre la question « comment ? » ;
- pas de portrait : le visage se réduit à deux points et un nez.

Le still a d'abord été produit avec un `video/index.ts` provisoire ; remplacé à l'étape 6 (prise 2).

## 7. Références visuelles (vérifiées sur internet, 2026-12-16)

Regardées avant de dessiner (règle du skill, étape 4). Images de travail gardées hors du dépôt.

| Sujet | Source | Ce qu'on reprend |
|---|---|---|
| Cabane, extérieur | [Harry Potter Wiki, « Hagrid's Hut »](https://harrypotter.fandom.com/wiki/Hagrid%27s_Hut) (photo du décor en Écosse, *Le Prisonnier d'Azkaban*) | cabane ronde en grosses pierres grises irrégulières, haut toit conique d'ardoises terminé par une flèche, cheminée de pierre accolée sur le côté |
| Cabane, intérieur | même page, photo de plateau (*La Chambre des secrets*) | murs de moellons, étagères en bois chargées de cruches, lumière chaude d'âtre (utile pour S4) |
| Le personnage | [Harry Potter Wiki, « Rubeus Hagrid »](https://harrypotter.fandom.com/wiki/Rubeus_Hagrid) (photos des films) | crinière grise et brune très volumineuse, barbe brune bouclée jusqu'au ventre, manteau sombre, fourrures pâles au col, carrure ronde |
| Écarté | illustration de jeu vidéo (cabane en planches avec citrouilles) | n'est pas le décor des films : ne pas s'en servir |

