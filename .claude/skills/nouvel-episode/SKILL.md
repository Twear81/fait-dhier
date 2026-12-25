---
name: nouvel-episode
description: Guide la création d'un nouvel épisode (un « niveau ») de Fait d'hier, de l'idée à la livraison. Couvre le choix du monde et du mode de jeu (ou la création d'un nouveau monde), le slug, le brief, le script et le fact-check, la voix, l'animation Remotion, la revue et le rendu, avec un arrêt de validation à chaque livrable. À utiliser dès que l'utilisateur veut faire une nouvelle vidéo, un nouvel épisode ou niveau, un nouveau monde ou thème, ou reprendre un épisode en cours.
---

# Nouvel épisode

Ce skill donne **l'ordre des étapes, les questions à poser et les arrêts**.
Les règles elles-mêmes vivent dans les docs ci-dessous : lis-les au moment indiqué et ne les recopie pas ici.

| Source de vérité | Contenu |
|---|---|
| `docs/pipeline.md` | les étapes, leurs livrables, la définition de « terminé » |
| `docs/guide-sujets.md` | les 5 questions express, comment creuser un sujet, les modes |
| `docs/trame.md` | la trame narrative : squelette en 7 actes, règles d'écriture, variantes par mode, méthode brief → script |
| `docs/da/univers.md` | les mondes, la grammaire du niveau, les modes de jeu |
| `docs/da/00-bible.md` | la DA transversale, check-list §13 |
| `docs/da/theme-<monde>.md` | la fiche du monde choisi |
| `engine/themes/worlds.json` | la liste des mondes : préfixe de slug → dossier du thème |
| `CLAUDE.md` | les 3 couches du code, la règle de promotion, les commandes, le texte TTS |

## Règles de conduite

- **ARRÊT** veut dire : présenter le livrable, puis attendre une validation explicite de l'utilisateur.
  Ne jamais enchaîner sur l'étape suivante dans le même tour.
- Pour un choix fermé (monde, mode, prise de voix), poser la question avec AskUserQuestion, avec une option recommandée.
- Si l'utilisateur a déjà donné de la matière, ne lui redemander que ce qui manque.
- Un commit par étape validée, message en français. Pousser ou poser un tag uniquement à sa demande.

## Reprendre un épisode en cours

Déterminer l'étape d'après les fichiers de `episodes/<slug>/` :

| État constaté | Reprendre à |
|---|---|
| pas de dossier | étape 0 |
| `brief.md` encore au modèle (« [titre provisoire] ») | étape 2 |
| `script.md` encore au modèle (« Épisode NN : [titre] ») | étape 3 |
| pas de prise dans `voix/` | étape 4 si la direction visuelle n'est pas validée, sinon étape 5 |
| `voix/final.wav` et `video/timeline.json`, sans `video/index.ts` | étape 6 |
| `video/index.ts` présent | étape 7 (revue), d'après le dernier rendu dans `out/<slug>/` |

## Étapes (numéros de `docs/pipeline.md`)

### 0. Idée
Poser les 5 questions express de `docs/guide-sujets.md` §1, sauf si la matière est déjà là.
Passer ensuite le **test du sujet** (§0) : si une case manque, le dire franchement et proposer un autre angle ou un autre sujet avant d'aller plus loin.

### 0b. Monde et mode
1. Lire `engine/themes/worlds.json`, le tableau des mondes de `docs/da/univers.md` §1 et le tableau des modes (§3).
2. Proposer le monde et le mode qui collent, avec une phrase de justification chacun.
3. Signaler l'état du monde choisi.
   - Un monde **déjà produit** (au moins un épisode, kit de scènes dans `engine/themes/<monde>/scenes`) : on réutilise son kit.
   - Un monde **stub** (`theme.ts` marqué « Stub », pas de kit, musique absente) : ce premier épisode construira le kit.
     C'est plus long ; le dire avant de commencer.
   - **Aucun monde ne colle** : suivre [references/nouveau-monde.md](references/nouveau-monde.md) avant d'aller plus loin.
4. **ARRÊT** : monde et mode validés.

### 1. Création du dossier
- Slug `<préfixe>-<NN>-<sujet>`, sujet en ASCII minuscule avec tirets.
- `NN` = le numéro de niveau suivant dans ce monde (`ls episodes/<préfixe>-*`).
- Lancer `npm run new -- <slug>`. Le script refuse un préfixe inconnu ou un numéro déjà pris.

### 2. Brief
- Remplir `episodes/<slug>/brief.md` avec l'utilisateur, en creusant les axes de `docs/guide-sujets.md` §2 à §5.
- Points essentiels : ce que le spectateur apprend, **l'accroche** (`docs/trame.md` §1 bis), faits classés, retournement, « tu », mode, skin d'Uto (avec son écharpe orange).
- **ARRÊT** : brief validé.

