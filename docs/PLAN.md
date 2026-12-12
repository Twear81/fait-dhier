# Plan : « Fait d'hier », prototype épisode 1

Chaîne de reels / TikTok / Shorts d'anecdotes (histoire, cinéma, culture G, géographie…).
Épisode 1 : refaire le sujet de la référence (Tristan da Cunha) pour **tester notre DA**.
Durée visée ~60 s (plus court si le sujet le demande).

Analyse de la référence : [reference/analyse.md](reference/analyse.md)

---

## Décisions prises

| Sujet | Décision |
|---|---|
| Voix off | Synthétique, française, expressive. Local en priorité (RTX 5070 Ti 16 Go), OpenRouter en secours |
| Musique | 8-bit libre de droits pour commencer |
| Nom | **Fait d'hier**, plusieurs thèmes |
| Durée | ~60 s, variable → **35–45 s** depuis le 2026-12-12 (complétion sur TikTok) |
| Débit de la voix | prise accélérée ×1,06 → **sans accélération** depuis le 2026-12-12 (cine-01 v2 jugée un poil trop rapide) : trop long = couper du texte |
| Épisode 1 | Mêmes faits que la référence (revérifiés) |
| Personnage | **Mascotte unique**, relookée à chaque épisode selon le sujet |
| But de la chaîne (2026-12-12) | Apprendre des choses qu'on ne savait pas, sur plusieurs sujets. Priorité aux **anecdotes de films** connus ; test du sujet dans [guide-sujets.md](guide-sujets.md) §0 |
| Accroche (2026-12-12) | Après ~70 vues par vidéo sur TikTok (accroches jugées confuses, 4 vidéos sur 6 classées « jeux vidéo ») : le fait dès le premier mot, image 0 = vignette, aucune UI de jeu avant le beat 02. Règle dans [trame.md](trame.md) §1 bis, `hook` dans `defineEpisode`, vérifiée par `npm run check`. Les épisodes géo ne sont pas repostés sur TikTok |

## 1. Ce qu'on garde, ce qu'on change

| | Référence (Silow) | Nous |
|---|---|---|
| Format narratif | Un fait toutes les 2–3 s | **On garde** |
| Accroche / boucle | Globe + épingle | **Notre habillage « partie de jeu »** (§3) |
| Style | Vecteur plat, couleurs saturées | Pixel art basse résolution, couleurs naturelles |
| Montage | Plans continus, 5 décors réutilisés | **On garde** (et ça allège la production) |
| Texte | Mot-clé orange en haut + sous-titre | Même logique, police pixel, notre palette |
| Sources | À la fin | **On garde**, présentées comme des « crédits » |

## 2. Direction artistique

**« Celeste, mais avec la lumière du vrai monde. »**

Ce qu'on reprend de Celeste (l'esprit, pas les assets) : très basse résolution, parallaxe,
particules (neige, embruns, poussière), petits personnages expressifs (idle sur 2–4 images),
ombres décalées en teinte, léger glow, ciels en bandes.
Ce qu'on change : saturation plus basse, teintes naturelles (lande atlantique, basalte, océan gris-bleu).

- **Résolution native 180×320**, rendu ×6 → 1080×1920, sans lissage. Alternative : 270×480 ×4.
- 30 fps à l'export, animations des sprites à 8–12 fps.
- Palette globale de ~32 couleurs, ~12 par décor. Ébauche :

| Rôle | Couleurs |
|---|---|
| Ciel | `#dfe8ee` `#b9cfdc` `#8fb0c4` `#5f87a3` |
| Océan | `#4a6f86` `#34556b` `#24404f` `#e8eef0` (écume) |
| Lande / herbe | `#8a9a5b` `#6b7d45` `#4c5e34` `#33432a` |
| Roche volcanique | `#5a514b` `#3e3833` `#2a2522` `#7a6e64` |
| Neige / nuage | `#f4f4ef` `#d8dad6` |
| Maisons, toits | `#e9e2d4` `#b5463a` `#3f6e8c` `#5b8a4f` |
| Peaux | `#f1c9a5` `#d9a27c` `#a8704a` `#6b4430` |
| Texte / UI | `#fbf7ee` `#1d1b1a` `#f2a43a` (accent mot-clé) |

- Police pixel avec accents français (*Pixelify Sans* ou *Silkscreen*, licence OFL). À valider sur é è ê à ç œ « ».

## 3. Habillage « partie de jeu » adapté à plusieurs thèmes

