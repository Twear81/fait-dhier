# Épisode 03 (Cinéma) : les bruits de Jurassic Park

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> Relecture avant validation : trame §6.

Monde : 🎬 Cinéma · Mode : « Coulisses » · Durée visée : ≈ 40 s (116 mots, 9 beats ; + ≈ 2 s si écran ASTUCE)
Accroche : « Le cri des vélociraptors de Jurassic Park ? Des tortues qui s'accouplent. » · texte à l'écran : `LES RAPTORS ?\nDES TORTUES`
Avatar : **Uto**, bruiteur dans le rôle de Gary Rydstrom. Skin « Chasseur de sons » (casque audio, perche à bonnette poilue, gilet multipoche, enregistreur en bandoulière ; écharpe orange). Il n'apparaît qu'à partir du beat 02.
Fil (checkpoints) : RAPTOR → T-REX → LE VRAI T-REX.

## Choix d'écriture

- **Accroche.** C'est le détail que tout le monde a entendu sans le connaître, et le titre du film est dit dès la 6ᵉ syllabe.
  - **A (retenue)** : « Le cri des vélociraptors de Jurassic Park ? Des tortues qui s'accouplent. » (11 mots) · écran : `LES RAPTORS ?\nDES TORTUES`
  - B : « Dans Jurassic Park, les raptors crient avec la voix de tortues en plein accouplement. » (14 mots, à la limite) · écran : `VOIX DE RAPTOR :\nDES TORTUES`
  - C : « Le rugissement du T-rex de Jurassic Park ? Un bébé éléphant. » (10 mots) · écran : `T-REX =\nBÉBÉ ÉLÉPHANT`. On perd alors le quiz du beat 04, et les tortues passent au beat 03.
