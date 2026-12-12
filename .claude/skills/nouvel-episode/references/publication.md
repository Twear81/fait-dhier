# Publication TikTok, Reels et YouTube Shorts

À lire à l'étape 3 (remplir la section « Publication » de `script.md`) et à l'étape 9 (livrer le texte prêt à copier).
Le même fichier vidéo sert aux trois plateformes : `out/<slug>/<slug>_vNN.mp4`, sans filigrane d'une autre plateforme.

## Principes communs

- **Le texte se lit comme une recherche.** TikTok et YouTube rangent la vidéo d'après les mots de la légende, du texte à l'écran et de la voix.
  Écrire en clair le sujet et le fait : le titre du film, le nom de l'acteur, l'objet. Jamais le jargon de jeu (« niveau », « PRESS START », « Uto ») :
  c'est lui qui faisait classer les premières vidéos dans « Video Games ».
- **Le fait d'abord, sans « … ».** La légende redit l'accroche avec d'autres mots, elle ne la cache pas.
- **Français sans faute.** Relire accents et majuscules : une faute dans la légende coûte de la crédibilité sur une chaîne qui veut apprendre quelque chose.
- **Une question à la fin** pour lancer les commentaires (la même que la boucle de la vidéo, ou une variante).
- **Couverture = image 0** (`npm run still -- <slug> 0`) : le texte d'accroche y est déjà.
- **Voix de synthèse.** Le contenu est animé et non réaliste, il n'imite personne : en principe aucun label « contenu généré par IA » n'est obligatoire.
  Si une plateforme le demande au moment de publier (ou si la règle change), cocher le label plutôt que risquer un retrait.

## TikTok et Instagram Reels

| Champ | Règle | Exemple (cine-01) |
|---|---|---|
| Légende | « [Film ou sujet] : [le fait en une phrase] » puis la question. 150 caractères environ, les premiers mots s'affichent sur la vidéo. | Star Wars : le sabre violet de Mace Windu, c'est Samuel L. Jackson qui l'a réclamé. Toi, tu prends quelle couleur ? |
| Hashtags | 3 à 5, du plus précis au plus large : `#[film] #[acteur ou personnage] #cinema #anecdote` (+ `#film`). Jamais `#fyp`, `#pourtoi`, `#viral`. | #starwars #samuelljackson #cinema #anecdote #film |
| Couverture | image 0 (choisir la première image dans l'éditeur). | |
| Commentaire épinglé | les sources principales, en une ligne (« Sources : … ») : ça répond d'avance au « c'est faux ». | |

Reels : même légende et mêmes hashtags que TikTok.

## YouTube Shorts

| Champ | Règle | Exemple (cine-01) |
|---|---|---|
| Titre | 100 caractères maximum, 60 conseillés : le fait et le film, comme une question qu'on taperait. Pas de hashtag dans le titre. | Pourquoi le sabre de Mace Windu est violet (Star Wars) |
| Description | 1 ligne qui reformule le fait, puis « Sources : » et la liste `credits` de `video/index.ts`, puis 3 hashtags. | |
| Hashtags | 3 au maximum dans la description (YouTube n'affiche que les 3 premiers au-dessus du titre). `#Shorts` est facultatif. | #starwars #cinema #anecdote |
| Couverture | image 0 (choisie dans l'application mobile, au moment de publier). | |

## Ce qu'il faut livrer à l'étape 9

Dans la réponse finale, le bloc prêt à copier, tiré de la section « Publication » de `script.md` :

```
TIKTOK / REELS
<légende>
<hashtags>
Commentaire épinglé : Sources : …

YOUTUBE SHORTS
Titre : <titre>
Description :
<une ligne>
Sources : …
<hashtags>
```
