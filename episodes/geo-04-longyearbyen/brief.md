# Brief sujet : Longyearbyen

> Rempli à partir de la matière de l'utilisateur et complété par l'agent (lignes marquées « + »).
> Les certitudes sont provisoires : tout sera revérifié au fact-check du script (étape 3).
> Repères : [guide-sujets.md](../../docs/guide-sujets.md), [trame.md](../../docs/trame.md)

## Express
- **Le fait en une phrase :** dans cette petite ville du Svalbard, à environ mille trois cents kilomètres du pôle Nord, le sol est gelé en permanence. Les corps enterrés ne se décomposent pas, alors on n'y enterre plus de cercueils depuis 1950 environ.
- **Ce qui m'a fait réagir (et quand) :** « même mourir est compliqué ». Le froid règle jusqu'à la toute fin de la vie.
- **« Tu » est… (où, quand, qui) :** Uto lance une nouvelle partie à Longyearbyen, aujourd'hui, en **difficulté EXTRÊME**. Chaque checkpoint d'âge ajoute un **modificateur** (un malus) imposé par le froid, et le dernier lui refuse même son GAME OVER.
- **L'image que je vois :** des maisons colorées sur pilotis dans la nuit polaire, un petit cimetière de croix blanches sur la pente, et en dessous un sol qui ne dégèle jamais.
- **Sources :** matière de l'utilisateur ; + Svalbard Museum (grippe espagnole), Polarjournal (projet de cimetière, 2020), hôpital universitaire de Tromsø (UNN, hôpital de Longyearbyen), Klikk.no, High North News, Norden.org, Wikipédia (Longyearbyen, Politics of Svalbard), Sysselmesteren (armes), sunrise-sunset.org, Snopes (chats).

## L'angle retenu : « mode extrême »
- **Accroche :** « Nouvelle partie. Lieu : Longyearbyen. Difficulté : EXTRÊME. » L'accroche d'origine, « Dans cette ville du bout du monde, même mourir est compliqué… », peut servir de voix off sur l'écran de sélection. Le choix final se fera au script.
- **Le fil :** un écran de jeu « MODIFICATEURS DE PARTIE » se remplit au fil de la vie. Chaque malus s'ajoute avec un son sec et une icône barrée, et la liste reste visible dans un coin du HUD.
- **La fin :** Uto vieillit, l'écran GAME OVER commence à s'afficher… puis se bloque : « GAME OVER INDISPONIBLE. »
  Le jeu explique alors pourquoi (le sol gelé ne rend rien) et renvoie Uto « terminer sa partie ailleurs ».
- **La correction du mythe :** au moment du GAME OVER refusé, une phrase précise qu'aucune loi n'interdit de mourir à Longyearbyen ; c'est **le sol** qui refuse les morts.

## Les modificateurs (ordre provisoire, un par checkpoint)
| Checkpoint | Modificateur affiché | Fait derrière |
|---|---|---|
| Naissance | `MATERNITÉ : DÉSACTIVÉE` | pas de maternité : ta mère est partie accoucher sur le continent, et ton premier vol est le retour |
| 8 ans | `SOLEIL : DÉSACTIVÉ (110 JOURS)` | la nuit polaire, de fin octobre à mi-février |
| 8 ans | `CHATS : INTERDITS` | les chats sont interdits (protection des oiseaux, rage) |
| 16 ans | `OURS : ACTIVÉS HORS DE LA VILLE` | il faut un moyen d'effrayer les ours polaires dès qu'on sort de la ville ; il y a environ autant d'ours que d'habitants |
| 25 ans | `SOL : GELÉ EN PERMANENCE` | les maisons sont sur pilotis pour ne pas faire fondre le pergélisol (ce modificateur prépare la fin) |
| Vieux | `MAISON DE RETRAITE : INTROUVABLE` | pas de maison de retraite, et il faut pouvoir subvenir à ses besoins pour rester |
| Fin | `GAME OVER : INDISPONIBLE` | pas d'inhumation de cercueils : les corps ne se décomposent pas dans le pergélisol |

Bonus possible (un seul, sur un écran de chargement « ASTUCE ») : le seul « bonus » de la partie, c'est que n'importe qui peut venir y vivre sans visa (traité du Svalbard, 1920). C'est un contrepoint positif à la liste de malus.

## Différence avec geo-01, geo-02 et geo-03 (test d'originalité)
geo-01 racontait l'isolement, geo-02 une origine d'aventure, geo-03 la hauteur (la mer qui monte).
Ici, le sujet est **le froid qui dicte les règles de la vie**. C'est aussi le premier épisode **polaire** du monde Géo (nouvelle lumière : nuit polaire, aurore, neige).
L'angle « on ne peut ni naître ni mourir ici » circule sur Internet, mais presque toujours mal raconté (« il est interdit de mourir »).
Notre plus : la mécanique de jeu (modificateurs, GAME OVER refusé) colle exactement au sujet, et on corrige le mythe au passage.