Idée : **chaque épisode est un niveau d'un jeu rétro appelé « Fait d'hier »**.
Chaque thème est un **monde** avec sa couleur et son icône :
🌍 Géographie · 🏛️ Histoire · 🎬 Cinéma · 💡 Culture G · (d'autres plus tard).

| Moment | Élément récurrent | Durée |
|---|---|---|
| Accroche | La question du sujet s'affiche directement, avec un flash « ▶ PRESS START » par-dessus. Pas d'écran-titre long : l'accroche doit tenir en moins de 2 s | 0–2 s |
| Lancement | Carte « MONDE 1 · GÉOGRAPHIE — Niveau : Tristan da Cunha » qui glisse, la mascotte apparaît avec son **skin du jour** | 2–4 s |
| Corps | Les étapes deviennent des **checkpoints** (« Checkpoint · 6 ans ») ; les faits forts deviennent des **« FAIT DÉBLOQUÉ ! »** avec un petit son | — |
| Fin | « NIVEAU TERMINÉ », compteur des faits débloqués, sources en **crédits** qui défilent, « Niveau suivant ? » qui renvoie au début | 3–4 s |

Pourquoi ça marche pour tous les thèmes :
- **Géographie / « où vas-tu naître »** : la vie = le parcours du niveau, les âges = des checkpoints.
- **Cinéma** : la mascotte en costume du film, le tournage = le niveau, les anecdotes = des faits débloqués.
- **Histoire** : une date = un checkpoint, la mascotte en costume d'époque.
- **Culture G courte** : un niveau bonus en 20–30 s, un seul « FAIT DÉBLOQUÉ » géant.

La **mascotte relookée** devient une collection de skins : ça crée de la fidélisation
(« quel skin cette fois ? ») et ça unifie la chaîne quel que soit le sujet.
Le nom « Fait d'hier » peut aussi jouer sur un **logo de cartouche** ou de sauvegarde (« SAUVEGARDE · HIER »).

À définir ensemble : le look de base de la mascotte (silhouette, couleur signature, comme les cheveux de Madeline dans Celeste)
et son nom éventuel.

## 4. Choix technique pour la vidéo

### Comparatif

| Option | Ce que c'est | Pour nous |
|---|---|---|
| **Remotion** | Vidéo écrite en React, rendue image par image (Chrome + ffmpeg). Studio avec timeline et lecture en direct | ✅ **Recommandé**. Rendu déterministe, prévisualisation instantanée, sous-titres mot à mot (`@remotion/captions`), synchro audio facile, très bien connu des agents de code. Gratuit pour un particulier ou une structure de 3 personnes max |
| **OpenMontage** | Système « agentique » (AGPL-3.0, accès anticipé) qui pilote Remotion / HyperFrames / ffmpeg avec des outils Python : recherche, script, TTS, sous-titres, musique | ⚠️ **Pas pour l'instant**. Il est pensé pour assembler des images d'archives, des clips IA ou des explainers génériques. Notre DA est sur mesure, donc on écrirait de toute façon nos propres scènes Remotion. Il ajouterait une couche lourde (Python + Node + Makefile, état JSON) sans rendre le résultat plus beau. On peut lui piquer des idées (sous-titres WhisperX) |
| Motion Canvas / Revideo | Animation en TypeScript sur canvas, open source MIT | Bonne alternative, mais un écosystème plus petit que Remotion et moins d'outils pour les sous-titres et l'audio |
| Godot (Movie Maker) | Un vrai moteur de jeu 2D qui sait exporter une vidéo | Le rendu « jeu » le plus authentique (tilemaps, particules, caméra pixel-perfect), mais plus difficile à piloter depuis un script et à synchroniser avec la voix. Option pour plus tard si on veut plus de vie dans les décors |
| Python + Pillow (plan initial) | Moteur maison | Le plus simple au départ, mais il faudrait tout réinventer (easing, sous-titres, prévisualisation) |

### Architecture retenue (Remotion)

```
script/episode-01.md
   │  (découpage en beats)
   ▼
voix : TTS local ──► wav par beat ──► Whisper ──► timings mot à mot (json)
   │
   ▼
Remotion (TypeScript)
  ├─ <PixelStage 180×320> : canvas basse résolution, agrandi ×6 en `image-rendering: pixelated`
  ├─ décors en couches (parallaxe), sprites animés (sprite sheets PNG)
  ├─ caméra (pan / zoom entier), particules
  ├─ UI de jeu : PRESS START, carte de niveau, checkpoint, FAIT DÉBLOQUÉ, crédits
  └─ sous-titres karaoké + mots-clés
   ▼
rendu 1080×1920 30 fps, H.264 haut débit + mix audio (voix, musique 8-bit avec ducking, sfx)
```

La **durée de chaque beat est calée sur la voix** : on génère d'abord l'audio, puis l'animation suit.
Les composants (UI de jeu, mascotte, sous-titres) sont réutilisés d'un épisode à l'autre ;
seuls le script, les décors et le skin changent.

## 5. Voix off : modèles à tester

Le GPU est une **RTX 5070 Ti 16 Go (Blackwell)** : il faut PyTorch compilé pour **CUDA 12.8 ou plus** (`cu128`),
sinon la carte n'est pas reconnue. Les trois candidats locaux tiennent largement en 16 Go.

| Modèle | Licence | Points forts | VRAM |
|---|---|---|---|
| **Qwen3-TTS** (1.7B) | Apache 2.0 | Français natif, **voice design** : on décrit la voix en texte (« narrateur français chaleureux, rythme vif, un peu amusé »). Idéal pour créer **la voix de la chaîne** sans cloner personne | ~6 Go |
| **VoxCPM2** (2B) | permissive (à confirmer) | Très bonne qualité, 48 kHz, voice design | ~8 Go |
| **Chatterbox Multilingual** (0,5B) | MIT | Curseur d'**expressivité** (`exaggeration`), clonage à partir de 10 s d'audio | ~4 Go |

À écarter : Voxtral TTS et les modèles Phonon FR (licence non commerciale), XTTS-v2 (non commerciale),
Piper et Kokoro (trop plats pour ce qu'on veut).

**En secours, OpenRouter** (endpoint `/api/v1/audio/speech`), coût quasi nul pour nous :
un script de 60 s fait ~900 caractères. Exemples : GPT-4o mini TTS à 0,60 $/M caractères
(environ 0,001 $ par épisode), Gemini Flash TTS, qui se dirige bien par consigne de style.

**Méthode** : un « bake-off ». Le même paragraphe du script est généré avec les 3 modèles locaux et 1 ou 2 modèles OpenRouter.
Tu écoutes, tu choisis. La voix choisie (description ou échantillon de référence) est ensuite **figée** pour toute la chaîne.

## 6. Musique et sons

- Musique : une boucle chiptune CC0 ou libre de droits (OpenGameArt en CC0, Pixabay Music),
  ou une boucle simple que je génère en code. Mixée sous la voix (ducking à environ −18 dB).
- SFX : générés avec jsfxr (pop de texte, « fait débloqué », vagues, corne de bateau), donc libres.

## 7. Faits à revérifier (épisode 1)

- population (~230–250 hab.), nom Edinburgh of the Seven Seas ;
- 7 noms de famille (Glass, Green, Hagan, Lavarello, Repetto, Rogers, Swain) ;
- distances : Sainte-Hélène (~2 430 km), Le Cap (~2 800 km) ;
- pas d'aéroport, nombre de bateaux par an ;
- code postal TDCU 1ZZ et sa raison d'être ;
- éruption de 1961, évacuation en Angleterre, retour en 1963 ;
- économie de la langouste, une seule école (St Mary's) ;
- « pas d'espérance de vie officielle » (sans doute trop fort, à reformuler).

## 8. Étapes

> Historique : les chemins de cette section et de la suivante (`script/`, `audio/`, `moteur/`, `rendu/`) sont ceux du prototype.
> L'arborescence actuelle est décrite dans [CLAUDE.md](../CLAUDE.md).

| # | Étape | Livrable |
|---|---|---|
| 1 | Script FR + fact-check + découpage en beats | `script/episode-01.md` |
| 2 | **Bake-off des voix** (installation PyTorch cu128, 3 modèles, échantillons) | `audio/voix/bakeoff/*.wav` |
| 3 | **Test DA** : image fixe (île + mascotte + UI de jeu + sous-titre) | `rendu/test-da.png` |
| 4 | Squelette Remotion + composants de base (PixelStage, sous-titres, UI de jeu) | `moteur/` |
| 5 | **Tranche de 15 s** : accroche, carte de niveau, 2–3 faits, avec voix et musique | `rendu/test-15s.mp4` |
| 6 | Point qualité, ajustements | tes retours |
| 7 | Épisode complet, mix, export, test sur téléphone | `rendu/episode-01.mp4` |

Les étapes 2 et 3 sont indépendantes et peuvent se faire en parallèle.

## Arborescence (obsolète)

> Remplacée par celle de [CLAUDE.md](../CLAUDE.md) (`docs/`, `episodes/<slug>/`, `engine/`, `tools/`, `out/`).

```
reel-pixel/
├── PLAN.md
├── reference/   ← vidéo de référence, planche contact, analyse
├── script/      ← scripts, sources
├── da/          ← palette, sprites, décors, polices
├── audio/       ← voix (dont bake-off), musique, sfx
├── moteur/      ← projet Remotion
└── rendu/       ← exports
```
