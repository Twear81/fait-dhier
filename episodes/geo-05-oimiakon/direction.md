# Direction visuelle : geo-05 Oïmiakon

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Géographie](../../docs/da/theme-geographie.md).
> Premier épisode « grand froid » du monde : pas d'océan ni de côte, les décors de neige sont nouveaux et codés d'abord dans l'épisode (règle de promotion).

## 1. Principes

- **Le froid se voit sans le son** : air immobile (fumées toutes droites), brouillard glacé dans la vallée, poussière de diamant qui scintille, soleil rasant rose pâle à midi. Pas de blizzard : le grand froid d'Oïmiakon est calme.
- **Le thermomètre est le fil visuel** de l'hiver : il apparaît à l'accroche, sert de tableau des scores au lancement, puis revient près de la porte de l'école (quiz).
- **Le retournement est une bascule de palette** : même cadrage que la rue d'hiver, mais tout passe au vert d'un coup (beat 10). Le spectateur reconnaît le lieu et voit le contraste.
- L'orange accent reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés. Le mercure du thermomètre est rouge (`roofRed`), jamais orange.
- Pas de drapeau, pas de symbole d'État, pas d'igloo ni d'ours (brief).

## 2. Palette

**Bloc « grand froid »** (`video/scenes/palette.ts`), qui remplace le bloc végétation comme le prévoit la fiche du monde :
`frost1` (neige au soleil), `frost2` (neige à l'ombre), `frost3` (ombre profonde, collines), `iceFog` (brouillard glacé), `larch1`/`larch2` (mélèzes d'hiver).
Le reste vient de la base : ciel `sky1–3`, horizon `hazeWarm`/`dusk1`/`sun`, rondins `wood1–3`, fenêtres `sun`/`wall`, mercure `roofRed`.
**Été (beat 10)** : on repasse sur le bloc végétation standard (`g0–g4`), ciel `sky1–4`, rivière `sea1`/`seaLight`.

## 3. Uto : skin « Enfant du pôle du froid »

- manteau de fourrure brune (`wood1`/`wood2`), pantalon `wood3`, bottes fourrées claires (`wallShade`) ;
- chapka brune à bordure de fourrure claire (`wall`), **gardée à tous les âges** (enfant et vieillesse compris) ;
- **écharpe orange remontée sur le nez et la bouche** : seuls les yeux dépassent ;
- geste signature (beat 03) : il souffle dans ses moufles, un nuage de buée reste figé en l'air, les cils blanchissent ;
- bébé (beat 01) : emmailloté dans une couverture claire, capuche de fourrure brune, petite écharpe orange.
- Été (beat 10) : tee-shirt, chapka retirée, écharpe orange nouée au cou (outfit `poleSummer`, à créer).

Planche de skin : `out/geo-05-oimiakon/geo-05-oimiakon_f290.png` (enfant, adulte, âgé).

## 4. Liste des scènes

