# Créer des vidéos Fait d'hier sous Windows

Aucune connaissance technique nécessaire : tu parles à Claude en français, il fabrique la vidéo et te demande ton avis à chaque étape.

## Ce qu'il te faut

- Un PC sous Windows 10 ou 11, avec environ 10 Go libres.
- Un abonnement Claude **payant** (Pro ou Max). Le compte gratuit ne suffit pas.
- Un compte Google, pour fabriquer la voix **gratuitement** et sans carte bancaire (l'abonnement Claude ne l'inclut pas).

## Installation (une seule fois)

1. Installe l'application [Claude pour Windows](https://claude.com/download) et connecte-toi.
2. Crée une clé gratuite sur [aistudio.google.com/apikey](https://aistudio.google.com/apikey) et copie-la. N'active pas la facturation : sans elle, rien ne peut être débité.
3. Ouvre le menu Démarrer, tape `PowerShell` et ouvre **Windows PowerShell**.
4. Colle cette ligne et appuie sur Entrée :

   ```
   irm https://raw.githubusercontent.com/Twear81/fait-dhier/main/tools/windows/installer.ps1 | iex
   ```

5. Accepte les fenêtres de Windows qui demandent une autorisation. À la fin, colle ta clé Google quand on te la demande.
   Plusieurs gros fichiers sont téléchargés, c'est normal que ce soit long.
6. Quand « C'est installé » s'affiche, **ferme complètement Claude et rouvre-le**.

La clé est comme un mot de passe : ne la colle jamais dans une conversation et ne l'envoie à personne.

## Faire une vidéo

1. Dans Claude, ouvre l'onglet **Code**, choisis **Local**, puis le dossier `C:\fait-dhier`.
2. Écris `/nouvel-episode` suivi de ton idée. Par exemple :

   > /nouvel-episode une anecdote sur le tournage de Retour vers le futur

   Pas d'idée ? Écris : `/nouvel-episode propose-moi 5 anecdotes de films`.
3. Claude s'arrête à chaque étape pour que tu valides :

   | Étape | Ce que tu fais |
   |---|---|
   | Sujet | tu choisis l'angle |
   | Script | tu lis le texte et tu demandes des changements |
   | Image de départ | tu dis si elle donne envie de cliquer |
   | Voix | tu écoutes 3 versions et tu en choisis une |
   | Vidéo | tu la regardes et tu fais tes retours |

4. À la fin, la vidéo est dans `C:\fait-dhier\out\`, dans le dossier de l'épisode, et Claude te donne le titre, la description et les hashtags à copier pour TikTok, Reels et YouTube Shorts.

Tu peux t'arrêter quand tu veux. Pour continuer un autre jour, rouvre le même dossier et écris : « reprends l'épisode en cours ».

## En cas de problème

- **Quelque chose ne marche pas** : écris à Claude « lance `npm run doctor` et répare ce qui manque ».
- **Mettre à jour le projet, ou ajouter la clé plus tard** : recolle la ligne d'installation dans PowerShell. Tes vidéos et ta clé sont conservées.
- **La voix dit « quota gratuit atteint »** : Google n'offre que quelques essais par jour. Attends une minute, sinon reprends le lendemain.
- **Claude dit que la limite est atteinte** : attends l'heure indiquée, puis écris « continue ».
