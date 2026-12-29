# Forge & Front · v2.7
Guide communautaire français pour Total War: WARHAMMER III, Empires Immortels.
Projet autonome, distinct d'EVA Tracker. Site statique en HTML/CSS/JavaScript sans dépendance de production, CDN, backend ou API.

## Démarrer
Ouvrir `index.html` ou servir le dossier des fichiers statiques avec un serveur HTTP local. Sur le dépôt GitHub, les fichiers de l'application sont à la racine pour faciliter une éventuelle publication Pages. Version 1.4.

## Guide
- 110 seigneurs, 25 races et 319 entrées au catalogue. Les seigneurs disposent de 110 ensembles distincts de compositions.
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

Pour vérifier cette version à la racine du dépôt avec Node.js, lancer `node audit-check.cjs`, `node guide-check.cjs`, `node learning-check.cjs` ainsi que `node strategy-check.cjs`, `node regression-check.cjs` et `node desk-check.cjs`.

## Brouillon documentaire — 26/12/2026
- Une vidéo supplémentaire, Colonel Damneders, *High Elves Campaign Guide 2026* (13/02/2026). Sept passages propres à Tyrion, Teclis, Alarielle, Alith Anar, Eltharion, Imrik et Aislinn. Le guide partagé entre sept campagnes compte comme une seule vidéo. Aucun bonus attribué aux autres seigneurs par simple appartenance à la race.
- Recoupement officiel pour les actions d’alliance de Tyrion, le choix de départ de Teclis et l’économie des navires-dragons d’Aislinn : [notes de la 7.0](https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/84-total-war-warhammer-iii-patch-7-0-introducing-the-free-content-and-the-masque) et [présentation officielle d’Aislinn](https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/81-tides-of-torment-meet-aislinn). Les fiches de campagne existantes permettent un recoupement général des quatre autres mécaniques, sans validation indépendante des choix tactiques. Le patch exact, la difficulté et les mods éventuels de la vidéo restent non confirmés.
- Total local attendu : 14 seigneurs documentés spécifiquement, 6 autres couverts par le guide Nains, 10 vidéos uniques exploitées, 96 seigneurs restant sans extrait individuel.

## Version 1.1 du 26 décembre 2026

- Le stockage local conserve le format v1. Chaque import crée de nouvelles copies. Identifiant actif par onglet, verrou Web Locks si disponible, détection des révisions périmées, copie brute avant remplacement des données illisibles. Sans Web Locks, deux écritures simultanées restent possibles. Exporter régulièrement.
- Les adresses mémorisent la rubrique et le seigneur, sans y exposer la campagne. Les données privées restent locales.
- Onze parcours de compétences conseillés, dont les six seigneurs de l’Empire. Pour 98 autres seigneurs, relevés partiels de compétences et montures. Les Glottkin restent à documenter. Une sélection de compétences rouges est rapprochée du nom anglais des unités du catalogue pour 53 seigneurs. Les prérequis, conflits et rangs ne sont pas exhaustifs.
- Les données TW Database 9.0.4 renvoient à /skill-planner/{slug}, /buildings/{race} et /units/{slug} sur https://twdatabase.com. Les liens figurent dans les fiches. Le rang dans une chaîne et le niveau de la colonie sont différents. 243 liens de recrutement sur 303 entrées. Les variantes spéciales et DLC demandent une vérification en jeu. La compatibilité avec 9.0.6 n’est pas établie.
- Vérification Empire par fiches d’unités (suffixes de /units/) : huntsmen, flagellants, handgunners, halberdiers, crossbowmen, greatswords, empire-knights, reiksguard, demigryph-knights-halberds, great-cannons, helstorm-rocket-battery et steam-tank. Les niveaux de colonie proposés sont des repères éditoriaux. Les deux nouvelles unités sont filtrées par prudence en mode sans DLC.
- 44 ensembles de compositions. Les changements éditoriaux s’appuient sur les spécialités déjà décrites, le catalogue et les arbres, sans prétendre à une validation en jeu. Les 10 vidéos du brouillon précédent sont conservées.
- Tests Node : node audit-check.cjs, node guide-check.cjs, node learning-check.cjs, node strategy-check.cjs, node regression-check.cjs. Les scénarios de stockage utilisent des objets simulés. Reste à contrôler la concurrence réelle, Safari, les fenêtres étroites et les temps de chargement.

