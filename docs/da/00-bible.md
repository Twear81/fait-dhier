# Bible DA : règles transversales

S'applique à **toutes** les vidéos, tous mondes confondus. Les fiches `theme-*.md` ajoutent des règles,
elles n'en retirent jamais. En cas de conflit, cette bible gagne.

L'univers de jeu (modes, grammaire du niveau, collection de skins) est décrit dans [univers.md](univers.md).

---

## 1. Les 5 principes

1. **Celeste, mais avec la lumière du vrai monde.** Petits personnages expressifs, profondeur, particules, lumière douce. Couleurs naturelles, jamais fluo.
2. **La clarté avant le détail.** Un spectateur doit comprendre chaque plan en 0,5 s sur un téléphone.
3. **Une seule cible par plan.** Le regard sait toujours où aller. Uto est la cible quand il est à l'écran.
4. **Le jeu raconte.** Chaque élément d'interface (checkpoint, fait débloqué, choix, inventaire…) porte une information. Aucun n'est décoratif.
5. **Le mouvement ne s'arrête jamais.** Chaque plan a au moins une animation d'ambiance (vagues, nuages, particules, respiration d'Uto), au-dessus de la ligne des sous-titres.

## 2. Format technique

| Paramètre | Valeur |
|---|---|
| Sortie | 1080×1920, 30 fps, H.264 haut débit, yuv420p |
| Grille d'art | **180×320 px logiques, ×6**, plus proche voisin, coordonnées entières |
| Animation des sprites | 8–12 fps (une image tenue sur 3 ou 4 frames) |
| Caméra | Déplacements arrondis au pixel logique, pas de zoom non entier sur l'art |
| Durée | ~60 s (de 20 à 75 s selon le mode) |

### Zones verticales (fixes, toutes vidéos)

```
  0 % ┌──────────────────────────┐
      │  marge haute             │
  3 % │  HUD                     │  nom du niveau · compteur ⏳
  9 % ├──────────────────────────┤
 10 % │  BANNIÈRE                │  mot-clé, FAIT DÉBLOQUÉ, checkpoint, choix, carte de niveau
 22 % ├──────────────────────────┤
 23 % │                          │
      │  ACTION                  │  tout ce qui bouge et compte : Uto, PNJ, objets clés
      │                          │
 62 % ├──────────────────────────┤
 64 % │  SOUS-TITRES             │  rien d'animé derrière
 76 % ├──────────────────────────┤
      │  BAS (décor seul)        │  premier plan discret, masqué par l'interface des plateformes
100 % └──────────────────────────┘
```

- Marges horizontales **symétriques de 96 px**, toute l'UI centrée, bords calés sur la grille de 8 px.
- Rien d'important dans le bas 24 %, mais **jamais de zone vide** : on y met du premier plan peu contrasté.
- **Ambiance figée sous la ligne des sous-titres** (64 % et en dessous) : pas de particules, de pluie, d'herbe qui ondule ni de vagues qui défilent.
  Dans le code, `ambient(y, t)` (`engine/core/scenes/shapes.ts`) fige le temps des éléments d'ambiance à partir de `CAP_TOP` et `specks` s'arrête à cette ligne.
  Seuls un mouvement de caméra ou un zoom scénarisé peuvent déplacer ce décor.

## 3. Couleur

### Palette de base (commune à tous les mondes)
| Rôle | Couleurs | Règle |
|---|---|---|
| Encre UI (boîtes) | `#1d1b1a` | fond des boîtes de texte et du HUD |
| Crème texte | `#fbf7ee` | texte principal |
| **Accent sablier** | `#f2a43a` | **réservé** : écharpe d'Uto, mots-clés, sablier, FAIT DÉBLOQUÉ. N'apparaît **jamais** dans les décors |
| Peaux | `#f1c9a5` `#d9a27c` `#a8704a` `#6b4430` | diversité réaliste selon le lieu et l'époque |
| Neutres | `#f4f4ef` `#d8dad6` `#7a6e64` `#3e3833` `#2a2522` | neige, nuages, pierre, ombres |

### Palette de monde
Chaque monde ajoute environ **16 couleurs** (voir sa fiche). Un plan utilise au maximum **~12 couleurs d'art**, plus l'UI.
Aucune couleur en dur dans le code d'une scène : tout passe par les palettes (vérifié par `npm run check`).

### Règles de valeur
- **Fond** : contraste faible, saturation basse, teinté vers la couleur du ciel (perspective atmosphérique).
- **Plan moyen** : contraste moyen.
- **Sujet** (Uto, objet clé) : contraste maximal, contour sombre, seul porteur de l'accent orange.

## 4. Lumière et profondeur

- **Ciel** en 4 à 6 bandes horizontales, sans dégradé lisse.
- **2 à 3 couches de parallaxe** : silhouettes lointaines (très peu contrastées, bleutées), plan moyen, premier plan.
- **Ombrage en 3 tons par matière** (lumière, base, ombre), avec un décalage de teinte : ombres plus froides, lumières plus chaudes.
- **Pas de texture de bruit, pas de champs tramés.** La matière vient de la forme et de la lumière, pas du grain.
- **Vignette** légère autorisée. Rayons de lumière ou glow seulement sur une vraie source (soleil, lampe, projecteur).

### Ambiances lumineuses de référence
| Ambiance | Ciel | Ombres | Usage |
|---|---|---|---|
| Plein jour | bleu pâle vers blanc | bleu-gris | par défaut |
| Aube / crépuscule | violet, pêche, jaune pâle | violet | début ou fin de vie, émotion |
| Nuit | bleu nuit, étoiles | bleu profond, lumières chaudes ponctuelles | mystère, écran de fin |
| Intérieur | — | brun chaud, une fenêtre comme source | scènes de vie |
| **Flashback** | palette sépia (5 tons) | — | tout retour dans le passé, quel que soit le monde |
| **Game over** | désaturé, froid | — | sujets graves |

## 5. Niveau de détail (leçons du prototype)

Le prototype a montré deux écueils : la **v1** était trop détaillée (l'œil se perdait), la **v2** trop pauvre (plat et sans vie).
La **v3/v4** est la bonne zone :
- formes simples et lisibles, silhouettes nettes ;
- 2 à 3 tons par matière, mais une vraie lumière (ciel en bandes, parallaxe, particules) ;
- pas plus de **5 à 7 éléments notables** par plan ;
- les PNJ en fond restent petits et peu contrastés ; les objets clés sont plus gros que nature si besoin.

## 6. Uto

| Élément | Règle |
|---|---|
| Taille | Adulte **16×24 px** logiques. Enfant ≈ 70 %, ado ≈ 85 %, âgé : même taille mais voûté. Bébé : emmailloté dans des bras, visage visible |
| Silhouette | Tête ronde assez grande (≈ 40 % de la hauteur), corps simple, lisible en ombre chinoise |
| Visage | Yeux de 1×2 px, bouche de 1 à 2 px. Émotions de base : neutre, joie, surprise, tristesse, peur |
| **Écharpe orange** | Toujours présente, quel que soit le skin. Elle flotte légèrement en idle et **s'illumine** sur FAIT DÉBLOQUÉ |
| Skin | 4 à 6 couleurs max, silhouette d'Uto conservée, lisible sur le décor du monde. Un accessoire signature |
| Animations obligatoires | idle (2–4 images, respiration, clignement), marche (4 images), réaction de surprise. Plus un **geste signature** par skin |
| Placement | Dans la zone d'action, le plus proche de la caméra parmi les personnages, jamais coupé par l'UI |
| Âges | Les cheveux grisonnent puis blanchissent, la posture se voûte, une canne ou un outil apparaît |

## 7. PNJ

- Même gabarit simplifié qu'Uto, en plus petit ou plus loin, contraste plus faible.
- Variations par palette (peaux, vêtements, cheveux), **réalistes pour le lieu et l'époque**.
- Personnes réelles : on les **évoque** (costume, silhouette, accessoire). Pas de caricature reconnaissable d'une personne vivante.

## 8. Typographie

| Usage | Police | Règles |
|---|---|---|
| Sous-titres, bannières, mots-clés | **Jersey 10** | chiffres et accents lisibles. Sous-titres : 2 lignes max, ~28 caractères par ligne, coupure à la ponctuation, lignes équilibrées, jamais de bloc qui finit sur un mot outil (« qui », « le », « de »…) |
| Petits libellés d'UI (HUD, « MONDE 1 · GÉOGRAPHIE ») | **Silkscreen** | capitales uniquement, courts |

- Mot-clé en haut : 4 mots max, en accent orange.
- Sous-titres karaoké : mots dits en crème, mot en cours en orange ou souligné, mots à venir atténués.
- Les nombres s'affichent en chiffres à l'écran (« 2 400 km ») même s'ils sont écrits en lettres pour la voix.

## 9. Kit d'interface

Tous les composants vivent dans `engine/core/ui` et prennent la couleur et le cadre du monde via `ThemeConfig`.

| Composant | Zone | Durée type |
|---|---|---|
| Texte d'accroche (`hook`) | bannière | beat 01, présent dès l'image 0 |
| PRESS START (flash) | plein écran | 0,3 s, au début du beat 02 |
| Carte de niveau | bannière | 1,5–2 s |
| HUD (niveau + ⏳ n/N) | HUD | à partir du beat 02 |
| Mot-clé | bannière | durée de la phrase |
| FAIT DÉBLOQUÉ | bannière | 1,5 s, sablier qui vole vers le HUD (≤ 0,6 s) |
| Checkpoint | bannière | 1,2 s |
| Choix A/B | bannière | 1–1,5 s, puis la bonne réponse clignote |
| Étiquettes, bulles PNJ | action | selon le beat |
| Sous-titres | sous-titres | toujours |
| Écran de fin (NIVEAU TERMINÉ, logo) : la vidéo s'arrête 0,8 s après la question finale | plein écran | durée de la dernière phrase + 0,8 s |

Cadres : bordures en blocs de 8 px (la grille d'UI `U`), coin coupé, ombre portée de 8 px. La **matière** du cadre change selon le monde (voir les fiches).

## 10. Mouvement

- **Pop-in** (texte, UI) : 6–8 frames, léger dépassement (overshoot) puis stabilisation.
- **Décalage** entre éléments d'une liste : ~0,15 s.
- **Transitions entre beats** : fondu pixel de 8 frames. Le monde peut avoir sa transition signature pour les changements de chapitre.
- **Règle de timing** : chaque animation se termine **≥ 0,5 s avant la fin de son beat** et tient son état final (vérifié par `npm run check`).
- La caméra bouge lentement (pans doux) et ne tremble que pour un événement (éruption, explosion, choc).

## 11. Son

| Piste | Niveau | Règle |
|---|---|---|
| Voix (Charon) | ≈ −18 LUFS, pic ≤ −1 dBFS | toujours au premier plan |
| Musique | ≈ −31 dB en moyenne sous la voix, remonte dans les pauses | une boucle par monde, même tempo (~100–105 BPM) |
| SFX | ≈ −22 dB sous les pics de voix (pop et curseur : −26 dB) | **un son = un sens**, toujours le même |

SFX communs : `start` (PRESS START), `fact` (fait débloqué, signature de la chaîne), `checkpoint`, `pop` (mot-clé), `select` (curseur de choix).
Chaque monde peut ajouter ses propres sons d'ambiance.

## 12. Voix et texte

- Voix : Gemini 3.8 Flash TTS · **Charon**, même consigne de ton pour toute la chaîne (voir `tools/tts.py`).
- Dans le texte TTS : « Uteau » pour Uto, sigles épelés, nombres et dates en lettres, points de suspension pour les pauses dramatiques (jamais dans la première phrase : la voix démarre sur le fait).
- Tutoiement, phrases courtes, un fait par phrase.

## 13. Contrôle qualité visuel (avant chaque rendu final)

- [ ] Chaque plan a une seule cible, et c'est Uto ou l'objet du fait.
- [ ] Rien d'animé derrière ni sous les sous-titres (hors caméra), rien d'important dans le bas 24 %.
- [ ] UI centrée, marges symétriques.
- [ ] Aucune animation coupée par le beat suivant (`npm run check`).
- [ ] L'accent orange n'apparaît que sur Uto, le sablier et les infos clés.
- [ ] Toits, perspectives et objets dans le bon sens (relire chaque still).
- [ ] Personnages évoqués, décors et objets reconnaissables comparés à des images de référence trouvées sur internet (listées dans `direction.md`), jamais dessinés de mémoire.
- [ ] Image 0 = vignette : texte d'accroche en place, une seule image, la cible en grand, ni HUD ni PRESS START (`npm run still -- <slug> 0`).
- [ ] Accroche lisible sans le son dès la première image.
- [ ] Niveaux audio conformes, SFX discrets.
- [ ] Sources listées dans le fact-check de `script.md` (plus affichées à l'écran).