## Faits (du plus fort au plus faible)
| # | Fait | Certitude | Source | Idée visuelle (§4) |
|---|---|---|---|---|
| 1 | Le pergélisol empêche les corps de se décomposer : on n'enterre plus de cercueils à Longyearbyen (vers 1950). Les défunts sont transportés sur le continent norvégien pour y être inhumés | sûr pour le principe ; ⚠️ date de 1950 reprise partout, à confirmer sur une source norvégienne | presse, Polarjournal | écran GAME OVER qui se fige et se fissure ; coupe du sol avec une couche « PERGÉLISOL » infranchissable |
| 2 | Les victimes de la grippe espagnole de 1918 sont enterrées dans ce cimetière (sept mineurs, au rang du haut) ; en 1998, une équipe scientifique les a exhumées pour étudier le virus, retrouvé à l'état de fragments génétiques (pas de virus vivant) | sûr | Svalbard Museum, presse scientifique | **quiz**, juste avant le GAME OVER refusé |
| 3 | On ne peut pas vraiment **naître** à Longyearbyen : l'hôpital n'a pas de maternité, et les femmes enceintes partent accoucher sur le continent quelques semaines avant le terme. Ce n'est pas une interdiction, c'est l'absence de maternité | sûr ; ⚠️ délai (deux à quatre semaines selon les sources) | UNN, Klikk.no | premier modificateur ; petit avion qui file vers le sud puis revient |
| 4 | Le sol gelé « gonfle » et fait remonter peu à peu ce qui y est enfoui, cercueils compris : c'est une raison souvent citée | probable (à sourcer proprement) | presse | cercueil qui remonte d'un pixel à chaque hiver |
| 5 | Il n'existe pas de maison de retraite au Svalbard, et il faut pouvoir subvenir à ses besoins pour y vivre : pas d'aide sociale sur place | sûr | High North News, Norden.org, rapport du gouvernement norvégien | modificateur « MAISON DE RETRAITE : INTROUVABLE » |
| 6 | Une inhumation d'urne (cendres) reste possible pour qui a un lien fort avec la ville, avec une autorisation. L'ancien cimetière est fermé depuis 2017 et un nouveau, réservé aux urnes, est en projet | probable ; ⚠️ état du nouveau cimetière à vérifier | Polarjournal, presse | nuance possible en une phrase, ou laissée de côté pour tenir les 60 s |
| 7 | La nuit polaire : le soleil ne se lève pas d'environ fin octobre à mi-février ; en été, il ne se couche pas (de fin avril à fin août environ) | sûr | sunrise-sunset.org, Visit Svalbard | ciel noir, compteur « JOURS SANS SOLEIL » |
| 8 | Les maisons sont posées sur des pilotis, car leur chaleur ferait fondre le sol gelé | sûr (classique, à sourcer) | à trouver (UNIS, Wikipédia) | maisons colorées sur pattes |
| 9 | Hors de la ville, il faut un moyen d'effrayer les ours polaires, et le gouverneur recommande une arme. Il y a environ trois mille ours sur l'archipel, pour à peu près deux mille cinq cents habitants | sûr pour la règle ; ⚠️ chiffres à dater | Sysselmesteren, Snopes | panneau triangulaire « ours » à la sortie de la ville |
| 10 | Les chats sont interdits (pour protéger les oiseaux, et à cause de la rage) | sûr | Snopes | icône chat barrée |
| 11 | Grâce au traité du Svalbard (1920), n'importe qui peut venir y vivre et travailler sans visa | sûr | Wikipédia, Norden.org | bonus « ASTUCE » |
| 12 | La ville porte le nom d'un Américain, John Munro Longyear, qui y a ouvert une mine de charbon en 1906 | sûr | Wikipédia | réserve, si un trou se présente |

- **Le retournement :** le GAME OVER refusé. On croit que la partie se termine normalement, mais le jeu bloque. Il n'existe aucune loi contre la mort : c'est le sol qui ne rend rien, au point que les morts de 1918 sont presque intacts.
- **La fausse croyance à démonter :** « il est illégal de mourir (ou de naître) à Longyearbyen ». En réalité, ce sont des contraintes pratiques : pas de maternité, pas de maison de retraite, et pas d'inhumation de cercueils.
- **La question quiz A/B :** « Les mineurs morts de la grippe espagnole en 1918, enterrés ici, sont aujourd'hui… A) poussière B) presque intacts ». Réponse : B. Elle arrive juste avant le GAME OVER refusé, qu'elle prépare.

## Ton
- Émotion finale visée : le **rire jaune** face à une partie truquée, puis le **frisson** du sol qui ne rend rien, et l'envie de répondre à la question finale.
- Ton : complice et joueur. Le macabre reste léger (un GAME OVER qui bugue), jamais glauque. Ce n'est pas un mode *Game over* : personne ne meurt à l'écran.
- Limites ou sensibilités :
  - On ne montre **jamais de corps**, seulement des cercueils fermés, des croix et une coupe du sol stylisée.
  - Les victimes de 1918 sont de vraies personnes : on en parle avec respect, sans gag sur elles. L'humour porte sur le jeu, pas sur les morts.
  - Grippe espagnole : on ne dit pas qu'un virus vivant dort sous la ville. C'est faux, et ça ferait peur pour rien.
  - Les modificateurs sont des formules de jeu, pas des lois : le texte dit « pas de maternité », jamais « naître est interdit ».

