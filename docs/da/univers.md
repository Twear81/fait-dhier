# Habillage « Fait d'hier » : la chaîne est un jeu

**Idée centrale :** *Fait d'hier* est un jeu rétro imaginaire. Chaque vidéo est un **niveau**.
Le spectateur ne regarde pas un exposé, il joue une partie. Tous les éléments de l'interface
sont des **outils de narration et de rétention**, pas de la décoration.

---

## 1. L'univers

### Le logo et la « cartouche »
- Logo **FAIT D'HIER** en lettres pixel épaisses, avec un **sablier** à la place de l'apostrophe.
  C'est le symbole de la chaîne : le temps, le passé, le « hier ».
- La chaîne est présentée comme une **cartouche de jeu** : photo de profil = la cartouche, bannière = la carte du monde.

### La carte du monde (overworld)
Une carte pixel unique où chaque **thème est une région**, avec son biome, sa couleur et sa musique :

| Monde | Biome | Couleur | Formats typiques |
|---|---|---|---|
| 🌍 **Géographie** | Archipels, montagnes, mers | bleu océan | « Nouvelle partie : où vas-tu naître ? » |
| 🏛️ **Histoire** | Ruines, châteaux, champs de bataille | ocre / pierre | « Voyage dans le temps : niveau 1789 » |
| 🎬 **Cinéma** | Studio, projecteurs, pellicule | rouge velours | « Coulisses : niveau [film] » |
| 💡 **Culture G** | Bibliothèque, cabinet de curiosités | vert sapin | « Niveau bonus » (format court) |
| (plus tard) 🔬 Sciences, 🎵 Musique, ⚽ Sport… | | | |

La carte **se remplit au fil des épisodes** : chaque niveau publié devient un point allumé.
C'est un fil rouge entre les vidéos, et une miniature de transition d'une seconde réutilisable partout.

### La mascotte
- **Un seul personnage**, petit et très lisible, à la Celeste mais original.
- **Signature fixe : une écharpe couleur sablier** (orange `#f2a43a`), présente sur tous les skins.
  Elle **s'illumine** quand un fait est débloqué. C'est son « tic » visuel, comme les cheveux de Madeline.
- **Nom : Uto.** Dans les épisodes « Nouvelle partie », c'est aussi le prénom de l'avatar (« Tu t'appelles Uto Glass »).
- **Un skin par épisode** (pêcheur de Tristan, légionnaire, chef opérateur, scaphandrier…).
  En fin de vidéo : « **SKIN DÉBLOQUÉ** ». Ça devient une **collection** que les gens suivent
  (« lequel la prochaine fois ? »). Elle peut nourrir une publication épinglée, la grille du profil ou de futurs produits dérivés.

### L'objet à collectionner : le **sablier**
Chaque fait marquant = un petit sablier qui scintille et s'ajoute au compteur ⏳.
Un objet universel qui marche pour tous les thèmes et rappelle le nom de la chaîne.

---

## 2. La grammaire du niveau

Les mêmes éléments reviennent dans **chaque** vidéo, pour qu'on reconnaisse la chaîne en 1 seconde.

| Élément | Rôle | Quand |
|---|---|---|
| **Accroche** | Le fait le plus surprenant, texte d'accroche dès l'image 0, **sans aucune UI de jeu** ([trame.md](../trame.md) §1 bis) | 0–3 s (beat 01) |
| **▶ PRESS START** | Lance la partie une fois le spectateur accroché | début du beat 02 |
| **Carte de niveau** | « MONDE 1 · GÉOGRAPHIE — Tristan da Cunha », le titre | beat 02 |
| **HUD** discret | En haut à gauche : nom du niveau. En haut à droite : compteur ⏳ 0/5 | du beat 02 à la fin |
| **Checkpoint** (drapeau) | Change d'étape : âge, date, scène du film | à chaque étape |
| **⏳ FAIT DÉBLOQUÉ !** | Ponctue les faits forts (son + écharpe qui brille + sablier collecté) | 3 à 6 fois par vidéo |
| **Choix / quiz** | « Tes voisins sont à… A) 240 km  B) 2 400 km » pendant 1 s, avant la réponse. Ça fait réagir en commentaire | 1 à 2 fois |
| **Bulles de dialogue PNJ** | Citations et répliques de personnages | si besoin |
| **Écran de chargement + astuce** | Transition qui glisse un **mini-fait bonus** (« ASTUCE : … ») | 0 à 1 fois |
| **NIVEAU TERMINÉ** | Bilan : ⏳ 5/5, skin débloqué | fin |
| **Crédits** | Retirés de l'écran de fin (décision geo-02) : les sources restent dans `script.md` | — |
| ~~CONTINUE ? 3… 2… 1…~~ | Retiré (décision geo-02) : la vidéo se termine sur la question finale, logo à l'écran | — |

