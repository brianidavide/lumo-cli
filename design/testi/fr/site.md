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

Si vous vous connectez avec votre forfait, `lumo-cli keys` affiche les clés et leur date d’expiration. `lumo-cli keys create "laptop"` affiche la nouvelle clé une seule fois et `lumo-cli keys delete laptop` la supprime. Pour passer du forfait par défaut aux crédits API, enregistrez une clé avec `lumo-cli login --with-api-key` et sélectionnez-la avec `lumo-cli --auth api-key`.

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

Évaluation comparative des modèles

## benchmark.caption

L’évaluation compare les scores, le nombre de messages et les temps moyens pour six configurations et cinq tâches.

## benchmark.results

Le 12 décembre 2026, le projet a évalué cinq tâches par des contrôles automatiques, avec des scores de 0 à 1. Pour chaque configuration, il a exécuté la tâche de programmation une fois, avec une limite de 20 messages, et chacune des autres tâches deux fois. La petite taille de l’échantillon limite les comparaisons.

| Configuration | Recherche | Révision | Rédaction | Programmation | Jugement | Score moyen | Total des messages | Temps moyen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max avec raisonnement | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite avec raisonnement | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Tâches, résultats et limites de l’évaluation (en italien)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Installer lumo-cli](#installtitle) · [Première session](#starttitle) · [Exemple de modification](#exampletitle) · [Autorisations](#permissionstitle) · [Données et stockage](#datatitle) · [Intégrations](#integrationstitle) · [Modèles et quotas](#quotatitle) · [Évaluation comparative](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Relancer le chiffrement

## notfound.title

Page non trouvée

## notfound.text

Cette adresse n’existe pas sur le site de lumo-cli. Revenez à la page d’accueil ou choisissez une langue.

## notfound.home

Revenir à l’accueil
