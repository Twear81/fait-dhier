# Monde 3 · 🎬 Cinéma

> Fiche de monde : ajoute des règles à la [bible](00-bible.md), sans en retirer.
> Code : `engine/themes/cinema` · Préfixe des épisodes : `cine-`

## Identité
| | |
|---|---|
| Libellé HUD / carte de niveau | `MONDE 3 · CINÉMA` |
| Icône | clap ou bobine |
| Couleur d'UI du monde | rouge velours `#8e2b33` |
| Matière des cadres | rideau de velours ou bord de pellicule (perforations) |
| Émotion dominante | l'**émerveillement des coulisses** (« c'était fait comme ça ?! ») et la **complicité** du secret partagé |

## Palette du monde (≈ 16 couleurs)
| Rôle | Couleurs |
|---|---|
| Plateau sombre | `#1f1d24` `#2e2b36` `#45404f` |
| Velours, moquette | `#8e2b33` `#5e1c24` |
| Bois de décor, contreplaqué | `#c4a074` `#8a6a46` |
| Métal, projecteurs | `#9ea4ab` `#5d6168` |
| Lumière de projecteur | `#fff3c8` `#f3d98a` |
| Écran vert / bleu | `#4f9a5a` `#3d6fa8` |
| Noir et blanc (films anciens) | `#e8e8e2` `#a6a6a0` `#5c5c58` |

Pour l'univers du film évoqué, on ajoute **4 couleurs maximum** inspirées de son ambiance, sans reproduire son identité visuelle.

## Lumière par défaut
Plateau sombre découpé par **un cône de projecteur** chaud. Le « film dans le film » est plus coloré que les coulisses.

## Kit de scènes réutilisables (`engine/themes/cinema/scenes`)

Dans le code (import depuis `engine/themes/cinema`) :

| Élément | API | Usage |
|---|---|---|
| **Salle de cinéma** + **écran dans l'écran** | `hallScene({screen})`, `drawCinemaHall(ctx, e, {screen, glow})`, `HALL_SCREEN` | rideaux, écran, faisceau, rangs de dos ; l'épisode dessine l'évocation du film sur l'écran. **Décor par défaut de l'accroche** : on reconnaît « un film » dès l'image 0 |
| **Plateau de tournage** | `stageScene({backdrop, cast})`, `drawStage(ctx, e, {backdrop: 'blue' \| 'green'})`, `STAGE_FLOOR` | fond bleu ou vert, projecteurs, perche, rails, caméra |
| **Fauteuil de réalisateur** | `chairBack`, `chairFront`, `CHAIR_SEAT` | à dessiner en 2 passes autour d'un personnage assis |
| **Personnages en gros plan** | `drawBig`, `drawSeated`, `handOf`, options `beard`, `glasses`, `quiff`, `plaid`, `tie`, `robe`, `goggles` | Uto et PNJ au zoom 2 (plans « héros ») |
| **PNJ types** | tenues `director` (« le réalisateur »), `host` (l'animateur de talk-show) | enregistrées par le kit |

À construire au besoin (règle de promotion) : coulisses (loges, atelier d'accessoires générique), salle de montage, clap de transition.

## Uto dans ce monde
**Un métier de l'ombre** : figurant, cascadeur, accessoiriste, perchiste, projectionniste, doublure.
L'écharpe orange devient le foulard du technicien ou le costume du figurant. Uto n'incarne jamais un personnage protégé d'un film.

## PNJ
« Le réalisateur », « l'acteur principal » sont **des types** (silhouette, accessoire : mégaphone, lunettes noires), pas des sosies.

## Accroche (règle de [trame.md](../trame.md) §1 bis)
- **Le titre du film** est dit dans le beat 01 ou écrit dans le texte d'accroche : c'est ce qui arrête le pouce, et ce que TikTok lit pour classer la vidéo en « films » et non en « jeux vidéo ».
- **Le secret d'abord, le métier de « tu » ensuite** : « Dans Star Wars, un seul Jedi a un sabre violet. Devine pourquoi. », puis au beat 02 « Tu es accessoiriste sur le tournage, en 2000. »
- **Image 0** : la salle de cinéma du kit avec, sur l'écran, l'objet culte (la lame violette, l'aileron du requin…), ou cet objet en gros plan.
- **Sujet précis + suite promise** ([trame.md](../trame.md) §1 bis) : pas de « tout est faux » seul.
- Choisir des **films connus du grand public** ([guide-sujets.md](../guide-sujets.md) §0).

## Publication
- Légende : « [Film] : [le secret en une phrase] » + `#[film] #[acteur] #cinema #anecdote #film`.
- Titre YouTube : le secret et le film, comme une question qu'on taperait (« Pourquoi le sabre de Mace Windu est violet »).
- Détails : `.claude/skills/nouvel-episode/references/publication.md`.
- Durée : 35–45 s.

## Modes privilégiés
- **Coulisses** (format phare) : tu es sur le tournage, les anecdotes tombent.
- **Easter egg** : un détail caché du film révélé.
- **Speedrun** : une anecdote unique.

## Mécaniques visuelles signatures
| Fait | Mécanique |
|---|---|
| Un détail caché | Loupe, puis objet « légendaire » qui scintille |
| Budget, durée de tournage | Barre de chargement, compteur de dollars |
| Prises ratées | Compteur « PRISE 47 » sur un clap |
| Avant / après effets spéciaux | Écran partagé plateau / résultat |
| Records (entrées, Oscars) | Tableau des meilleurs scores |

## Transition signature
**Clap** qui claque (avec un SFX dédié) ou **fermeture à l'iris** (cercle noir) façon cinéma muet.

## Son
- Musique : chiptune « orchestrale » plus ample (accords tenus, timbales en bruit filtré).
- Ambiances : ronronnement du projecteur, clap, « Action ! » écrit (pas de voix d'acteur).

## Pièges à éviter (droits)
- **Aucune image, musique, réplique audio, logo ni affiche d'un film.**
- On **évoque** : silhouettes, couleurs dominantes, objets génériques. Pas de reproduction plan par plan, pas de personnage reconnaissable trait pour trait.
- Les titres de films peuvent être cités à l'écrit. Les citations de dialogue restent courtes et sont sourcées.
- Anecdotes de tournage invérifiables très répandues : les recouper au moins avec 2 sources sérieuses.

## Exemples de sujets
Le requin qui ne marchait jamais, le figurant présent dans 100 films, le décor réutilisé dans 5 films, le son inventé avec un objet du quotidien.
