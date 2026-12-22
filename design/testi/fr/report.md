# Traduction française du site lumo-cli · v0.12.0

## Vérifications

La page reprend les 65 blocs dans l’ordre du texte anglais, puis les cinq blocs du menu, de la démonstration du chiffrement et de la page 404, soit 70 blocs. La comparaison a porté sur les 12 blocs de code, le code en ligne, les six lignes de résultats chiffrés et les destinations des 26 liens de la page et des 11 liens de `llms.txt`. Les trois questions fréquentes et leurs réponses sont identiques, caractère par caractère, dans la page, les données `FAQPage` et l’index.

| Champ | Caractères, espaces compris | Limite |
| --- | ---: | ---: |
| Titre pour la recherche, Open Graph et Twitter | 58 | 60 |
| Description pour la recherche | 154 | 155 |
| Description pour Open Graph et Twitter | 149 | 155 |
| Description de SoftwareApplication | 155 | 155 |

Le JSON conserve les clés de l’original, la version 0.12.0 et le prix du téléchargement de 0 USD. Le script `controlli.py` accepte l’italien et l’anglais. La syntaxe, les répétitions, le registre et le vocabulaire français ont fait l’objet d’une relecture manuelle.

Un décompte distinct donne 2 147 mots pour la page, 147 pour les métadonnées et 363 pour l’index avec les questions fréquentes. Ce décompte inclut les nombres, les tableaux et le code en ligne. Il exclut les identifiants de bloc, les destinations des liens et les blocs de code. Les formes avec apostrophe ou trait d’union comptent pour un mot. Les métadonnées comprennent les sept textes de recherche et d’aperçu, la description de l’application et le nom de l’offre.

## Registre et terminologie

Les consignes emploient le vouvoiement et les libellés, l’infinitif. « Forfait » désigne le plan Lumo, « quota » la limite d’usage et « crédits API » les crédits consommés avec une clé. « Clés d’accès » traduit *passkeys*, « jetons de session » désigne les données reçues par la CLI et « trousseau » le stockage des identifiants. Les noms techniques macOS Keychain et Linux Secret Service gardent leur graphie d’origine. « Appel d’outil » et « compétence » désignent respectivement une opération de l’agent et une skill. Les noms de services, de modèles, de modes et de touches, les commandes et les sorties du terminal conservent leur graphie. Le pied de page précise que les commandes, les messages et l’aide de la CLI sont en anglais.

« Du lundi au vendredi » précise les jours de la tâche planifiée. « Un objet par ligne » décrit le format JSON de Claude Code. « Bac à sable » traduit le terme *sandbox* dans le passage sur les limites des contrôles du shell. « Évaluation comparative » désigne le benchmark et « avec raisonnement » les deux configurations correspondantes. Les boutons de démonstration emploient « rejouer » pour la modification et « relancer » pour la requête.

Aucune affirmation ajoutée. Aucune question en suspens.

## Aggiornamento v0.16.1

Vérification des dix blocs mis à jour. Les deux exemples de commandes et les 63 passages de code en ligne correspondent à la source anglaise. Les trois questions et leurs réponses concordent mot pour mot entre la page, les données `FAQPage` et le fichier `llms.txt`. Les douze liens de ce fichier mènent aux mêmes destinations que dans la source, y compris le nouveau guide des plugins.

Le titre pour la recherche compte 58 caractères, sa description 154 et celle de l’application 155. Le français ne figure pas parmi les langues de `controlli.py`. La relecture a porté en particulier sur le vouvoiement et les conditions dans lesquelles la CLI demande une autorisation.

Dans le passage sur la touche Enter, « votre message devient la requête suivante » précise ce que devient le texte saisi si Lumo termine sa réponse entre-temps.

## Aggiornamento v0.18 (benchmark)

Les sept blocs concernés et la ligne de `llms.txt` ont été comparés à l’anglais. Les quatre agents et les huit valeurs de note et de rang concordent, avec la virgule décimale en français. Les quatre cellules « Modèle et accès » gardent les libellés anglais que vérifie la compilation. Les sept commandes du passage sur la clé API sont identiques à celles de la source.

Le texte conserve le vouvoiement. « Note à l’aveugle » indique que les juges ignorent quel agent a produit chaque résultat. Le français ne figure pas parmi les langues de `controlli.py`. La relecture a porté sur les conditions d’affichage des crédits, la chronologie des essais et la distinction entre versions publiées et travaux prévus. Aucun doute en suspens.

## Aggiornamento 20/12 (benchmark 0.18)

Les deux blocs suivent la structure de l’anglais. Les quatre lignes du tableau conservent les noms, les versions et les libellés d’accès de la source. Les huit valeurs de note et de rang utilisent la virgule décimale. Le lien mène à la même section du README.

Le français ne figure pas parmi les langues de `controlli.py`. La relecture a porté sur les deux essais par agent, les notes attribuées par chaque juge et les dates des essais réutilisés. « Inscrits en dur » désigne les chiffres saisis directement dans le tableau de bord. Le verbe « prévoir » distingue les travaux à venir des changements déjà livrés. Aucun doute en suspens.

## Aggiornamento 21/12 (sito nuovo)

Les 105 blocs suivent l’ordre anglais. Les consignes gardent le vouvoiement et les libellés de commande emploient l’infinitif. « Note à l’aveugle » désigne la note attribuée sans connaître l’auteur du travail. La relecture a porté sur les dates inclusives, les modes d’autorisation et la distinction entre quota du forfait et crédits API. `controlli.py` ne prend pas en charge le français.
