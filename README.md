# Forge & Front · v1.0
Guide communautaire français pour Total War: WARHAMMER III, Empires Immortels.
Projet autonome, distinct d'EVA Tracker. Site statique en HTML/CSS/JavaScript sans dépendance de production, CDN, backend ou API.

## Démarrer
Ouvrir `index.html` ou servir le dossier des fichiers statiques avec un serveur HTTP local. Sur le dépôt GitHub, les fichiers de l'application sont à la racine pour faciliter une éventuelle publication Pages. Publication publique autorisée sur le projet Warhammer ; aucun changement d’hébergement ou de droits d’accès requis.

## Guide
- 110 seigneurs, 25 races et 301 unités/personnages sélectionnés ; 10 plans personnalisés et 100 modèles de race à adapter.
- Indice de documentation 0–100 avec références et explication des limitations.
- Indice de plaisir sur 5 avec demi-points, cinq critères : originalité (25 %), armées (25 %), adversaires (20 %), progression (20 %), faible répétitivité (10 %). Appréciation éditoriale ; avis communautaires non représentatifs.
- Choix selon niveau, difficulté, tour, disponibilité, adversaire et préférences ; tier lists, composition, formation, compétences et bâtiments.
- Les préférences sont conservées dans le navigateur, sans transfert à un serveur par le code de ce guide.

## Limites
Référence patch 9.0.6. Roster non exhaustif, notes et conseils indicatifs non validés en jeu, disponibilité réelle selon DLC et mécanismes de chaque campagne. Le score documentaire ne prouve pas l'optimalité d'une composition. Les liens externes renvoient à des ressources tierces.

## Sécurité
Voir SECURITY.md pour les vérifications, limites et recommandations. Aucun jeton ni fichier de configuration d’hébergement interne ne doit être ajouté au dépôt GitHub. Une publication GitHub Pages ne sera pas présumée privée parce que le dépôt l'est.

## Nouveautés v0.5
Onglet Mes parties : jusqu’à 50 campagnes, copie indépendante, sauvegarde automatique de la campagne reprise, export et import JSON (les imports ajoutent des copies). Aucune synchronisation, aucun compte, aucun serveur. Reprendre une partie après rechargement nécessite de cliquer sur Reprendre. Export recommandé avant effacement des données navigateur.
Assistant Bataille : instructions à copier dans ChatGPT avec une capture d’écran, import JSON strict, grille de déploiement 2D et explications, étapes de combat, incertitudes. Aucun appel à ChatGPT depuis le site. Les vidéos non analysées sont affichées hors score.


## Nouveautés v0.6
- Arbres détaillés pour 6 seigneurs légendaires et 6 personnages secondaires ; niveaux de monture, choix exclusifs, ordre conseillé et liens de compétences. Noms en anglais, source 9.0.4 ; les autres personnages conservent une aide générique explicitement signalée.
- Planificateur de ville : capitale/secondaire, niveau, spécialisation, emplacements disponibles, ressource, contrôle, liste de constructions. Jusqu’à 80 villes à suivre par campagne, incluses dans les sauvegardes et exports JSON. Chaînes nommées pour Empire, Nains, Elfes noirs et Peaux-vertes ; deux monuments nains, conseils spécifiques Nagash. Les autres factions ont des conseils génériques ou un avertissement pour les mécaniques spécifiques. Pas de cartographie exhaustive des colonies.
- 6 vidéos dont des extraits de transcriptions automatiques ont été consultés (Gelt, Azhag, Thanquol, Nagash ×2 et Nains), plus 3 références à vérifier. Les conseils paraphrasés et horodatés sont accessibles dans Armée/Province ; les vidéos analysées ajoutent 2–4 points documentaires avant les plafonds. Les autres n'ajoutent aucun point. Les mécaniques de Nagash sont recoupées avec Creative Assembly. Pas d'affirmation d'analyse exhaustive, d'optimalité ni de validité sur toute version.

