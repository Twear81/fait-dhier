# Fait d'hier : règles du projet

Chaîne de vidéos verticales (Reels / TikTok / Shorts, 35–45 s) d'anecdotes en pixel art, habillées comme un jeu rétro.
Chaque vidéo est un **niveau**, chaque thème est un **monde**, la mascotte s'appelle **Uto**.
Langue du contenu : français.
**But de la chaîne : apprendre des choses qu'on ne savait pas**, sur plusieurs sujets ; priorité actuelle aux anecdotes de films (test du sujet : docs/guide-sujets.md §0).

## Arborescence

```
fait-dhier/
├── CLAUDE.md               ← ce fichier (règles, à lire en premier)
├── docs/
│   ├── PLAN.md             ← historique des décisions
│   ├── demarrage-windows.md ← guide d'installation et d'usage pour un non-technicien
│   ├── pipeline.md         ← étapes de production d'un épisode + définition de « terminé »
│   ├── guide-sujets.md     ← comment creuser un sujet
│   ├── trame.md            ← trame narrative : sujet + trame = script
│   ├── da/
│   │   ├── 00-bible.md     ← DA transversale (s'applique à TOUT)
│   │   ├── univers.md      ← l'univers « partie de jeu » (modes, grammaire, collection)
│   │   └── theme-*.md      ← une fiche par monde (géographie, histoire, cinéma, culture G)
│   └── reference/          ← analyses de vidéos de référence (les vidéos tierces ne sont pas versionnées)
├── episodes/
│   ├── _modele/            ← modèle copié par `npm run new`
│   └── <slug>/             ← TOUT ce qui concerne un épisode
│       ├── brief.md        ← idée, angle, faits (rempli avec l'utilisateur)
│       ├── direction.md    ← références visuelles (photos regardées), scènes, skin, quiz
│       ├── script.md       ← beats, texte TTS, fact-check + sources
│       ├── voix/           ← prises TTS (locales, non versionnées), final.wav, words.json
│       └── video/          ← code Remotion propre à l'épisode
│           ├── index.ts    ← defineEpisode({...}) : thème, skin, sources (credits), beats
│           ├── scenes/     ← scènes uniques à cet épisode
│           └── timeline.json (généré par l'alignement)
├── engine/                 ← moteur Remotion partagé
│   ├── core/               ← commun à TOUTES les vidéos
│   ├── themes/<monde>/     ← commun à un monde
│   ├── entry/              ← point d'entrée Remotion (une composition par épisode)
│   └── generated/          ← registre des épisodes et des assets (généré par `npm run sync`, git-ignoré)
├── assets/                 ← musiques (par monde) et SFX partagés (`sfx/<nom>.wav`, nom exact attendu par le moteur)
├── public/                 ← copies pour staticFile() (générées par `npm run sync`, git-ignorées)
├── tools/                  ← scripts (tts, alignement, checks, rendu, création d'épisode) + requirements.txt (venv Python)
├── lab/                    ← explorations (tests de voix…), jamais utilisées en production
└── out/                    ← RÉSULTATS de rendu, jamais versionnés (git-ignorés)
    └── <slug>/<slug>_vNN.mp4, stills
```

**Slug d'épisode** : `<monde>-<NN>-<sujet>`, en minuscules ASCII avec tirets. Exemple : `geo-01-tristan-da-cunha`.
Préfixes de monde : `geo`, `hist`, `cine`, `cg`. La liste qui fait foi est `engine/themes/worlds.json` (préfixe → dossier du thème), utilisée par `npm run new` et vérifiée par `npm run check`.

## Les 3 couches du code (règle d'or)

