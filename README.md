# GUIDE-Decouverte-Agents-Skills

<img src="docs/assets/logo-LN-IA.png" alt="Logo LN-IA" width="360">

Atelier LN-IA · Prof. Abderrahman EL HISSE · Lundi 14 décembre 2026.

Un guide en français pour les participants débutants LN-IA : découvrir les Agent Skills à travers trois exemples du dépôt Anthropic, puis documenter une production vérifiable.

## Lire le guide

Ouvrir [le guide](docs/index.md) dans l’aperçu Markdown de VS Code (`Ctrl+Maj+V`). Cette lecture locale ne nécessite aucune installation de skill. La page est préparée pour Jekyll et le thème Cayman ; ouvrir le Markdown dans un navigateur ne reproduit pas un site Jekyll.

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

Vérifier les chemins relatifs, les trois références figées au SHA source et la cohérence README/site. Pour relire le site localement, utiliser l’aperçu Markdown ; le rendu final Cayman doit encore être vérifié avec Jekyll ou après une publication Pages autorisée. Ce dépôt documentaire ne possède pas de commande npm. Les contrôles `npm.cmd run build` et `npm.cmd run check` concernent uniquement le projet parent S24.

## État de publication

Production locale rédigée, contrôles statiques réussis ; relecture déclarée faite par le pilote le 14 décembre 2026. Premier commit : `7f6edbd10e9acb0d8d5e5a98aceae4f8ccc8555e`. [Dépôt GitHub public](https://github.com/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills) créé ; origin configuré et premier push de main réussi au commit `d4023f03b4e06f474ce73cedd456812f1927853a`, incluant le logo LN-IA. Arbre propre et branche synchronisée après ce push. Activation Pages : NON RÉALISÉE ; URL du site : NON VÉRIFIÉE. Décision pédagogique : À PRENDRE PAR LE PILOTE.

Le pilote a autorisé la création du dépôt public `elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills`, la configuration origin et le push de main, avec le logo LN-IA fourni. La publication Pages depuis `main:/docs` reste à autoriser séparément. Modifier le README seul ne met pas à jour la page du site : adapter aussi `docs/index.md`.
