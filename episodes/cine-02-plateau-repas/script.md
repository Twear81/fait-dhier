# Épisode 02 (Cinéma) : le plateau-repas de Spider-Man

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> Relecture avant validation : trame §6.

Monde : 🎬 Cinéma · Mode : « Coulisses » · Durée visée : ≈ 42 s (≈ 125 mots, 9 beats)
Accroche : « Cent cinquante-six prises pour rattraper ce plateau, dans Spider-Man. » · texte à l'écran : `156 PRISES\nPOUR UN PLATEAU`
Avatar : **Uto**, technicien perché au-dessus du décor, qui lâche la nourriture. Skin « Lanceur de pommes » (casquette retournée, gants, talkie, panier ; écharpe orange). Il n'apparaît qu'à partir du beat 02.
Fil (checkpoints) : PRISE 1 → PRISE 50 → PRISE 100 → PRISE 156.

## Choix d'écriture

- **Accroche.** Le chiffre comparé à du connu (156 prises pour un geste de deux secondes), avec « Spider-Man » dit tout de suite.
  L'image 0 : la salle de cinéma du kit, et sur l'écran le plateau qui vole, quatre aliments en l'air.
- **Variantes d'accroche** (à choisir) :
  - **A (retenue)** : « Cent cinquante-six prises pour rattraper ce plateau, dans Spider-Man. » (9 mots) · écran : `156 PRISES\nPOUR UN PLATEAU`
  - B : « Dans Spider-Man, Tobey Maguire a raté ce plateau cent cinquante-cinq fois. » (12 mots) · écran : `155 FOIS\nRATÉ`.
    Le chiffre retourné surprend même ceux qui connaissent « 156 », mais l'accroche est plus longue (≈ 3,5 s).
  - C : « Ce plateau rattrapé dans Spider-Man ? Sa main était collée dessus. » (11 mots) · écran : `SA MAIN\nÉTAIT COLLÉE`.
    Le fait le moins connu passe en tête (bon pour ceux qui ont déjà vu l'anecdote virale), mais on perd le retournement : la vidéo devient « comment on a fait », et le beat 07 doit être réécrit.
- **La colle tranchée.** Snopes et Screen Rant citent Kirsten Dunst : « sticky glue stuff to stick his hand to the tray ». C'est donc **la main** qui est collée au plateau.
  Screen Rant ajoute que la gelée et le sandwich étaient collés à leurs assiettes (source unique) : écarté de la voix.
- **Le beat 08 rend justice au geste** : le plateau ne pouvait pas tomber, mais les aliments qui volent, il les a bien attrapés (« he actually did that », Dykstra). On garde l'admiration, sans mentir.
- **Écartés** : la journée de 16 h (chiffre d'un tweet, repris sans source par Screen Rant ; Snopes ne l'attribue pas à Dykstra), « la scène a failli être coupée », « prévue en numérique ».
- **Rôle d'Uto** : Slashfilm parle de nourriture « lâchée d'en haut ». Que ce soit un technicien sur une passerelle est la mise en scène de la vidéo, pas un fait affirmé : la voix dit « ton job : lâcher la nourriture d'en haut ».
- **Une seule source primaire** pour 156 : le commentaire audio du DVD (Dykstra : « Take 156 »). Snopes classe l'histoire « recherche en cours » faute d'avoir réécouté le commentaire. À la voix, la citation de Dunst ancre la crédibilité ; le commentaire épinglé donne les sources.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[CP]` checkpoint · `[★]` fait débloqué · `[?]` choix

| # | Acte | Voix off | Visuel | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Cent cinquante-six prises pour rattraper ce plateau, dans Spider-Man. | Salle de cinéma (`hallScene` du kit) : sur l'écran, le plateau qui tournoie et quatre aliments en l'air | texte d'accroche (`hook`), aucun HUD |
| 02 | 2. Lancement | Tu es technicien sur le tournage, en deux mille un, dans la cantine du lycée. | Décor de cantine (nouveau) vu depuis le plateau : projecteurs, caméra, passerelle au-dessus ; Uto en haut avec son panier | PRESS START · `[CARTE]` MONDE 3 · CINÉMA · `[CP]` PRISE 1 |
| 03 | 3. Installation | Ton job : lâcher la nourriture d'en haut. En bas, Tobey Maguire doit tout rattraper d'une main. | Coupe verticale : Uto en haut vise (un œil fermé), trajectoires en pointillés jusqu'à la main de la silhouette brune en chemise | mot-clé « D'UNE MAIN » |
| 04 | 3. Installation | Des effets numériques pour l'aider ? Aucun. Kirsten Dunst le jure : « C'est tout Tobey. » | Choix, puis la silhouette rousse avec une bulle PNJ | `[?]` OUI / NON · `[★]` 0 % NUMÉRIQUE · bulle PNJ |
| 05 | 4. Montée | Prise un, raté. Prise cinquante, raté. Prise cent… toujours raté. | Montage rapide : clap qui claque, plateau qui s'écrase, aliments qui rebondissent ; Uto recharge son panier | `[CP]` PRISE 50 puis PRISE 100 (enchaînés) |
| 06 | 4. Montée | Prise cent cinquante-six : la pomme, le sandwich, le lait, la gelée. Tout est rattrapé ! | Ralenti : chaque aliment claque sur le plateau avec un « pop » de pièce ; clap « TAKE 156 » | `[CP]` PRISE 156 · `[★]` TOUT RATTRAPÉ |
| 07 | 5. Retournement | Mais il avait un petit secret : sa main était collée au plateau. | Gros plan sur la paume, tube de colle en objet « LÉGENDAIRE », fils de colle qui s'étirent | `[★]` MAIN COLLÉE |
| 08 | 6. Chute | Le plateau ne pouvait pas tomber. La pomme et le lait, eux, il les a vraiment attrapés. | Le plateau tenu, la pomme et la brique de lait qui retombent dessus au ralenti, le réflexe « !! » au-dessus de la tête | `[★]` VRAI RÉFLEXE |
| 09 | 7. Boucle | Vingt-quatre ans après, on en parle encore. Et toi, combien de prises ? | Écran de fin (`endScene`) : NIVEAU TERMINÉ, ⏳ 4/4, SKIN DÉBLOQUÉ « Lanceur de pommes », logo | boucle |

Budget : ≈ 125 mots, 9 beats, 4 FAIT DÉBLOQUÉ (beats 04, 06, 07, 08), 1 choix A/B (beat 04, vers 12 s), 1 « … » (beat 05), aucun dans l'accroche.

Mots par acte : accroche 9 · lancement 15 · installation 32 · montée 25 · retournement 12 · chute 17 · boucle 13.

## Texte envoyé au TTS

(« Uto » n'est pas prononcé. Nombres en lettres. À l'écoute, vérifier : Spider-Man, Tobey Maguire, Kirsten Dunst, « C'est tout Tobey ».
La première phrase doit partir sans blanc : le check exige la voix avant 0,3 s.)

```
Cent cinquante-six prises pour rattraper ce plateau, dans Spider-Man.
Tu es technicien sur le tournage, en deux mille un, dans la cantine du lycée.
Ton job : lâcher la nourriture d'en haut. En bas, Tobey Maguire doit tout rattraper d'une main.
Des effets numériques pour l'aider ? Aucun. Kirsten Dunst le jure : « C'est tout Tobey. »
Prise un, raté. Prise cinquante, raté. Prise cent… toujours raté.
Prise cent cinquante-six : la pomme, le sandwich, le lait, la gelée. Tout est rattrapé !
Mais il avait un petit secret : sa main était collée au plateau.
Le plateau ne pouvait pas tomber. La pomme et le lait, eux, il les a vraiment attrapés.
Vingt-quatre ans après, on en parle encore. Et toi, combien de prises ?
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-02-plateau-repas 0`).

### TikTok / Reels
- **Légende** : Spider-Man : 156 prises pour rattraper le plateau de Mary Jane, sans trucage numérique, mais avec la main collée au plateau. Et toi, combien de prises ?
- **Hashtags** : #spiderman #tobeymaguire #kirstendunst #cinema #anecdote
- **Commentaire épinglé** : Sources : commentaire audio du DVD (John Dykstra, Kirsten Dunst), cité par Snopes (2024), Screen Rant et Slashfilm.

### YouTube Shorts
- **Titre** : 156 prises pour rattraper un plateau : le secret de la scène culte de Spider-Man
- **Description** : Tobey Maguire a vraiment rattrapé le plateau de Mary Jane, sans effet numérique, mais avec la main collée au plateau.
  Sources : commentaire audio du DVD de Spider-Man (John Dykstra, Kirsten Dunst), Snopes (2024), Screen Rant (2024), Slashfilm (2022).
  #spiderman #cinema #anecdote

## Fact-check

| Fait | Statut | Source |
|---|---|---|
| *Spider-Man* (Sam Raimi) sort en mai 2002 ; tournage principal de janvier à juin 2001 ; la scène se passe à la cantine du lycée (Midtown High), Mary Jane glisse et Peter rattrape son plateau | ✅ | Wikipédia (Spider-Man, 2002 film) |
| 156 prises : John Dykstra (superviseur des effets visuels) dans le commentaire audio du DVD : « This next gag here, where he catches all this stuff, he actually did that. Pretty good. Take 156. » | ✅ (citation du commentaire, rapportée) ; ⚠️ Snopes : « Research In Progress », n'a pas pu réécouter le commentaire | Snopes via Yahoo (avril et juin 2024), The Independent (janv. 2018), Metro (oct. 2016), Slashfilm (2022) |
| Pas d'effet numérique : Kirsten Dunst, commentaire audio : « Not CGI by the way, that's all Tobey, which is pretty impressive. » | ✅ (même réserve) | Snopes via Yahoo (2024), Screen Rant (2024) |
| La main de Maguire était collée au plateau : Dunst : « They used sticky glue stuff to stick his hand to the tray. » | ✅ (même réserve) | Snopes via Yahoo (2024), Screen Rant (2024) |
| Aliments rattrapés : gelée verte, pomme, brique de lait, sandwich ; le plateau d'une seule main | ✅ | Slashfilm (2022), No Film School (2025) |
| La nourriture est lâchée d'en haut | ✅ (« food being dropped from above ») ; la passerelle et le technicien sont une mise en scène | Slashfilm (2022) |
| Il a vraiment attrapé les aliments (« he actually did that ») | ✅ | Dykstra, via Snopes |
| « Vingt-quatre ans après, on en parle encore » : 2026 − 2002 ; l'anecdote est redevenue virale en 2021 et en 2024 | ✅ | Snopes (2024), Inside the Magic (2021), Boing Boing (2024) |
| Écarté : la gelée et le sandwich collés à leurs assiettes | ⚠️ source unique | Screen Rant (2024) |
| Écarté : une journée de 16 heures | ⚠️ vient d'un tweet ; attribué à Dykstra par Slashfilm via The Independent, mais pas par Snopes | Snopes, Slashfilm |
| Écarté : la scène a failli être coupée, ou était d'abord prévue en numérique | ⚠️ non sourcé (« unconfirmed reports ») | Slashfilm, Collider |
| Écarté : des aimants pour faire tenir les objets | ⚠️ aucune source fiable | — |