### 3. Script et fact-check
- Lire `docs/trame.md` et appliquer sa méthode en 5 passes (§5) : le brief est coulé dans le squelette et la variante du mode.
- Remplir `script.md` : beats avec leur acte, bloc « Texte envoyé au TTS » (règles du texte TTS dans `CLAUDE.md`), tableau des sources.
- Vérifier chaque fait sur au moins une source fiable, et marquer ⚠️ ce qui reste incertain.
- Repérer les noms propres peu connus : leur rôle s'affiche entre parenthèses dans le sous-titre (`CLAUDE.md`, règles DA).
- Respecter la durée et le budget de mots du mode (40 s ≈ 115–130 mots par défaut, 35–45 s).
- Écrire l'accroche selon `docs/trame.md` §1 bis et proposer 2 ou 3 variantes à l'utilisateur, chacune disant le sujet **et** donnant envie de rester.
- Remplir la section « Publication » (TikTok/Reels et YouTube Shorts) selon `references/publication.md`.
- Passer la relecture de la trame (§6) avant de présenter le script.
- **ARRÊT** : script validé.

### 4. Direction visuelle
**Avant de dessiner, chercher des images de référence sur internet** pour chaque personnage évoqué, décor et objet reconnaissable
(photos du film, du lieu ou de l'objet réel : wiki, Studio Tour, presse ; pas de fan art ni d'illustration de jeu).
Les télécharger dans le scratchpad, **les ouvrir et les regarder**, puis noter dans `direction.md` (§ « Références ») ce qui doit se reconnaître
(silhouette, couleurs, matières, forme du toit…) avec le lien. Ne jamais dessiner de mémoire. Relire chaque still en le comparant à ces images.

Le fichier est créé par `npm run new`, une ligne par élément. Ne jamais remplir une ligne sans avoir ouvert la photo : si aucune n'est trouvable, le dire à l'utilisateur et changer de plan.
`npm run check` bloque le rendu tant que le tableau est incomplet, mais il ne juge pas la ressemblance.

Livrer (dans `direction.md`) :
- la liste des scènes, en distinguant les scènes réutilisées du kit (`engine/themes/<monde>/scenes`) et les nouvelles (dans l'épisode) ;
- le skin d'Uto ;
- la place du quiz A/B (seul pop-up, une fois ; `docs/trame.md` §2 bis) et, pour chaque beat, l'idée unique montrée en grand ;
- le still de l'image 0 (`npm run still -- <slug> 0`), une fois le code minimal en place : c'est la vignette, elle doit passer le test du pouce.

**ARRÊT** : direction validée.

### 5. Voix
1. Relire le texte TTS (le quota gratuit est de quelques prises par jour, chaque essai compte), puis lancer `npm run tts -- <slug> --takes 3`.
2. Donner la durée et le débit de chaque prise (affichés par la commande) avec les liens. Ne pas recommander d'office la plus courte. Le débit visé est ≈ 2,9 mots/s : signaler une prise trop rapide.
3. **ARRÊT** : l'utilisateur écoute et choisit la prise. Il vérifie aussi la prononciation des noms propres, des sigles et d'« Uto ».
4. Lancer `npm run align -- <slug> <prise>`, qui crée `voix/final.wav`, `words.json` et `video/timeline.json`.
   La voix n'est **jamais accélérée** (tempo 1.0 par défaut) : si la prise dépasse 45 s, couper du texte et régénérer.

### 6. Animation
1. Charger le skill `remotion-best-practices` avant d'écrire du code Remotion. Les règles de `CLAUDE.md` et de la bible priment sur ce skill.
2. Créer `video/index.ts` à partir de `video/README.md` (généré par `npm run new`). Remplir `credits` avec les sources du fact-check,
   et `hook: {text}` avec le texte d'accroche du script : le beat 01 ne déclare ni mot-clé ni UI de jeu.
3. Placer les nouvelles scènes selon la règle de promotion de `CLAUDE.md` : épisode d'abord, thème dès le 2ᵉ épisode du monde, `core` dès le 2ᵉ monde.
4. Le code React lourd peut aller à un sous-agent Sonnet, avec une spec précise. La DA et la relecture restent ici.
5. Lancer `npm run check` jusqu'au vert.

### 7–8. Revue et itérations
1. Faire un still par beat avec `npm run still -- <slug> <frame>`. **Ouvrir et relire chaque PNG soi-même.**
2. Comparer chaque still aux photos de `direction.md` §1, noter le résultat en §5, puis cocher la check-list de la bible §13.
3. Lancer `npm run render -- <slug>`, qui produit `out/<slug>/<slug>_vNN.mp4`.
4. **ARRÊT** : l'utilisateur regarde la vidéo. Chaque passe de retours donne une nouvelle version (v+1).

### 9. Livraison
- Vérifier la définition de « terminé » de `docs/pipeline.md`.
- Donner à l'utilisateur le bloc de publication prêt à copier (TikTok/Reels, YouTube Shorts), format de `references/publication.md`.
- Commiter, puis poser le tag `<slug>-final` et pousser sur demande de l'utilisateur.
- Si une scène de l'épisode sert déjà ailleurs, appliquer la promotion.
