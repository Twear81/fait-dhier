# La trame : transformer un sujet en script

Un script de *Fait d'hier* ne s'écrit pas à partir d'une page blanche.
On **coule le sujet dans une trame** : un squelette fixe d'actes, avec pour chacun un rôle, une durée, un budget de mots et une UI de jeu.

```
SUJET (brief.md : faits classés, « tu », retournement)
   +  TRAME (ce fichier : squelette universel + variante du mode)
   =  SCRIPT (script.md : beats, texte TTS, fact-check)
```

**Le but de la chaîne : qu'on apprenne quelque chose qu'on ne savait pas**, quel que soit le monde.
Chaque vidéo doit donc répondre à deux questions : « qu'est-ce que j'apprends ? » (le sujet, voir [guide-sujets.md](guide-sujets.md) §0)
et « pourquoi je resterais ? » (l'accroche, §1 bis).

La trame garantit que chaque vidéo a la même ossature (on reconnaît la chaîne, la rétention tient) ;
le sujet apporte ce qui la rend unique. Si un sujet ne rentre dans aucune trame, c'est un signal :
soit il manque de matière, soit il faut un nouveau mode (voir [da/univers.md](da/univers.md) §3).

- §1 Le squelette universel (tous les modes)
- §1 bis L'accroche : les 3 premières secondes (règle vérifiée par `npm run check`)
- §2 Les règles d'écriture
- §3 Où placer chaque fait
- §4 Les variantes par mode
- §5 La méthode : du brief au script en 5 passes
- §6 La relecture du script
- §7 Exemple : geo-01 dans la trame

---

## 1. Le squelette universel

Repères pour une vidéo de **40 s ≈ 115–130 mots** (≈ 2,9 mots/s, voix sans accélération : trop long = couper du texte, jamais accélérer) et **8 à 11 beats**. Fourchette visée : **35–45 s**.
C'est la durée décidée le 2026-12-12 : sur TikTok et Reels, la part de spectateurs qui vont au bout baisse vite avec la longueur,
et une vidéo courte se revoit plus volontiers (`npm run check` avertit au-delà de 45 s). Pour une autre durée, on garde les proportions (en % de la durée).

| Acte | Temps (40 s) | % | Beats | Mots | Rôle | UI de jeu |
|---|---|---|---|---|---|---|
| **1. Accroche** | 0–3 s | 0–8 % | 1 | ≈ 10 (14 max) | Arrêter le pouce : le fait le plus surprenant, **concret**, porté par le premier mot, compréhensible par quelqu'un qui n'a jamais vu la chaîne (§1 bis) | **mot-clé d'accroche dès l'image 0, rien d'autre** (pas de HUD, pas de PRESS START) |
| **2. Lancement** | 3–6 s | 8–15 % | 1 | 8–12 | Poser le principe (« tu » : où, qui), nommer le niveau, **le chiffre d'ancrage** | PRESS START (0,3 s) puis carte de niveau ; le HUD entre |
| **3. Installation** | 6–13 s | 15–33 % | 2 | 20–28 | Faire entrer dans la peau de « tu » : règles du monde, quotidien, premiers faits | **le quiz A/B vers 9 s** (seul pop-up de la vidéo) |
| **4. Montée** | 13–27 s | 33–67 % | 2–3 | 35–40 | Avancer sur **le fil** du mode (âges, heures, étapes, preuves) ; chaque fait plus fort que le précédent | aucune |
| **5. Retournement** | 27–33 s | 67–83 % | 1–2 | 18–22 | « Mais… » : l'événement, la révélation ou la contradiction qui change le regard | aucune (flashback sépia possible) |
| **6. Chute** | 33–37 s | 83–93 % | 1 | 10–12 | Le 2ᵉ fait le plus fort, ou l'image émotionnelle qui clôt la vie, la journée, le mythe | aucune : on laisse respirer |
| **7. Boucle** | 37–40 s | 93–100 % | 1 | ≤ 8 | Fermer le niveau, ouvrir le suivant : une question qui renvoie au début ou à la série | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ, logo (fin 0,8 s après la question) |

Deux points de relance à ne jamais supprimer : le **quiz A/B** (≈ 20–25 % de la durée), quand l'attention retombe après l'accroche,
et le **retournement** (≈ 70 %), quand le spectateur commence à se sentir « servi ».

---

## 1 bis. L'accroche : les 3 premières secondes

Sur TikTok, Reels et Shorts, la vidéo démarre sans qu'on l'ait choisie. Le spectateur décide en 1 à 2 s s'il reste,
et l'algorithme ne pousse une vidéo que si peu de gens swipent à ce moment-là. **C'est la partie la plus importante de la vidéo**,
avec le sujet lui-même.

### Ce qui n'a pas marché (épisodes géo, décembre 2026 : ~70 vues par vidéo sur TikTok)
- **Le premier mot ne disait rien** : « Tu viens de naître… », puis une pause, à chaque vidéo. On ne sait ni qui est « tu », ni pourquoi c'est intéressant.
- **Le fait était un superlatif abstrait** (« l'île la plus isolée », « 4,6 m », « −50 °C ») au lieu d'une situation qu'on se représente.
- **L'image 0 était vide ou trop large** : flash PRESS START, carte du monde, Uto minuscule ; le mot-clé arrivait parfois après 3 s.
- **Le jargon de jeu passait avant le sujet** (« Nouvelle partie. Difficulté : extrême »). Confus pour qui ne connaît pas la chaîne,
  et TikTok classait 4 vidéos sur 6 en « jeux vidéo », ce qui les montrait au mauvais public.

### Retour sur les épisodes ciné (2026-12-21)
« Dans Harry Potter, tout est faux. » nomme le sujet mais reste trop vague : on ne sait pas de quoi la vidéo va parler
et rien ne retient après la première phrase. **L'accroche doit faire les deux :**
- **dire le sujet** : de quoi (film, lieu, personne) et sur quoi précisément (les décors, un sabre, les noms de famille) ;
- **donner envie de la suite** : une question ou une promesse dont la réponse n'arrive que plus tard (« Devine pourquoi. », « Et le château, c'est pire. »).
  La promesse annonce le fait n°2 sans le donner, et la vidéo la tient à la chute.

### La règle
0. **Sujet + envie de rester**, en une ou deux phrases courtes : « Dans Star Wars, un seul Jedi a un sabre violet. Devine pourquoi. »
   Le texte d'accroche à l'écran porte lui aussi les deux (`SABRE VIOLET :\nQUI L'A EXIGÉ ?`).
1. **Le premier mot prononcé porte le fait.** Pas d'introduction, pas de « … » ni de pause : la voix démarre sur l'image 0.
2. **Un fait concret, étrange ou à fort enjeu**, qui ouvre une question (« comment ? », « pourquoi ? »). Une situation, un objet, une règle, un chiffre comparé à quelque chose de connu.
3. **Compréhensible sans contexte** : un inconnu qui n'a jamais vu la chaîne comprend de quoi on parle. Le nom propre le plus connu du sujet (le film, la ville, la personne) est dit ou écrit dans l'accroche.
4. **L'image 0 est une vignette** : le texte d'accroche (6 mots maximum, 2 lignes) en grand, **une seule** image qui illustre le fait, la cible en grand plan. Pas de zoom depuis une carte, pas de plan large.
5. **Le jeu vient après** : PRESS START, carte de niveau et HUD n'apparaissent qu'au beat 02. « Tu viens de naître », « Tu es accessoiriste sur… » (le principe du mode) passent aussi au beat 02.

### Ce que le moteur fait et vérifie
Dans `video/index.ts`, l'épisode déclare `hook: {text: 'UN SEUL SABRE\nVIOLET'}` (`\n` = 2ᵉ ligne). Le moteur l'affiche dans la bannière dès l'image 0, déjà en place, jusqu'à la fin du beat 01,
et cache le HUD jusqu'au beat 02. `npm run check` (étape « hook ») refuse :
- un épisode sans `hook` (sauf ceux d'avant la règle, listés dans `tools/check-hook.ts`) ;
- un texte d'accroche de plus de 6 mots ou de 2 lignes ;
- une voix qui commence après 0,3 s, un beat 01 de plus de 4 s ou de plus de 14 mots, un « … » dans le beat 01 ;
- toute UI de jeu dans le beat 01 (PRESS START, carte de niveau, checkpoint, choix, FAIT DÉBLOQUÉ, étiquettes) ou un second mot-clé.

Il avertit au-delà de 45 s de vidéo. Le maximum de 14 mots est une limite dure : visée, une dizaine de mots, pour tenir en 3 s.

### Les formules qui marchent
| Formule | Exemple |
|---|---|
| **La règle absurde** : « Ici, [interdit ou obligation] » | « Dans cette ville, on n'enterre plus personne depuis 1950. » |
| **L'image impossible** : décrire ce qu'on verrait | « Ici, les voitures tournent toute la journée, sans personne dedans. » |
| **Le détail que tout le monde a vu sans le voir** | « Un seul Jedi a un sabre violet. Et c'est l'acteur qui l'a exigé. » |
| **La conséquence directe pour « tu »** | « Ton terrain de foot ? La piste de l'aéroport. » |
| **Le chiffre comparé à du connu** | « Ton pays entier ne dépasse pas quatre mètres soixante. Et la mer monte. » |
| **La fausse croyance** (Boss, Speedrun) | « Les Vikings n'ont jamais porté de casque à cornes. » |

À éviter : « Saviez-vous que… », « Aujourd'hui on va parler de… », la question vague (« Tu crois tout savoir sur… ? »),
le superlatif seul (« la plus isolée du monde »), le nom de lieu inconnu sans le fait, le titre du mode de jeu.

---

## 2. Les règles d'écriture

**L'unité : 1 beat = 1 fait = 1 image = 1 ou 2 phrases.** Si un beat contient deux faits, on le coupe en deux.

- **2ᵉ personne, au présent.** « Tu nais », « Tu es sur le plateau », « Tu as quatorze ans ». Le passé est réservé au flashback.
- **De 8 à 20 mots par beat.** Au-delà, le beat dépasse ~6 s et l'image s'use.
- **Un fait toutes les 2 à 4 s.** Aucune phrase de remplissage (« Et ce n'est pas tout », « Saviez-vous que… »).
- **Concret avant abstrait.** Un chiffre, un nom, un objet : « six jours de bateau » plutôt que « très loin ».
- **Le chiffre fait image.** Chaque nombre doit avoir sa mécanique visuelle ([guide-sujets.md](guide-sujets.md) §4).
- **Relances entre les beats**, pour que la phrase suivante soit attendue :
  - la question (« Tes plus proches voisins ? À deux mille quatre cents kilomètres. ») ;
  - le « Normal : » qui justifie un fait par un autre (« Tu t'appelles Uteau Glass. Normal : ici, il n'existe que sept noms de famille. ») ;
  - le « Mais » du retournement, une seule fois par vidéo pour garder sa force ;
  - le saut sur le fil (« À seize ans… », « Quatorze heures… », « Jour trois du tournage… »).
- **Le suspens à l'oral** : « … » avant le mot-clé (« évacuée… en Angleterre »). Deux fois maximum par vidéo, **jamais dans l'accroche** (beat 01).
- **Mot-clé à l'écran : 4 mots maximum**, la chose à retenir du beat, pas une reprise de la phrase.
- **Ton par défaut : complice, amusé, jamais moqueur** envers les gens réels. Mode Game over : sobre (§4).
- **Texte TTS** : « Uteau » pour Uto, sigles épelés, nombres en lettres (règles complètes dans `CLAUDE.md`).
  À l'écran, les nombres restent en chiffres.

---

## 2 bis. L'écran : presque rien à lire

Retour des spectateurs (2026-12-21) : **l'écran était trop chargé**. Les yeux sont sur les sous-titres la plupart du temps,
il ne reste qu'un coup d'œil pour l'animation.

- **Un seul pop-up par vidéo : le quiz A/B** (question, puis réponse). Aucun pour les modes Speedrun et Game over.
- **Supprimés** : FAIT DÉBLOQUÉ, checkpoints, compteur ⏳ et mots-clés en bannière (hors texte d'accroche). `npm run check` les refuse.
- **Une idée par plan, grosse et lisible d'un coup d'œil** : un sujet en grand, un mouvement. Pas d'inventaire, de jauge,
  d'étiquettes ni de texte à lire dans le décor, sauf si c'est le fait lui-même (un seul élément, très gros).
- Le **fil** d'un mode (§4) se raconte par la voix et par le décor (âge du personnage, lumière, lieu), sans bannière.

---

## 3. Où placer chaque fait

Le brief classe les faits du plus fort au plus faible. La trame leur donne une place :

| Rang dans le brief | Place dans la trame |
|---|---|
| **Fait n°1** (le plus surprenant **et** le plus facile à se représenter) | Acte 1, l'accroche (§1 bis). On ne le garde **jamais** pour la fin : sans lui, personne ne reste. Entre un superlatif et une situation concrète, c'est la situation qui va en accroche |
| **Fait n°2** | Acte 6, la chute (ou acte 5 s'il est lui-même un retournement) |
| **Le retournement** | Acte 5 |
| **Le chiffre d'ancrage** (taille, date, nombre) | Acte 2 |
| **La question A/B** | Acte 3, sur un fait chiffré dont la bonne réponse surprend |
| **Faits n°3 à n°7** | Actes 3 et 4, **du plus faible au plus fort** (crescendo) |
| Faits au-delà, ou sans image | Coupés, ou glissés dans un écran de chargement « ASTUCE : … » (0 ou 1 par vidéo) |
| Faits ⚠️ incertains | Formulés comme tels (« on raconte que… »), jamais en accroche |

Aucun compteur ni pop-up de fait : un fait fort se marque par l'image (gros plan, mouvement franc), pas par une bannière (§2 bis).

---

## 4. Les variantes par mode

Chaque mode garde les 7 actes, mais change **le fil** (ce qui fait avancer la vidéo),
l'accroche et la boucle. Les modes eux-mêmes sont décrits dans [da/univers.md](da/univers.md) §3.

### Nouvelle partie (35–45 s) : vivre une vie
- **Fil** : les âges de Uto (naissance → 6 ans → 16 ans → 30 ans → vieillesse). L'âge se voit sur Uto.
- **Accroche** : la règle, l'image ou la conséquence la plus étrange du lieu (§1 bis), pas le superlatif. « Tu viens de naître à [lieu] » ouvre le beat 02 (« Normal : tu viens de naître à… »).
- **Installation** : prénom et nom de « tu » (avec le fait qui l'explique), géographie, accès au reste du monde.
- **Montée** : école, travail, famille ; chaque âge apporte un fait sur la société.
- **Retournement** : l'événement historique qui a bousculé le lieu (flashback sépia).
- **Chute** : la vieillesse, l'image tendre du quotidien qui ne change pas.
- **Boucle** : « Où vas-tu naître la prochaine fois ? »

### Voyage dans le temps (35–45 s) : vivre une journée historique
- **Fil** : les heures de la journée (horloge rétro, aiguilles qui reculent puis avancent). L'heure se voit à la lumière.
- **Accroche** : ce qui va arriver, dit en premier (« Dans six heures, [événement]. Et tu es [qui]. »). La date exacte passe au beat 02.
- **Lancement** : l'horloge recule jusqu'à la date ; carte de niveau « NIVEAU [année] ».
- **Installation** : qui tu es, ce que tu vois, manges, crains (les gens ordinaires).
- **Montée** : les heures qui mènent au moment clé ; la tension monte.
- **Retournement** : le détail, le hasard ou l'erreur qui a tout fait basculer.
- **Chute** : retour au présent (sépia → couleur) avec **la trace aujourd'hui** (une rue, une expression, une habitude).
- **Boucle** : « À quelle date tu veux remonter la prochaine fois ? »

### Coulisses (35–45 s) : vivre un tournage ou une création
- **Fil** : les étapes de fabrication (casting → premier jour → la scène X → montage → sortie). L'étape se voit au décor.
- **Accroche** : le secret ou le problème, avec **le titre du film** (« Dans [film], [le détail que tout le monde a vu]. Et [le secret]. »). L'image 0 évoque le film (salle de cinéma du kit avec l'écran, objet culte).
- **Lancement** : « Tu es [figurant, cascadeur, accessoiriste] sur le tournage, en [année]. » + carte de niveau.
- **Installation** : ton métier sur le plateau, les contraintes (budget, délais, technique).
- **Montée** : les problèmes de tournage et les solutions bricolées.
- **Retournement** : ce que le spectateur n'a jamais remarqué, ou l'accident qui est resté dans le film.
- **Chute** : la sortie, le succès ou l'échec, ce que ton travail est devenu.
- **Boucle** : « Sur quel tournage tu veux te glisser la prochaine fois ? »

### Speedrun (20–30 s) : un seul fait, chrono à l'écran
Trame resserrée en **5 actes, 60–90 mots, 5 à 7 beats**.

| Acte | Temps (25 s) | Rôle |
|---|---|---|
| Accroche + chrono | 0–3 s | La question ou la fausse croyance (« Tu crois que [croyance] ? ») |
| Fausse piste | 3–8 s | Ce que tout le monde pense, présenté sérieusement |
| Révélation | 8–16 s | Le fait, en **une seule image géante** |
| Preuve | 16–22 s | La source ou le détail qui rend le fait indiscutable |
| Boucle | 22–25 s | Chrono arrêté (« Fait débloqué en vingt-deux secondes ») + question pour le suivant |

Pas de quiz (pas le temps).

### Boss (35–45 s) : démonter un mythe ou un personnage
- **Fil** : la barre de vie du boss. Chaque preuve est une attaque qui la fait descendre.
- **Accroche** : le mythe démenti d'emblée (« [Personnage] n'a jamais [mythe]. ») + grand sprite du boss.
- **Lancement** : « BOSS : [nom] », barre de vie pleine, fiche de stats RPG.
- **Installation** : d'où vient le mythe, pourquoi on y croit (le boss est fort).
- **Montée** : 3 attaques = 3 preuves, de la plus faible à la plus forte ; la barre descend à chaque fois.
- **Retournement** : la dernière attaque, la vraie origine du mythe (souvent plus surprenante que le mythe lui-même).
- **Chute** : boss vaincu, la vérité en une phrase.
- **Boucle** : « Quel boss on affronte la prochaine fois ? »

### Game over (45–75 s) : une histoire qui finit mal
Même squelette, **ton sobre** ([da/univers.md](da/univers.md) §5) : pas de scintillement, pas de choix A/B ludique, musique lente, palette désaturée.
- **Fil** : le compte à rebours vers la catastrophe (dates ou heures).
- **Accroche** : le fait le plus fort, sans effet de manche.
- **Installation et montée** : les signaux ignorés, les décisions qui mènent au drame, vécues par « tu ».
- **Retournement** : le détail qui aurait pu tout changer.
- **Chute** : le bilan, en chiffres et sans pathos, puis ce qui a changé depuis (une loi, une norme, une mémoire).
- **Boucle** : écran GAME OVER sobre ; une phrase de mémoire à la place d'une question enjouée.

### Easter egg (30–45 s) : un détail caché
- **Fil** : un zoom progressif vers le détail (plan large → moyen → gros plan).
- **Accroche** : le détail nommé tout de suite (« Dans [œuvre], il y a [détail] que personne ne voit. »), pas un teaser vague.
- **Installation** : le contexte en un beat.
- **Montée** : 2 ou 3 indices, chacun plus précis (le zoom se resserre).
- **Retournement** : le détail révélé, et son explication.
- **Chute** : pourquoi il est là, ou combien de temps il est resté inaperçu.
- **Boucle** : « Maintenant, tu ne verras plus que ça. » (invite à revoir l'œuvre ou la vidéo)

---

## 5. La méthode : du brief au script en 5 passes

À appliquer par l'agent à l'étape 3 du [pipeline](pipeline.md), une fois le brief validé.

1. **Inventaire.** Lister les faits du brief avec leur rang, leur certitude et leur mécanique visuelle.
   Un fait sans mécanique visuelle descend dans le classement.
2. **Fil et mode.** Reprendre le mode du brief et sa variante (§4). Écrire la liste des étapes du fil
   (ex. « naissance, 6 ans, 16 ans, 1961, 30 ans, vieillesse »).
3. **Placement.** Remplir la colonne « Acte » du tableau des beats de `script.md` avec les faits, selon le §3.
   À ce stade, une ligne par beat et 3 à 5 mots par fait, sans rédiger.
4. **Rédaction.** Écrire la voix off beat par beat avec les règles du §2, puis le visuel de chaque beat (une idée, §2 bis).
   Compter les mots par acte et ajuster au budget du §1.
5. **Version TTS et fact-check.** Dériver le bloc TTS (nombres en lettres, sigles épelés, « Uteau »)
   et remplir le tableau des sources, chaque fait marqué ✅ ou ⚠️.

---

## 6. La relecture du script

Avant de présenter le script à l'utilisateur :

- [ ] **Test de l'inconnu** : lue à quelqu'un qui n'a jamais vu la chaîne, l'accroche seule fait-elle dire « quoi ?! » ou « comment ça ? » ?
- [ ] **Test du premier mot** : la première phrase apprend-elle déjà quelque chose ? Rien d'introductif, aucun « … », pas de jargon de jeu.
- [ ] **Test muet** : le texte d'accroche (`hook`, 6 mots max) suffit-il à comprendre le sujet sans le son ?
- [ ] **Test du pouce** (étape 4 du pipeline) : le still de l'image 0 (`npm run still -- <slug> 0`) ferait-il une bonne vignette ?
- [ ] **Test du « je ne savais pas »** : chaque fait gardé apprend-il quelque chose à un curieux ([guide-sujets.md](guide-sujets.md) §0) ?
- [ ] **Test du crescendo** : les faits des actes 3 et 4 montent-ils en intensité ?
- [ ] **Test de la coupe** : chaque beat apporte-t-il un fait nouveau ? Un beat qu'on peut supprimer sans rien perdre est supprimé.
- [ ] **Test du fil** : sait-on toujours *où on en est* (âge, heure, étape, barre de vie) ?
- [ ] **Test du retournement** : y a-t-il un vrai « Mais… » qui change le regard, et un seul ?
- [ ] **Test de la boucle** : la dernière phrase renvoie-t-elle au début ou au prochain niveau ?
- [ ] **Budget** : total de mots dans la fourchette du mode (40 s ≈ 115–130 mots), aucun beat au-delà de 20 mots, accroche ≤ 14 mots.
- [ ] **UI** : un seul quiz A/B (aucun en Speedrun et Game over), aucun autre pop-up (§2 bis).
- [ ] **Test du sujet et de l'envie** : après l'accroche seule, sait-on de quoi parle la vidéo, et quelle réponse on attend ?
- [ ] **Faits** : tous ✅, ou ⚠️ formulés comme incertains.

---

## 7. Exemple : geo-01 dans la trame

[episodes/geo-01-tristan-da-cunha/script.md](../episodes/geo-01-tristan-da-cunha/script.md), mode Nouvelle partie, 13 beats.
Écrit **avant les règles d'accroche et d'écran** (§1 bis, §2 bis : ses checkpoints et FAIT DÉBLOQUÉ n'existent plus) : avec elle, le beat 01 deviendrait « Sur ton île, il n'existe que sept noms de famille. »
(texte d'accroche : `7 NOMS\nPOUR TOUTE L'ÎLE`), et le beat 02 « Normal : tu viens de naître à Tristan da Cunha, deux cent quarante habitants. »

| Acte | Beats | Contenu | Fil / UI |
|---|---|---|---|
| 1. Accroche | 01 | « Tu viens de naître… sur l'île habitée la plus isolée du monde. » (fait n°1) | PRESS START, mot-clé |
| 2. Lancement | 02 | Tristan da Cunha, 240 habitants, un seul village (chiffre d'ancrage) | carte de niveau |
| 3. Installation | 03–06 | 7 noms de famille, voisins à 2 400 km, pas d'aéroport, code postal | naissance ; choix A/B au beat 04 ; 3 FAIT DÉBLOQUÉ |
| 4. Montée | 07–08 | une seule école et des cousins, la pêche à la langouste | checkpoints 6 ANS, 16 ANS |
| 5. Retournement | 09–10 | « Mais en 1961, le volcan… évacuée en Angleterre », retour et port de Calshot | checkpoint 1961 (flashback sépia), FAIT DÉBLOQUÉ |
| 6. Chute | 11–12 | mariage avec presque toute l'île, vieillesse et patates | checkpoint 30 ANS |
| 7. Boucle | 13 | « Niveau terminé. Où vas-tu naître la prochaine fois ? » | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ |
