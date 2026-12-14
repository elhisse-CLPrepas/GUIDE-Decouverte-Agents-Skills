---
layout: default
title: GUIDE-Decouverte-Agents-Skills
---

# Découvrir les Agent Skills

<img src="assets/logo-LN-IA.png" alt="Logo LN-IA" width="360" style="max-width:100%;height:auto;">

Guide pour les participants débutants LN-IA ·
 Prof. Abderrahman EL HISSE · 14 décembre 2026.

## Une méthode de travail dans un dossier

Un Agent Skill rassemble des instructions et, selon le cas, des ressources ou des scripts pour aider un assistant à accomplir une tâche spécialisée. Le fichier `SKILL.md` décrit son rôle : un en-tête indique notamment son nom et les situations où il peut être utile, puis le texte présente la méthode.

Un skill ne garantit pas la qualité du résultat.
Il faut comprendre les fichiers lus, les actions proposées et le contrôle qui permettra d’accepter le travail. Les outils et dépendances nécessaires varient selon l’environnement. Les exemples étudiés ici proviennent de l’implémentation Anthropic pour Claude ; leur lecture ne démontre pas leur compatibilité avec tous les assistants.

Pour commencer, lire la description, repérer les entrées attendues et les sorties, puis identifier les scripts éventuels. Dans cette pratique, nous lisons les exemples sans les installer ni les exécuter.

## Trois exemples à comprendre

### 1. doc-coauthoring : écrire pour un lecteur

Cet exemple propose de recueillir le contexte, de construire et affiner le document, puis de tester sa compréhension auprès d’un lecteur qui ne connaît pas la conversation de départ.

Situation LN-IA proposée : préparer le README d’un petit projet. Le lecteur devrait pouvoir expliquer son objectif et retrouver la procédure de contrôle. La preuve attendue serait une relecture avec questions et corrections ; cette activité n’a pas été exécutée ici avec un lecteur indépendant.

[Lire doc-coauthoring à la révision étudiée](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/doc-coauthoring/SKILL.md).

### 2. pdf : traiter un document et vérifier son contenu

Cet exemple présente plusieurs opérations : extraire du texte ou des tableaux, réunir ou séparer des pages et produire un PDF. Il décrit des outils différents selon l’opération, notamment pypdf, pdfplumber et ReportLab. Un document scanné peut demander une reconnaissance de caractères.

Situation LN-IA proposée : relever les titres d’un support de cours. Le contrôle consisterait à comparer le relevé aux pages visibles du document et à signaler les passages mal reconnus. Cet exemple de tâche reste une proposition ; aucun PDF n’est traité dans cette pratique.

[Lire pdf à la révision étudiée](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md).

### 3. webapp-testing : observer avant de tester

Cet exemple utilise Playwright pour interagir avec une application locale. La démarche consiste à observer la page rendue, identifier les éléments utiles, effectuer une action, puis relever le résultat. Il comprend aussi un outil de gestion de serveur, simplement repéré ici.

Situation LN-IA proposée : ouvrir le menu d’un mini-site et vérifier qu’un lien mène à la rubrique annoncée. La preuve attendue serait l’état avant action, le geste réalisé et la destination observée. Les scripts de cet exemple n’ont pas été lancés.

[Lire webapp-testing à la révision étudiée](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/SKILL.md).

## Clone, fork, dépôt local et remote

| Terme | Sens dans cette pratique |
| --- | --- |
| Clone | Copie locale d’un dépôt avec son historique Git ; le clone source sert à la lecture. |
| Fork | Dépôt dérivé hébergé sur GitHub sous un autre compte ; cloner ne crée pas de fork. |
| Dépôt local | Dossier possédant son propre espace `.git` ; production a été initialisé sur main pour accueillir son historique. |
| Remote | Adresse nommée d’un dépôt distant, souvent origin ; la configurer ne réalise aucun push. |

La source Anthropic et notre production sont deux espaces distincts. Notre futur dépôt contiendra nos textes et nos preuves, sans le clone tiers. Afficher un README sur GitHub ne publie pas automatiquement un site Pages.

## Du parcours S21 à la preuve S24

- **S21 — Organiser :** séparer sources et production, choisir les noms et chemins.
- **S22 — Produire et tester :** écrire un changement limité et contrôler son résultat.
- **S23 — Versionner :** comparer fichiers de travail, index et commit avant enregistrement.
- **S24 — Documenter et prouver :** permettre la reprise par un autre lecteur et distinguer faits observés et décisions.

Notre méthode suit huit étapes : Cadrer, Lire, Planifier, Produire, Tester, Versionner, Documenter, Prouver. Elle complète les onze rubriques de l’atelier S24 sans les modifier.

## Petit exercice de lecture

Choisir un des trois exemples. Expliquer avec ses propres mots : quel problème il traite, quelle entrée il demande, quelle sortie on attend et comment on pourrait la vérifier. Repérer ensuite une limite. Ne pas transformer une opération décrite dans la source en résultat déjà obtenu.

## Sources, licences et limites

Synthèses françaises originales réalisées à partir du [README Anthropic](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/README.md) et des trois notices liées ci-dessus, au commit `c82f95bc9d46711013adb11f692bcd915f559ce0`. Les méthodes présentées sont attribuées à Anthropic ; ce guide pédagogique LN-IA n’est pas une publication officielle d’Anthropic.

Les fichiers [licence pdf](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/LICENSE.txt) et [licence webapp-testing](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/LICENSE.txt) indiquent Apache 2.0. Aucun fichier de licence propre à doc-coauthoring n’a été trouvé dans le clone étudié : ne pas lui attribuer automatiquement la licence des autres exemples. Consulter également les [notices tierces](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/THIRD_PARTY_NOTICES.md) avant de réutiliser du code ou des ressources.

Les descriptions correspondent à cette révision, sans vérification de la dernière version en ligne. Aucun skill tiers installé, aucun script tiers exécuté. Le pilote a demandé un site Vite au style LN-IA : ce texte est intégré au HTML à la compilation, puis publié via GitHub Actions. La décision pédagogique appartient au pilote.
