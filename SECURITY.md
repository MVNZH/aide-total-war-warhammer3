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
- Aucune mise à jour automatique, aucune GitHub Action et aucun déploiement public demandé ni configuré.

## Limites et suivi
- CSP dans une balise meta : certaines protections, dont frame-ancestors, nécessitent des en-têtes HTTP. Ces en-têtes, HTTPS et les droits d'accès relèvent de l'hébergeur ; ils ne sont pas garantis par le code client.
- Le stockage local n'est pas un coffre-fort : scripts d'une même origine peuvent lire les préférences. Ne pas y inscrire de données sensibles.
- Les domaines externes peuvent évoluer ou rediriger. Vérifier les liens et ne jamais saisir de mots de passe dans le guide.
- Les contenus de jeu proviennent de sources tierces et peuvent contenir des erreurs. Ne pas confondre sécurité technique et fiabilité du contenu.
- Pour toute publication, vérifier dépôt privé, permissions d'accès et absence de Pages publiques. GitHub Pages privé nécessite une configuration éligible (https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites).

## Résultats
- 741 contrôles techniques ciblés : validation des 110 profils, sources autorisées, échappement, URL dangereuses rejetées, stockage local malformé rejeté et bornes des armées.
- 69 850 contrôles fonctionnels (rendus, combinaisons d'adversaires, paliers de recrutement, niveaux de joueur). 504 cas préexistants signalent un roster insuffisant pour proposer 19 unités au palier choisi ; l'avertissement est prévu, pas un défaut de sécurité.
- Contrôles de syntaxe des scripts, recherche de signatures de secrets et absence de scripts/styles inline.
- Test de l'interface et de la CSP dans le navigateur de prévisualisation : score calculé, ventilation, tri, recherche et affichage fonctionnels ; aucune violation de CSP de l'application constatée sur le parcours testé.
- Reproduction dans le dépôt GitHub : `node audit-check.cjs` puis `node guide-check.cjs`.
