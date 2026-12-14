# Reprendre le projet

Titre : GUIDE-Decouverte-Agents-Skills. Public : débutants LN-IA. Pilote : Prof. Abderrahman EL HISSE. Date : 14 décembre 2026.

Depuis production, ouvrir `README.md` puis `docs/index.md` dans l’aperçu Markdown de VS Code. Sources figées au SHA dans les liens du guide. Aucun outil tiers à installer pour lire les textes.

Fichiers publics prévus : README.md, docs/index.md, docs/_config.yml, .gitignore et les quatre pièces dans 06-workflows et 07-portfolio. Aucun secret, clone tiers ou archive à intégrer.

Le site est destiné à Jekyll, thème Cayman, source main:/docs à confirmer lors de la phase distante. Aucun `.nojekyll`. Le rendu Jekyll final n’est pas encore vérifié. Ne pas ajouter de package npm à ce projet documentaire.

Le pilote a déclaré la relecture faite et demandé de passer à l’étape suivante le 14 décembre 2026. `git init --initial-branch=main` a initialisé production ; `git rev-parse --show-toplevel` confirme sa racine autonome. Premier commit en préparation : sélectionner explicitement les huit fichiers, relire tout `git diff --cached` et exécuter `git diff --cached --check`. Après enregistrement, relever le SHA avec `git rev-parse HEAD` et contrôler `git status --short --branch`.

Avant chaque acte distant : soumettre compte/dépôt, branche, fichiers, visibilité, source Pages, effets et retour possible. Cible historique proposée dans le prompt : elhisse-CLPrepas/demo-s24-guide-skills, non confirmée ; le titre choisi ne décide pas automatiquement du nom du dépôt. Création, push et activation Pages sont distincts. Ne jamais pousser vers anthropics/skills.

Contrôles et limites : voir ../07-portfolio/preuve-24-documentation.md. Décision pédagogique à prendre par le pilote.