Kit Géo : **carte du monde** (zoom Europe → Sibérie). Core : rig d'Uto et PNJ, `endScene`, `specks`, `vignette`, bébé `BABY3`.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S0 | **Carte du monde** | 01 | zoom de l'Europe vers la Sibérie orientale, terres du Nord enneigées, simple épingle (pas d'île) | **kit Géo** + 2 paramètres ajoutés (`marker: 'land'`, `snowAbove`) |
| S1 | **La rue d'hiver** | 01, 02, 03, 08, 12 | ciel rasant, collines et mélèzes nus, maisons de rondins aux toits chargés de neige, fumées verticales, poteaux et câbles, route tassée, palissade en bas (fixe), poussière de diamant. Variantes : mère et bébé + thermomètre (01) ; tableau des scores (02) ; gros plan d'Uto givré (03) ; file de voitures vides qui fument (08) ; fin d'après-midi violette (12) | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **Le thermomètre** | 01, 02, 04 | planche de bois et tube gradué de +40 à −70 °C, zéro rouge, mercure animé | **nouvelle**, épisode (✅ codée) |
| S3 | **L'école** | 04, 05, 06 | école de rondins à un étage, perron, thermomètre cloué près de la porte ; la classe pleine derrière les fenêtres (05) ; cour, Uto qui lance l'eau d'une casserole, arc de cristaux suspendu (06) | **nouvelle**, épisode |
| S4 | **La voiture** | 07, 08 | vieille voiture tout-terrain devant la maison, panache d'échappement continu ; panneau tutoriel « RÈGLE N°1 » | **nouvelle**, épisode |
| S5 | **Intérieur + inventaire** | 09 | pièce chaude (poêle, fenêtre givrée), table ; grille d'inventaire : renne, cheval, poisson gelé debout, case « légumes » grisée ; Uto adulte qui rabote le poisson | **nouvelle**, épisode. L'intérieur de geo-01 est un candidat à la promotion au kit (2ᵉ usage) |
| S6 | **La rue en été** | 10 | même cadrage que S1, palette d'été : prairie, rivière dégelée, mélèzes verts, soleil haut, moustiques | **nouvelle**, épisode (variante de S1) |
| S7 | **Écran partagé + jauge** | 11 | moitié gauche hiver, moitié droite été, jauge verticale de −67,7 à +34,6 qui se remplit | **nouvelle**, épisode |
| S8 | **La rivière** | 12 | berge enneigée au crépuscule violet, trou d'eau qui fume dans la glace, Uto âgé assis ; le nom du village puis sa traduction | **nouvelle**, épisode |
| S9 | Écran de fin | 13 | NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Enfant du pôle du froid », logo | **core** (`endScene`) |

**Promotion à surveiller** : la rue de neige, les maisons de rondins, le thermomètre et la palette « grand froid » servent aussi à **geo-04-longyearbyen** (Svalbard) s'il se fait. Au 2ᵉ usage, ils montent dans `engine/themes/geographie`.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | PRESS START (0,3 s) · mot-clé « −50 °C » | plein écran · bannière |
| 02 | carte de niveau « MONDE 1 · GÉOGRAPHIE · Oïmiakon », checkpoint « NAISSANCE » · ⏳ FAIT DÉBLOQUÉ « −67,7 °C » (tableau des scores dans la scène) | bannière · action |
| 03 | mot-clé « QUELQUES MINUTES » | bannière |
| 04 | checkpoint « 7 ANS » · choix « −20 °C / −55 °C », réponse au mot « Moins » du beat 05 | bannière |
| 05 | ⏳ FAIT DÉBLOQUÉ « ÉCOLE JUSQU'À −55 °C » | bannière |
| 06 | mot-clé « EAU → GLACE » | bannière |
| 07 | checkpoint « 18 ANS » · panneau tutoriel « NE JAMAIS COUPER LE MOTEUR » (dans la scène) | bannière · action |
| 08 | ⏳ FAIT DÉBLOQUÉ « MOTEURS ALLUMÉS » | bannière |
| 09 | checkpoint « 30 ANS » · ⏳ FAIT DÉBLOQUÉ « STROGANINA » | bannière |
| 10 | checkpoint « ÉTÉ » · ⏳ FAIT DÉBLOQUÉ « +34,6 °C » | bannière |
| 11 | mot-clé « 102 °C D'ÉCART » | bannière |
| 12 | checkpoint « VIEILLESSE » (pas de pop) ; « OÏMIAKON » puis « = L'EAU NON GELÉE » écrits dans la scène | bannière · action |
| 13 | écran de fin : NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Enfant du pôle du froid », logo | plein écran |

HUD : « OÏMIAKON », compteur ⏳ 0/5.

## 6. Ce que l'épisode ajoute au moteur

Uniquement des **paramètres optionnels** (aucun comportement existant ne change) :
- `core/sprites/uto.ts` : `faceScarf` (écharpe remontée sur le nez) et `hatAlways` (chapeau gardé à l'âge enfant et âgé) dans la description d'une tenue ;
- `core/types.ts` + `core/scenes/actors.ts` : `babyColors`, pour habiller le bébé tenu dans les bras (ici, de fourrure) ;
- `themes/geographie` (carte) : `marker: 'land'` (lieu à l'intérieur des terres, sans îlot dessiné) et `snowAbove` (terres enneigées au nord d'une latitude).

## 7. Son

- Ambiance : silence feutré, crissement de pas, moteur au ralenti (beats 07–08), crépitement du poêle (09) ; été : moustiques, rivière.
- SFX existants : `pop` pour l'eau qui cristallise (06), `select` pour le panneau tutoriel (07). Pas de nouveau SFX prévu.
- Musique : `theme-geo.wav` (celle du monde).

## 8. Still clé de l'accroche

`out/geo-05-oimiakon/geo-05-oimiakon_f80.png` (code provisoire : timeline estimée et voix muette, remplacées à l'étape 6).
