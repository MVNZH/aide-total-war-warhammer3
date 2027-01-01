# Sécurité · v2.15

Revue du code et contrôles automatiques locaux. Ce n’est ni une certification ni un test d’intrusion.

## Ce que le code garantit

- Aucun serveur, compte, formulaire d’envoi, traceur, bibliothèque externe ou appel réseau. Les liens s’ouvrent seulement au clic.
- Politique de sécurité du contenu dans la page : scripts et styles locaux uniquement, connexions interdites, aucun script ni style écrit dans le HTML.
- Les données relues du navigateur ou d’un fichier importé sont traitées comme non fiables : taille limitée (5 Mo), format vérifié, identifiants pris dans des listes fermées, nombres bornés, textes échappés.
- Les liens externes sont limités à une liste de sites en HTTPS et s’ouvrent sans transmettre l’adresse d’origine.
- Aucune clé, aucun mot de passe et aucune sauvegarde personnelle dans le dépôt. `audit-check.cjs` cherche ces signatures.

## Limites

- Les campagnes sont enregistrées en clair dans le navigateur. Les autres pages de la même adresse (`mvnzh.github.io`) peuvent techniquement les lire : ne rien y écrire de sensible.
- Certaines protections, dont l’interdiction d’afficher le site dans un cadre, demandent des en-têtes que l’hébergeur ne permet pas de régler.
- Les sites cités peuvent changer. Le guide ne demande jamais de mot de passe.

## Vérifier

`node audit-check.cjs`, puis les autres scripts listés dans le README. `SHA256SUMS.txt` donne l’empreinte de chaque fichier publié.