## Nouveautés v0.7
- Onglet Province simplifié : choix de la capitale ou de l’un des trois rôles de ville secondaire, niveau actuel manuel ou estimé selon le tour, ordre de construction progressif et priorité surlignée. Plus de saisie ou de suivi individuel de villes.
- Les exemples de chaînes sont conservés avec leurs liens lorsqu’ils sont documentés. Les factions à mécaniques particulières utilisent une progression adaptée à leurs systèmes. Les conseils restent indicatifs et ne constituent pas une cartographie exacte.
- Les anciens exports de campagne restent compatibles. Les anciennes villes ne sont plus affichées mais leurs données validées sont conservées. Technologies et recrutement sont repliés par défaut. Présentation et progression existante de l’onglet Compétences conservées.
- Base de la mise à jour : v0.6 publiée (a1f88753640bab0d0f79e6d60e842e20ba6f0f78).
- Armée : schéma de principe conservé, bouton Agrandir ouvrant une carte de déploiement par régiment (une carte par unité ou personnage), ailes, ligne de contact, couloirs de tir direct, réserve, soutien et artillerie. Le diagramme utilise exactement la composition conseillée et l'adversaire sélectionné. Les cartes sont sélectionnables pour expliquer le placement. Affichage défilable à petit écran ; distances et terrain indicatifs.
- Compétences : 30 domaines de sorts documentés à partir des données TW Database 9.0.4, choix du domaine pour les variantes, 15 arbres mixtes individualisés et conseils pour les runes. La refonte de la Furtivité skaven est signalée d'après les notes officielles 9.0.6. Priorités éditoriales et non niveaux de déblocage garantis ; les autres arbres légendaires spécifiques restent à vérifier.
- Personnages : tier list S/A/B commune des personnages de la race, ordonnée selon leur intérêt et les synergies du build ; 15 nouvelles options de personnage documentées (ingénieurs, sorciers, seigneurs secondaires, héros). Le seigneur de campagne déjà sélectionné est affiché séparément, puisqu'il n'occupe pas un emplacement de recrutement de héros. Liens vers les informations de rôle et de magie ; rangs éditoriaux, pas de mesure de victoire. Les références génériques de sorts ou héros n'augmentent pas artificiellement l'indice de documentation des seigneurs.

## Lot documentaire v0.7.1 — 23/12/2026
- Trois nouvelles transcriptions automatiques effectivement récupérées (Ikit Claw, Karl Franz, Bhashiva) et passages pertinents synthétisés, avec liens horodatés. Les transcriptions intégrales ne sont pas redistribuées.
- Couverture : 7/110 seigneurs avec vidéos spécifiques analysées, 6 autres seigneurs bénéficiant d’un guide de race, 9 vidéos exploitées au total. Les vidéos sans transcription fiable restent hors score ; 103 seigneurs restent à documenter individuellement.
- Les conseils de compétences vidéo s’affichent uniquement pour le seigneur de campagne. La progression de recrutement de Bhashiva est contextualisée et recoupée avec sa présentation officielle. Les unités tigres restent à intégrer et valider individuellement dans le moteur de composition.
- Le suivi de la couverture est calculé automatiquement depuis les données dans Sources et méthode.

