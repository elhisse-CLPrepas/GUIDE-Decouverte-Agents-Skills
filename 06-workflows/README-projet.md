# Reprendre le projet

Titre : GUIDE-Decouverte-Agents-Skills. Public : débutants LN-IA. Pilote : Prof. Abderrahman EL HISSE. Date : 14 décembre 2026.

Depuis production, ouvrir `README.md` puis `docs/index.md` dans l’aperçu Markdown de VS Code. Sources figées au SHA dans les liens du guide. Aucun outil tiers à installer pour lire les textes.

Fichiers publics prévus : README.md, docs/index.md, docs/_config.yml, .gitignore et les quatre pièces dans 06-workflows et 07-portfolio. Aucun secret, clone tiers ou archive à intégrer.

Migration demandée par le pilote vers Vite, TypeScript strict et publication dist via GitHub Actions. Le scénario Jekyll initial est remplacé. Depuis production : npm ci, npm run dev, npm run build, npm run check, npm run preview. La carte auteur locale est issue du ZIP fourni et reliée depuis l’accueil ; les originaux sont préservés. Lire le README pour la structure et les contrôles.

Le pilote a déclaré la relecture faite et demandé de passer à l’étape suivante le 14 décembre 2026. `git init --initial-branch=main` a initialisé production ; `git rev-parse --show-toplevel` confirme sa racine autonome. Les huit fichiers ont été explicitement indexés, le diff complet relu et `git diff --cached --check` réussi. Premier commit : `7f6edbd10e9acb0d8d5e5a98aceae4f8ccc8555e`. État observé ensuite : main, arbre propre, aucun remote. Une mise à jour documentaire consigne ce résultat dans un commit de suivi.

Le pilote a autorisé le dépôt public elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills, origin et le push de main, avec le logo fourni. Contenu autorisé : les huit fichiers et docs/assets/logo-LN-IA.png. Création réalisée par gh repo create ; origin configuré vers https://github.com/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills.git. Historique distant vide vérifié avant le premier push ; push de main réussi au commit d4023f0, suivi origin/main et arbre propre. L’activation Pages depuis main:/docs reste séparée et non autorisée. Toute correction ultérieure pourra être versionnée ; aucun push forcé ni écrasement d’un historique existant. Ne jamais pousser vers anthropics/skills.

Contrôles et limites : voir ../07-portfolio/preuve-24-documentation.md. Décision pédagogique à prendre par le pilote.

Périmètre complémentaire autorisé par la demande Vite : sources HTML/CSS/TypeScript, configuration Vite, package et verrou npm, script de contrôle, workflow GitHub Actions, copie auteur et ressources publiques, mise à jour des quatre pièces. Dépôt et branche inchangés, dist seul publié, aucun domaine personnalisé. Les mentions main:/docs et Pages non autorisé ci-dessus décrivent le périmètre antérieur.

État courant : Pages activé en mode workflow et site publié à https://elhisse-clprepas.github.io/GUIDE-Decouverte-Agents-Skills/. Carte auteur : sous-chemin auteur/. Exécution Actions 49360824017 réussie pour ee1e0cf. Voir le README et la preuve S24 pour les contrôles et limites. Chaque push sur main déclenche les contrôles et un nouveau déploiement de dist.