## Version 1.2 · priorité 1

- 31 parcours individuels et 79 parcours de campagne partagés. Les quatre paliers proposent des priorités, sans couvrir tous les points. Les 21 fiches complémentaires concernent aussi des variantes de personnages. Les noms anglais facilitent la vérification.
- Les arbres et chaînes renvoient à TW Database 9.0.4, base communautaire. La fiche des Glottkin provient de https://twdatabase.com/units/the-glottkin. Pour la Roue infernale, https://twdatabase.com/units/doomwheel distingue le niveau III de la chaîne et le niveau V de la capitale. Les choix tactiques et les quantités sont éditoriaux. À confirmer en jeu sur 9.0.6.
- 278 entrées sur 308 reliées à une chaîne, dont 19 races complètes pour le catalogue retenu. Les 30 autres concernent notamment des mécanismes spéciaux, des personnages uniques et des domaines de magie. Une chaîne renseignée ne garantit pas la disponibilité dans chaque campagne.
- Les 18 seigneurs nains, elfes noirs et peaux-vertes ont chacun un ensemble distinct. Les contrôles portent sur les niveaux de recrutement, les restrictions de faction et les paliers de compétences.
- Lot 2. Les 504 avertissements de composition par défaut au niveau I sont résolus. Les exclusions manuelles restent prioritaires. Drycha ne dispose encore que des Dryades au niveau I dans ce catalogue. Les 19 emplacements illustrent la limite du modèle, sans préconiser 19 achats.
- TW Database 9.0.4, fiches individuelles /skill-planner/ pour nkari, the-masque-of-slaanesh, dechala-the-denied-one et drycha. Les fiches /units/ documentent les accès conditionnels, notamment malevolent-dryads, malevolent-tree-kin et malevolent-treeman. Le niveau III pour les Lémures de Drycha correspond au chemin documenté. La présence d’un bâtiment spécial dans la partie reste à vérifier.
- Le Cultiste de Slaanesh dispose d’une chaîne de culte. La capacité de bande des Guerriers du Chaos ne garantit pas la disponibilité immédiate. Quatre entrées des Comtes Vampires renvoient à la méthode générale de levée des morts, sans coût individuel confirmé. Elles restent hors du décompte des chaînes.
- Sources officielles complémentaires, sans bonus de score. Refonte des Comtes Vampires (https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/103-total-war-warhammer-iii-lords-of-the-end-times-free-lc-neferata), récompenses de victoire courte 9.0.5 (https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/16440). La lecture de la note 9.0.6 (https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/16723-total-war-warhammer-iii-patch-9-0-6) ne confirme pas à elle seule chaque donnée 9.0.4.

## Version 1.3

Les 79 parcours ajoutés associent une compétence choisie pour le seigneur, son rang, une raison et une armée en trois phases. Ils réutilisent les prérequis communs des branches de campagne. Pour 78 de ces parcours, une branche de soutien est rapprochée du nombre de régiments concernés. Le parcours de Be’lakor conserve les priorités de campagne. Les quatre paliers sont des repères, sans prétendre distribuer tous les points.

Les choix de jeu, les quantités, les notes de tier et les seuils conseillés sont éditoriaux. Chaque arbre est accessible depuis la fiche via TW Database 9.0.4. Les noms français des nouvelles unités sont indicatifs. Le libellé anglais et la référence permettent une vérification. Pas de hausse automatique du score ni de vidéo ajoutée.

### Recrutement

Sur les 319 entrées, 288 disposent d’une chaîne de race. Les 31 autres sont distinguées dans les fiches.

- Comtes Vampires, quatre levées des morts et le cas d’Isabella. Le coût et les conditions propres à la campagne restent à vérifier.
- Empire, deux domaines de magie. Wizard’s Conclave permet le recrutement des sorciers de bataille sans confirmer le domaine proposé. Hommes-lézards, Kroak reste un héros unique.
- Rois des Tombes, le rite de Tahoth est cité dans le correctif officiel 6.3.1. Son coût et ses conditions actuelles restent à contrôler.
- Nurgle, dix entrées avec une réserve cyclique. La capacité du Lesser Garden of Blight ne détermine pas les unités fournies à chaque stade. Les dix correspondances individuelles manquent.
- Guerriers du Chaos, douze entrées. Fighters’ Lodge, Horse Barn et Giant’s Hollow augmentent des capacités locales. Neuf variantes restent à vérifier en détail dans les bandes et promotions. Les Dragons-ogres sont une nouvelle entrée.

