# Créer un nouveau monde

À suivre quand aucun monde de `engine/themes/worlds.json` ne colle au sujet.
Un monde est durable : il aura sa région sur la carte, sa couleur, sa musique et plusieurs épisodes.
**Avant tout code**, vérifier qu'il tiendra au moins 3 sujets ; sinon, rattacher l'épisode à un monde existant.

## 1. Décider avec l'utilisateur, puis ARRÊT

Proposer, sur le modèle des fiches existantes (`docs/da/theme-histoire.md` par exemple) :

| Décision | Contrainte |
|---|---|
| Nom et libellé HUD (`MONDE N · NOM`) | N = le numéro de monde suivant (champ `world.number` des `theme.ts`) |
| Préfixe de slug | quelques lettres minuscules, unique (`sci`, `mus`…) |
| Dossier du thème | minuscules ASCII avec tirets (`sciences`), identique à l'`id` du thème |
| Biome, couleur d'UI, matière des cadres, émotion dominante | cohérents avec le tableau des mondes de `docs/da/univers.md` §1 |
| Palette du monde (~16 couleurs) | rôles comme dans les autres fiches ; jamais l'accent orange (réservé, bible §3) |
| Modes typiques | parmi les modes de `docs/da/univers.md` §3, ou un nouveau mode à ajouter |
| Kit de scènes envisagé | 3 à 5 scènes réutilisables |

**ARRÊT** : l'utilisateur valide la fiche avant tout fichier.

## 2. Fichiers à créer ou modifier

L'ordre compte : `npm run check` vérifie la cohérence entre ces fichiers (étape « worlds »).

1. **`docs/da/theme-<dossier>.md`** : la fiche validée. Même plan que les fiches existantes (Identité, Palette du monde, Lumière par défaut, Kit de scènes, Uto dans ce monde, PNJ, Modes privilégiés, Mécaniques visuelles, Transition, Son, Pièges, Exemples de sujets).
2. **`engine/themes/<dossier>/palette.ts`** : `export const PAL_<dossier> = {...}`, puis `registerPalette(...)`.
   Les couleurs hex ne sont autorisées que dans les fichiers de palette (vérifié par `npm run check`).
3. **`engine/themes/<dossier>/theme.ts`** : un `ThemeConfig` (modèle : `engine/themes/histoire/theme.ts`), puis `registerTheme(THEME)`.
   Il contient `id: '<dossier>'`, `world: {number, label, icon}`, `levelCard`, `frame`, `frameStyle` et `music: 'assets/musique/theme-<dossier>.wav'`.
4. **`engine/themes/<dossier>/index.ts`** : importe `./palette` et `./theme`, réexporte le thème (puis le kit de scènes quand il existera).
5. **`engine/themes/index.ts`** : ajouter `import './<dossier>';`.
6. **`engine/themes/worlds.json`** : ajouter `"<préfixe>": "<dossier>"`. C'est la liste qu'utilisent `npm run new` et `npm run check`.
7. **`docs/da/univers.md`** §1 : ajouter la ligne du monde dans le tableau, ou la sortir de la ligne « (plus tard) ».
8. **`CLAUDE.md`** : ajouter le préfixe à la ligne « Préfixes de monde ».
9. **Musique** : `assets/musique/theme-<dossier>.wav`, au même tempo que les autres (bible §11).
   Si elle manque, le moteur retombe sur une piste disponible. Le signaler, ne pas bloquer.

## 3. Vérifier

- `npm run check` passe, étape « worlds » comprise.
- `npm run new -- <préfixe>-01-<sujet>` accepte le nouveau préfixe.
- Un still de la carte de niveau du premier épisode, relu : libellé, couleurs, cadre.
- Commit dédié (« Monde N : <nom> »), avant celui du premier épisode.

## Ce qu'on ne fait pas

- Pas de modification de `engine/core` pour un besoin propre au monde : ajouter un paramètre au `ThemeConfig` ou un point d'extension.
- Pas de scène dans le thème avant qu'elle serve à 2 épisodes de ce monde (règle de promotion). Le premier épisode la code chez lui.
