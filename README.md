# GUIDE-Decouverte-Agents-Skills

<img src="docs/assets/logo-LN-IA.png" alt="Logo LN-IA" width="360">

Atelier LN-IA · Prof. Abderrahman EL HISSE · Lundi 14 décembre 2026.

Un guide en français pour les participants débutants LN-IA : découvrir les Agent Skills à travers trois exemples du dépôt Anthropic, puis documenter une production vérifiable.

## Lire le guide

Le site Vite propose une lecture complète, trois exemples filtrables, un quiz, un thème clair/sombre et une [carte auteur locale](public/auteur/index.html). Le texte source reste disponible dans [le guide Markdown](docs/index.md). Aucun skill tiers à installer pour lire le guide.

Depuis ce dépôt, avec Node.js 22.12 ou plus récent :

```powershell
npm ci
npm run dev
npm run build
npm run check
npm run preview
```

Ouvrir l’adresse Vite affichée, sous `/GUIDE-Decouverte-Agents-Skills/`. La compilation pré-rend le Markdown dans le HTML ; les interactions sont écrites en TypeScript strict.

## Trois exemples

| Exemple | Découverte proposée |
| --- | --- |
| [doc-coauthoring](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/doc-coauthoring/SKILL.md) | Recueillir le contexte, structurer le texte et le faire relire. |
| [pdf](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md) | Comprendre extraction, assemblage et création de PDF. |
| [webapp-testing](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/SKILL.md) | Observer une application, agir et vérifier le résultat avec Playwright. |

Les exemples sont étudiés comme documents externes. Le guide contient des synthèses originales ; aucun script tiers n’est exécuté ni recopié.

## Organisation et preuves

- [Workflow de production](06-workflows/workflow-production-v1.md)
- [README du projet et reprise](06-workflows/README-projet.md)
- [Preuve S24](07-portfolio/preuve-24-documentation.md)
- [Preuves du Module 06](07-portfolio/preuves-module-06.md)

## Sources et attribution

Référence : [anthropics/skills](https://github.com/anthropics/skills), copie locale lue au commit `c82f95bc9d46711013adb11f692bcd915f559ce0`. Les descriptions des exemples sont attribuées à Anthropic. Les licences locales de pdf et webapp-testing indiquent Apache 2.0. Aucun fichier LICENSE propre à doc-coauthoring n’a été trouvé ; la licence de cet exemple n’est donc pas déduite de celle des deux autres. Voir les liens de notices dans le guide avant toute réutilisation.

## Contrôler et reprendre

`npm run build` vérifie TypeScript et produit dist avec Vite. `npm run check` contrôle le guide pré-rendu, les ancres et ressources du guide et de l’auteur, le sous-chemin Pages et l’identité du logo. Le workflow GitHub Actions installe les dépendances verrouillées, exécute ces deux contrôles et publie uniquement dist. Les dépendances et dist sont exclus du Git. Les contrôles du parent S24 restent distincts et son code est préservé.

La demande Vite du pilote remplace le scénario Jekyll initial : docs/_config.yml reste une trace historique, il n’est pas utilisé au déploiement. Pages utilise GitHub Actions et non main:/docs. La carte auteur vient du ZIP fourni ; la copie corrige le retour au guide, retire une dépendance CSS absente et le pied auteur dupliqué. L’archive originale est conservée hors du dépôt. Les polices Google Fonts sont facultatives : des polices système prennent le relais sans réseau.

## État de publication

[Ouvrir le site publié](https://elhisse-clprepas.github.io/GUIDE-Decouverte-Agents-Skills/) · [Carte auteur](https://elhisse-clprepas.github.io/GUIDE-Decouverte-Agents-Skills/auteur/) · [Exécution de déploiement réussie](https://github.com/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills/actions/runs/49360824017).

Pages activé avec build_type workflow. Version Vite déployée : `ee1e0cf112ae6dcd40cd72c5f3966657e624f5ae`. Build et deploy réussis ; accueil public, menu en fenêtre étroite, carte auteur et retour au guide relus dans Chrome. Les filtres, le quiz et le thème ont été contrôlés localement. La recette exacte à 390 px reste à compléter. Décision pédagogique : À PRENDRE PAR LE PILOTE.

Le pilote a autorisé le dépôt public, origin et main, puis demandé la configuration et le déploiement GitHub Pages avec Vite et le style LN-IA. Cette migration publie dist via GitHub Actions, sans domaine personnalisé. Pour revenir en arrière, désactiver Pages ou versionner un retour à la version précédente. Modifier docs/index.md puis reconstruire pour actualiser le guide public. Le push sur main relance le déploiement.