Les références sont intégrées à progression.js et campaigns.js. Les fiches de bâtiments https://twdatabase.com/buildings/nurgle et https://twdatabase.com/buildings/warriors-of-chaos couvrent les effets de capacité. Pour le rite, voir https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/11329-total-war-warhammer-iii-hotfix-6-3-1.

### Vérification

guide-check.cjs compare les recommandations effectives aux tours 18, 40 et 90, avec recrutement automatique, adversaire neutre et niveau débutant. Les restrictions manuelles peuvent rendre plusieurs armées identiques ou incomplètes. Les tests Node ne vérifient ni la victoire en jeu ni la compatibilité exhaustive avec le patch 9.0.6.

## Brouillon documentaire après la v1.3 · 26 décembre 2026

Six fiches enrichies et cinq pages Creative Assembly distinctes dans CA_CAMPAIGNS. Les articles 82, 83 et 84 expliquent les mécaniques introduites avec Tides of Torment. Le billet 93 corrige notamment la Danse éternelle. Le fil 16440, déjà présent dans le guide, documente la récompense de victoire courte de N’Kari. Les règles sont repliées sous le conseil éditorial de stratégie.

Barème du lot avant coefficients existants : 6 points pour une mécanique de campagne détaillée, 3 pour un correctif ou une récompense isolée. Les articles suivants du même domaine restent plafonnés à 4 points. Le score indique la documentation disponible, sans valider la composition proposée.

Vidéo LMgL52TFxqU, transcription inaccessible le 26/12. Ne pas relancer à l’identique. Aucun point ni extrait ajouté. Couverture vidéo inchangée, 14 campagnes ciblées, 6 autres par guide de race, 10 vidéos uniques, 96 campagnes sans passage spécifique.

## Brouillon documentaire 1.3.1 · deuxième lot du 26 décembre 2026

La comparaison avec le commit 1247cdc porte sur campaignReferences, et non sur tous les liens du site. L’index passe de 6 à 37 seigneurs et de 5 à 13 pages officielles distinctes. Sur les 33 fiches modifiées, 31 entrent dans cet index et 2 sont complétées. Les 33 récompenses de victoire courte sont isolées des règles de départ. Elles proviennent du même correctif 9.0.5, compté une seule fois par fiche. Elles ne valident pas les quantités d’unités conseillées.

- Sources de campagne intégrées dans evidence.js, chemins relatifs à la communauté Creative Assembly. Billets 105, 103, 36 et 49 pour les Glottkin, Neferata, Gorbad et Ostankya. Billet 101 pour les corrections de Nakai et Grom. Fil 16723 pour les corrections 9.0.6, dont la victoire longue des Glottkin. Fil 16440 pour les récompenses 9.0.5.
- Hommes-lézards. Le billet 77 apporte un repère de race sans bonus de score. Le correctif 11329 détaille les particularités de Nakai, Tehenhauin et Oxyotl. Les versions 6.x et 8.x sont des repères historiques, sans validation exhaustive en 9.0.6.
- Les recommandations de stratégie et d’investissement sont éditoriales. Les liens repliés rappellent la portée des règles. Les Jardins et les colonies de Dechala ont leurs propres étapes dans Province.
- Aucune nouvelle vidéo comptée. Le texte accessible du guide général Glasp ya49D7EndXc n’offre pas d’horodatage vérifiable. Aucun nouvel essai effectué sur les vidéos précédemment bloquées. Couverture inchangée de 14 campagnes ciblées, 6 autres par guide de race et 10 vidéos uniques. Il reste 96 campagnes sans passage individuel.

## Version 1.3.1 · publication des trois lots documentaires

Le troisième lot ajoute 27 récompenses individuelles de victoire courte du correctif 9.0.5 et le billet de présentation d’Aislinn (Tides of Torment, billet 81). Les conseils de gestion sont des propositions éditoriales. Les chiffres de composition ne sont pas validés par ces récompenses. Le billet décrit les mécaniques à leur présentation, sans contrôle exhaustif en 9.0.6.

