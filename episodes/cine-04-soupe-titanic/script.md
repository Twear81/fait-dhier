# Épisode 04 (Cinéma) : la soupe droguée de Titanic

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> Relecture avant validation : trame §6.

Monde : 🎬 Cinéma · Mode : « Coulisses » · Durée visée : ≈ 42 s (122 mots, 11 beats)
Accroche : « Le tournage de Titanic ? Toute l'équipe droguée par une soupe. » · texte à l'écran : `TITANIC :\nSOUPE DROGUÉE`
Avatar : **Uto**, machiniste de l'équipe de nuit. Skin « Rescapé de la soupe » (sweat noir d'équipe, gants de travail, lampe frontale, talkie-walkie, bol de soupe ; écharpe orange). Il n'apparaît qu'à partir du beat 02.
Fil (checkpoints) : CANTINE → PLATEAU → HÔPITAL → ENQUÊTE.

## Choix d'écriture

- **Accroche.** Le titre du film arrive dès le 4ᵉ mot, et la situation (une soupe, une équipe droguée) se comprend sans contexte. Le beat 01 doit tenir en 4 s, soit 10 mots environ.
  - **A (recommandée)** : « Le tournage de Titanic ? Toute l'équipe droguée par une soupe. » (10 mots) · écran : `TITANIC :\nSOUPE DROGUÉE`
  - B : « Sur le tournage de Titanic, quelqu'un a drogué la soupe. » (10 mots) · écran : `TITANIC :\nSOUPE DROGUÉE`. Elle annonce le mystère (« quelqu'un »), mais on perd l'ampleur.
  - C : « Titanic : une soupe droguée envoie cinquante personnes à l'hôpital. » (9 mots) · écran : `TITANIC :\n50 À L'HÔPITAL`. Elle est plus chiffrée, mais le beat 08 devient alors une redite.
- **Corrections au texte d'origine.**
  - **Le nombre** : « 80 à l'hôpital » ne tient pas. Les sources donnent entre 50 et 80 malades et parlent de « dozens » à l'hôpital ; Canadaland en compte plus de cinquante. La voix dit donc « plus de cinquante personnes à l'hôpital ».
  - **Le PCP** : c'est un anesthésiant aux effets hallucinogènes. La voix dit « une drogue puissante qui fait halluciner ».
  - **Le soupçon d'intoxication** : il devient le quiz A/B. Tout le monde a d'abord cru à des coquillages avariés, c'est la fausse croyance de la nuit.
  - **Cameron à l'hôpital** : ce n'est pas établi par les sources lues. La voix dit seulement qu'il est « touché », ce qui est sûr.
- **Le stylo** : c'est le récit de Cameron (Vanity Fair, 2017, repris par Slashfilm). L'endroit exact de la blessure (le visage, selon certains articles) n'est pas confirmé : la voix dit « lui plante un stylo », sans préciser où, et l'image le montre à la main.
- **Paxton** : sa phrase exacte est « j'étais si angoissé que je voulais respirer dans un sac en papier ». La voix dit « veut respirer dans un sac en papier ».
- **« Trente ans plus tard »** : de 1996 à 2026. Ce sera à ajuster si la vidéo sort en 2027.
- **La chute** : c'est le seul indice officiel, tiré du rapport de police publié en 2024 (le coupable était « non-résident et hors du pays »). La voix dit « sans doute pas du coin », pour rester prudent.
- **Écartés** :
  - la recette disputée (homard, palourdes ou moules) : elle part dans la légende et dans le commentaire épinglé ;
  - le « dernier jour de tournage » (jour 21 sur 21 en Nouvelle-Écosse) : il coûtait des mots sans ajouter d'image ;
  - la piste de l'employé renvoyé, pour ne désigner personne.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[CP]` checkpoint · `[★]` fait débloqué · `[?]` choix

