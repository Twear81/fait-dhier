# La trame : transformer un sujet en script

Un script de *Fait d'hier* ne s'écrit pas à partir d'une page blanche.
On **coule le sujet dans une trame** : un squelette fixe d'actes, avec pour chacun un rôle, une durée, un budget de mots et une UI de jeu.

```
SUJET (brief.md : faits classés, « tu », retournement)
   +  TRAME (ce fichier : squelette universel + variante du mode)
   =  SCRIPT (script.md : beats, texte TTS, fact-check)
```

La trame garantit que chaque vidéo a la même ossature (on reconnaît la chaîne, la rétention tient) ;
le sujet apporte ce qui la rend unique. Si un sujet ne rentre dans aucune trame, c'est un signal :
soit il manque de matière, soit il faut un nouveau mode (voir [da/univers.md](da/univers.md) §3).

- §1 Le squelette universel (tous les modes)
- §2 Les règles d'écriture
- §3 Où placer chaque fait
- §4 Les variantes par mode
- §5 La méthode : du brief au script en 5 passes
- §6 La relecture du script
- §7 Exemple : geo-01 dans la trame

---

## 1. Le squelette universel

Repères pour une vidéo de **60 s ≈ 170–190 mots** (≈ 3 mots/s, voix après atempo) et **11 à 15 beats**.
Pour une autre durée, on garde les proportions (en % de la durée).

| Acte | Temps (60 s) | % | Beats | Mots | Rôle | UI de jeu |
|---|---|---|---|---|---|---|
| **1. Accroche** | 0–3 s | 0–5 % | 1 | ≤ 12 | Arrêter le pouce : le fait le plus fort, à la 2ᵉ personne, lisible sans le son | flash PRESS START (0,3 s), grand mot-clé |
| **2. Lancement** | 3–7 s | 5–12 % | 1 | 10–15 | Nommer le niveau et poser **le chiffre d'ancrage** | carte de niveau |
| **3. Installation** | 7–20 s | 12–33 % | 3–4 | 40–50 | Faire entrer dans la peau de « tu » : règles du monde, quotidien, premiers faits | 1–2 FAIT DÉBLOQUÉ, **choix A/B vers 12–15 s** |
| **4. Montée** | 20–40 s | 33–67 % | 3–4 | 50–60 | Avancer sur **le fil** du mode (âges, heures, étapes, preuves) ; chaque fait plus fort que le précédent | checkpoints, 1–2 FAIT DÉBLOQUÉ |
| **5. Retournement** | 40–50 s | 67–83 % | 1–2 | 25–35 | « Mais… » : l'événement, la révélation ou la contradiction qui change le regard | checkpoint ou flashback sépia, FAIT DÉBLOQUÉ |
| **6. Chute** | 50–55 s | 83–92 % | 1 | 10–15 | Le 2ᵉ fait le plus fort, ou l'image émotionnelle qui clôt la vie, la journée, le mythe | aucun pop : on laisse respirer |
| **7. Boucle** | 55–60 s | 92–100 % | 1 | ≤ 10 | Fermer le niveau, ouvrir le suivant : une question qui renvoie au début ou à la série | NIVEAU TERMINÉ, ⏳ n/n, SKIN DÉBLOQUÉ, logo (fin 0,8 s après la question) |

Deux points de relance à ne jamais supprimer : le **choix A/B** (≈ 20–25 % de la durée), quand l'attention retombe après l'accroche,
et le **retournement** (≈ 70 %), quand le spectateur commence à se sentir « servi ».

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
- **Le suspens à l'oral** : « … » avant le mot-clé (« évacuée… en Angleterre »). Deux fois maximum par vidéo.
- **Mot-clé à l'écran : 4 mots maximum**, la chose à retenir du beat, pas une reprise de la phrase.
- **Ton par défaut : complice, amusé, jamais moqueur** envers les gens réels. Mode Game over : sobre (§4).
- **Texte TTS** : « Uteau » pour Uto, sigles épelés, nombres en lettres (règles complètes dans `CLAUDE.md`).
  À l'écran, les nombres restent en chiffres.