L’index campaignReferences passe de 37 à 63 seigneurs sur 110 et de 13 à 14 pages officielles distinctes. Les 60 récompenses de victoire courte renvoient à une seule page. La couverture vidéo reste inchangée.

## Version 1.3.2 · 26 décembre 2026

[Registre des 110 seigneurs](DOCUMENTATION.md). Les 47 nouvelles fiches de l’index comprennent 45 références ciblées et 2 cas de race seule. L’index totalise 25 pages officielles distinctes. Les 23 personnages reçus en récompense sont isolés des effets de départ. Sur 110 scores, 41 évoluent, de trois points au maximum.

Le contrôle textuel des fiches TW Database 9.0.4 retrouve 544 associations compétence-rang et 88 montures sur les 98 fiches RANK_FACTS. Parmi les 12 parcours restants, les 19 montures de 9 fiches ont aussi été comparées aux arbres. Le contrôle ne garantit pas les prérequis, les coûts en points ou les incompatibilités. Les 25 pages de bâtiments ont été consultées. Les rangs dans la liste peuvent inclure une ruine et différer du niveau effectif. Les liens unité-bâtiment ont été contrôlés par sondage, notamment pour les Nains du Chaos, Malakai, Throt, Grimgor, Imrik et Kairos. Pas de test en jeu ni de validation exhaustive sous 9.0.6.

Les conseils contextuels concernent dix seigneurs. Les conseils de recrutement apparaissent seulement pour les unités effectivement proposées. Les pistes vidéo ne sont pas des sources de conseil et ne sont pas notées. Le site reste statique et les nouveaux liens Steam ne chargent aucune ressource externe à l’ouverture.

## Version 1.3.3 · menus déroulants

Les menus du guide regroupent les événements tactiles d’un même choix et évitent de redonner automatiquement le focus au menu après sa reconstruction. La navigation au clavier conserve le focus. Les tests de régression simulent les événements. Le comportement sur iPhone reste à confirmer.

## v1.4 · vue de jeu

Dans Mon guide, ouvre la vue d’ensemble. Le parcours facultatif propose six décisions de départ. Le bouton « + Armée » crée une force indépendante, initialement défensive et économique. Le budget plafonne le recrutement conseillé, sans calculer le coût réel. Les compositions utilisent une base commune à la campagne, ajustée selon la mission, le budget et la menace. Les avis propres au seigneur légendaire concernent le commandant principal.

Enregistre une campagne avant de changer de seigneur. Le format JSON version 1 accepte le champ facultatif `desk` et importe l’ancien effectif dans la première armée. Jusqu’à 20 armées par campagne. Les exemplaires d’un même type de personnage partagent niveau et domaine au sein d’une armée. Les préférences de langue et de packs restent sur le navigateur. Les limites de stockage locales s’appliquent.

Depuis la v2.5, les noms français sont ceux de la version française du jeu. Le bouton « Noms anglais » rétablit les intitulés des données sources. Les priorités, scénarios et rangs de préférence sont des conseils éditoriaux. Chaque arbre de recherche renseigné renvoie à TW Database 9.0.6. Les cinq packs identifiés renvoient à Steam. Les cas non couverts restent à vérifier. Aucune nouvelle transcription ni hausse du score documentaire.

## v2.3 · fiabilité des sources

- Chaque carte de l'écran « Choisis ton seigneur » affiche « Sources n/100 », à côté de la difficulté et du plaisir. Le filtre (≥ 70) et le tri existants utilisent cette note.
- Le barème de `evidence.js` est refait. L'ancien comptait les références, sans tenir compte des fichiers du jeu ajoutés depuis la v2.0. Le nouveau pèse la sûreté de chaque source : unités et recrutement 20, faction, bonus, sorts et technologies 25, compétences et bâtiments 15, textes officiels 12, vidéos relues 10, guides écrits 8, test en partie 10.
- Les 10 points « test en partie » restent à zéro pour tout le monde : aucun conseil n'a été joué. Le maximum réel est donc 86.
- La note ne juge ni la force du seigneur ni les chances de victoire. Le détail et les références, classées de la plus sûre à la moins sûre, sont en bas de chaque guide.

## v2.2 · sorts, unités, adversaires et sources des formations