| Couche | Contient | Peut importer |
|---|---|---|
| `engine/core` | Grille pixel, palette de base, zones de layout, polices, UI de jeu (HUD, sous-titres, choix, bulle PNJ, carte de niveau, écran de fin), rig d'Uto + âges, PNJ génériques, particules, ciels, transitions, rendu d'épisode, timing, mix audio | rien d'autre que lui-même |
| `engine/themes/<monde>` | `ThemeConfig` (couleurs, cadre d'UI, musique, libellé du monde), palette du monde, **kit de scènes réutilisables** du monde (ex. géo : carte du monde, océan, côte, village) | `core` |
| `episodes/<slug>/video` | Beats, skin d'Uto du jour, scènes uniques | `core` + **son** thème (jamais un autre épisode) |

**Règle de promotion** : on code d'abord dans l'épisode.
Dès qu'un élément sert à **2 épisodes du même monde**, il monte dans le thème.
Dès qu'il sert à **2 mondes**, il monte dans `core`.
On ne modifie jamais `core` pour un besoin propre à un épisode : on ajoute un paramètre ou un point d'extension.

## Règles DA non négociables (détails dans docs/da/00-bible.md)

- 1080×1920, 30 fps. Art sur grille logique **180×320, ×6**, nearest-neighbour, coordonnées entières.
- Couleurs de l'art uniquement depuis les palettes (base + monde). Pas de couleur en dur dans les scènes.
- Zones verticales : HUD 3–9 % · bannière 10–22 % · **action 23–62 %** · sous-titres 64–76 % · bas 24 % décor seul.
  Marges horizontales symétriques de 96 px, UI centrée. Aucune animation d'ambiance derrière ni sous les sous-titres (`ambient()` dans `engine/core/scenes/shapes.ts`).
- **Écran peu chargé** (docs/trame.md §2 bis) : un seul pop-up, le quiz A/B, une fois par vidéo ; ni FAIT DÉBLOQUÉ, ni checkpoint, ni compteur, ni mot-clé ; une idée par plan.
- **Accroche** (docs/trame.md §1 bis) : dit le sujet **et** donne envie de rester ; le fait dès le premier mot, sans « … » ; `hook: {text}` dans `defineEpisode` (texte affiché dès l'image 0) ;
  l'image 0 est la vignette ; aucune UI de jeu (PRESS START, carte, HUD) avant le beat 02. Vidéos de 35–45 s.
- Une seule cible visuelle par plan, et Uto est la cible quand il est à l'écran.
- **Personnage raccord avec le décor** : même point de vue, même échelle, assis ou posé quelque part ; jamais debout face caméra par-dessus un fond vu autrement. La dernière scène dit ce qui se passe.
- **Noms propres** : un nom que le public ne connaît pas forcément est suivi de son rôle entre parenthèses dans le sous-titre, ex. « Les Wachowski (réalisatrices) » (`voix/display.txt`, mot affiché non prononcé noté `|0`).
- **Références avant de dessiner (bloquant)** : pour chaque personne ou personnage évoqué, décor et objet reconnaissable, chercher des photos sur internet (œuvre, lieu réel, presse), **les ouvrir et les regarder**, puis noter dans `direction.md` § Références ce qu'on en retient, avec le lien, **avant d'écrire le code du plan** ; comparer ensuite chaque still à ces photos. `npm run check` bloque le rendu si le tableau des références est vide ou sans liens. Jamais de mémoire. Les références servent aux costumes, décors, accessoires et à la mise en scène ; les personnages restent des dessins originaux, pas des sosies (fiche du monde).
- **Chaque plan se rattache au sujet** : un personnage dans un décor de l'univers évoqué (ou du tournage), jamais un objet isolé sur un fond passe-partout.
- Chaque animation se termine ≥ 0,5 s avant la fin de son beat (vérifié par `npm run check`).
- L'écharpe orange d'Uto est présente sur tous les skins.
- Texte TTS : écrire « Uteau » pour Uto, épeler les sigles, écrire les nombres en lettres.

## Commandes (depuis la racine)

| Commande | Rôle |
|---|---|
| `npm run new -- <slug>` | crée `episodes/<slug>/` depuis le modèle |
| `npm run tts -- <slug> [--takes 3]` | génère de nouvelles prises Charon depuis le bloc TTS de `script.md`, numérotées après les existantes (`GEMINI_API_KEY` dans `.env`, gratuit avec un quota par jour ; `--provider openrouter` = même voix, payant, seulement si l'utilisateur l'accepte) |
| `npm run align -- <slug> <prise>` | copie de la prise (sans accélération par défaut, `--tempo` pour forcer), transcription Whisper, `words.json`, `timeline.json` |
| `npm run sync` | régénère `engine/generated/` et `public/` (lancé automatiquement par studio, still, render, check) |
| `npm run studio` | prévisualisation de tous les épisodes |
| `npm run still -- <slug> <frame>` | image fixe dans `out/<slug>/` |
| `npm run render -- <slug>` | vidéo dans `out/<slug>/<slug>_vNN.mp4` (numéro auto), après `check` |
| `npm run check` | typecheck + imports + palette + zones + mondes + références visuelles + timing + accroche |
| `npm run doctor` | vérifie que l'ordinateur a tout ce qu'il faut (Node, Python, ffmpeg, clé) et dit quoi réparer |

## Poste Windows (utilisateur non technique)

Le projet tourne aussi sous Windows, installé par `tools/windows/installer.ps1` (guide : docs/demarrage-windows.md). Sur ce poste :
- L'utilisateur ne code pas : parler de la vidéo, pas du code. Lancer les commandes soi-même, ne jamais lui demander d'éditer un fichier. Donner le chemin complet des fichiers à écouter ou à regarder.
- Commande qui échoue : lancer `npm run doctor` d'abord et réparer. Dans PowerShell, écrire `npm.cmd` au lieu de `npm`.
- La clé reste dans `.env` : ne jamais la lire, l'afficher ni la demander dans la conversation (elle se saisit en relançant l'installateur).
- Commits locaux seulement : ne pas pousser, sauf demande explicite.
- Scripts de `tools/` : pas de chemin propre à un système (`python.mjs` pour Python, `ffmpeg_bin.py` pour ffmpeg), encodage UTF-8 explicite.

## Façon de travailler

- Nouvel épisode ou nouveau monde : suivre le skill `nouvel-episode` (`.claude/skills/nouvel-episode/`), qui déroule docs/pipeline.md avec ses arrêts de validation.
- Avant de produire un épisode : `brief.md` puis `script.md` validés par l'utilisateur (voir docs/pipeline.md). Le script s'écrit en coulant le brief dans `docs/trame.md`.
- Skills Remotion officiels versionnés dans le repo (`.claude/skills/remotion-*`, vrais dossiers et non des liens, pour Windows) : avant d'écrire ou de modifier du code Remotion, agent comme sous-agent, charger `remotion-best-practices` (routeur vers les autres). Les règles de ce fichier et de la bible DA priment sur ces skills. Mise à jour : `npx skills@1.7.0 add remotion-dev/skills --agent claude-code --copy --yes`.
- Le travail de code React lourd peut être délégué à un sous-agent Sonnet avec une spec précise. La DA et la relecture des images restent chez l'agent principal.
- Relire soi-même les stills (ouvrir les PNG) avant d'annoncer un rendu. Ne jamais déclarer « terminé » sans avoir lancé `npm run check`.
- Commits : un commit par étape cohérente, message en français.