## Jeu
- Monde : Géo (déjà produit : carte du monde et mer du kit réutilisables ; nouvelles scènes polaires dans l'épisode).
- Mode : Nouvelle partie (série « Où vas-tu naître ? », numéro 4), avec la variante **difficulté EXTRÊME + modificateurs**.
  Nouvel élément d'UI : le panneau « MODIFICATEURS », et l'écran GAME OVER qui bugue. Il est codé dans l'épisode, et montera dans `core` s'il resservait ailleurs.
- Durée envisagée : ~60 s.

## Visuel
- Lieu, époque, saison, heure, lumière : Longyearbyen aujourd'hui. **Nuit polaire bleu nuit** avec aurore verte pour l'enfance, **soleil de minuit** doré pour la jeunesse, et retour à la pénombre bleutée pour la fin de vie (à la place du coucher de soleil habituel).
- Décors indispensables (3 à 5) : zoom sur la carte du monde vers le Svalbard (kit) ; la rue principale avec ses maisons colorées sur pilotis et ses montagnes enneigées ; la sortie de la ville avec le panneau ours ; le petit cimetière en pente avec ses croix blanches et la coupe du sol gelé ; l'avion qui part vers le sud.
- Objets iconiques : le panneau triangulaire « ours polaire », les motoneiges garées devant les maisons, les vieilles installations minières sur la pente, les croix blanches.
- Références : pas encore fournies. Je consulterai des photos réelles (rue principale, cimetière, panneau ours, pilotis) à l'étape de direction visuelle.
- Clichés à éviter : l'igloo et les Inuits (il n'y a pas de population autochtone au Svalbard) ; le squelette ou le zombie qui sort de terre.
- Note palette : climat arctique, donc on remplace le bloc végétation par un bloc polaire (neige, ombre bleue de la neige, nuit polaire, vert d'aurore), en gardant le même nombre de couleurs. Les modificateurs prennent un rouge « malus », pris dans la palette.

## Uto
- Skin (tenue, couleurs, accessoire) : ✅ **habitant polaire**, avec une parka, un bonnet, des moufles et une motoneige, sans arme (on évite de mettre un fusil dans les mains d'Uto). L'écharpe orange est nouée par-dessus le col de la parka, comme seule touche chaude dans le décor bleu.
- Geste signature : souffler dans ses moufles, ou démarrer la motoneige.
- Nom du skin : « Habitant du Grand Nord ». Variante plus « jeu » : « Survivant (mode extrême) ».
- Âges ou étapes traversés : naissance (sur le continent, puis retour en avion), 8 ans (nuit polaire, pas de chat), 16 ans (les ours hors de la ville), 25 ans (sol gelé, pilotis), vieux (pas de maison de retraite, puis le GAME OVER refusé).
- Nom : pas de nom de famille, comme dans geo-03. Salut possible : « Hei, Uto ! » (« hei » = salut en norvégien).

## PNJ et répliques
- La mère d'Uto (le départ en avion), un voisin âgé.
- Pas de bulle obligatoire : c'est le jeu lui-même (les écrans système) qui « parle ».

## Son
- Ambiance : vent arctique, crissement de la neige, moteur de motoneige au loin, silence de la nuit polaire.
- Bruitages spécifiques : un son « malus » sec à chaque modificateur (descendant, l'inverse du « fait débloqué »), l'avion à hélices, le jingle GAME OVER qui se coupe net sur un « bug » sonore, un craquement de glace.
- Prononciations délicates : « Uteau » pour Uto ; Longyearbyen (« Long-yir-bu-ène », à tester sur les prises), Svalbard (« Sval-bar »), Tromsø (« Trom-seu ») ; pergélisol ; nombres en lettres (mille neuf cent dix-huit, cent dix jours).

## Série
- Épisode jumeau possible : Oïmiakon (le village habité le plus froid) ou Alert (Canada, le lieu habité le plus au nord).
- Format récurrent : oui, « Où vas-tu naître ? » numéro 4, qui s'allume tout en haut de la carte du monde. La « difficulté » pourrait devenir un clin d'œil récurrent de la série (« difficulté : facile » pour un lieu paradisiaque, par exemple).

## Décisions de validation
- Angle : **« Mode extrême »** (difficulté EXTRÊME, modificateurs, GAME OVER refusé).
- Skin : **habitant polaire** (parka, bonnet, motoneige, sans arme), et non le mineur.
- Chute : **« Tu lancerais cette partie, toi ? »**
- Urnes : une demi-phrase au moment du GAME OVER (inhumation des cendres possible avec autorisation).
