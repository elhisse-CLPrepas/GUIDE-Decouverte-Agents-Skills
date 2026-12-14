# Preuve S24 · Documentation

GUIDE-Decouverte-Agents-Skills · 14 décembre 2026.

## État initial

Production vide, sans Git propre. Clone de lecture propre au SHA `c82f95bc9d46711013adb11f692bcd915f559ce0`. README et .gitignore du parent déjà modifiés, à préserver. Audit initial conservé hors production dans pratiques/AUDIT-PRATIQUES-2026-12-14.md.

## Décisions et changement

Le pilote a confirmé le titre et le public, puis validé les exemples doc-coauthoring, pdf, webapp-testing et le plan. Huit fichiers créés dans production : README, page docs, configuration, exclusions et quatre pièces. Synthèses originales en français avec attribution. Les exemples de tâches décrits sont proposés, sans prétendre les avoir exécutés.

## Contrôles observés

Audit préalable : `npm.cmd run build` et `npm.cmd run check` dans le parent, codes 0 ; accueil portable S24 relu dans Chrome, recette partielle. Ces résultats précèdent la rédaction et ne prouvent pas le rendu de ce guide.

Pendant la rédaction : lecture par Get-Content des notices et licences ; `git -C s24-readme-pages/sources/skills status --short` vide.

Contrôle Python local exécuté : huit fichiers attendus présents, cinq liens Markdown relatifs résolus, texte UTF-8 sans caractère de remplacement, en-tête Jekyll correct, thème Cayman, trois références présentes, absence de .git autonome. Résultat : RÉUSSI. Aucun lien relatif dans docs ne sort de ce dossier.

Les trois URL GitHub des notices, figées au SHA source, ont été ouvertes par l’outil web avec succès. Les autres liens externes n’ont pas fait l’objet d’un contrôle distant individuel.

Après production : `npm.cmd run build` puis `npm.cmd run check` dans le parent, codes 0. La compilation régénère dist uniquement ; elle ne construit pas le Markdown du guide.

Tentative de relecture dans VS Code via Computer Use : l’automatisation n’a pas ouvert de manière fiable le fichier demandé (état d’accessibilité indisponible, document différent dans la capture). Aucun rendu du guide déclaré validé. Ruby, bundle et pandoc non trouvés par Get-Command ; aucun outil supplémentaire installé.

La dernière commande `git -C .. status --short` a été refusée pour différence de propriétaire du dépôt parent. Aucune exception safe.directory ajoutée ; cette dernière lecture n’a donc pas confirmé son statut. Le clone source reste lisible et sa sortie de statut est vide.

## Écarts et correction

Pas de défaut de code corrigé. La configuration utilise le titre exact choisi par le pilote plutôt que le titre d’exemple des instructions. Aucun fichier LICENSE propre à doc-coauthoring trouvé ; aucune licence n’est supposée pour cet exemple.

## Limites et décision humaine

Recette statique réussie. Le 14 décembre 2026, le pilote déclare « la relecture est faite » et demande de passer à l’étape suivante. Cette déclaration est consignée comme relecture humaine, sans lui attribuer une recette Jekyll ou mobile non précisée. Validation pédagogique À PRENDRE PAR LE PILOTE.

`git init --initial-branch=main` : code 0. `git rev-parse --show-toplevel` : racine exacte production. `git status --short --branch` : main sans commit, huit fichiers à sélectionner. `git remote -v` : sortie vide. Contrôle des exclusions : .env, .env.local, test.pem, node_modules/test et _site/index.html sont exclus ; .env.example ne l’est pas (code 1 attendu de git check-ignore pour ce dernier).

Premier commit réalisé : `7f6edbd10e9acb0d8d5e5a98aceae4f8ccc8555e`, message « Créer GUIDE-Decouverte-Agents-Skills ». Huit fichiers, 222 lignes ajoutées. Diff indexé complet relu ; `git diff --cached --check` code 0. Après commit, `git status --short --branch` affiche uniquement main : arbre propre. Aucun remote.

Incident : la différence de propriétaire a aussi bloqué production. Résolution par option `git -c safe.directory=<racine exacte de production>` limitée aux commandes exécutées, sans modification de configuration globale. La sélection, le contrôle et le commit ont ensuite réussi. Cette mise à jour documentaire consigne les observations dans un commit de suivi.

Rendu Jekyll, recette mobile finale et autres liens externes à contrôler. Création distante, push et activation Pages NON RÉALISÉS. URL publique NON VÉRIFIÉE.

## Logo et périmètre distant autorisé

Le pilote autorise explicitement la création du dépôt public elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills, origin et le push de main. Il demande le logo pratiques/logo-LN-IA.png. Copie sans transformation vers docs/assets/logo-LN-IA.png et insertion dans README et docs/index.md avec texte alternatif. SHA-256 source et copie identiques : C5DEB19A2D80B8C53939844FBDCD3ED80FF5ADCDD2F865E77F22FFA176E4C963.

