# Direction visuelle : geo-03 Tuvalu

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et sur la voix alignée (prise 2, 69 s).

## 1. Ce que disent les images réelles

| Élément | Ce qu'on voit sur les photos | Traduction pixel art |
|---|---|---|
| **Fongafale vue d'avion** | Un ruban de terre courbe et très fin. Côté lagon, une eau **turquoise claire** et calme ; côté océan, un **platier de corail** clair puis des rouleaux blancs et un bleu profond. La piste grise occupe une grande partie de la largeur | vue de dessus : bande `sand` / `palm*` en diagonale, lagon `lagoon*` d'un côté, `foam` + `sea2`/`sea3` de l'autre, piste `slate` au milieu |
| **Le sol** | Sable corallien **blanc cassé**, gravats de corail, très peu de terre | `sand` / `sandShade`, cailloux `wall` |
| **Végétation** | Cocotiers **hauts et penchés** (bien plus hauts que le point culminant du pays), pandanus, arbres à pain | cocotiers du thème (promus de geo-02), verts tropicaux `palm1`–`palm3` |
| **Maisons** | Basses, en parpaing ou en bois, sur pilotis bas ; **toits de tôle** gris ou peints (rouge, bleu, vert) ; une citerne d'eau de pluie à côté | `house()` du core avec toits `tin` / `roofRed` / `roofBlue` / `roofGreen`, citerne cylindrique `wall`/`wallShade` |
| **La piste** | Goudron gris clair, bandes blanches, aucune clôture ; le soir, des enfants, des vélos, des filets de volley | `slate` + bandes `cream`, manche à air, filet |
| **Pirogue (paopao)** | Petite pirogue monoxyle à balancier, bois brun, une pagaie | coque `wood2`/`wood3`, balancier fin, pagaie |
| **Fosses de pulaka** | Fosses creusées dans le corail, remplies de **taros géants** aux feuilles en fer de lance (plus hauts qu'un homme) | creux sombre `r2` + grandes feuilles `palm1`/`palm2` |
| **Grandes marées** | Pas de vagues : des **flaques qui sortent du sol** entre les maisons, autour des cocotiers | flaques `lagoon2` qui s'étendent, reflets `foam` |
| **Vêtements** | Hommes : chemise à fleurs, sulu (pagne) ; femmes : robes colorées, couronnes de fleurs les jours de fête | skin d'Uto (§3), PNJ en tons `roofBlue`, `roofGreen`, `roofRed`, `wall` |

## 2. Couleur et lumière par séquence

| Beats | Séquence | Traitement |
|---|---|---|
| 01 | La règle de 4,6 m | plein soleil tropical, lagon turquoise, ciel haut et clair |
| 02–04 | Carte, archipel, vue de dessus | couleurs naturelles, vue zénithale |
| 05–06 | La piste | 05 en plein jour ; 06 qui glisse vers le **coucher de soleil** (`dusk*`) |
| 07 | Lagon, pirogue | jour, eau turquoise |
| 08 | Grande marée | **crépuscule froid** (`dusk3`/`dusk4`), l'eau du sol reflète le ciel |
| 09 | Tirage | intérieur sombre, la borne lumineuse au centre |
| 10 | 2050 | vue de dessus, l'eau qui monte en `lagoon2` |
| 11–12 | Constitution, sauvegarde | lumière qui revient ; en 12, grille numérique en `lagoonLight` / `cream` |
| 13 | Vieillesse | **coucher de soleil** chaud (`sun`, `dusk1`, `dusk2`) |

Orange accent réservé à l'écharpe, aux mots-clés et au sablier (comme toujours).

## 3. Uto : skin « Pêcheur de Funafuti »

- **Chemise à fleurs** bleue (`roofBlue` / `navy`) ; les motifs ne se voient pas à cette échelle, la couleur suffit.
- **Sulu** (pagne noué) blanc cassé (`wall` / `wallShade`).
- **Pieds nus** (pieds couleur de peau), **cheveux noirs** courts (`ink` / `r3`), peau `skin` 3.
- **Pagaie** de pirogue : accessoire dessiné par la scène (beats 07 et 13), pas un `prop` du core.
- **Écharpe orange** au cou, comme toujours.

Âges utilisés : bébé dans les bras de sa mère (01), enfant (05), ado (07), adulte (09, 11), vieux (13).
Pas de nom de famille : la mère dit « Talofa ! » (beat 03).

## 4. Personnages secondaires

| Personnage | Beats | Look |
|---|---|---|
| La mère d'Uto | 01 | grand rig, robe `roofGreen`, cheveux noirs longs, tient le bébé (`holdBaby`) |
| Enfants de la piste | 05, 06 | mini-rigs, t-shirts de couleurs, un ballon |
| Habitants du soir | 06 | mini-rigs : un vélo, deux joueurs de volley, un couple qui marche |

## 5. Liste des scènes

| # | Scène | Beats | Origine |
|---|---|---|---|
| S1 | **La règle** : bande de sable vue de côté, lagon derrière, cocotiers, grande règle graduée de 0 à 5 m avec le trait « 4,6 m » qui passe **sous la tête des cocotiers** ; la mère d'Uto et le bébé | 01 | **nouvelle** (épisode) |
| S2 | **Carte du monde → Tuvalu** | 02 | **kit Géo** (`mapScene`, départ du zoom sur le Pacifique, `snow: false`) |
| S3 | **L'archipel** : 9 anneaux de corail vus de dessus sur l'océan. Variantes : apparition une à une (02), « huit allumées + la 9ᵉ qui clignote » et bulle « Talofa ! » qui sort de Funafuti (03), **numérisation** en grille lumineuse avec barre de progression (12) | 02, 03, 12 | **nouvelle** |
| S4 | **Fongafale vue de dessus** : la bande de terre en diagonale, océan et lagon, maisons, piste. Variante avec **jauge de niveau d'eau** et eau qui gagne la moitié des maisons (10) | 04, 10 | **nouvelle** |
| S5 | **La piste** au sol : goudron, bandes, manche à air, cocotiers, maisons au fond. Variantes : foot en plein jour (05) ; avion à hélices qui passe puis piste qui se remplit au coucher du soleil (06) | 05, 06 | **nouvelle** (sprite d'avion à hélices générique, sans livrée) |
| S6 | **Le lagon** : eau turquoise, Uto dans sa pirogue à balancier ; variante coucher de soleil, Uto vieux debout dans l'eau avec sa ligne (13) | 07, 13 | **nouvelle** |
| S7 | **La fosse de pulaka au crépuscule** : grands taros, maisons basses ; l'eau qui sort du sol en flaques, sans aucune vague | 08 | **nouvelle** |
| S8 | **Le tirage** : borne d'arcade avec des boules, compteur qui monte jusqu'à 8 750 à côté de « 10 600 HABITANTS » ; Uto adulte devant | 09 | **nouvelle** |
| S9 | **La Constitution** : bord de mer, l'eau monte… puis se fige (icône PAUSE) ; un parchemin avec un sceau se déroule devant Uto | 11 | **nouvelle** |
| S10 | Écran de fin | 14 | **core** (`endScene`), avec un nouveau paramètre de titre : « NIVEAU SAUVEGARDÉ » |

**Overlays propres à l'épisode** (DOM, dans l'épisode, pas dans le core) : l'**inventaire** à 3 cases (07, puis la case pulaka qui se grise en 08), la **jauge d'eau** (10), la barre « SAUVEGARDE EN COURS… » (12), le compteur du tirage (09).

**Promotions** :
- Le **cocotier** de geo-02 (`palm()` dans `village.ts`) sert une deuxième fois : il **monte dans le thème Géo** (`engine/themes/geographie/scenes/shapes.ts`), et geo-02 l'importe de là.
- **L'écran de fin** gagne un paramètre `title` (défaut « NIVEAU TERMINÉ ») : c'est un point d'extension du core, pas un besoin spécifique.
- L'**inventaire** est dans la grammaire (guide §4) mais sert ici pour la première fois : il reste dans l'épisode jusqu'à un deuxième usage.

## 6. Palette

Ajouts au **monde Géo** (`engine/themes/geographie/palette.ts`), le bloc tropical prévu par la fiche du monde, utile à toute île corallienne :
- lagon : `lagoon1` (turquoise), `lagoon2` (turquoise profond), `lagoonLight` (eau peu profonde sur le sable) ;
- sable corallien : `sand`, `sandShade` ;
- verts tropicaux : `palm1`, `palm2`, `palm3` ;
- tôle : `tin`, `tinShade`.

## 7. Interface par beat

| # | Temps | UI | Zone |
|---|---|---|---|
| 01 | 0–5,1 s | PRESS START (0,3 s) · mot-clé « SOMMET : 4,6 m » | plein écran · bannière |
| 02 | 5,1–10,4 s | carte de niveau « MONDE 1 · GÉOGRAPHIE · Tuvalu » puis checkpoint « AN 1995 » | bannière |
| 03 | 11,3–15,9 s | bulle « Talofa ! » · mot-clé « HUIT ENSEMBLE » | action · bannière |
| 04 | 16,8–21,4 s | ⏳ FAIT DÉBLOQUÉ « LA MER DES 2 CÔTÉS » | bannière |
| 05 | 21,9–26,6 s | checkpoint « 8 ANS » · choix « UN STADE / LA PISTE » (réponse sur « piste ») · ⏳ FAIT DÉBLOQUÉ « FOOT SUR LA PISTE » | bannière |
| 06 | 27,3–30,2 s | aucune | — |
| 07 | 30,8–35,8 s | checkpoint « 16 ANS » · inventaire (poisson, coco, pulaka) | bannière · action |
| 08 | 36,5–40,9 s | ⏳ FAIT DÉBLOQUÉ « LA MER SORT DU SOL » · la case pulaka se grise | bannière · action |
| 09 | 41,5–47,1 s | checkpoint « 30 ANS · 2025 » · compteur du tirage | bannière · action |
| 10 | 47,9–51,3 s | checkpoint « 2050 » · jauge d'eau | bannière · action |
| 11 | 51,9–56,8 s | ⏳ FAIT DÉBLOQUÉ « UN ÉTAT POUR TOUJOURS » | bannière |
| 12 | 57,2–61,1 s | « SAUVEGARDE EN COURS… » · ⏳ FAIT DÉBLOQUÉ « PAYS SAUVEGARDÉ » | action · bannière |
| 13 | 61,7–65,4 s | checkpoint « 70 ANS », rien d'autre | bannière |
| 14 | 66,2–69 s | écran de fin : NIVEAU SAUVEGARDÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Pêcheur de Funafuti », logo | plein écran |

HUD : « Tuvalu », compteur ⏳ 0/5.

## 8. Son

- Ambiance : ressac doux, vent dans les palmes.
- SFX existants : start, fact, checkpoint, pop, select, ship, bleep. Le passage de l'avion (06) peut réutiliser `ship` ; un SFX d'avion à hélices serait un plus, pas indispensable.
- Beat 08 : musique un peu baissée.

## 9. Références

Je n'ai pas consulté de photos réelles pour cette passe. Les descriptions du §1 viennent de ce que je connais de Funafuti (Fongafale vue d'avion, la piste, les fosses de pulaka, les grandes marées), complété par les sources du fact-check (blog de la Banque mondiale sur la piste, Oxfam sur les marées, Wikipédia pour le pulaka).
Avant l'animation, à vérifier sur des images réelles : la largeur de la bande et la place de la piste, la forme des pirogues, les feuilles du pulaka.
