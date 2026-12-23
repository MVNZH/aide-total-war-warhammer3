# Sécurité — revue prépublication, 22 décembre 2026

## Périmètre
Version statique v0.4 de Forge & Front, fichiers HTML, CSS, JS et documentation.
Revue manuelle du code et contrôles automatisés locaux. Aucun test intrusif d'infrastructure GitHub ou de l'hébergeur. Ce rapport n'est pas une certification ni une garantie d'absence de vulnérabilité.

## Constats et corrections
- Aucun backend, dépendance de production, gestion de compte, formulaire de transmission, CDN, bibliothèque tierce ou appel réseau applicatif. Liens vers les sources ouverts au clic seulement.
- Politique CSP dans le HTML : default-src none, scripts et styles locaux seulement, connect-src none, object-src/base-uri/form-action/frame-src/worker-src none. Pas de script ni style inline, unsafe-inline ou unsafe-eval. Les graphiques utilisent des classes CSS et progress natif.
- Les valeurs du stockage local sont considérées non fiables : taille maximale et schéma, listes d'ID autorisés, contrôle des types et bornes, total d'armée limité, identifiants spéciaux filtrés. Les champs saisis sont échappés pour le HTML. La recherche est limitée à 100 caractères.
- Les URL externes dynamiques proviennent du catalogue et sont limitées à des hôtes HTTPS explicites, sans identifiant ni port non standard. Les liens à nouvel onglet sont noopener/noreferrer ; referrer policy no-referrer.
- Absence repérée d'API key, token, secret privé, donnée de compte ou fichier utilisateur dans les fichiers de livraison ; le dépôt d'hébergement interne et ses métadonnées ne sont pas exportés.
- Aucune tâche de mise à jour automatique ni GitHub Action ajoutée. Publication publique du projet Warhammer autorisée par son propriétaire.

## Limites et suivi
- CSP dans une balise meta : certaines protections, dont frame-ancestors, nécessitent des en-têtes HTTP. Ces en-têtes, HTTPS et les droits d'accès relèvent de l'hébergeur ; ils ne sont pas garantis par le code client.
- Le stockage local n'est pas un coffre-fort : scripts d'une même origine peuvent lire les préférences. Ne pas y inscrire de données sensibles.
- Les domaines externes peuvent évoluer ou rediriger. Vérifier les liens et ne jamais saisir de mots de passe dans le guide.
- Les contenus de jeu proviennent de sources tierces et peuvent contenir des erreurs. Ne pas confondre sécurité technique et fiabilité du contenu.
- Pour toute publication, vérifier le dépôt cible, les fichiers de livraison et les permissions d’accès. Ne pas modifier les réglages des autres projets.

