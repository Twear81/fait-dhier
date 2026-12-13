# Direction visuelle : cine-03 Les bruits de Jurassic Park

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).
> Troisième épisode du monde : on réutilise le kit Cinéma (personnages au zoom 2, PNJ types) et le core (écran de fin, rig d'Uto).

## 1. Principes

- **Deux lumières** : « le film » (la jungle de nuit sous la pluie, la voiture, les dinosaures en ombre chinoise) est sombre, bleu nuit et vert jungle.
  « Les coulisses » (le studio de bruitage, le terrain avec les animaux) sont plus chaudes : studio dans la pénombre avec la lueur des VU-mètres, terrain en plein jour.
- **Les dinosaures ne sont jamais dessinés en entier ni en couleur** : ce sont des **ombres chinoises** (noir, liseré de lune, œil jaune).
  Le spectateur doit avoir l'impression d'un monstre qu'on n'a jamais vu, et les vrais héros visuels restent **les animaux**, eux bien en couleur.
- **Une seule cible par plan** : l'animal qu'on enregistre, ou Uto quand il est à l'écran.
- **Le son se voit** : chaque cri est une **forme d'onde** ou des **arcs** qui partent de la bouche de l'animal. Au studio, elle passe d'un écran à l'autre.
- **Droits** : pas de logo du parc, pas de squelette rouge sur fond jaune, pas de portail, pas de voiture aux couleurs du parc (un tout-terrain générique, vu de l'intérieur), pas de raptor ni de T-rex reproduits trait pour trait. Rydstrom n'est jamais caricaturé : Uto tient son rôle.
- L'orange accent reste réservé à l'écharpe d'Uto, au sablier et aux mots-clés (l'œil du raptor prend `spot2`, plus pâle).

## 2. Palette

**Monde Cinéma** : inchangée.
**Épisode** (`video/scenes/palette.ts`, 4 couleurs) : `jungle1`, `jungle2` (la jungle de nuit), `shell1`, `shell2` (la carapace de la tortue).
Nuit `nightA`–`nightC`, pluie `rain`, eau du verre `sky2`/`sky3`, peau de la tortue `r1`/`r4`, ombres `ink`, éléphanteau `r4`/`r5`, oie `snow`/`snow2` : base.

## 3. Uto : skin « Chasseur de sons »

- gilet multipoche kaki (`g1`/`g2`), pantalon sombre, cheveux bruns, sans chapeau (`registerOutfit('soundman')`, codé) ;
- **casque audio** sur les oreilles, **perche** à bonnette poilue grise, **enregistreur** en bandoulière (dessinés par les scènes) ;
- **écharpe orange** au cou ;
- geste signature : il **tend la perche en retenant son souffle**, puis **lève le pouce** quand l'aiguille du VU-mètre s'affole.

## 4. Liste des scènes

Réutilisé : kit Cinéma (`drawBig` pour Uto et les PNJ au zoom 2), core (`endScene`, rig d'Uto, `vignette`, `ambient`).
Rien n'est réutilisable tel quel de cine-01 et cine-02 (salle de cinéma, plateau, cantine) : on reste dans la voiture, le studio et le terrain.

| # | Scène | Beats | Contenu | Origine |
|---|---|---|---|---|
| S1 | **La voiture de nuit** | 01 | intérieur d'un tout-terrain, pare-brise sur la jungle sous la pluie ; sur le tableau de bord, **le verre d'eau** dont la surface ondule à chaque « pas », et **une tortue** au zoom 3, bec ouvert, dont les arcs du cri montent vers **l'ombre d'un raptor** derrière la vitre | **nouvelle**, épisode (✅ codée pour le still) |
| S2 | **Le studio de bruitage** | 02, 05, 08 | pénombre, console à faders, deux magnétos à bobines, VU-mètres verts, un écran où passe l'ombre muette d'un dinosaure ; Uto au casque devant la console (zoom 2). Beat 05 : **la bande en boucle**, le même cri copié ×N, et trois **cartes « ingrédients »** (éléphant, tigre, alligator) qui tombent dans la console. Beat 08 : deux **statuettes pixel génériques** tombent dans l'inventaire, Uto lève le pouce | **nouvelle**, épisode ; candidate au kit (la fiche du monde prévoit une « salle de montage ») |
| S3 | **Le terrain : tortues, puis oie** | 03 | parc animalier en plein jour : Uto tend la perche vers **deux tortues** (petit cœur pixel au-dessus, réutilise la tortue de S1), la forme d'onde part vers une ombre de raptor sur l'écran d'un magnéto portable ; coupe sur « oie » : **une oie** ailes ouvertes qui siffle face au micro | **nouvelle**, épisode |
| S4 | **L'éléphanteau** | 04 | après le choix LION / BÉBÉ ÉLÉPHANT : un **éléphanteau** au zoom 2, trompe levée, qui barrit ; arcs du cri ; Uto accroupi qui tend la perche | **nouvelle**, épisode |
| S5 | **Le petit chien** | 06 | un **jack russell** minuscule qui secoue une corde, de profil ; derrière lui, sur le mur du studio, **l'ombre géante du T-rex** qui fait exactement le même geste (la proie à la place de la corde) | **nouvelle**, épisode |
| S6 | **Le vrai T-rex** | 07 | retour dans la jungle de nuit (décor de S1, sans la voiture) : la tête du T-rex en ombre chinoise, plein cadre. Il ouvre la gueule… **rien ne sort** (arcs absents, onde plate sur un VU-mètre dans le coin) ; il ferme la bouche, **la gorge gonfle**, et un grondement grave fait **vibrer l'image** (secousse de 1 px, ondes basses concentriques) | **nouvelle**, épisode (réutilise la jungle de S1) |
| S7 | Écran de fin | 09 | NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Chasseur de sons », logo | core `endScene` |

**Écran ASTUCE (le verre d'eau)** : le moteur n'a ni composant ASTUCE ni moyen de glisser 2 s de silence entre deux beats (les beats suivent la voix).
**Recommandation : on le retire.** Le verre qui tremble est déjà dans l'image 0, et le secret de la corde de guitare passe dans la légende et le commentaire épinglé.
Sinon, il faudrait construire un composant `loading` dans `core` et un silence dans le mixage, pour un fait qui sort du fil des bruits.

**Promotion à surveiller** : le **studio de bruitage** (S2) servira à tout épisode « D'où vient ce son ? » ; la **jungle de nuit** reste dans l'épisode.

## 5. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | texte d'accroche « LES RAPTORS ? / DES TORTUES » seul, aucun HUD | bannière |
| 02 | PRESS START (0,3 s) · carte de niveau « MONDE 3 · CINÉMA · Les bruits de Jurassic Park » · checkpoint « RAPTOR » ; le HUD entre (⏳ 0/5) | plein écran · bannière |
| 03 | ⏳ FAIT DÉBLOQUÉ « UNE OIE » (sur « oie », l'écharpe d'Uto brille) | bannière |
| 04 | checkpoint « T-REX » · choix « LION / BÉBÉ ÉLÉPHANT » (réponse sur « éléphant ») · ⏳ FAIT DÉBLOQUÉ « BÉBÉ ÉLÉPHANT » | bannière |
| 05 | ⏳ FAIT DÉBLOQUÉ « UN SEUL CRI » | bannière |
| 06 | ⏳ FAIT DÉBLOQUÉ « TON CHIEN » | bannière |
| 07 | checkpoint « LE VRAI T-REX » · ⏳ FAIT DÉBLOQUÉ « BOUCHE FERMÉE » | bannière |
| 08 | aucun pop (on laisse respirer) | — |
| 09 | écran de fin | plein écran |

5 FAIT DÉBLOQUÉ, 1 choix A/B, 3 checkpoints.

## 6. Image 0 (vignette)

`out/cine-03-jurassic-park/cine-03-jurassic-park_f0.png` : la voiture de nuit ; le texte d'accroche en grand dans la bannière ; sur le tableau de bord, le verre d'eau et la tortue qui crie vers l'ombre du raptor.
Test du pouce : on lit « LES RAPTORS ? DES TORTUES » et on voit tout de suite la tortue face au raptor ; le verre d'eau fait reconnaître le film sans logo.
