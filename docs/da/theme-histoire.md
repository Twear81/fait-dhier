# Monde 2 · 🏛️ Histoire

> Fiche de monde : ajoute des règles à la [bible](00-bible.md), sans en retirer.
> Code : `engine/themes/histoire` · Préfixe des épisodes : `hist-`

## Identité
| | |
|---|---|
| Libellé HUD / carte de niveau | `MONDE 2 · HISTOIRE` |
| Icône | colonne antique ou parchemin |
| Couleur d'UI du monde | ocre pierre `#b08a52` |
| Matière des cadres | pierre taillée (bordure grise et beige, coins en relief) |
| Émotion dominante | le **« et si… »** : le destin qui bascule sur un détail, et l'**empathie** pour les gens ordinaires |

## Palette du monde (≈ 16 couleurs)
| Rôle | Couleurs |
|---|---|
| Ciel d'époque (un peu voilé) | `#e6dfcf` `#c9c2ae` `#9aa3a6` `#6e7b84` |
| Pierre | `#d8ccb4` `#b8a888` `#8a7a62` `#5c5040` |
| Bois, cuir | `#8c5a36` `#5e3a22` |
| Tissus d'époque | `#7a2e2a` (pourpre), `#2f4a6a` (bleu roi), `#556b3a` (vert), `#c9a54a` (or terne) |
| Feu, bougie | `#e08a3c` `#f6d27a` |

Les ambiances **sépia** (flashback) et **désaturé** (Game over) de la bible sont très utilisées dans ce monde.

## Lumière par défaut
Lumière dorée et poussiéreuse (fin d'après-midi), intérieurs éclairés à la bougie ou par une fenêtre haute.

## Kit de scènes réutilisables (`engine/themes/histoire`)
- **Horloge du temps** : grand cadran pixel dont les aiguilles reculent jusqu'à l'année (transition d'ouverture).
- **Rue d'époque** paramétrable (pavés ou terre, façades selon le siècle).
- **Salle de pouvoir** (trône, bureau, tente de commandement).
- **Champ, campement**, **carte d'état-major** (pions, flèches).
- **Parchemin / document** pour afficher une date, un traité ou une citation.

## Uto dans ce monde
Un skin d'époque **documenté** (soldat, paysan, scribe, ouvrier, courtisan), avec l'écharpe orange intégrée au costume (ceinture, foulard, brassard).
Uto est un **témoin ordinaire**, rarement le personnage célèbre lui-même.

## PNJ
Figures historiques **évoquées** (silhouette, costume, attribut), pas de portraits caricaturaux.
Foules d'époque en palette réduite.

## Modes privilégiés
- **Voyage dans le temps** (format phare) : l'horloge recule, tu vis la journée clé.
- **Boss** : un personnage ou un mythe, sa barre de vie descend à chaque preuve.
- **Game over** : catastrophes et tragédies, sur un ton sobre.

## Mécaniques visuelles signatures
| Fait | Mécanique |
|---|---|
| Date clé | Horloge qui recule, compteur d'années |
| Le hasard décisif | Écran de choix avec l'option qui a vraiment été prise |
| Un personnage | Fiche de stats RPG (mythe contre réalité) |
| Un mythe | Barre de vie de boss |
| Avant / après | Changement de palette sépia → couleur |
| Trace aujourd'hui | Retour au présent avec le même cadrage |

## Transition signature
**Horloge rétro** : cadran plein écran, aiguilles qui tournent à l'envers, puis fondu sépia vers la scène.

## Son
- Musique : boucle chiptune « médiévale/baroque » (arpèges, pulse en tierces), même tempo que la chaîne.
- Ambiances : cloches, foule, chevaux, tic-tac (`tick` à créer).

## Pièges à éviter
- **Anachronismes** de costumes et d'objets : vérifier chaque élément visuel sur des sources.
- Légendes présentées comme des faits (« Napoléon était petit ») : les marquer comme légendes ou en faire un Boss.
- Guerres, génocides, esclavage : mode Game over obligatoire, pas de gamification d'une souffrance (pas de « +1 sablier » sur un massacre).
- Symboles haineux : ne jamais les reproduire, même historiquement exacts. On les suggère ou on les remplace.

## Exemples de sujets
La guerre la plus courte de l'histoire, la grande émeute de la mélasse, le jour où Paris a perdu ses horloges, le pigeon décoré de guerre.
