# Direction visuelle : cine-08 Les coulisses de Game of Thrones

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et la [fiche du monde Cinéma](../../docs/da/theme-cinema.md).

## 1. Principes

- **Un gros objet par plan** : tête, trône, cape, tapis, visage, cœur, porte, bobine. Rien à lire, sauf le tampon du beat 08.
- **Deux lumières** : le « Westeros » froid (ciel d'hiver, pierre, neige) pour ce qu'on voit à l'écran, l'atelier chaud (cône de projecteur, bois) pour les coulisses.
- **Droits** : aucun portrait ressemblant de personnage ou d'acteur (types originaux, identifiés par le contexte et un nom dans le décor), aucun blason, police de titre ni plan reproduit. La série se reconnaît par ses objets (trône d'épées, cape de fourrure noire, neige).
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
| S4 | L'audition | 05 | La table du casting : un comédien (type) debout, son texte à la main, le coquard apparaît sur « œil » ; au mur, la planche de costume « JON SNOW » (cape noire, mur de glace) | coquard |
| S5 | Le temple | 06 | Temple en bois et roseaux tressés, braseros, prêtresses âgées ; une comédienne (type) tient le cœur, jus rouge à la bouche, mouches ; perche et clap « DAENERYS » | le cœur tremblote sur « gros » |
| S6 | Les toilettes du plateau | 07 | La même comédienne en costume, collée au siège par des fils de faux sang ; Uto la tire | elle se soulève, les fils s'étirent |
| S7 | La bobine | 08 | Une bobine géante, tampon « À REFAIRE » | le tampon s'abat |
| S8 | La projection | 09 | À l'écran : salle du trône, un chevalier doré et une reine en grenat (types, mêmes yeux, même blond), « JAIME » et « CERSEI » ; devant, les premiers spectateurs de dos | des « ? » surgissent, un trait relie les deux noms |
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
- **Jon Snow** : [infobox Wikipédia](https://en.wikipedia.org/wiki/Jon_Snow_(character)) : grande fourrure noire sur les épaules, longue cape noire, sangles de cuir, neige → planche de costume de S4. Le comédien est un dessin original.
- **Scène du cœur** : [Wikipédia, « A Golden Crown »](https://en.wikipedia.org/wiki/A_Golden_Crown) : temple en demi-cercle de bois et roseaux tressés ; cœur en « bonbon géant » couvert de faux sang, la moitié d'une tête, qui attire de vraies mouches → S5.
- **Daenerys** : [infobox Wikipédia](https://en.wikipedia.org/wiki/Daenerys_Targaryen) et [image de l'article Mashed](https://www.mashed.com/609515/heres-what-emilia-clarke-really-ate-during-that-infamous-game-of-thrones-scene/) : cheveux très clairs, tressés → époque et costume de S5, S6 ; la comédienne est un dessin original, en cuir de nomade.
- **Jaime** : [infobox Wikipédia](https://en.wikipedia.org/wiki/Jaime_Lannister) : armure dorée ouvragée, col rouge, cheveux blonds courts → S8.
- **Cersei** : [infobox Wikipédia](https://en.wikipedia.org/wiki/Cersei_Lannister) : longs cheveux blonds ondulés et tressés, robe sombre, gros pendentif, large ceinture → S8.
