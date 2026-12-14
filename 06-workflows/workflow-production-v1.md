# Workflow de production V1

GUIDE-Decouverte-Agents-Skills · LN-IA · 14 décembre 2026.

| Étape | Entrée et action | Sortie et contrôle | État |
| --- | --- | --- | --- |
| Cadrer | Choix du titre et du public par le pilote | Titre exact et débutants LN-IA confirmés dans la conversation | Réalisé |
| Lire | Clone Anthropic, README et trois notices ; licences pdf/webapp-testing et notices tierces | SHA c82f95bc9d46711013adb11f692bcd915f559ce0 ; clone propre ; pas d’exécution tierce | Réalisé |
| Planifier | Trois exemples et plan soumis puis validés par le pilote | README, docs, exclusions et quatre pièces prévus | Réalisé |
| Produire | Synthèses originales et attribution | Huit fichiers locaux créés | Réalisé |
| Tester | Vérifier chemins, titre, sources et aperçu disponible | Contrôles statiques réussis ; trois URL source accessibles ; relecture déclarée faite par le pilote | Local réalisé ; Jekyll et mobile final à vérifier |
| Versionner | Le pilote demande de passer à la suite après relecture | Racine autonome vérifiée ; huit fichiers indexés ; diff complet relu et contrôle sans erreur ; commit 7f6edbd ; arbre propre, aucun remote | Réalisé localement |
| Documenter | Procédure de lecture et limites dans le README | Reprise décrite ; état distant explicite ; relecture déclarée faite | Réalisé localement |
| Prouver | Création, remote et push explicitement autorisés avec logo LN-IA | Dépôt public créé, historique initial vide, origin configuré, main poussé au commit d4023f0 et SHA distant identique | GitHub réalisé ; activation Pages, URL du site et petit écran en attente |

Critères : guide accessible à un débutant, trois exemples sourcés au SHA, aucun lien du site hors docs, quatre pièces aux chemins imposés, état initial distinct des résultats. Aucun succès distant anticipé.

Retour possible : conserver cette V1 pour comparaison et corriger uniquement les fichiers de production. Aucune suppression ni modification du clone ou des archives. Les onze rubriques du parent restent intactes. Un test technique ne vaut pas validation pédagogique.

## Extension Vite demandée par le pilote

Le pilote demande la configuration Pages et le déploiement distant avec Vite, style LN-IA et liaison auteur. Le scénario Jekyll précédent est remplacé par GitHub Actions publiant dist depuis main. Sources HTML/CSS/TypeScript, guide Markdown pré-rendu, dépendances verrouillées et carte auteur locale issue du ZIP fourni. Archive et code parent préservés.

Production : interface responsive bleu nuit/or, filtres, cas dépliables, quiz, thème et progression de lecture. Tests locaux : npm run build et npm run check réussis ; audit npm après mise à jour Vite 8.4.3 sans vulnérabilité. Dans Chrome, rendu large et fenêtre étroite observés, filtre Documents réussi, quiz 3/3 et remise à zéro réussis, carte auteur et retour présents. Déploiement distant encore à exécuter à cette rédaction. La recette à 390 px et la vérification du site public restent à faire.

Résultat ultérieur : Pages activé via workflow ; version ee1e0cf déployée, exécution Actions 49360824017 réussie (build et deploy). URL réelle : https://elhisse-clprepas.github.io/GUIDE-Decouverte-Agents-Skills/. Accueil public, menu étroit, carte auteur et retour au guide vérifiés dans Chrome. Thème clair contrôlé localement. Étape Prouver réalisée pour cette publication ; recette exacte 390 px et décision pédagogique restent au pilote.