- Sorts (`spellbook.js`) : chaque sort a sa propre note contre l'infanterie, contre les grandes cibles et comme soutien. Avant, la note dépendait de la place dans une liste de quatre, donc un seul S par domaine. Les 187 sorts, les listes par seigneur et les coûts viennent des tables du jeu 9.0.6 ; les notes sont éditoriales. Domaine sauvage, Haute magie d'Eltharion et domaines du Seigneur gris ajoutés.
- Unités (`units.js`) : 801 unités ajoutées (320 auparavant, 1 121 désormais, héros compris), filtrées pour chaque seigneur d'après les permissions militaires du jeu. Niveau, bâtiment, DLC et chiffres : tables du jeu. Rôle, note et conseil : éditoriaux. Une unité dont l'entretien baisse d'au moins 20 % grâce au seigneur ou à sa faction gagne une note.
- Les qualités (anti-grande cible, perforant, bouclier…) des unités déjà présentes sont recalées sur les mêmes chiffres. Les identifiants de sauvegarde ne changent pas.
- Armées : 171 armées réécrites pour s'appuyer sur les unités et les bonus de chaque seigneur. Technologies conseillées et compétence de ligne rouge recalculées avec les nouvelles armées.
- Adversaires : `OPPONENTS` contient la part mesurée de grandes cibles, d'unités blindées, de tireurs, d'artillerie, d'unités volantes et rapides de chaque faction. `recommend` déplace jusqu'à cinq régiments, dans le même rôle, seulement si cet adversaire le justifie par rapport à la moyenne des 25 factions.
- Formations : sources revérifiées. Chaque carte indique si la formation est décrite pour Warhammer III, pour la série, ou proposée par le guide.
- Aucun de ces conseils n'a été testé en partie.

## v2.1 · bonus et malus de départ

- Onglet Faction, bloc « Bonus et malus » (`effects.js`) : effets de toute la faction, effets du seigneur et de son armée, effets communs à la race, pour les 110 seigneurs. Tables du jeu 9.0.6 : `faction_starting_general_effects`, compétences innées, lots `faction_trait`. Chaque chiffre français est comparé au texte anglais d'origine à la génération.
- Ne sont pas repris : les effets cachés du jeu, la résistance à la séduction de Slaanesh, les tours et béliers par objet de siège (identiques pour toutes les races), et les simples annonces d'une mécanique déjà expliquée plus bas dans l'onglet.
- Les capacités de bataille propres gardent leur nom anglais, sans description.

## v2.0 · refonte de la présentation

L'interface du guide est dans `guide.js` et `guide.css`. Deux jeux de données s'ajoutent : `tech.js` et `faction.js`. Le reste des données est inchangé.

- Vue d'ensemble supprimée. Huit onglets : Armée, Compétences, Sorts, Personnages, Bâtiments, Technologies, Faction, Bataille (sept pour les seigneurs sans magie). Les unités rejoignent Armée, l'assistant de bataille n'est plus proposé. Les anciennes adresses sont redirigées.
- Le tour et le recrutement sont remplacés par trois phases : début (1–20), milieu (21–55), fin (56 et +).
- Chaque onglet affiche quoi prendre en premier. Le détail s'ouvre au toucher. Une question « Réfléchis d'abord » termine chaque rubrique.
- La saisie d'effectifs, les armées multiples et l'assistant ne sont plus affichés. Leurs données restent dans les sauvegardes et les exports, format JSON version 1 inchangé. Les anciennes fonctions d'affichage restent dans le code.
- Technologies (`tech.js`) : pour chaque seigneur, cinq ou six technologies de faction, quatre technologies qui renforcent les unités de son armée conseillée, et ses technologies réservées. Prérequis, coûts en ressource, conditions et effets proviennent des fichiers du jeu 9.0.6 (extraction Shazbot/WH3-Dump, commit ca81f8b). Le lien entre une technologie et une unité vient des ensembles d'unités du jeu, pas d'une estimation. Le classement et les noms français sont éditoriaux. Le Prince Démon n'a pas d'arbre dans ces fichiers ; Nagash le remplace par la Pyramide noire.
- Faction (`faction.js`) : mécaniques communes et propres au seigneur (boussole Wu Xing, forge des Nains, rancunes, nourriture, chevalerie…), avec les paliers chiffrés quand les tables du jeu les donnent. Règles : aide intégrée du jeu 9.0.6. Conseils : éditoriaux.
- Le texte déjà français de ces deux onglets est entouré de `<!--fr-->` pour échapper au remplacement automatique des noms anglais.