## Résultats
- 741 contrôles techniques ciblés : validation des 110 profils, sources autorisées, échappement, URL dangereuses rejetées, stockage local malformé rejeté et bornes des armées.
- 69 850 contrôles fonctionnels (rendus, combinaisons d'adversaires, paliers de recrutement, niveaux de joueur). 504 cas préexistants signalent un roster insuffisant pour proposer 19 unités au palier choisi ; l'avertissement est prévu, pas un défaut de sécurité.
- Contrôles de syntaxe des scripts, recherche de signatures de secrets et absence de scripts/styles inline.
- Test de l'interface et de la CSP dans le navigateur de prévisualisation : score calculé, ventilation, tri, recherche et affichage fonctionnels ; aucune violation de CSP de l'application constatée sur le parcours testé.
- Reproduction dans le dépôt GitHub : `node audit-check.cjs` puis `node guide-check.cjs`.

## Extension locale — v0.5
Contrôles supplémentaires : limite du fichier importé (5 Mo), format/version et schéma, 50 campagnes maximum, réutilisation de la validation des états, échappement du nom, import sans remplacement, restauration et isolation de deux copies. Aucune donnée envoyée par le code ; le fichier exporté contient des préférences en clair. Les tests sont des tests automatisés locaux ; la validation visuelle et le test réel des téléchargements sur mobile restent à faire. Comme pour tout localStorage, ne pas utiliser de données sensibles : les autres applications de la même origine peuvent techniquement accéder aux clés.
Assistant de bataille : schéma versionné, limites de taille des textes et du JSON, rôles/zones autorisés, comptage des unités, échappement de tous les champs affichés, aucune exécution du JSON ni transmission de capture. 761 contrôles techniques au total, 69 960 tests fonctionnels, 504 avertissements préexistants. Pas de test navigateur de bout en bout pour le moment.


## Extension — v0.6
847 contrôles ciblés et 72 610 contrôles fonctionnels réussis, avec 504 avertissements préexistants de roster insuffisant. Tests ajoutés : validation des noms de villes, bornes du niveau et nombre d'emplacements, échappement, export/import, disponibilité des chaînes par type de colonie, alertes de monture, liens de vidéos horodatés et exclusion des vidéos non analysées de l'indice. Aucun ajout de dépendance ni requête réseau : les vidéos restent des liens externes volontaires, pas des intégrations. Le test de navigateur local n'a pas pu démarrer (exécutable Chromium absent) ; la vérification visuelle et de bout en bout reste à faire.

## Extension locale — v0.7
856 contrôles techniques ciblés et 74 594 contrôles fonctionnels réussis, avec 504 avertissements préexistants de roster insuffisant. Validation des sélections de colonie et de niveau, priorité unique, paliers compatibles et modèles spéciaux sur les 110 seigneurs, compatibilité des anciennes sauvegardes. Les anciennes données de ville sont toujours contrôlées mais ne sont plus affichées. Aucun ajout de dépendance ni requête réseau. Pas de validation visuelle dans un navigateur local (Chromium absent) ni de test en jeu.

Extension déploiement, sorts et personnages : 870 contrôles techniques ciblés et 145 140 cas fonctionnels réussis au total (504 avertissements préexistants). Vérifie notamment l'exactitude des effectifs affichés, l'unicité des emplacements, les couloirs de tir, les domaines autorisés, les URL de référence, l'échappement des nouvelles cartes et la logique d'ouverture/fermeture/sélection du dialogue via DOM simulé. Pas de nouvelle requête réseau ni de dépendance ; la fenêtre de déploiement ne contient pas de styles inline et les choix ne transmettent aucune donnée. La validation visuelle et le test interactif dans un vrai navigateur restent à faire (binaire Chromium indisponible).

## Extension — v0.8
- 929 contrôles techniques ciblés et 145 250 contrôles fonctionnels du guide réussis ; 504 avertissements préexistants de roster incomplet.
- `node strategy-check.cjs` : 97 020 contextes (110 lords, 3 étapes de campagne, 14 profils adverses, 3 niveaux, 7 terrains), 197 833 plans testés, 1 581 384 assertions de stratégie. Les variantes sont testées pour l'exactitude du roster, les emplacements sans collision, les couloirs de tir direct, les conditions d'éligibilité, le classement, la réaction aux paramètres, les sauvegardes et la compatibilité des imports. Ces tests vérifient le fonctionnement algorithmique et non l'efficacité des formations en jeu.
- Nouveaux champs de sauvegarde : listes fermées validées et valeurs de repli, pas d'exécution ou d'interpolation de données importées sans validation. Tous les liens passent par l'allowlist HTTPS ; aucun chargement de média externe, aucune communication automatique et aucune dépendance nouvelle. CSP restrictive conservée.
- Tentative de validation Chrome/Playwright interrompue au lancement : le binaire Chromium référencé par le système est absent. Vérification visuelle et interaction sur navigateur réel encore nécessaires. CSS responsive ajouté et rendu des vues validé via DOM simulé.

## Extension locale — v0.8.1
- Galerie d'exemples 2D : données statiques internes, SVG déclaratifs sans scripts, gestionnaires d'événements, styles inline, liens ni ressources externes. Identifiants autorisés et textes échappés. Pas de modification du calcul de classement ni de l'état des campagnes.
- Régression : 929 contrôles techniques, 145 250 contrôles fonctionnels (504 avertissements préexistants), 97 020 contextes stratégiques, 197 833 plans et 1 581 438 assertions stratégiques. Les 12 exemples sont distincts et accessibles, les coordonnées sont bornées et les formations incompatibles sont visibles mais non applicables. Aperçu des 12 SVG rendu et inspecté avec Inkscape ; vérification visuelle de la galerie dans un navigateur sur mobile encore à faire.

## Extension locale — v0.8.2
- La galerie contextuelle utilise exclusivement les cartes calculées par le moteur de déploiement, sans ressources externes ni nouvelle donnée persistée. Les titres, noms et explications sont échappés ; les classes de rôle proviennent du registre interne. Le SVG est déclaratif et la CSP est inchangée.
- 931 contrôles de sécurité réussis. Tests stratégiques : 97 020 contextes, 197 833 plans détaillés et 3 439 aperçus contextuels (1, 12, 13, 14 et 20 éléments, les 12 formations) ; 1 602 074 assertions. Vérification du compte, des identifiants uniques, des positions non superposées, des couloirs de tir et de l’absence de faux plans incompatibles. Tests fonctionnels : 145 250 contrôles réussis, 504 avertissements préexistants.
- Aperçu des SVG issus du moteur rendu avec Inkscape. Validation interactive sur navigateur réel encore à faire : exécutable Chromium indisponible.

## Revue v0.9 — refonte visuelle
- Deux illustrations WebP locales originales ; aucune dépendance nouvelle, aucune requête réseau additionnelle, aucune modification du moteur de données ni du stockage des campagnes.
- CSP conservée, aucun changement de permissions GitHub ni de configuration Pages.
- Tests automatisés de sécurité, du guide et des formations rejoués avant publication.

## Revue v1.0 — guide pédagogique
Le script coach.js est chargé localement et inclus dans les contrôles de code. Le fichier roles.webp contient les illustrations par rôle. La politique de sécurité du contenu et les clés de stockage local restent inchangées. Aucun identifiant, fichier de sauvegarde ou paramètre d’hébergement privé n’est nécessaire au déploiement.