| # | Acte | Voix off | Visuel | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Le tournage de Titanic ? Toute l'équipe droguée par une soupe. | Image 0 : la marmite fumante en gros plan, une louche, une fumée violette qui forme une spirale ; derrière, des silhouettes d'équipe qui vacillent sous un projecteur | texte d'accroche (`hook`), aucun HUD |
| 02 | 2. Lancement | Tu es machiniste, une nuit d'août 1996, au Canada. | Plateau de nuit sur un quai (kit plateau) : projecteurs, câbles, caméra ; Uto en skin « Rescapé de la soupe » traverse avec un câble sur l'épaule | PRESS START · `[CARTE]` MONDE 3 · CINÉMA · `[CP]` CANTINE |
| 03 | 3. Installation | Au menu : une soupe aux fruits de mer. Si bonne que tu te ressers. | Tente-cantine (nouveau) : le cuisinier (générique) remplit le bol d'Uto ; Uto revient tendre son bol, deuxième louche | — |
| 04 | 3. Installation | Une heure plus tard, tout le plateau vacille. Des coquillages pas frais ? | Le plateau qui tangue (léger roulis de l'image), des étoiles au-dessus des têtes | `[CP]` PLATEAU |
| 05 | 3. Installation | Non : du PCP, une drogue puissante qui fait halluciner. | Retour sur la marmite : la fumée devient violette et tourbillonne, des spirales pixel ; choix COQUILLAGES / DROGUE, réponse sur « PCP » | `[?]` COQUILLAGES / DROGUE · mot-clé DU PCP |
| 06 | 4. Montée | Certains rient, d'autres pleurent. Bill Paxton veut respirer dans un sac en papier. | L'équipe en sprites : l'un rit, l'autre pleure ; une silhouette (Paxton, non caricaturé) souffle dans un sac en papier qui se gonfle et se dégonfle | — |
| 07 | 4. Montée | Même James Cameron est touché. Un membre de l'équipe lui plante un stylo. | Fauteuil du réalisateur et moniteur ; silhouette de Cameron (casquette) qui tangue ; un stylo pixel surgit, « AÏE » | `[★]` UN STYLO |
| 08 | 4. Montée | Bilan : plus de cinquante personnes à l'hôpital. | Façade d'hôpital de nuit (nouveau), file d'ambulances aux gyrophares, compteur qui grimpe jusqu'à 50+ | `[CP]` HÔPITAL · `[★]` 50 À L'HÔPITAL |
| 09 | 5. Retournement | Mais le coupable ? Trente ans plus tard, personne ne sait qui a fait le coup. | Bureau d'enquête (nouveau) : dossier « SOUPE · 1996 », tampon rouge « NON RÉSOLU » qui claque | `[CP]` ENQUÊTE · `[★]` NON RÉSOLU |
| 10 | 6. Chute | Seul indice de la police : il n'était sans doute pas du coin. | Silhouette « SUSPECT ? » vide dans le dossier, une flèche qui sort de la carte du Canada | aucun pop |
| 11 | 7. Boucle | Et toi, tu reprends de la soupe ? | Uto regarde son bol, hésite ; NIVEAU TERMINÉ, SKIN DÉBLOQUÉ « Rescapé de la soupe », logo | NIVEAU TERMINÉ · ⏳ 4/4 |

Mots par acte : accroche 10 · lancement 9 · installation 36 · montée 33 · retournement 15 · chute 12 · boucle 7 = **122 mots**, soit ≈ 42 s à 2,9 mots/s.

## Texte envoyé au TTS

(« Uto » s'écrit « Uteau » ; sigles épelés ; nombres en lettres. Une ligne par beat.)

```
Le tournage de Titanic ? Toute l'équipe droguée par une soupe.
Tu es machiniste, une nuit d'août mille neuf cent quatre-vingt-seize, au Canada.
Au menu : une soupe aux fruits de mer. Si bonne que tu te ressers.
Une heure plus tard, tout le plateau vacille. Des coquillages pas frais ?
Non : du pé cé pé, une drogue puissante qui fait halluciner.
Certains rient, d'autres pleurent. Bill Paxton veut respirer dans un sac en papier.
Même James Cameron est touché. Un membre de l'équipe lui plante un stylo.
Bilan : plus de cinquante personnes à l'hôpital.
Mais le coupable ? Trente ans plus tard, personne ne sait qui a fait le coup.
Seul indice de la police : il n'était sans doute pas du coin.
Et toi, tu reprends de la soupe ?
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-04-soupe-titanic 0`).

### TikTok / Reels
- **Légende** : Titanic : en 1996, quelqu'un a versé du PCP dans la soupe de l'équipe de tournage. Plus de 50 personnes à l'hôpital, James Cameron touché, et le coupable court toujours. Même la recette fait débat : homard, palourdes ou moules ? Toi, tu reprends de la soupe ?
- **Hashtags** : #titanic #jamescameron #tournage #cinema #anecdote
- **Commentaire épinglé** : Sources : rapport de la police d'Halifax publié en 2024 (Global News, CTV) ; témoignages de l'équipe (Variety, 2022) ; James Cameron (Vanity Fair, 2017 ; CBC Q, 2023) ; Bill Paxton via Slashfilm.

### YouTube Shorts
- **Titre** : Sur le tournage de Titanic, quelqu'un a drogué la soupe de l'équipe
- **Description** : En 1996, au Canada, la soupe de l'équipe de Titanic est droguée au PCP, et le coupable n'a jamais été retrouvé.
  Sources : Global News (2024) ; CTV Atlantic (2024) ; Variety (2022) ; Slashfilm (2022) ; CBC Q avec Tom Power (2023) ; Canadaland (2025).
- **Hashtags** : #titanic #jamescameron #cinema

## Fact-check
| Fait | Statut (✅ / ⚠️) | Source |
|---|---|---|
| Le 9 août 1996, à Dartmouth (Nouvelle-Écosse, Canada), la soupe de fruits de mer servie à l'équipe de *Titanic* contenait du PCP | ✅ | [Global News, 2024 (rapport de police)](https://globalnews.ca/news/10462345/titanic-movie-set-pcp-chowder-halifax-details) ; [Slashfilm](https://www.slashfilm.com/961541/titanics-production-took-a-wild-turn-due-to-some-pcp-laced-chowder) |
| Les scènes tournées en Nouvelle-Écosse sont les scènes modernes (sans DiCaprio ni Winslet) ; c'était le 21ᵉ et dernier jour prévu | ✅ (non dit à la voix) | [Global News, 2024](https://globalnews.ca/news/10462345/titanic-movie-set-pcp-chowder-halifax-details) |
| On a d'abord cru à une intoxication alimentaire (aux fruits de mer) | ✅ | Slashfilm ; [CBC Q, 2023](https://www.cbc.ca/1.6741386) (Cameron : « neural shellfish poisoning ») |
| Le PCP est un anesthésiant dissociatif aux effets hallucinogènes (« poussière d'ange ») | ✅ | connaissance pharmacologique générale |
| Des gens rient, d'autres pleurent ou vomissent ; Paxton voulait « respirer dans un sac en papier » | ✅ | Paxton, cité par [Slashfilm](https://www.slashfilm.com/961541/titanics-production-took-a-wild-turn-due-to-some-pcp-laced-chowder) ; [Variety, 2022](https://variety.com/2022/film/news/titanic-crew-members-drugged-pcp-clam-chowder-1235465618) |
| James Cameron est touché (« Fix me. There's something wrong with me ») | ✅ | [Global News, 2024](https://globalnews.ca/news/10462345/titanic-movie-set-pcp-chowder-halifax-details) ; [CBC Q, 2023](https://www.cbc.ca/1.6741386) |
| Un membre de l'équipe plante un stylo dans Cameron : « I'm sitting there bleeding and laughing » | ✅ pour le stylo / ⚠️ pour l'endroit (le visage, non confirmé : la voix ne le dit pas) | Cameron, Vanity Fair (déc. 2017), via [Slashfilm](https://www.slashfilm.com/961541/titanics-production-took-a-wild-turn-due-to-some-pcp-laced-chowder) |
| Plus de cinquante personnes à l'hôpital | ✅ (« plus de cinquante » ; les chiffres varient de 50 à 80 selon les sources) | Entertainment Weekly (1996) via Slashfilm ; [Canadaland, 2025](https://www.canadaland.com/podcast/1216-titanic-mystery-who-spiked-the-chowder/) ; Global News (« about 80 ») |
| Le coupable n'a jamais été identifié | ✅ | Variety ; Slashfilm ; [CTV Atlantic, 2024](https://atlantic.ctvnews.ca/more/person-responsible-for-1996-drugging-of-titanic-crew-likely-not-a-local-halifax-police-1.6888018) |
| Selon la police, le coupable était sans doute « non-résident » et hors du pays | ✅ (déclaration de la police ; formulé « sans doute ») | [CTV Atlantic, 2024](https://atlantic.ctvnews.ca/more/person-responsible-for-1996-drugging-of-titanic-crew-likely-not-a-local-halifax-police-1.6888018) ; Global News |
| La soupe : homard (police), palourdes (Paxton), moules (Cameron) | ✅ (le désaccord ; légende uniquement) | Slashfilm ; Global News |