## Nouveautés v0.8 — Stratégie adaptative (23/12/2026)
- Navigation principale : Stratégie entre Campagnes et Mon guide. Principes de conquête, diplomatie, économie, choix des combats, terrain, bibliothèque de placements, techniques de microgestion et progression par niveau. Les leçons et sources sont dépliables.
- Mon guide > Stratégie : priorités de campagne selon le seigneur, les mécaniques des 25 races, le tour, les fronts, les ressources et l’état des armées ; bibliothèque de formations compatibles avec chaque roster. Des conseils ciblés issus des guides existants complètent la logique générique quand disponibles. Le jeu réel n'est pas analysé automatiquement.
- Armée > Placement en bataille : 12 formations, classement contextuel S/A/B, choix automatique ou manuel. Le roster recommandé ou le roster saisi (automatique si renseigné) est utilisé à l'identique. Choix du terrain, du niveau de joueur et de la menace réellement observée (facultative, prioritaire sur le profil de faction). Les choix modifiant le contexte remettent volontairement le placement en mode Auto. Un schéma de principe est dérivé du grand schéma par régiment, avec explication de chaque emplacement, réserve et couloirs de tir direct. Les couloirs sont géométriques, pas une simulation de visibilité ; ajuster les angles, distances et le terrain en jeu.
- Score stratégique éditorial, distinct du score documentaire. Il combine les rôles présents, les conditions minimales, l'adversaire et la menace sélectionnée, le terrain, la complexité de microgestion, le style de race et quelques synergies de seigneurs déjà documentées. S = meilleur choix pertinent selon les règles ; A = alternative proche ; B = situationnelle. Une stratégie incompatible n'apparaît pas dans la liste de placements ; sa condition est consultable dans la bibliothèque. Une armée très incomplète ne reçoit pas de S/A. Aucun classement ne constitue une mesure de méta issue de parties jouées.
- Les nouvelles préférences sont intégrées aux sauvegardes locales et aux exports JSON version 1 (rétrocompatibles). Aucune requête, API, intégration YouTube, dépendance ou compte ajouté.
- Sources générales : Academy de Total War, guides écrits et tutoriels de formations dont les titres et chapitres sont vérifiés. Les vidéos générales non transcrites sont signalées ; elles restent à analyser et n'augmentent pas le score individuel d'un seigneur.

## Nouveautés v0.8.1 — Exemples 2D des formations
- Les 12 placements disposent chacun d'un schéma original vue du dessus, avec groupes par rôle, flèches de manœuvre ou couloirs de tir et une légende.
- Galerie visible dans Stratégie > Batailles et terrain et dans le guide contextuel ; les conditions, étapes, sources et limites restent dépliables. Les placements incompatibles restent consultables sans pouvoir être appliqués.
- Les exemples sont pédagogiques et ne représentent pas un nombre imposé de régiments ni une carte réelle. Le schéma agrandi de l'onglet Armée continue à utiliser le roster sélectionné.

## Nouveautés v0.8.2 — Aperçus personnalisés par régiment
- Mon guide > Stratégie : chaque formation compatible possède un schéma 2D issu du même plan que le déploiement détaillé dans Armée. Un bloc numéroté = un régiment ou personnage, seigneur compris. Les effectifs et les couleurs suivent la composition actuelle renseignée ou la recommandation sélectionnée ; les nombres intermédiaires sont respectés.
- Légende selon les rôles présents, liste dépliable des unités et raisons de placement ; défilement horizontal du schéma sur les petits écrans. Les couloirs de tir sont indicatifs.
- Bibliothèque générale inchangée ; placements incompatibles sans faux plan personnalisé.

## Nouveautés v0.9 — refonte visuelle
- Interface responsive sombre, accents dorés, illustrations originales et emblèmes de faction.
- Campagnes, Académie, Mon guide et Mes parties : navigation plus lisible, notamment sur mobile.
- Tactiques et plans de bataille : recommandation mise en avant, variantes accessibles et agrandissement du placement exact des régiments.
- Catalogue, conseils, scores, clés de stockage et format des sauvegardes identiques à la v0.8.2.

## Nouveautés v1.0 — apprendre en campagne
- Mon guide ouvre le tableau de bord du seigneur choisi. L’adversaire reste facultatif dans les rubriques concernées. Aucun suivi de construction à saisir.
- Cartes illustrées par rôle, profil en effectifs, questions et explications à déplier. Les chiffres ne mesurent pas la puissance réelle des troupes.
- Accès rapide aux sorts ou runes documentés et aux conseils de bâtiments et compétences par palier.
- Carte agrandie interactive, sélection par régiment et trois phases illustrées. Les positions initiales restent fixes, les flèches et menaces sont indicatives.
- Les sauvegardes restent locales au navigateur et au site. Pour reprendre une campagne créée sur un autre site, utiliser l’export puis l’import JSON dans Mes parties.

Pour vérifier cette version à la racine du dépôt avec Node.js, lancer `node audit-check.cjs`, `node guide-check.cjs`, `node learning-check.cjs` et `node strategy-check.cjs`.
