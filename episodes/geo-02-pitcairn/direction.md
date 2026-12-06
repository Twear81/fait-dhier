# Direction visuelle : geo-02 Pitcairn

> Étape 4 du [pipeline](../../docs/pipeline.md). S'appuie sur le [script validé](script.md) et sur des images réelles (liste en fin de fichier).

## 1. Ce que disent les images réelles

| Élément | Ce qu'on voit sur les photos | Traduction pixel art |
|---|---|---|
| **Côte** | Pas de plage de sable : un rivage de **basalte noir** battu par l'écume, puis des **falaises de terre rouge-ocre** et de roche sombre | bande de rochers sombres (`r2`/`r3`) + écume (`foam`) ; falaises en latérite (nouvelle couleur) |
| **Relief** | Île haute et ramassée, un **pic à gauche** (St Paul's Point), un plateau qui descend en pente vers la mer, des **rochers isolés** au large | silhouette asymétrique, pic à gauche, 1–2 aiguilles rocheuses dans la mer |
| **Végétation** | Très dense et très verte : palmiers, pandanus, banians ; quelques prés ras sur les hauteurs | masses de `g1`–`g4`, touffes de palmes en avant-plan ; pas de cocotiers « carte postale » |
| **Bounty Bay** | Minuscule crique au pied de la falaise, une jetée (aujourd'hui), des chaloupes blanches | crique étroite ; jetée seulement dans la version « aujourd'hui » |
| **Adamstown aujourd'hui** | Maisons **blanches éparpillées** dans les arbres, **toits de tôle rouges ou bleu-vert**, sur une terrasse à ~120 m au-dessus de la mer | `house()` du core, toits `roofRed` / `roofBlue` / `roofGreen`, posées en désordre dans le vert |
| **Le village en 1790** | (sources écrites et gravures) cabanes de bois et de feuilles de pandanus, sous les arbres | cabanes basses, toits de chaume `ochre` / `ochreShade`, murs `wood1`/`wood2` |
| **Le Bounty** | Petit trois-mâts, **coque sombre**, voiles beiges, pavillon rouge à l'arrière | sprite trois-mâts trapu, coque `wood3`, voiles `wall` ; en flashback tout passe en sépia |
| **Thursday October en 1814** (gravure de Shillibeer, faite sur place) | **Chapeau haut et blanc orné de plumes noires**, **longs cheveux bruns bouclés**, **tunique sans manches en tapa** (étoffe d'écorce), pieds nus | c'est le skin d'Uto (§3) |

## 2. Couleur et lumière par séquence

| Beats | Séquence | Traitement |
|---|---|---|
| 01–02 | Carte → île en 1790 | couleurs naturelles, lumière tropicale de fin d'après-midi (la photo de Bounty Bay au soleil rasant : falaises rouges qui brillent) |
| 03–05 | La mutinerie et le Bounty brûlé | **flashback sépia** (palette `sep0`–`sep4` de la bible) ; le feu en `sep4` très clair, jamais en orange accent |
| 06, 08, 09 | Enfance au village | couleurs naturelles |
| 07 | Mort du père | **sobre** : crépuscule désaturé (`dusk1`–`dusk4`), aucun scintillement ni sablier, musique baissée |
| 10–11 | Les frégates de 1814 | couleurs naturelles, mer bleu profond (`sea1`–`sea3`) |
| 12 | Départ pour Tahiti et mort | **sobre** : lumière grise, mer `seaFar` |
| 13 | Aujourd'hui | lumière de jour neutre, un peu froide ; le seul plan « moderne » |

## 3. Uto : skin « Fils du Bounty »

D'après la gravure de 1814 :
- **chapeau haut blanc** (`wall` / `wallShade`) avec un **bandeau sombre** qui figure les plumes noires (`ink`) ;
- **cheveux longs bruns** (`skin5` / `r3`) qui dépassent du chapeau (`longHair`) ;
- **tunique de tapa sans manches** beige (`hazeWarm` / `ochreShade`), pieds nus (bottes = couleur de peau) ;
- **peau métisse** (teinte `skin` 2 ou 3) : il est fils d'un Anglais et d'une Tahitienne ;
- **écharpe orange** au cou, comme toujours.

Âges utilisés : bébé (01, 06), enfant (07, 08, 09), adulte (10, 11), adulte âgé de 40 ans (12, représenté par le chapeau seul).

**Point technique** : la liste des tenues est fermée dans `engine/core/sprites/uto.ts` (`OutfitId`). Plutôt que d'y ajouter une tenue propre à cet épisode, on ajoute un **point d'extension** `registerOutfit(id, look)` dans le core (comme `registerPalette`), et l'épisode déclare sa tenue chez lui. Ça servira à tous les skins futurs.

## 4. Personnages secondaires

| Personnage | Beats | Look |
|---|---|---|
| Mauatua, sa mère tahitienne | 01, 06 | grand rig, longs cheveux noirs, robe de tapa, tient le bébé (`holdBaby`, déjà dans le moteur) |
| Fletcher Christian | 03 | silhouette d'officier en sépia (veste longue, culotte claire, catogan), jamais un portrait |
| Capitaine Bligh et ses hommes | 03 | minuscules dans la chaloupe qui s'éloigne |
| John Adams | 08 | vieil homme barbu (barbe blanche), chemise de marin usée, gros livre ouvert |
| Enfants de l'île | 09 | mini-rigs, tapa et cheveux noirs |
| Officiers anglais (1814) | 11 | mini-rigs, vestes bleu marine, au bastingage |
| Habitants d'aujourd'hui | 13 | aucun : le plan est vide exprès (quad garé, balançoire immobile) |

## 5. Liste des scènes

| # | Scène | Beats | Origine |
|---|---|---|---|
| S1 | **Carte du monde → Pitcairn** | 01 | **kit Géo** (`mapScene`), avec deux extensions dans le thème : le point de départ du zoom paramétrable (aujourd'hui figé sur l'Atlantique) et une île cible sans calotte de neige (celle de Tristan en a une) |
| S2 | **Pitcairn vue de la mer** (pic à gauche, falaises rouges, rivage noir, rochers au large), variantes **1790** (cabanes) et **aujourd'hui** (maisons blanches à toits de tôle, jetée) | 01, 02, 13 | **nouvelle**, dans l'épisode. Elle réutilise `sea()`, `fgSwell()`, `fgRocks()`, `ring()` du kit et `ridge()`, `house()`, `clouds()` du core |
| S3 | **Le village de 1790** (cabanes de pandanus, banian, sol de terre rouge) ; variante crépuscule pour le beat 07 | 01, 06, 07, 08, 09 | **nouvelle**, dans l'épisode |
| S4 | **Le Bounty en mer** + chaloupe qui s'éloigne (sépia) | 03 | **nouvelle** ; le sprite du trois-mâts sert aussi en S6, S8, S9 |
| S5 | **Carte marine ancienne** (parchemin, rose des vents, croix au mauvais endroit, vraie île qui apparaît 300 km plus loin) | 04 | **nouvelle** |
| S6 | **La baie la nuit, le Bounty en flammes** (sépia, braises qui montent) | 05 | **nouvelle** |
| S7 | **Le haut de la falaise** (vue plongeante sur la mer, comme la photo d'Adamstown) avec deux frégates à l'horizon | 10 | **nouvelle** |
| S8 | **La pirogue et la frégate** (coque en gros plan, officiers au bastingage, pirogue qui arrive) | 11 | **nouvelle** |
| S9 | **Bounty Bay, départ de 1831** : navire au large, chapeau d'Uto posé sur les rochers | 12 | **nouvelle** (réutilise S2 en plan rapproché) |
| S10 | **Adamstown aujourd'hui** au sol : maisons de tôle, quad garé, école vide, balançoire immobile | 13 | **nouvelle** |
| S11 | Écran de fin | 14 | **core** (`endScene`) |

**Promotion** : rien ne monte pour l'instant (règle des deux épisodes). À surveiller pour plus tard :
- le **trois-mâts** irait dans le monde Histoire dès qu'un épisode Histoire en aura besoin, ou dans le core s'il sert aux deux mondes ;
- la **carte marine ancienne** irait dans le thème Géo au deuxième usage ;
- l'**île vue de la mer** de geo-01 et celle de geo-02 partagent leur structure : au troisième épisode d'île, en faire une scène paramétrée du kit.

## 6. Palette

Ajout au **monde Géo** (`engine/themes/geographie/palette.ts`), utile à toute île volcanique tropicale :
- `laterite` (terre rouge des falaises) et `lateriteShade`.

Tout le reste existe déjà : sépia, crépuscule, nuit, bois, chaume (`ochre`), toits, peaux. Le feu du beat 05 reste dans le sépia ; l'orange accent reste réservé à l'écharpe, aux mots-clés et au sablier.

## 7. Interface par beat

| # | UI | Zone |
|---|---|---|
| 01 | PRESS START (0,3 s) · mot-clé « LE BÉBÉ DES MUTINS » | plein écran · bannière |
| 02 | carte de niveau « MONDE 1 · GÉOGRAPHIE · Pitcairn » puis checkpoint « AN 1790 » | bannière |
| 03 | checkpoint « AN 1789 » avec horloge qui recule · mot-clé « MUTINERIE ! » | bannière |
| 04 | ⏳ FAIT DÉBLOQUÉ « 300 KM D'ERREUR » | bannière |
| 05 | choix « CACHÉ / BRÛLÉ » (réponse au mot « brûlé ») · ⏳ FAIT DÉBLOQUÉ « LE BOUNTY BRÛLÉ » | bannière |
| 06 | ⏳ FAIT DÉBLOQUÉ « JEUDI OCTOBRE » ; le nom « Thursday October Christian » écrit au-dessus d'Uto bébé | bannière · action |
| 07 | checkpoint « 2 ANS », rien d'autre | bannière |
| 08 | checkpoint « 10 ANS » | bannière |
| 09 | ⏳ FAIT DÉBLOQUÉ « LE PITKERN » · bulle « Wut a way ye? » → « Comment ça va ? » | bannière · action |
| 10 | checkpoint « 23 ANS · 1814 » | bannière |
| 11 | aucune | — |
| 12 | checkpoint « 40 ANS · 1831 » | bannière |
| 13 | checkpoint « AUJOURD'HUI » · ⏳ FAIT DÉBLOQUÉ « 0 ENFANT » | bannière |
| 14 | écran de fin : NIVEAU TERMINÉ, ⏳ 5/5, SKIN DÉBLOQUÉ « Fils du Bounty », crédits, CONTINUE ? | plein écran |

HUD : « Pitcairn », compteur ⏳ 0/5.

**Nouveau composant à prévoir** : la **bulle de dialogue PNJ** (beat 09) n'existe pas encore dans le moteur (types d'UI actuels : pressFlash, levelCard, fact, checkpoint, choice, keyword, tags, endCard). Elle fait partie de la grammaire commune (univers.md §2) : elle va directement dans le core, en option `{type: 'bubble'}`.

## 8. Son

- Ambiance : ressac sur les rochers (01, 02, 10), vent dans les palmes (village), crépitement du feu (05).
- SFX existants : start, fact, checkpoint, pop, select, ship. Aucun nouveau SFX indispensable ; un crépitement de feu serait un plus.
- Beats 07 et 12 : musique baissée.

## 9. Références consultées (Wikimedia Commons, non versionnées)

- Bounty Bay au soleil couchant : `File:Bounty bay.jpg`
- Adamstown vue du haut : `File:Adamstown.jpg`
- Côte et chaloupes (années 1960) : `File:Pitcairn Island Adamstown.jpg`
- Pitcairn de profil (début XXᵉ) : `File:FMIB 36516 Pitcairn Island, South Pacific.jpeg`
- Bounty Bay, aquarelle du XIXᵉ : `File:HMS Portland Standing off Bounty Bay at Pitcairn Island.jpg`
- Réplique du Bounty : `File:HMS Bounty Replica (30409238397).jpg`
- Thursday October Christian par John Shillibeer (1814) : `File:Thursday October Christina by John Shillibeer.jpg`
