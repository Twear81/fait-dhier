# Épisode 06 (Cinéma) : tout est faux à Poudlard

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> Relecture avant validation : trame §6.

Monde : 🎬 Cinéma · Mode : « Easter egg » · Durée visée : ≈ 42 s (122 mots, 10 beats)
Accroche : « Dans Harry Potter, tout est faux. » · texte à l'écran : `HARRY POTTER :\n« TOUT EST FAUX »`
Avatar : **Uto**, accessoiriste. Skin « Faussaire de Poudlard » (tablier de cuir plein d'outils, crayon derrière l'oreille, lunettes de protection relevées, pistolet à colle ; écharpe orange nouée sous le tablier). Il n'apparaît qu'à partir du beat 02.
Fil (checkpoints) : GRANDE SALLE → CACHOTS → LE LAC → LE CHÂTEAU. Chaque faux est une case d'**inventaire** qui se retourne de « magique » à « vrai » avec l'étiquette FAUX d'Uto.

## Choix d'écriture

- **Accroche retenue (2026-12-16, choix de l'utilisateur)** : « Dans Harry Potter, tout est faux. » (6 mots, ≈ 2 s). La promesse d'abord, un peu provocante pour retenir le pouce ; l'image 0 montre déjà la preuve (le grimoire rempli de numéros), et la voix la donne dès le beat 02 (« Les livres de Dumbledore ? Des annuaires. »), qui pose aussi le « tu ».
- **Pistes précédentes.** Elles mettaient en avant « tout est faux » (demande de l'utilisateur), avec des guillemets à l'écran qui assument l'exagération, puis la preuve concrète tout de suite : l'annuaire. La variante retenue dit « Harry Potter » dès le premier mot.
  - A : « Tout est faux à Poudlard. Les livres de Dumbledore ? Des annuaires. » (11 mots) · écran : `HARRY POTTER :\n« TOUT EST FAUX »`
  - B (essayée, abandonnée : ≈ 5 s dans les 3 prises, au-delà des 4 s du check) : « Harry Potter : tout est faux. Même les livres de Dumbledore sont des annuaires. » (14 mots, la limite dure). Risque : le beat 01 doit tenir en 4 s (`npm run check`). Si la prise dépasse, on retire « Même » (13 mots) avant toute autre coupe. · même écran
  - C : « À Poudlard, tout est faux. Même la bibliothèque de Dumbledore : des annuaires. » (12 mots) · même écran
  - Ancienne piste, sans « tout est faux » : « Harry Potter : les livres de Dumbledore sont des annuaires téléphoniques. »
  - L'image 0 reste le livre en cuir ouvert sur des colonnes de numéros : le texte dit « tout est faux », l'image montre le premier faux.
- **Ordre.** Le quiz doit tomber vers 20–25 % : les perles passent donc en premier (beat 03, ≈ 8 s). Ensuite viennent les bougies (un accident), les os (le dégoût), puis les collants (le plus absurde), avant la maquette.
- **Coupés pour le budget** :
  - **le festin pourri, puis en résine** : il part dans le commentaire épinglé, ce qui évite aussi une 3ᵉ vidéo « nourriture » ;
  - **les 86 artistes et les 15 m** : ils restent à l'écran au beat 09 (étiquettes), pas à la voix ;
  - **la voie 9 ¾**.
- **Formulations prudentes.**
  - « Vu de loin » : de vrais châteaux (Alnwick, Gloucester) ont servi pour certains extérieurs, et le dernier film est passé au numérique. La maquette est le Poudlard *vu de loin*.
  - Les bougies : le Studio Tour parle de « tubes en forme de bougie remplis d'huile », Richardson de « vraies flammes ». La voix dit « de vraies flammes », exact dans les deux versions.
  - Le dossier de presse dit « surtout » des annuaires. La voix généralise (« les livres »), l'écran montre un annuaire parmi des livres. ⚠️ À accepter ou à remplacer par « presque tous les livres » (+2 mots).
  - « Des collants pour femme » : la source dit « very fine ladies tights ». La voix dit « tendus sur ses mains » ; la source ajoute les bras.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[CP]` checkpoint · `[★]` fait débloqué · `[?]` choix

| # | Acte | Voix off | Visuel | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Dans Harry Potter, tout est faux. | Image 0 : gros plan d'un vieux livre relié en cuir, ouvert. Les pages montrent des colonnes de noms et de numéros de téléphone ; derrière, une étagère de livres anciens dans la pénombre | texte d'accroche (`hook`), aucun HUD |
| 02 | 2. Lancement | Les livres de Dumbledore ? Des annuaires. Tu es l'accessoiriste qui les relie en cuir. | Atelier sous un néon : un grimoire de cuir debout sur l'établi, une pile d'annuaires blancs ; Uto en skin, pistolet à colle à la main. Sur « annuaires », la couverture s'ouvre sur un annuaire blanc (étiquette FAUX) ; sur « relie », elle se referme et le livre entre dans la 1ʳᵉ case de l'inventaire | PRESS START · `[CARTE]` MONDE 3 · CINÉMA · barre d'inventaire (6 cases) |
| 03 | 3. Installation | Dans la Grande Salle, les joyaux des sabliers ? Du plastique, ou du verre ? | Un grand sablier rempli de pierres rouges qui brillent (générique, pas de blason) | `[CP]` GRANDE SALLE · `[?]` PLASTIQUE / VERRE |
| 04 | 3. Installation | Du verre : des dizaines de milliers de perles, venues d'Inde. | Zoom dans le sablier : les « rubis » deviennent des perles de verre ; Uto colle l'étiquette FAUX, la case 1 se remplit | réponse du choix (compte comme fait) |
| 05 | 4. Montée | Les bougies flottantes ? De vraies flammes pendues à des fils… jusqu'à ce qu'ils brûlent. | Plafond étoilé, bougies suspendues ; sur « fils », les fils apparaissent ; le feu remonte un fil, il casse, la bougie tombe sur la table | `[★]` SUR DES FILS |
| 06 | 4. Montée | Les bocaux de la classe de potions ? Des os du boucher, cuits au four. | Étagère de bocaux (nouveau) ; Uto en ouvre un : un os, une étiquette de boucherie | `[CP]` CACHOTS · `[★]` OS DE BOUCHER |
| 07 | 4. Montée | Les mains palmées de Harry, sous l'eau ? Des collants fins pour femme, tendus sur ses mains. | Une main générique palmée sous l'eau (bulles) ; retournement de la case : une paire de collants sur l'établi | `[CP]` LE LAC · `[★]` DES COLLANTS |
| 08 | 5. Retournement | Mais le plus gros faux, c'est le château lui-même. | Plan d'un château gothique générique sur une falaise, de nuit, des centaines de fenêtres allumées ; la caméra commence à reculer | `[CP]` LE CHÂTEAU |
| 09 | 6. Chute | Vu de loin : une maquette vingt-quatre fois plus petite, avec deux mille cinq cents lumières. | Le dézoom continue : le château tient sur des tréteaux dans un hangar, et Uto, géant à côté, pose l'étiquette FAUX sur la plus haute tour. Étiquettes : 1/24 · 15 M · 2 500 LUMIÈRES | `[★]` UNE MAQUETTE |
| 10 | 7. Boucle | Maintenant, à toi de trouver les faux. | Inventaire complet (5 cases FAUX) ; NIVEAU TERMINÉ, SKIN DÉBLOQUÉ « Faussaire de Poudlard », logo | NIVEAU TERMINÉ · ⏳ 5/5 |

Mots par acte : accroche 6 · lancement 15 · installation 25 · montée 44 · retournement 9 · chute 16 · boucle 7 = **122 mots**, soit ≈ 42 s à 2,9 mots/s.
Note : l'annuaire de l'accroche n'a pas de case d'inventaire (aucune UI au beat 01). Au beat 02, Uto le fabrique sous nos yeux. À voir à la direction visuelle : une 6ᵉ case pré-remplie, ou non.

## Texte envoyé au TTS

(« Uto » s'écrit « Uteau » ; sigles épelés ; nombres en lettres. Une ligne par beat.)

```
Dans Harry Potter, tout est faux.
Les livres de Dumbledore ? Des annuaires. Tu es l'accessoiriste qui les relie en cuir.
Dans la Grande Salle, les joyaux des sabliers ? Du plastique, ou du verre ?
Du verre : des dizaines de milliers de perles, venues d'Inde.
Les bougies flottantes ? De vraies flammes pendues à des fils… jusqu'à ce qu'ils brûlent.
Les bocaux de la classe de potions ? Des os du boucher, cuits au four.
Les mains palmées de Harry, sous l'eau ? Des collants fins pour femme, tendus sur ses mains.
Mais le plus gros faux, c'est le château lui-même.
Vu de loin : une maquette vingt-quatre fois plus petite, avec deux mille cinq cents lumières.
Maintenant, à toi de trouver les faux.
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-06-poudlard-faux 0`).

### TikTok / Reels
- **Légende** : Harry Potter : « tout est faux » à Poudlard. Les livres du bureau de Dumbledore sont des annuaires téléphoniques reliés en cuir. Et le Poudlard qu'on voit de loin est une maquette 24 fois plus petite. Tu connais un autre faux de Poudlard ?
- **Hashtags** : #harrypotter #poudlard #dumbledore #cinema #anecdote
- **Commentaire épinglé** : Sources : Warner Bros. Studio Tour London (bureau de Dumbledore, accessoires, Grande Salle) ; Guinness World Records (maquette) ; John Richardson, superviseur des effets spéciaux (bougies). Bonus : au premier film, le festin était de la vraie nourriture… qui a pourri sous les projecteurs, puis elle a été remplacée par de la résine.

### YouTube Shorts
- **Titre** : Tout est faux à Poudlard : les livres de Dumbledore sont des annuaires (Harry Potter)
- **Description** : Annuaires, perles de verre, os de boucher, collants et une maquette : les faux de Poudlard dans les films Harry Potter.
  Sources : Warner Bros. Studio Tour London (histoire, Grande Salle, accessoires, Art Department) ; Warner Bros. Studio Tour Tokyo ; Guinness World Records ; John Richardson, superviseur des effets spéciaux (via Yahoo) ; Slashfilm ; HuffPost ; HeyUGuys.
- **Hashtags** : #harrypotter #poudlard #cinema

## Fact-check
| Fait | Statut (✅ / ⚠️) | Source |
|---|---|---|
| Les livres du bureau de Dumbledore sont surtout des annuaires téléphoniques (britanniques) reliés en cuir | ✅ (« surtout » : la voix généralise, voir les choix d'écriture) | [Studio Tour London, histoire](https://wbstudiotour.co.uk/our-history) ; [dossier de presse](https://wbstudiotour.co.uk/press-office/wbstl-press-pack) ; [GeekDad, 2012](https://geekdad.com/2012/03/making-of-harry-potter/2/) |
| Les « joyaux » des sabliers des points sont des dizaines de milliers de perles de verre indiennes | ✅ (la « pénurie nationale de perles » est écartée : wiki seul) | [Studio Tour London, histoire](https://wbstudiotour.co.uk/our-history) ; [Harry Potter Wiki](https://harrypotter.fandom.com/wiki/House_point_hourglasses) |
| Les bougies flottantes : d'abord de vraies flammes suspendues à des fils ; les fils brûlent, les bougies tombent, puis on passe au numérique | ✅ | [Studio Tour London, Grande Salle](https://www.wbstudiotour.co.uk/the-great-hall/) ; [John Richardson via Yahoo](https://ca.news.yahoo.com/harry-potter-special-effects-wizard-165129816.html) ; [Slashfilm](https://www.slashfilm.com/722650/how-a-harry-potter-set-accident-led-to-candles-falling-from-the-ceiling) |
| Les bocaux de la classe de potions (plus de 950) contiennent des os d'animaux cuits au four, achetés chez le boucher du coin | ✅ | [Studio Tour London, accessoires](https://www.wbstudiotour.co.uk/explore-the-tour/props) ; dossier de presse ; [HuffPost](https://www.huffpost.com/entry/unexpected-things-we-learned-on-the-harry-potter-studio-tour_n_17053346) |
| Les mains palmées (4ᵉ film) : des collants très fins pour femme sur les mains et les bras | ✅ (deux sources, toutes deux Warner) | [Studio Tour London, histoire](https://wbstudiotour.co.uk/our-history) ; [Studio Tour Tokyo](https://www.wbstudiotour.jp/en/?p=14900) |
| Le Poudlard vu de loin est une maquette au 1/24 d'environ 15 m, avec plus de 2 500 fibres optiques | ✅ | [Guinness World Records](https://www.guinnessworldrecords.com/world-records/113415-largest-model-of-hogwarts-castle) ; [Studio Tour London, Art Department](https://www.wbstudiotour.co.uk/explore-the-tour/art-department) ; [HeyUGuys](https://www.heyuguys.com/harry-potter-studio-tour-finale-revealed-as-amazing-hogwarts-scale-model-photos-video) |
| La maquette a servi aux plans extérieurs (agrandie pour le 3ᵉ film, scannée pour le dernier) ; 86 artistes pour la première version | ✅ (non dit à la voix, sauf « vu de loin ») | [Looper (Daily Mail)](https://looper.com/675133/the-mind-blowing-way-hogwarts-was-actually-filmed-in-the-harry-potter-movies) ; [Cinesite](https://cinesite.com/the-magic-continues/) ; Studio Tour London |
| Le festin du premier film : vraie nourriture qui pourrit, puis plats en résine | ✅ (commentaire épinglé seulement) | [Looper (Warwick Davis)](https://looper.com/246831/the-disgusting-detail-about-the-great-hall-in-harry-potter-you-never-knew) ; [Mashed](https://www.mashed.com/485082/the-big-detail-you-probably-missed-from-harry-potters-hogwarts-feast-scenes) |
