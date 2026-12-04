# Monde 1 · 🌍 Géographie

> Fiche de monde : ajoute des règles à la [bible](00-bible.md), sans en retirer.
> Code : `engine/themes/geographie` · Préfixe des épisodes : `geo-`

## Identité
| | |
|---|---|
| Libellé HUD / carte de niveau | `MONDE 1 · GÉOGRAPHIE` |
| Icône | petit globe pixel |
| Couleur d'UI du monde | bleu océan `#3f6e8c` (bande de la carte de niveau, liseré des cadres) |
| Matière des cadres | corde ou bois flotté (bordure claire et sableuse) |
| Émotion dominante | le **vertige** des distances et la **curiosité** pour une autre façon de vivre |

## Palette du monde (≈ 16 couleurs)
| Rôle | Couleurs |
|---|---|
| Ciel | `#dfe8ee` `#b9cfdc` `#8fb0c4` `#5f87a3` |
| Océan | `#4a6f86` `#34556b` `#24404f` `#e8eef0` (écume) |
| Végétation | `#8a9a5b` `#6b7d45` `#4c5e34` `#33432a` |
| Roche, terre | `#5a514b` `#9b7b5a` (sable, terre) |
| Toits | `#b5463a` `#3f6e8c` `#5b8a4f` |
| Désert, glace (selon le lieu) | `#d8b77a` `#eef3f5` |

Pour un lieu au climat marqué (désert, tropiques, arctique), on remplace le bloc végétation par un bloc adapté, en gardant le même nombre de couleurs.

## Lumière par défaut
Plein jour atlantique, nuages bas, lumière diffuse. Coucher de soleil pour la fin de vie (mode « Nouvelle partie »).

## Kit de scènes réutilisables (`engine/themes/geographie`)
- **Carte du monde** reconnaissable et simplifiée (continents, bandes de profondeur des océans, nuages qui passent), avec un zoom vers un lieu.
- **Océan / distance** : cercle de portée, îles minuscules, trajet en pointillés.
- **Côte et village** paramétrables : relief (volcan, falaise, plaine), maisons, toits, port.
- **Bateau**, **avion**, **jetée**.
- **Intérieur générique** de maison (fenêtre, table, étagère).

## Uto dans ce monde
Skins inspirés du métier ou du climat local : pêcheur (ciré, bonnet), éleveur nomade, chercheur polaire, marchand.
Le skin doit être **juste culturellement**, documenté par des photos de référence, sans folklore caricatural.

## PNJ
Population réaliste du lieu (peaux, vêtements, âges). La foule sert d'échelle (« 240 habitants » = une foule visible).

## Modes privilégiés
- **Nouvelle partie** (format phare) : tu nais quelque part, les âges sont des checkpoints.
- **Speedrun** pour un record géographique isolé.

## Mécaniques visuelles signatures
| Fait | Mécanique |
|---|---|
| Distance | Mini-carte avec cercle de portée |
| Isolement, trajet | Barre de trajet, jours qui défilent |
| Population | Foule qui apparaît d'un coup, compteur |
| Règle locale | Panneau « ASTUCE » façon tutoriel |
| Record | Tableau des meilleurs scores |

## Transition signature
**Zoom carte → lieu** en ouverture. Pour un changement d'âge : glissement latéral du décor avec le drapeau de checkpoint.

## Son
- Musique : `assets/musique/theme-geo.wav`, chiptune calme et chaleureuse (pulse doux, basse triangle), ~105 BPM.
- Ambiances : vagues, vent, mouettes, corne de bateau (`ship`).

## Pièges à éviter
- Cartes fausses ou frontières politiquement sensibles : rester simple et exact.
- Clichés culturels et exotisme. On montre le quotidien réel.
- Chiffres non datés : toujours dater les populations et les statistiques dans le fact-check.

## Exemples de sujets
Tristan da Cunha (épisode 01), la ville la plus froide habitée, le pays sans rivière, l'île aux 2 pays, la frontière la plus absurde.