Compte GitHub observé par gh api user : elhisse-CLPrepas. Consultation de la cible : HTTP 404 avant création. La création et le push restent à exécuter à cet instant. Pages non autorisé et non activé par cette étape.

### Résultat distant observé après exécution

Commit logo : `d4023f03b4e06f474ce73cedd456812f1927853a`. Contrôle des chemins d’image et égalité SHA-256 : réussis ; diff indexé relu et git diff --cached --check sans erreur. Le code parent n’a pas changé ; les contrôles npm réussis précédemment ne sont pas relancés pour cet ajout documentaire.

`gh repo create elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills --public` : code 0, URL https://github.com/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills. Racine production contrôlée, origin ajouté vers cette seule cible ; git ls-remote origin : sortie vide, code 0 avant push. `git push --set-upstream origin main` : code 0. git ls-remote origin refs/heads/main renvoie d4023f03b4e06f474ce73cedd456812f1927853a. git status --short --branch : main...origin/main sans modification. Cette mise à jour consigne le résultat dans un commit de suivi à pousser dans le même périmètre autorisé.

L’état NON RÉALISÉ mentionné plus haut décrit les étapes antérieures. État courant : dépôt et premier push RÉALISÉS ; activation Pages NON RÉALISÉE, URL du site NON VÉRIFIÉE. Validation pédagogique au pilote.

## Migration Vite et déploiement Pages demandés

État initial : dépôt Markdown public, Pages inactif. Demande explicite du pilote : configurer et déployer GitHub Pages avec Vite avancé, style LN-IA et page auteur du ZIP fourni. Ce nouveau périmètre remplace le scénario Jekyll : publication de dist via GitHub Actions depuis main, sans domaine personnalisé. Retour possible par désactivation Pages ou commit de retour.

Production : HTML sémantique, CSS responsive bleu nuit/or, TypeScript strict ; guide Markdown pré-rendu au build, filtres de trois exemples, cas dépliables, thème clair/sombre avec stockage local facultatif, progression et quiz. Logo original conservé. La carte auteur est copiée depuis 05-AUTEUR-LN-IA.zip : photo, logo, styles, script d’impression et HTML ; correction du retour au guide, retrait de la référence CSS absente et du bloc auteur dupliqué. ZIP et projet auteur d’origine non modifiés.

Correction observée : audit npm initial signalant Vite 8.0.13. Mise à jour ciblée vers 8.4.3 ; installation verrouillée et audit suivant : zéro vulnérabilité. npm run build et npm run check : codes 0, guide pré-rendu et chemins du guide/auteur valides sous le sous-chemin du dépôt.

Recette Chrome locale : accueil visible à largeur étroite puis large, logo et schéma visibles ; filtre Documents donnant un exemple, quiz bonnes réponses donnant 3/3 puis réinitialisation effaçant le résultat. Carte auteur ouverte avec portrait et lien Retour au guide. Pas de validation pédagogique déduite du quiz. Recette mobile 390 px, thème et publication publique encore à vérifier.

Workflow ajouté : checkout, Node 24, npm ci, build, check, artefact dist puis deploy-pages. Pages n’est pas encore déclaré déployé à ce stade ; preuves Actions et URL à relever après exécution.

### Résultat de publication observé

Activation Pages par gh api POST repos/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills/pages avec build_type=workflow : code 0. URL retournée : https://elhisse-clprepas.github.io/GUIDE-Decouverte-Agents-Skills/. Commit Vite poussé : ee1e0cf112ae6dcd40cd72c5f3966657e624f5ae. Exécution https://github.com/elhisse-CLPrepas/GUIDE-Decouverte-Agents-Skills/actions/runs/49360824017 : completed, success. Jobs build et deploy : success ; npm ci, build et check réussis sur Node 24 dans Actions.

Chrome public : URL HTTPS réelle ouverte, titre du guide, logo et style bleu nuit/or visibles. Menu ouvert dans une fenêtre étroite ; lien L’auteur suivi vers /GUIDE-Decouverte-Agents-Skills/auteur/, carte visible ; lien Retour au guide suivi avec succès. En local, thème clair activé et libellé devenu Activer le thème sombre. Limites : interactions quiz/filtre contrôlées localement, sans répétition exhaustive sur le serveur ; fenêtre étroite observée, mais recette à 390 px exactement non achevée. Les trois références source restent celles vérifiées lors de la rédaction. Les liens sociaux de la carte auteur ne sont pas retestés individuellement.

État courant : configuration Pages et premier déploiement RÉALISÉS, URL du guide et carte auteur VÉRIFIÉES. Les statuts antérieurs sont historiques. Cette mise à jour documentaire consigne le premier déploiement et sera poussée dans le périmètre autorisé. Validation pédagogique toujours au pilote.