## v2.4 · personnages complets
- `roster.js` : 150 fiches ajoutées ou corrigées. Chaque seigneur voit les héros et les seigneurs de deuxième armée que les fichiers du jeu lui autorisent (`faction_agent_permitted_subtypes`) : de 4 à 23 selon la faction, contre 2 à 13 avant.
- Pour chacun : rôle, note S/A/B, conseil, 2 à 5 compétences à viser avec leur rang et leur effet, montures, domaines de magie et DLC requis. Le DLC du seigneur choisi n’est pas signalé comme manquant.
- Corrections : Drycha a ses propres seigneurs et sa propre lanceuse, le Prince Démon n’a pas de Cultiste, les Comtes Vampires recrutent des Seigneurs de lignée, Kroak est affiché chez tous les Hommes-lézards. Le domaine des Brumes est ajouté aux sorts.
- Compétences, rangs, effets, sorts et accès viennent des tables du jeu 9.0.6. Les notes, les conseils et la plupart des noms français sont éditoriaux ; le nom anglais est affiché dessous. Les Maîtres de caravane et de convoi, qui ne mènent pas d’armée ordinaire, ne sont pas listés.
- `learning-check.cjs` vérifie les listes, les accès, les sorts, les noms et les DLC des 110 seigneurs.

## v2.5 · noms français du jeu
- Compétences, sorts, domaines de magie, unités, montures, personnages, seigneurs, factions, technologies, bâtiments, objets, suivants et mécaniques de faction : les noms viennent du fichier de langue française du jeu, relevé le 28/12/2026. Ils remplacent les traductions du guide, fausses pour environ deux noms sur trois. Exemple : The Jade Standard devient « Les principes de Jade ».
- Vocabulaire aligné sur le jeu : autorité (Control), résistance ultime (Ward save), ordre (Commandment), Sermandor (Oathgold), poste avancé (Outpost).
- Quelques libellés restent propres au guide, quand le jeu n’affiche qu’un mot trop court pour s’y retrouver : « Seigneur nain », « Seigneur bretonnien », « Ingénieur impérial », et les précisions entre parenthèses.
- La recherche de seigneur accepte encore les anciens noms (Ironbrow, Skulltaker, Repanse…). Les titres des DLC et des pages citées ne sont pas traduits.
- Le fichier du jeu n’est pas dans le dépôt : seuls les noms affichés par le guide y figurent. Les sauvegardes existantes restent valables, les identifiants n’ont pas changé.

## v2.7 · la Forge des Nains
- La carte « La Forge » liste les 87 objets et runes que le jeu 9.0.6 permet de forger, par emplacement, avec leur prix et leur effet. Les noms sont ceux affichés dans la forge : « Rune de Chance » remplace « Rune de Fortune », qui est le nom de l’objet une fois fabriqué.
- Le tableau de conseils ne peut citer que des objets de cette liste ; `learning-check.cjs` le vérifie, prix compris. Les choix restent ceux du guide.
- Retiré : la phrase sur les ressources de commerce. Aucune recette de la forge n’en demande dans les tables 9.0.6.
- Les pouvoirs d’objets sont signalés par « Pouvoir » : leurs éventuelles conditions ne figurent pas dans les données lues.

## v2.6 · parcours de compétences et ordre des technologies
- Compétences : chaque personnage a un parcours numéroté, un point par rang, ligne par ligne. La page nomme la ligne par sa première compétence, montre les cases à prendre et marque les passages obligés. 110 seigneurs et 289 fiches de personnages ; trois personnages n’ont aucun arbre dans les données du jeu.
- Technologies : une seule file numérotée au lieu de deux listes. La page dit d’abord s’il faut commencer par l’économie ou par l’armée, puis donne chaque recherche dans l’ordre, passages compris.
- `routes.js` et `techplan.js` sont calculés sur les arbres du jeu 9.0.6 (Shazbot/WH3-Dump, commit ca81f8b). Les noms et les effets viennent de la version française. Chaque parcours a été rejoué contre les prérequis, les rangs et les choix exclusifs : aucune erreur.
- L’ordre conseillé reste celui du guide. Il n’a pas été testé en partie.
