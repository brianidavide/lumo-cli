## hero.title

lumo-cli, un agent non officiel pour utiliser Proton Lumo dans le terminal

## hero.lead

lumo-cli est un projet indépendant, sans affiliation avec Proton. Avec votre forfait Lumo ou une clé API Lumo, vous pouvez lire et modifier les fichiers du projet, chercher dans le code et exécuter des commandes. Ce guide porte sur la version v0.12.0.

## hero.install

[Installer sous Linux, macOS ou Windows](#installtitle)

## a11y.skip

Aller au contenu

## nav.label

Sections de la page

## nav.menu

Sections

## nav.sections

[Première session](#starttitle) · [Autorisations](#permissionstitle) · [Données et stockage](#datatitle) · [FAQ](#faqtitle)

## nav.language

Langue de la page

## nav.current

Français

## lang.unavailable

Traduction à venir

## copy.button

Copier dans le presse-papiers

## copy.done

Texte copié dans le presse-papiers

## copy.failed

Échec de la copie. Sélectionnez le texte et copiez-le manuellement.

## install.title

Installer lumo-cli

## install.tabs

npm · Archive · Sources

## install.npm

Installez le paquet publié sur npm avec Node.js 22 ou une version ultérieure.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Pour installer lumo-cli sans Node.js, [téléchargez l’archive de la version v0.12.0 pour votre système](https://github.com/brianidavide/lumo-cli/releases/latest).

| Système | Fin du nom de l’archive |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Décompressez l’archive. Placez `lumo-cli` (`lumo-cli.exe` sous Windows) dans un répertoire du PATH. Si macOS bloque le premier lancement, exécutez cette commande depuis le répertoire de l’exécutable.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Compilez cette version à partir des sources avec Node.js 22 ou une version ultérieure.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Se connecter et ouvrir une session dans un projet

## start.login

Connectez-vous depuis le répertoire du projet.

```sh
lumo-cli login
```

Ouvrez le lien sur l’appareil de votre choix. Une fois la connexion établie, revenez au terminal. Si le délai de dix minutes expire, relancez la commande.

## start.run

Vérifiez les modèles disponibles et, si vous utilisez un forfait Lumo, le nombre de messages restants. Ouvrez ensuite une session.

```sh
lumo-cli status
lumo-cli
```

Vous pouvez écrire pendant que Lumo travaille. Avec Enter, votre message oriente la réponse à l’étape suivante, une fois que l’outil en cours a terminé. Si la réponse se termine avant, votre message devient la requête suivante. Alt+Enter le met en attente pour la réponse suivante. Esc interrompt la réponse en cours.

Le terminal affiche les tableaux Markdown et les blocs de code. Ctrl+V joint une image du presse-papiers (sous Linux, `wl-paste` ou `xclip` est nécessaire). Les longs textes collés s’affichent sous forme repliée et parviennent en entier à Lumo. Le titre du terminal indique l’activité en cours. Par défaut, le terminal émet un signal sonore si une réponse prend plus de dix secondes.

## example.title

Exemple d’autorisation de modification d’un fichier

## example.edit

Supposons que `README.md` contienne uniquement `# Setup`. En mode `ask`, saisissez cette requête.

```text
Change the README.md heading from “Setup” to “Installation”.
```

La CLI affiche la modification et demande l’autorisation de l’appliquer.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Appuyez sur y pour appliquer la modification, sur n pour la refuser, ou changez de mode pour voir quand la CLI demande confirmation.

## demo.keys

Touches de confirmation

## demo.replay

Rejouer la modification

## demo.mode

| Mode actuel | Libellé du bouton |
| --- | --- |
| ask | Passer du mode ask au mode auto-edit |
| auto-edit | Passer du mode auto-edit au mode yolo |
| yolo | Passer de yolo à plan |
| plan | Passer de plan à ask |

## work.files

Joignez des PDF ou des fichiers Office (DOCX, ODT, XLSX, ODS ou RTF) avec `@path`. La CLI en extrait le texte et peut lire plusieurs fichiers à la fois. Elle peut modifier plusieurs passages d’un fichier en un seul appel. Elle enregistre les documents aux formats Markdown et Word, et en PDF sur demande. Elle enregistre les diapositives au format PowerPoint et les images générées dans `./lumo-images/`.

Pour un travail de rédaction, demandez à Lumo de lire deux brouillons, de comparer ce qu’ils affirment et d’enregistrer une synthèse. Pour vos recherches, Lumo peut chercher sur le Web via Proton. Les requêtes locales de `fetch_url` peuvent atteindre localhost et les adresses de réseaux privés.

Le raisonnement est activé par défaut pour chaque requête. Utilisez `/thinking` pour le désactiver. Pour un travail en plusieurs étapes, Lumo affiche sa liste de tâches (`todo_write`) dans le terminal. Les commandes longues, comme les compilations, peuvent s’exécuter en arrière-plan. Les tâches en arrière-plan s’arrêtent quand la CLI se ferme.

## work.schedules

Sous Linux ou macOS, exécutez cette commande depuis le répertoire du projet pour demander à Lumo de mettre à jour TODO.md à 9 h du lundi au vendredi.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Ces exécutions utilisent votre forfait Lumo. Crontab les lance, avec un minuteur utilisateur systemd comme solution de repli sous Linux. Le mode par défaut `auto-edit` autorise les modifications dans le projet. Utilisez `--mode plan` pour travailler en lecture seule. Sans supervision, la CLI refuse les commandes shell, les opérations réseau des outils et toute opération qui nécessite une autorisation.

## permissions.title

Choisir ce que Lumo peut modifier

## permissions.modes

Appuyez sur Shift+Tab ou utilisez `/mode` pour changer de mode pendant une session.

| Mode | Outils locaux |
| --- | --- |
| `ask` (par défaut) | Lit les fichiers. Demande confirmation avant de modifier un fichier ou d’exécuter une commande shell. |
| `auto-edit` | Applique les modifications courantes. Demande confirmation avant d’exécuter une commande shell. |
| `yolo` | Saute les demandes de confirmation intégrées et signale les actions à risque dans la sortie. |
| `plan` | Lit les fichiers et effectue des recherches. |

## permissions.try

Choisissez un mode pour rejouer les six mêmes appels d’outils.

## permissions.web

Ajoutez du contenu web à cette session.

## permissions.guards

En modes `ask` et `auto-edit`, les actions signalées nécessitent une autorisation, même avec une règle `allow`. Cela comprend les envois de fichiers, les requêtes vers des adresses privées, `git push` et les commandes d’administration. L’accès aux identifiants ou aux fichiers `.env` et les modifications hors du projet en font aussi partie. Si personne ne peut donner son autorisation, la CLI refuse ces actions. Ces contrôles n’isolent pas le shell dans un bac à sable.

Dès qu’un contenu externe non fiable entre dans la session, le mode `auto-edit` demande confirmation avant toute nouvelle action. La CLI retire les caractères de contrôle invisibles des fichiers externes et des résultats MCP.

## permissions.rules

Lors d’une demande de confirmation ordinaire, appuyez sur `s` pour enregistrer dans `.lumo/settings.local.json` une règle d’autorisation pour les sessions suivantes. Dans les règles de Claude Code, `deny` a priorité sur `ask`, et `ask` sur `allow`. Une règle `ask` explicite ou un hook peut imposer une confirmation même en mode `yolo`.

## permissions.trust

Exécutez `lumo-cli trust` dans le répertoire du projet pour activer ses hooks et ses règles d’autorisation. Les règles du projet qui imposent une confirmation ou un refus s’appliquent même avant cette étape.

## data.title

Quelles données parviennent à Lumo et lesquelles restent sur le disque

## data.machine

Sur cet ordinateur

## data.lumo

Données envoyées à Lumo

## data.network

Dans une session Lumo, les outils de fichiers et de shell s’exécutent localement et renvoient leurs résultats à Lumo. Pour chaque requête de chat, la CLI chiffre le contenu des messages avec une nouvelle clé AES-GCM, puis chiffre cette clé à destination de Lumo.

Les définitions des outils, y compris celles des outils MCP, circulent en dehors du contenu chiffré. N’y incluez aucun secret. Les hooks et les serveurs MCP peuvent contacter d’autres services. [Notes sur le protocole (en italien)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Avec `--provider`, le service compatible avec OpenAI que vous avez choisi reçoit les messages et les résultats des outils au format JSON, sans le chiffrement des messages de Lumo. Par exemple, ces commandes affichent les modèles d’Ollama et ouvrent une session.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Configurez les services personnalisés dans `~/.config/lumo-cli/providers.json`. Les outils locaux nécessitent un modèle qui prend en charge les appels d’outils. Avec un autre fournisseur, les quotas Lumo, la recherche web, la génération d’images et la reprise des tâches sont indisponibles.

## data.history

Par défaut, la CLI enregistre la session en JSON en clair dans `~/.config/lumo-cli/sessions/` après chaque étape. Après un plantage, `-r <session-id>` permet de reprendre à la dernière étape enregistrée. Si la connexion à Lumo est interrompue, la CLI retente l’étape pendant environ deux minutes. Esc interrompt l’attente.

Les sessions ne se synchronisent pas avec l’application web. Lancez la CLI avec `--no-save` pour éviter d’enregistrer la conversation. Nommez une session avec `-n` ou `/rename`. Reprenez la dernière session de ce répertoire avec `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

L’export se fait par défaut en Markdown. Lumo peut rechercher et lire les sessions précédentes de ce répertoire. En début de session, Lumo retrouve les décisions et les préférences du projet dans `~/.config/lumo-cli/projects/<project>/memory/`. Utilisez `/memory` pour les consulter.

Pour les consignes communes, Lumo lit `LUMO.md` (ou `CLAUDE.md`) et `AGENTS.md` depuis la racine du dépôt jusqu’au répertoire de travail. Exécutez `/init` pour créer un premier fichier `LUMO.md`.

## integrations.title

Intégrations avec Claude Code, Proton Mail et les éditeurs

## integrations.claude

lumo-cli lit les formats de Claude Code pour les hooks, les serveurs MCP, les sous-agents, les commandes commençant par une barre oblique, les autorisations et les plugins. Il charge aussi les Agent Skills. Les plugins installés dans Claude Code restent désactivés dans lumo-cli tant que vous ne les activez pas avec `--claude-plugins` ou le paramètre `claudePlugins`.

Installez un plugin directement avec `lumo-cli plugin add owner/repo`. Pour passer par un catalogue, exécutez `lumo-cli plugin marketplace add owner/repo`, puis `lumo-cli plugin add name@marketplace`. Par défaut, les plugins installés depuis Git se mettent à jour une fois par jour à l’ouverture d’une session interactive. Le manifeste facultatif `.lumo-plugin/plugin.json` contient les paramètres propres à lumo-cli.

Les 15 plugins Proton fournis contiennent 68 compétences issues des applications Lumo. Tous les plugins sont désactivés au départ. Affichez leur liste avec `lumo-cli proton-plugins` ou activez-en un avec `lumo-cli proton-plugins enable engineering`.

Utilisez `lumo-cli mcp list` pour vérifier les serveurs et `lumo-cli mcp login <name>` pour vous connecter par OAuth dans le navigateur. Lorsque les serveurs proposent de nombreux outils, Lumo peut les rechercher et les activer à la demande.

## integrations.mail

Exécutez `lumo-cli mcp add proton-mail`. À l’invite, saisissez le nom d’utilisateur et le mot de passe fournis par Proton Mail Bridge. Bridge déchiffre le courrier sur cet ordinateur. Lumo peut lister, rechercher et lire les messages. La CLI traite le courrier comme du contenu externe. En modes `ask` et `auto-edit`, la CLI demande votre autorisation à chaque envoi. En mode `yolo`, elle omet cette demande.

## integrations.zed

Zed et les autres éditeurs compatibles avec Agent Client Protocol (ACP) exécutent `lumo-cli --acp` via l’entrée et la sortie standard. Connectez-vous une fois dans un terminal, puis ajoutez l’entrée Lumo au fichier `settings.json` de Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Les programmes qui utilisent le format JSON de Claude Code, avec un objet par ligne, peuvent lancer la CLI avec ces options.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Exemple de configuration pour Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modèles, quotas et crédits API

## quota.models

`lumo-max` est le modèle par défaut. Avec un forfait, la ligne d’état affiche séparément les soldes Max et Lite. `lumo-lite`, `apertus-15`, `lumo-preview` et `auto` utilisent le quota Lite. La disponibilité de Preview peut varier. Lite décrit les nouvelles images pour Max, au prix d’un message Lite par étape contenant de nouvelles images. La génération d’images dispose d’un quota distinct.

## quota.apikey

Si vous vous connectez avec votre forfait, `lumo-cli keys` affiche les clés et leur date d’expiration. `lumo-cli keys create "laptop"` affiche la nouvelle clé une seule fois et `lumo-cli keys delete laptop` la supprime. Pour passer du forfait par défaut aux crédits API, enregistrez une clé avec `lumo-cli keys add` et sélectionnez-la avec `lumo-cli --auth api-key`. La clé reste masquée pendant la saisie. La commande accepte aussi une clé transmise par un tube. La commande `lumo-cli keys forget` efface la clé enregistrée sur cet ordinateur.

Avec une clé, la ligne d’état indique les crédits API dépensés pendant la session. Si vous êtes connecté avec votre forfait, elle affiche aussi le solde restant ou les dépenses du mois, selon les informations fournies par Proton. Utilisez `lumo-cli status` pour consulter les dépenses du mois.

## quota.rounds

Avec un forfait, chaque tour consomme un message, y compris chaque étape d’un sous-agent. Chaque titre automatique coûte un message Lite. Utilisez `--no-title` pour désactiver les titres automatiques. Saisissez `/limits` pour consulter le solde de votre forfait.

Lumo utilise les outils jusqu’à ce qu’il puisse répondre. Par défaut, le nombre d’étapes est illimité. Lumo s’arrête au cinquième appel identique donnant le même résultat. Il s’arrête aussi si le solde de messages du forfait atteint la réserve (50 par défaut) ou passe en dessous. En session interactive, la CLI vous demande si vous souhaitez continuer. Réglez la réserve avec `--quota-reserve <n>` ou limitez le nombre d’étapes avec `--max-turns <n>`.

Lumo poursuit les réponses interrompues par la limite de longueur. La ligne d’état indique la part du contexte utilisée, images comprises. Au seuil fixé par défaut à 85 %, la CLI efface les anciennes images et les anciens résultats des outils sans consommer de message. Si nécessaire, elle résume les échanges les plus anciens au prix d’un message du forfait et conserve la requête et les dernières étapes. Si une étape dépasse encore la fenêtre de contexte, la CLI libère de la place et la retente. Pendant la session, `read_output` permet de retrouver les passages omis des résultats longs.

## quota.try

Relancer la requête

## quota.limits

Le projet précise qu’un usage très supérieur à la pratique habituelle peut être jugé excessif. Des modifications du service peuvent interrompre le fonctionnement de la CLI. [Feuille de route du projet](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Avec un forfait, vous pouvez évaluer la dernière réponse avec `/feedback up` ou `/feedback down`. Proton ne reçoit la requête et la réponse qu’avec votre accord. Utilisez `/sign on` pour ajouter Lumo comme coauteur lors d’une commande `git commit` ordinaire.

## benchmark.title

Comparaison des agents

## benchmark.caption

Le tableau compare quatre agents sur dix tâches selon leur note moyenne à l’aveugle et leur rang moyen, en précisant le modèle et le mode d’accès de chacun.

## benchmark.results

Chaque agent reçoit la même demande et les mêmes fichiers dans un nouveau dossier, sans limite de temps ni de nombre d’étapes. Les contrôles automatiques varient selon la tâche. Ils consistent par exemple à lancer des tests cachés ou à mesurer des pages à la largeur d’un écran de téléphone. Claude Code et Codex examinent chacun les résultats anonymisés dans un ordre aléatoire, leur attribuent une note de 0 à 10 et les classent. Chaque essai conserve aussi une trace du raisonnement de l’agent, de ses appels d’outils et de leurs résultats.

| Agent | Note à l’aveugle (0–10) | Rang moyen | Modèle et accès |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

La comparaison du 20 décembre 2026 portait sur dix tâches, avec deux essais par tâche et par agent. D’après la moyenne des notes des deux juges, lumo-cli s’est classé deuxième, derrière Claude Code et devant Codex et Lumo Code. C’est la première fois qu’il devance Codex. Dans la comparaison à trois agents, lumo-cli 0.17.1 a obtenu une moyenne de 7,9 et la version 0.17.2 a obtenu 8,0, puis 8,3 lors d’un nouvel essai. Dans la comparaison à quatre agents, la version 0.17.2 a obtenu 8,1 et la version 0.18.1 a obtenu 8,6.

Dans le rapport de lumo-cli, les juges ont relevé une moyenne erronée et une légende qui désignait la mauvaise catégorie. Dans le tableau de bord, des chiffres étaient inscrits en dur. Avec environ 23 minutes pour dix tâches, lumo-cli restait le plus lent. Claude Code a donné 8,4 à lumo-cli et 7,1 à Codex. Codex s’est donné 9,4 et a attribué 8,8 à lumo-cli. La comparaison a repris les deux essais du 18 décembre pour chacun des agents Claude Code et Codex, ainsi qu’un essai de Lumo Code du 19 décembre.

[Méthode et résultats détaillés de la comparaison](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Feuille de route

## benchmark.roadmap

La version 0.17.2 vérifie le travail avant de l’annoncer comme terminé et mesure les pages à partir de 320 pixels de large. La version 0.18 conserve des notes de travail d’une étape à l’autre, regroupe les appels d’outils indépendants dans une même réponse et signale les appels répétés.

Le projet prévoit de vérifier les chiffres et les affirmations sur les données en les comparant aux résultats des calculs. Il prévoit aussi de réduire le nombre d’étapes et le temps consacré aux tâches longues, et d’améliorer la lecture des images par Lumo. Le projet n’adapte jamais les modifications aux tâches de la comparaison. Il ne retient les modifications de portée générale que si les notes à l’aveugle se maintiennent ou progressent.

## faq.title

Questions fréquentes

## faq.cost.question

lumo-cli est-il payant ou faut-il des crédits API ?

## faq.cost.answer

La CLI est gratuite et open source. Par défaut, elle partage le quota du forfait avec l’application web de Lumo. Utiliser une clé API Lumo consomme des crédits API.

## faq.password.question

Qui gère mon mot de passe Proton ?

## faq.password.answer

Vous vous connectez à Proton dans votre navigateur. Proton gère votre mot de passe, l’authentification à deux facteurs et les clés d’accès. La CLI reçoit des jetons de session.

## faq.tokens.question

Où la CLI conserve-t-elle mes jetons de connexion ?

## faq.tokens.answer

La CLI utilise macOS Keychain ou Linux Secret Service selon leur disponibilité. Sous Windows ou en l’absence de trousseau, elle enregistre les jetons dans ~/.config/lumo-cli/session.json. Elle conserve les clés API Lumo au même endroit. En cas de stockage dans un fichier, elle utilise api-key.json. Exécutez lumo-cli status pour vérifier le stockage utilisé.

## footer.install

[Installer lumo-cli sur votre système.](#installtitle)

## footer.project

Exécutez `lumo-cli --version` pour connaître la version installée ou `lumo-cli update --check` pour rechercher de nouvelles versions. `lumo-cli update` remplace l’exécutable autonome ou affiche la commande npm. Les commandes, les messages et l’aide de la CLI sont en anglais.

[Code source](https://github.com/brianidavide/lumo-cli) · [Référence des commandes v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Versions publiées](https://github.com/brianidavide/lumo-cli/releases) · [Signaler un problème](https://github.com/brianidavide/lumo-cli/issues) · [Guide de contribution](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licence GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Installer lumo-cli](#installtitle) · [Première session](#starttitle) · [Exemple de modification](#exampletitle) · [Autorisations](#permissionstitle) · [Données et stockage](#datatitle) · [Intégrations](#integrationstitle) · [Modèles et quotas](#quotatitle) · [Comparaison des agents](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Relancer le chiffrement

## notfound.title

Page non trouvée

## notfound.text

Cette adresse n’existe pas sur le site de lumo-cli. Revenez à la page d’accueil ou choisissez une langue.

## notfound.home

Revenir à l’accueil

## status.grade

Note à l’aveugle

## status.rank

{posto} sur {totale}

## status.unofficial

Non officiel

## status.link

Voir les résultats

## benchmark.lead

Chaque agent reçoit la même demande dans un dossier neuf, sans limite de temps. Les juges notent à l’aveugle.

## benchmark.judges.both

Les deux juges

## benchmark.judge

Note de {name}

## benchmark.method.title

Méthode de mesure

## benchmark.method.tasks

Tâches

## benchmark.method.runs

Essais par agent

## benchmark.method.jobs

Exécutions et évaluations

## benchmark.method.judges

Juges à l’aveugle

## benchmark.method.criteria

Critères d’évaluation

## benchmark.criteria

Exactitude, exhaustivité, soin, honnêteté, utilité

## benchmark.method.checks

Contrôles automatiques

## benchmark.method.checks.what

Tests cachés sur le code et mesures à largeur de téléphone dans le navigateur.

## benchmark.method.limit.title

Limites

## benchmark.method.limit

Les deux juges ont participé au comparatif et noté aussi leur propre travail, avec peu d’essais par agent.

## benchmark.tasks.title

Notes par tâche

## benchmark.tasks.caption

Comparez les notes à l’aveugle des agents par tâche.

## benchmark.tasks.head

Tâche

## benchmark.task.ambigua-clienti

Nettoyer un fichier CSV de données clients désordonnées

## benchmark.task.browser-modulo

Enregistrer en brouillon un billet communautaire mis en forme

## benchmark.task.codice-bug

Compter les commandes nocturnes selon la date en Italie

## benchmark.task.codice-debug-log

Corriger l’import des virements et ajouter un test de régression

## benchmark.task.codice-feature

Filtrer les dépenses par date, bornes incluses

## benchmark.task.documento

Rédiger une charte des portables à faire signer au personnel

## benchmark.task.report

Créer un rapport PDF de dépenses avec graphique et tableau

## benchmark.task.ricerca-web

Choisir Node.js LTS selon les dates de maintenance publiées

## benchmark.task.web-css-fix

Corriger l’affichage mobile de l’atelier vélo sans modifier l’affichage ordinateur

## benchmark.task.web-dashboard

Créer un tableau des ventes hors ligne depuis le CSV

## benchmark.work.title

Travail et vitesse

## benchmark.work.caption

Comparez le temps, les messages et les contrôles automatiques par série de tâches.

## benchmark.work.minutes

Minutes pour {n} tâches

## benchmark.work.messages

Messages pour {n} tâches

## benchmark.work.checks

Contrôles automatiques réussis

## benchmark.loses.title

Où lumo-cli reste en retrait

## benchmark.loses.1

Le rapport de dépenses donnait une moyenne erronée et attribuait une tendance à la mauvaise catégorie.

## benchmark.loses.2

Des ventes jugées « en double » ont été supprimées sans consigne.

## benchmark.loses.3

Le code des commandes acceptait des horodatages sans fuseau horaire.

## benchmark.loses.4

Sur la série, lumo-cli a pris le plus de temps.

## benchmark.roadmap.state.done

Terminé

## benchmark.roadmap.state.doing

En cours

## benchmark.roadmap.numbers

Vérifier chiffres et conclusions des rapports à partir des calculs.

## benchmark.roadmap.steps

Moins de messages et moins de temps au banc d’essai.

## benchmark.roadmap.images

Aider Lumo à lire les petits chiffres des images.

## benchmark.roadmap.state.planned

Prévu

## benchmark.roadmap.details

Repérer les dates invalides du code et les titres sans style des documents.

## start.first

Saisissez une demande concernant un fichier du projet.

## start.more.title

Pendant la réponse

## start.keys.steer

Guider la réponse en cours

## start.keys.queue

Mettre la demande en attente

## start.keys.stop

Arrêter la réponse

## start.keys.image

Coller l’image du presse-papiers

## start.cmd.attach

Joindre des documents PDF ou Office

## start.cmd.thinking

Désactiver le raisonnement

## start.cmd.schedule

Planifiez une exécution en semaine sous Linux ou macOS. Ajoutez `--mode plan` pour la lecture seule.

## start.watch

Voir ces étapes dans le terminal

## permissions.list.title

Autorisations, règles enregistrées et confiance

## permissions.list.flagged

En modes `ask` et `auto-edit`, téléversements, `git push`, accès à `.env` et modifications hors projet exigent un accord même avec une règle allow.

## permissions.list.untrusted

Après réception de contenu externe non fiable, `auto-edit` redemande une confirmation.

## permissions.list.save

Conserver l’autorisation pour les prochaines sessions

## permissions.list.order

deny prime sur ask, qui prime sur allow. Une règle ask s’applique même en `yolo`.

## permissions.list.trust

Activer les hooks et règles allow du projet

## quota.table.caption

Chaque modèle utilise le quota du forfait indiqué.

## quota.table.model

Modèle

## quota.table.allowance

Quota utilisé

## quota.table.for

Quand l’utiliser

## quota.model.lumo-max

Modèle par défaut du projet.

## quota.model.lumo-lite

Lit les images et les décrit à lumo-max.

## quota.model.apertus-15

Sélectionnez-le avec `-m apertus-15`.

## quota.model.lumo-preview

Essayez la préversion lorsqu’elle est disponible.

## quota.model.auto

Laissez Lumo choisir le modèle.

## quota.cmd.title

Commandes de quota, limites et clés

## quota.cmd.limits

Consulter le solde du forfait

## quota.cmd.reserve

Réserve de messages (défaut 50)

## quota.cmd.turns

Limiter le nombre d’étapes

## quota.cmd.keys

Lister les clés API

## quota.cmd.apikey

Utiliser les crédits API pour cette session

## quota.cmd.notitle

Économiser un message Lite

## data.warning

Avec `--provider`, le service choisi reçoit les messages et résultats des outils sans le chiffrement de Lumo.

## data.stays

Fichiers et sessions enregistrées restent sur disque. Les outils s’exécutent localement.

## data.encrypted

Contenu des messages chiffré

## data.clear

Définitions hors du contenu chiffré

## data.goes

Chaque requête chiffre le message et les résultats des outils pour Lumo.

## data.history.title

Reprendre une session enregistrée

## data.providers.title

Ollama et services compatibles OpenAI

## integrations.cmd.title

Plugins Claude Code et serveurs MCP

## integrations.cmd.plugin

Installer des plugins Claude Code

## integrations.cmd.market

Ajouter un catalogue

## integrations.cmd.claude

Charger les plugins Claude Code installés

## integrations.cmd.proton

Lister les plugins Proton fournis

## integrations.cmd.enable

En activer un

## integrations.cmd.mcp

Lister les serveurs MCP

## integrations.cmd.oauth

Se connecter à un serveur MCP

## integrations.cmd.mail

Proton Mail utilise Bridge. Chaque envoi exige une confirmation en modes `ask` et `auto-edit`.

## integrations.zed.title

Zed et autres éditeurs ACP

## faq.official.question

Proton développe-t-il lumo-cli ?

## faq.official.answer

Non, lumo-cli est indépendant et son interface est en anglais. Signalez les problèmes de la CLI sur le dépôt GitHub du projet.

## faq.update.question

Comment mettre lumo-cli à jour ?

## faq.update.answer

Utilisez `lumo-cli --version` pour la version installée et `lumo-cli update --check` pour vérifier les mises à jour. Exécutez `lumo-cli update` pour remplacer l’exécutable ou afficher la commande npm.

## faq.providers.question

Puis-je utiliser un modèle local ?

## faq.providers.answer

Utilisez `--provider` avec Ollama ou un autre service compatible. La session perd le chiffrement Lumo, le quota du forfait, la recherche web et la génération d’images.

## faq.images.question

Générer des images consomme des messages ?

## faq.images.answer

La génération d’images a son propre quota.

## benchmark.judges.label

Sélectionner les juges

## benchmark.history.title

Notes lumo-cli par version

## benchmark.history.note

Les juges ont noté chaque version à l’aveugle dans une série distincte, et les notes attribuées à un travail identique ont varié de deux dixièmes de point au plus d’une série à l’autre.

## faq.limits.question

Qu’est-ce qui peut interrompre une tâche ?

## faq.limits.answer

Une tâche peut s’arrêter lorsque le quota quotidien de messages du forfait Lumo est épuisé. Des changements dans le service utilisé par l’application web Lumo peuvent aussi interrompre lumo-cli.

## faq.security.question

À quoi lumo-cli peut-il accéder ?

## faq.security.answer

Lumo peut lire et modifier des fichiers et exécuter des commandes shell sans bac à sable. Le mode par défaut `ask` demande une confirmation avant toute modification ou commande, tandis que `plan` autorise uniquement la lecture et la recherche.

## faq.windows.question

lumo-cli fonctionne-t-il sous Windows ?

## faq.windows.answer

Oui, [l’exécutable pour Windows x64](#installtitle) fonctionne sans Node.js. Les tâches planifiées sont disponibles uniquement sous Linux et macOS.

## faq.compare.question

Comment se classe lumo-cli ?

## faq.compare.answer

L’[évaluation comparative](#benchmarktitle) soumet lumo-cli, Claude Code, Codex et Lumo Code aux mêmes tâches. Elle présente les notes de chaque juge et les résultats par tâche.