- **« Personne n'a jamais entendu un dinosaure »** n'est plus le retournement. Cette phrase pose le problème du bruiteur au beat 02, et le vrai « Mais » est la science (beat 07).
- **Correction 1 : le T-rex.** La source la plus solide (Rydstrom lui-même, NPR 2013) parle du **bébé éléphant**, qui n'a poussé ce cri **qu'une seule fois** : il est réutilisé pour chaque rugissement.
  Le tigre et l'alligator viennent de sources secondaires (No Film School ; anecdotes IMDb d'après le livre *The Making of Jurassic Park*). La voix les dit en second plan (« mêlé de tigre et d'alligator »), sans les mettre en vedette.
- **Correction 2 : le verre d'eau.** D'après Lantieri lui-même (interview du DVD), la corde de guitare passait à travers la voiture jusqu'au sol, et **un technicien couché sous la voiture la pinçait**. Ce n'est donc pas « sous le tableau de bord » : on dit « sous la voiture ».
- **Le verre d'eau**, en bonus, est prévu sur un écran de chargement **ASTUCE muet** d'environ 2 s entre les beats 06 et 07. Il fait une respiration avant le « Mais ». Le moteur n'a pas encore de composant ASTUCE : on le confirme à la direction visuelle (étape 4). S'il saute, le fait passe dans la légende et le commentaire épinglé.
- **Le retournement** est formulé avec prudence : « sans doute », « pour les scientifiques ». C'est une déduction tirée des oiseaux et des crocodiles (Riede et al., 2016), pas une preuve fossile.
- **Écartés** : le brachiosaure (âne, vaches, baleines), le dilophosaure (cygne, singe hurleur, serpent à sonnette), la respiration de cheval dans la cuisine et les dauphins.
  Ce sont de bons faits, mais ils n'ajoutent pas de nouvelle image au fil raptor → T-rex. Ils sont gardés pour les commentaires.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[CP]` checkpoint · `[★]` fait débloqué · `[?]` choix

| # | Acte | Voix off | Visuel | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Le cri des vélociraptors de Jurassic Park ? Des tortues qui s'accouplent. | Image 0 (à trancher à l'étape 4) : le verre d'eau qui tremble sur le tableau de bord la nuit, avec une petite tortue posée à côté, ou bien une tortue en grand avec l'ombre d'un raptor derrière | texte d'accroche (`hook`), aucun HUD |
| 02 | 2. Lancement | Tu es Gary Rydstrom, le bruiteur du film. Problème : personne n'a jamais entendu un dinosaure. | Studio de bruitage (nouveau) : console, magnétos, écran où passe une silhouette de dinosaure muette ; Uto au casque | PRESS START · `[CARTE]` MONDE 3 · CINÉMA · `[CP]` RAPTOR |
| 03 | 3. Installation | Ton micro chez les tortues donne l'aboiement des raptors. Et leur sifflement ? Une oie. | Enclos (nouveau) : Uto tend la perche vers deux tortues (petit cœur pixel), la forme d'onde file vers un raptor ; puis une oie qui siffle, l'aile en l'air | `[★]` UNE OIE |
| 04 | 3. Installation | Et le rugissement du T-rex ? Un lion ? Non : un bébé éléphant. | Choix, puis un éléphanteau qui barrit, trompe levée | `[CP]` T-REX · `[?]` LION / BÉBÉ ÉLÉPHANT · `[★]` BÉBÉ ÉLÉPHANT |
| 05 | 4. Montée | Il n'a crié qu'une fois. Ce cri sert à tous les rugissements, mêlé de tigre et d'alligator. | Bande magnétique en boucle : un seul cri copié ×N ; trois cartes « ingrédients » (éléphant, tigre, alligator) qui tombent dans la console | `[★]` UN SEUL CRI |
| 06 | 4. Montée | Et quand le T-rex secoue sa proie ? Ton petit chien qui tire sur une corde. | Un minuscule chien qui secoue une corde, et l'ombre géante du T-rex qui reproduit le geste derrière lui | `[★]` TON CHIEN |
| — | (bonus, muet ≈ 2 s) | — | Écran de chargement : coupe de la voiture, un technicien couché dessous qui pince une corde, le verre qui ondule | ASTUCE : LE VERRE QUI TREMBLE ? UNE CORDE DE GUITARE |
| 07 | 5. Retournement | Mais pour les scientifiques, le vrai T-rex ne rugissait sans doute pas. Il grondait bouche fermée. | Le T-rex ouvre la gueule… rien ne sort ; il ferme la bouche, la gorge gonfle, un « hmmm » grave fait vibrer l'écran | `[CP]` LE VRAI T-REX · `[★]` BOUCHE FERMÉE |
| 08 | 6. Chute | Ton rugissement inventé te vaut quand même deux Oscars. | Deux statuettes pixel (génériques, pas la forme officielle) qui tombent dans l'inventaire d'Uto ; Uto lève le pouce | aucun pop |
| 09 | 7. Boucle | Et toi, à quel animal tu volerais sa voix ? | NIVEAU TERMINÉ, SKIN DÉBLOQUÉ « Chasseur de sons », logo | NIVEAU TERMINÉ · ⏳ 5/5 |

Mots par acte : accroche 11 · lancement 14 · installation 28 · montée 31 · retournement 17 · chute 8 · boucle 9 = **118 mots**, soit ≈ 40 s à 2,9 mots/s (+ 2 s d'ASTUCE).

## Texte envoyé au TTS

(« Uto » s'écrit « Uteau » ; sigles épelés ; nombres en lettres. Une ligne par beat. « Ti-rex » et « Ridstrom » forcent la prononciation.)

```
Le cri des vélociraptors de Jurassic Park ? Des tortues qui s'accouplent.
Tu es Gary Ridstrom, le bruiteur du film. Problème : personne n'a jamais entendu un dinosaure.
Ton micro chez les tortues donne l'aboiement des raptors. Et leur sifflement ? Une oie.
Et le rugissement du Ti-rex ? Un lion ? Non : un bébé éléphant.
Il n'a crié qu'une fois. Ce cri sert à tous les rugissements, mêlé de tigre et d'alligator.
Et quand le Ti-rex secoue sa proie ? Ton petit chien qui tire sur une corde.
Mais pour les scientifiques, le vrai Ti-rex ne rugissait sans doute pas. Il grondait bouche fermée.
Ton rugissement inventé te vaut quand même deux Oscars.
Et toi, à quel animal tu volerais sa voix ?
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-03-jurassic-park 0`).

### TikTok / Reels
- **Légende** : Jurassic Park : le cri des vélociraptors, ce sont des tortues qui s'accouplent. Et le T-rex ? Un bébé éléphant. Toi, tu volerais la voix de quel animal ?
- **Hashtags** : #jurassicpark #dinosaures #bruitage #cinema #anecdote
- **Commentaire épinglé** : Sources : Gary Rydstrom sur NPR (2013), Slashfilm, No Film School ; Riede et al., *Evolution* (2016) pour le T-rex bouche fermée ; Michael Lantieri pour le verre d'eau (corde de guitare pincée sous la voiture).

### YouTube Shorts
- **Titre** : Les raptors de Jurassic Park ont la voix de tortues qui s'accouplent
- **Description** : Raptors, T-rex : d'où viennent les cris de Jurassic Park, et pourquoi le vrai T-rex ne rugissait sans doute pas.
  Sources : NPR, « Jurassic Bark » (2013) ; Slashfilm ; No Film School ; Riede et al., *Evolution* 70 (2016) ; Université du Texas (communiqué, 2016) ; Film Stories (le verre d'eau).
- **Hashtags** : #jurassicpark #dinosaures #cinema

## Fact-check
| Fait | Statut (✅ / ⚠️) | Source |
|---|---|---|
| Le cri (l'aboiement) des raptors vient de tortues enregistrées pendant l'accouplement, dans un parc marin (Marine World) | ✅ | Rydstrom, [NPR « Jurassic Bark », 2013](https://www.npr.org/2013/04/13/177153801/jurassic-bark-how-sound-design-changed-our-imaginations) ; [Screen Rant](https://screenrant.com/jurassic-park-velociraptor-sound-effects-tortoise-sex/) |
| Le sifflement du raptor (l'attaque de Muldoon) vient d'une oie | ✅ | [NPR, 2013](https://www.npr.org/transcripts/177153801) ; [No Film School](https://nofilmschool.com/jurassic-park-raptor-noises) |
| Le rugissement du T-rex vient d'un bébé éléphant du zoo de San Francisco, qui n'a crié qu'une fois ; ce cri est réutilisé pour chaque rugissement | ✅ | Rydstrom, [NPR, 2013](https://www.npr.org/transcripts/177153801) |
| Le tigre et l'alligator sont mêlés au rugissement | ⚠️ sources secondaires (dit en second plan) | [No Film School](https://nofilmschool.com/jurassic-park-raptor-noises) ; anecdotes [IMDb](https://www.imdb.com/title/tt0107290/trivia) d'après *The Making of Jurassic Park* |
| Le T-rex qui secoue sa proie : Buster, le jack russell de Rydstrom, qui secoue une corde | ✅ (Rydstrom cité) | [Slashfilm](https://www.slashfilm.com/525779/learn-how-the-jurassic-park-dinos-were-built-and-where-they-got-their-voices/) |
| Les grands dinosaures comme le T-rex vocalisaient sans doute bouche fermée (grondements), comme les crocodiles et certains oiseaux | ⚠️ hypothèse scientifique, formulée « sans doute » | Riede et al., « Coos, booms, and hoots », *Evolution* 70 (2016), doi:10.1111/evo.12988 ; [communiqué de l'Université du Texas](https://www.jsg.utexas.edu/news/2016/07/bird-research-suggests-calling-dinosaurs-may-have-been-tight-lipped/) ; [Audubon](https://www.audubon.org/magazine/hoot-goes-t-rex) |
| Deux Oscars pour le son (meilleur son, meilleur montage des effets sonores, 1994), Rydstrom récompensé pour les deux | ✅ | Académie des Oscars, 66ᵉ cérémonie |
| Le verre d'eau qui tremble : une corde de guitare pincée par un technicien couché sous la voiture (Michael Lantieri) | ✅ (le montage exact varie selon les récits) | [Film Stories](https://filmstories.co.uk/features/jurassic-park-the-simple-genius-behind-its-lowest-tech-most-effective-effects-shot/) ; [Guitar World](https://www.guitarworld.com/features/jurassic-park-guitar-water-cup-scene) |