## 3. Variantes de niveaux (formats de la chaîne)

Chaque format est un « mode de jeu ». Ça permet de varier sans perdre l'identité.

| Mode | Principe | Idéal pour |
|---|---|---|
| **Nouvelle partie** | Tu nais quelque part et tu vis une vie (épisode 1) | Géographie, sociétés |
| **Voyage dans le temps** | Une horloge rétro recule jusqu'à une date, et tu vis la journée historique | Histoire |
| **Coulisses** | Tu es figurant ou technicien sur un tournage, et les anecdotes tombent | Cinéma |
| **Speedrun** | Un chrono à l'écran : « 1 fait en 20 secondes » | Culture G, formats courts |
| **Boss** | Un personnage célèbre en grand sprite : ses « points de vie » = ses mythes, démontés un par un | Idées reçues, biographies |
| **Game over** | Une histoire qui finit mal (catastrophe, échec célèbre), sur un ton sobre | Histoire |
| **Easter egg** | Un détail caché (dans un film, une ville, un objet) | Cinéma, culture G |
| **Patch notes** | Correction ou ajout suite aux commentaires (« v1.1 : vous aviez raison… ») | Fidélisation, crédibilité |

## 4. Identité sonore

- **Jingle de démarrage** (3 notes) sur PRESS START, toujours le même.
- **Son « fait débloqué »** : arpège montant + scintillement. Les gens doivent pouvoir le reconnaître les yeux fermés.
- **Une musique par monde** (même tempo, instrumentation différente) : chiptune océan, chiptune médiéval, chiptune ciné…
- Son de checkpoint (drapeau), son de boîte de dialogue (bips de texte, à doser pour ne pas couvrir la voix).

## 5. Ce qu'on s'interdit

- **Copier Celeste** : ni ses sprites, ni ses fraises, ni son interface. On reprend seulement l'esprit (basse résolution, particules, lumière).
- **Laisser l'interface manger l'écran** : le HUD reste discret, et les zones masquées par l'interface TikTok/Reels restent libres (bas ~20 %, bord droit).
- **Allonger l'intro** : l'habillage d'ouverture ne dépasse jamais 3 s.
- **Mettre le jeu avant le fait** : aucun jargon de jeu (« Nouvelle partie », « Difficulté », PRESS START) dans les 3 premières secondes. Il rend l'accroche confuse pour qui ne connaît pas la chaîne, et fait classer la vidéo en « jeux vidéo » par TikTok.
- **Mettre du jeu sur un sujet grave sans adapter le ton** : en mode Game over, on enlève les scintillements, on passe en musique lente et palette désaturée.

## 6. À décider

1. ~~Nom de la mascotte~~ → **Uto** ✅
2. Le look de base (silhouette, couleur de l'écharpe confirmée en orange ?).
3. Garder le compteur ⏳ visible en permanence ou seulement aux moments clés ?
4. Le quiz « choix A/B » : à tester dès l'épisode 1 ou plus tard ?
