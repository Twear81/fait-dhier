# Épisode 01 (Cinéma) : le sabre violet (v2)

> Script écrit en coulant le brief dans la trame : [docs/trame.md](../../docs/trame.md) (squelette §1, accroche §1 bis, placement §3, mode §4).
> v1 (14 beats, 63 s, accroche « Tu es accessoiriste sur Star Wars… ») : voir l'historique git. Les prises take1 à take6 sont celles de la v1.

Monde : 🎬 Cinéma · Mode : « Coulisses » · Durée visée : ≈ 40 s (≈ 117 mots, 10 beats)
Accroche : « Le sabre violet de Star Wars cache une insulte. » · texte à l'écran : `LE SABRE VIOLET\nCACHE UNE INSULTE`
Avatar : **Uto**, accessoiriste dans l'atelier qui fabrique les sabres (skin v1 inchangé). Il n'apparaît qu'à partir du beat 02.
Fil (checkpoints) : TOURNAGE 2000 → REPRISES → LE CADEAU → 2022.

## Choix d'écriture

- **Accroche (le fait d'abord).** On ouvre sur le fait le plus surprenant, celui que personne ne connaît : il y a une insulte sur le sabre violet.
  « Star Wars » et « sabre violet » sont reconnus en une seconde par tout le monde, sans connaître Mace Windu. La vidéo raconte ensuite pourquoi.
  L'image 0 est la salle de cinéma : sur l'écran, une marée de lames bleues et vertes et une seule violette.
- **Variantes d'accroche** (à choisir) :
  - **A (retenue)** : « Le sabre violet de Star Wars cache une insulte. » (8 mots) · écran : `LE SABRE VIOLET\nCACHE UNE INSULTE`
  - B : « Le sabre violet de Star Wars ? C'est Samuel L. Jackson qui l'a réclamé. » (13 mots, ≈ 3,5 s) · écran : `L'IDÉE DE\nSAMUEL L. JACKSON`.
    Plus factuel, mais le meilleur fait (BMF) n'est plus promis : moins de raisons de rester jusqu'à 25 s.
  - C : « Sur son sabre violet, Samuel L. Jackson avait une insulte gravée. » (11 mots) · écran : `UNE INSULTE\nSUR LE SABRE`.
    Même promesse que A, mais « Star Wars » arrive moins vite.
- **Resserré** de 190 à ≈ 117 mots : retirés l'argument « deuxième Jedi après Yoda » (formulation incertaine), la fiche « Maître Jedi », le nuancier,
  le « tu auras peut-être du violet » et « Internet s'enflamme ». Fusion de l'idée et du refus de Lucas en un seul beat.
- **Pas de jargon de jeu avant le beat 02** (PRESS START, carte, HUD arrivent avec « Tu es accessoiriste »). Pas de « Niveau terminé » dit par la voix.
- **Le gros mot** : « Bad Mother… » puis bip, à l'écran « BMF » (comme en v1).
- **Choix A/B** au beat 09 (« Il l'avait demandé ? ») comme en v1 : un quiz plus tôt serait trop évident.

## Beats

Légende UI : `[CARTE]` carte de niveau · `[CP]` checkpoint · `[★]` fait débloqué · `[?]` choix

| # | Acte | Voix off | Visuel (scène v1 réutilisée) | UI |
|---|---|---|---|---|
| 01 | 1. Accroche | Le sabre violet de Star Wars cache une insulte. | Salle de cinéma (`hallScene` du kit) : sur l'écran, l'arène et ses lames bleues et vertes, une seule lame violette qui pulse | texte d'accroche (`hook`), aucun HUD |
| 02 | 2. Lancement | Tu es accessoiriste sur L'Attaque des clones, en deux mille. | Atelier, râtelier de lames (`rackScene`) | PRESS START · `[CARTE]` MONDE 3 · CINÉMA · `[CP]` TOURNAGE 2000 |
| 03 | 3. Installation | Samuel L. Jackson joue Mace Windu. Dans l'arène, des centaines de Jedi : il veut s'y retrouver. | Arène, curseur « OÙ ES-TU ? » (`searchScene`) | mot-clé « OÙ ES-TU ? » |
| 04 | 3. Installation | Son idée : un sabre violet. Mais George Lucas refuse : bleu ou vert pour les gentils, rouge pour les méchants. | Réalisateur dans son fauteuil, la case violette se barre (`directorScene`) | mot-clé « REFUSÉ » |
| 05 | 4. Montée | Aux reprises, surprise : Lucas lui montre un sabre violet ! | Coffre qui s'ouvre, lame violette (`chestScene`, sans les écrans « Internet ») | `[CP]` REPRISES · `[★]` sabre violet obtenu |
| 06 | 4. Montée | Parmi trois cents sabres, Jackson se repère enfin : « Me voilà ! » | Arène, le curseur se pose sur la lame violette (`foundScene`) | mot-clé « ME VOILÀ ! » |
| 07 | 5. Retournement | Mais ton équipe y a gravé trois lettres, sur le bouton : B, M, F. | Uto grave la poignée, étincelles (`engraveScene`) | `[CP]` LE CADEAU |
| 08 | 5. Retournement | Comme le portefeuille de Jules dans Pulp Fiction : « Bad Mother… » | Bouton « BMF » et portefeuille, bip (`buttonScene`) | `[★]` BMF |
| 09 | 6. Chute | Il l'avait demandé ? Non : « Ils ont fait ça parce qu'ils m'aimaient. » | Choix, puis plateau télé (`talkShowScene`) | `[?]` OUI / NON · `[CP]` 2022 · `[★]` un cadeau surprise |
| 10 | 7. Boucle | Et toi, tu prends quelle couleur de sabre ? | Écran de fin (`endScene`) | boucle |

Budget : ≈ 117 mots, 10 beats, 3 FAIT DÉBLOQUÉ (beats 05, 08, 09), 1 choix A/B (beat 09).

## Texte envoyé au TTS

(« Uto » n'est pas prononcé. Nombres en lettres, sigle épelé. À l'écoute, vérifier : Star Wars, Samuel L. Jackson, Mace Windu, George Lucas, Pulp Fiction, « Bad Mother », B M F.
La première phrase doit partir sans blanc : le check exige la voix avant 0,3 s.)

```
Le sabre violet de Star Wars cache une insulte.
Tu es accessoiriste sur L'Attaque des clones, en deux mille.
Samuel L. Jackson joue Mace Windu. Dans l'arène, des centaines de Jedi : il veut s'y retrouver.
Son idée : un sabre violet. Mais George Lucas refuse : bleu ou vert pour les gentils, rouge pour les méchants.
Aux reprises, surprise : Lucas lui montre un sabre violet !
Parmi trois cents sabres, Jackson se repère enfin : « Me voilà ! »
Mais ton équipe y a gravé trois lettres, sur le bouton : B, M, F.
Comme le portefeuille de Jules dans Pulp Fiction : « Bad Mother… »
Il l'avait demandé ? Non : « Ils ont fait ça parce qu'ils m'aimaient. »
Et toi, tu prends quelle couleur de sabre ?
```

## Publication

Règles : `.claude/skills/nouvel-episode/references/publication.md`. Couverture = image 0 (`npm run still -- cine-01-sabre-violet 0`).

### TikTok / Reels
- **Légende** : Star Wars : le sabre violet de Samuel L. Jackson cache une insulte de Pulp Fiction. Et toi, tu prends quelle couleur de sabre ?
- **Hashtags** : #starwars #samuelljackson #macewindu #cinema #anecdote
- **Commentaire épinglé** : Sources : Graham Norton Show (2013), Atlanta Black Star (2022), Slashfilm, ScreenCrush.

### YouTube Shorts
- **Titre** : Le sabre violet de Star Wars cache une insulte (Samuel L. Jackson)
- **Description** : Pourquoi Mace Windu a un sabre violet, et ce que l'équipe a gravé dessus.
  Sources : Graham Norton Show (2013), ScreenCrush, Atlanta Black Star (2022), Slashfilm, Far Out Magazine.
  #starwars #cinema #anecdote

## Fact-check

| Fait | Statut | Source |
|---|---|---|
| Samuel L. Jackson joue Mace Windu dans *Star Wars, épisode II : L'Attaque des clones* (sorti en 2002) ; tournage principal en 2000 (Sydney), reprises ensuite | ✅ | Wikipédia (Attack of the Clones) |
| Il demande un sabre violet pour se retrouver dans la grande bataille de l'arène : « I wanna be able to find myself in this big ol' scene… You think maybe I can get a purple lightsaber? » | ✅ | Graham Norton Show (2013), cité par ScreenCrush (1ᵉʳ juillet 2013) |
| Avant lui, aucun Jedi des films n'avait de sabre violet (seulement bleu, vert ou rouge) | ✅ (films ; l'univers étendu n'est pas concerné) | Far Out Magazine (déc. 2021), ScreenCrush |
| Lucas résiste d'abord, en rappelant la logique des couleurs (bleu et vert pour les gentils, rouge pour les méchants) | ✅ (paraphrase : les sources ne donnent pas la phrase exacte) | Far Out Magazine, ScreenCrush |
| Écarté en v2 : l'argument « le deuxième Jedi le plus classe après Yoda » (formulation variable selon les sources) | — | Cheat Sheet, Soapcentral |
| Écarté en v2 (durée) : Lucas cède d'abord avec « You might get purple » | ✅ | Vidéo des coulisses de l'*Épisode II*, décrite par Yahoo / Men's Health (14 fév. 2020) et GamesRadar |
| Aux reprises, Lucas lui montre le sabre violet, qui « a déjà mis le feu à Internet » : « When I came back to do reshoots, he said, "I want to show you something, this has already caused a s--- storm online." And he had the purple lightsaber! » | ✅ | Graham Norton Show, cité par ScreenCrush |
| « There's like 300 lightsabers, and I'm like, "There I am, right there." » | ✅ | idem |
| Le sabre qui lui est offert porte « BMF » sur le bouton marche/arrêt (d'où « cache une insulte » dans l'accroche : les lettres abrègent l'insulte du portefeuille) | ✅ | Jackson à la télé, mars 2022 (Atlanta Black Star, 13 mars 2022 ; Comicbook.com ; Slashfilm) |
| « BMF » renvoie au portefeuille « Bad Motherfucker » de Jules Winnfield dans *Pulp Fiction* (1994) | ✅ | Atlanta Black Star, Slashfilm, Looper |
| Gravure faite par l'équipe (les accessoiristes selon Slashfilm), sans qu'il l'ait demandée : « They did that because they loved me; I didn't ask for it. » | ✅ (citation) ; ⚠️ « les accessoiristes » vient de Slashfilm, non sourcé : la voix dit « ton équipe » | Atlanta Black Star, Slashfilm |
| Révélation en 2022 à la télévision américaine | ✅ ; ⚠️ l'émission diffère selon les sources (*Tonight Show* de Jimmy Fallon d'après Atlanta Black Star et Comicbook ; *Late Night with Seth Meyers* d'après Slashfilm), d'où « à la télé » | Atlanta Black Star, Slashfilm |
| ⚠️ Écarté : le moment exact où le sabre gravé lui est offert (*Épisode II* ou *III* ; un vendeur de répliques parle de l'*Épisode III*). La voix ne date pas le cadeau. | — | Korbanth (vendeur, non fiable) |
| Écarté : le sabre gravé de l'insulte en entier offert à Brie Larson (objet différent, non confirmé) | — | Comicbook.com |