---

## 3. Où placer chaque fait

Le brief classe les faits du plus fort au plus faible. La trame leur donne une place :

| Rang dans le brief | Place dans la trame |
|---|---|
| **Fait n°1** (le plus fort) | Acte 1, l'accroche. On ne le garde **jamais** pour la fin : sans lui, personne ne reste |
| **Fait n°2** | Acte 6, la chute (ou acte 5 s'il est lui-même un retournement) |
| **Le retournement** | Acte 5 |
| **Le chiffre d'ancrage** (taille, date, nombre) | Acte 2 |
| **La question A/B** | Acte 3, sur un fait chiffré dont la bonne réponse surprend |
| **Faits n°3 à n°7** | Actes 3 et 4, **du plus faible au plus fort** (crescendo) |
| Faits au-delà, ou sans image | Coupés, ou glissés dans un écran de chargement « ASTUCE : … » (0 ou 1 par vidéo) |
| Faits ⚠️ incertains | Formulés comme tels (« on raconte que… »), jamais en accroche |

Le nombre de **FAIT DÉBLOQUÉ** (3 à 6) se décide ici : un sablier par fait vraiment surprenant, pas par beat.
Le compteur du HUD (⏳ n) annonce ce total dès le début : il crée une attente (« il en reste combien ? »).

---

## 4. Les variantes par mode

Chaque mode garde les 7 actes, mais change **le fil** (ce qui fait avancer la vidéo et sert de checkpoint),
l'accroche et la boucle. Les modes eux-mêmes sont décrits dans [da/univers.md](da/univers.md) §3.

### Nouvelle partie (≈ 60 s) : vivre une vie
- **Fil** : les âges de Uto (naissance → 6 ans → 16 ans → 30 ans → vieillesse). Checkpoint = un âge.
- **Accroche** : « Tu viens de naître… [superlatif du lieu]. »
- **Installation** : prénom et nom de « tu » (avec le fait qui l'explique), géographie, accès au reste du monde.
- **Montée** : école, travail, famille ; chaque âge apporte un fait sur la société.
- **Retournement** : l'événement historique qui a bousculé le lieu (flashback sépia).
- **Chute** : la vieillesse, l'image tendre du quotidien qui ne change pas.
- **Boucle** : « Où vas-tu naître la prochaine fois ? »

### Voyage dans le temps (≈ 60 s) : vivre une journée historique
- **Fil** : les heures de la journée (horloge rétro, aiguilles qui reculent puis avancent). Checkpoint = une heure.
- **Accroche** : « [Date], [heure]. Tu es [qui] et dans [n] heures, [ce qui va arriver]. »
- **Lancement** : l'horloge recule jusqu'à la date ; carte de niveau « NIVEAU [année] ».
- **Installation** : qui tu es, ce que tu vois, manges, crains (les gens ordinaires).
- **Montée** : les heures qui mènent au moment clé ; la tension monte.
- **Retournement** : le détail, le hasard ou l'erreur qui a tout fait basculer.
- **Chute** : retour au présent (sépia → couleur) avec **la trace aujourd'hui** (une rue, une expression, une habitude).
- **Boucle** : « À quelle date tu veux remonter la prochaine fois ? »

### Coulisses (≈ 60 s) : vivre un tournage ou une création
- **Fil** : les étapes de fabrication (casting → premier jour → la scène X → montage → sortie). Checkpoint = une étape.
- **Accroche** : « Tu es [figurant, cascadeur, accessoiriste] sur [œuvre], et [le problème ou le secret]. »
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
| Révélation | 8–16 s | Le fait, en **un seul FAIT DÉBLOQUÉ géant** |
| Preuve | 16–22 s | La source ou le détail qui rend le fait indiscutable |
| Boucle | 22–25 s | Chrono arrêté (« Fait débloqué en vingt-deux secondes ») + question pour le suivant |

Pas de choix A/B (pas le temps), pas de checkpoint.

### Boss (≈ 60 s) : démonter un mythe ou un personnage
- **Fil** : la barre de vie du boss. Chaque preuve est une attaque qui la fait descendre.
- **Accroche** : « Tu crois que [mythe] ? » + grand sprite du boss.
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
- **Accroche** : « Tu as vu [œuvre, lieu, objet] cent fois. Tu n'as jamais remarqué [teaser]. »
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
2. **Fil et mode.** Reprendre le mode du brief et sa variante (§4). Écrire la liste des checkpoints du fil
   (ex. « naissance, 6 ans, 16 ans, 1961, 30 ans, vieillesse »).
3. **Placement.** Remplir la colonne « Acte » du tableau des beats de `script.md` avec les faits, selon le §3.
   À ce stade, une ligne par beat et 3 à 5 mots par fait, sans rédiger.
4. **Rédaction.** Écrire la voix off beat par beat avec les règles du §2, puis le visuel et l'UI de chaque beat.
   Compter les mots par acte et ajuster au budget du §1.
5. **Version TTS et fact-check.** Dériver le bloc TTS (nombres en lettres, sigles épelés, « Uteau »)
   et remplir le tableau des sources, chaque fait marqué ✅ ou ⚠️.

---

## 6. La relecture du script

Avant de présenter le script à l'utilisateur :

- [ ] **Test du pote** : l'accroche lue seule donne-t-elle envie d'entendre la suite ?
- [ ] **Test muet** : le premier mot-clé à l'écran suffit-il à comprendre le sujet ?
- [ ] **Test du crescendo** : les faits des actes 3 et 4 montent-ils en intensité ?
- [ ] **Test de la coupe** : chaque beat apporte-t-il un fait nouveau ? Un beat qu'on peut supprimer sans rien perdre est supprimé.
- [ ] **Test du fil** : sait-on toujours *où on en est* (âge, heure, étape, barre de vie) ?
- [ ] **Test du retournement** : y a-t-il un vrai « Mais… » qui change le regard, et un seul ?
- [ ] **Test de la boucle** : la dernière phrase renvoie-t-elle au début ou au prochain niveau ?
- [ ] **Budget** : total de mots dans la fourchette du mode, aucun beat au-delà de 20 mots.
- [ ] **UI** : 3 à 6 FAIT DÉBLOQUÉ, 1 ou 2 choix A/B (sauf Speedrun et Game over), checkpoints = étapes du fil.
- [ ] **Faits** : tous ✅, ou ⚠️ formulés comme incertains.

---

## 7. Exemple : geo-01 dans la trame

[episodes/geo-01-tristan-da-cunha/script.md](../episodes/geo-01-tristan-da-cunha/script.md), mode Nouvelle partie, 13 beats.

| Acte | Beats | Contenu | Fil / UI |
|---|---|---|---|
| 1. Accroche | 01 | « Tu viens de naître… sur l'île habitée la plus isolée du monde. » (fait n°1) | PRESS START, mot-clé |
| 2. Lancement | 02 | Tristan da Cunha, 240 habitants, un seul village (chiffre d'ancrage) | carte de niveau |
| 3. Installation | 03–06 | 7 noms de famille, voisins à 2 400 km, pas d'aéroport, code postal | naissance ; choix A/B au beat 04 ; 3 FAIT DÉBLOQUÉ |
| 4. Montée | 07–08 | une seule école et des cousins, la pêche à la langouste | checkpoints 6 ANS, 16 ANS |
| 5. Retournement | 09–10 | « Mais en 1961, le volcan… évacuée en Angleterre », retour et port de Calshot | checkpoint 1961 (flashback sépia), FAIT DÉBLOQUÉ |
| 6. Chute | 11–12 | mariage avec presque toute l'île, vieillesse et patates | checkpoint 30 ANS |
| 7. Boucle | 13 | « Niveau terminé. Où vas-tu naître la prochaine fois ? » | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ |
