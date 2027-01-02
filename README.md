# Forge & Front · v2.19

Guide français de Total War: WARHAMMER III, campagne Empires immortels. 110 seigneurs, 25 races.
Site statique en HTML, CSS et JavaScript : pas de compte, pas de serveur, pas de bibliothèque externe.

En ligne : https://mvnzh.github.io/aide-total-war-warhammer3/

## Ce que fait le site

On choisit un seigneur, puis on lit l’essentiel par onglet.

| Onglet | Contenu |
|---|---|
| Armée | L’armée conseillée en début, milieu et fin de campagne, ajustée à l’adversaire ; la tier list de toutes les unités du seigneur, avec comparaison de deux unités |
| Compétences | Un parcours numéroté, un point par rang, pour le seigneur et chacun de ses personnages ; les objets de quête du seigneur et ceux à mettre dans les emplacements libres ; les montures et leur rang |
| Sorts | Les sorts à prendre en premier, notés selon leur usage |
| Personnages | Les héros et les seigneurs de deuxième armée, notés S, A ou B |
| Bâtiments | Le bâtiment qui donne chaque unité conseillée et le niveau de ville demandé |
| Technologies | Une seule file, dans l’ordre, avec la priorité : économie ou armée |
| Faction | Ton départ (villes, province, guerres du tour 1), ta victoire courte, conseils de joueur, bonus et malus de départ, mécaniques propres, plateaux (Forge, boussole Wu Xing…) |
| Bataille | Les formations possibles avec cette armée, schéma et consignes |

À côté : l’Académie (principes généraux, sièges et les 12 formations), Mes parties (sauvegardes) et Sources.

Le guide explique et conseille. Il ne lit pas la partie en cours et ne joue pas à la place du joueur.

## D’où viennent les données

- **Faits** (unités, chiffres, bâtiments, compétences, sorts, technologies, effets de faction) : fichiers du jeu 9.0.6, projet [Shazbot/WH3-Dump](https://github.com/Shazbot/WH3-Dump), commit ca81f8b.
- **Noms français** : version française du jeu, relevés le 28/12/2026. Le fichier du jeu n’est pas dans le dépôt, seuls les noms affichés y figurent.
- **Conseils, notes S à C, armées, ordre des compétences et des technologies** : choix du guide, appuyés sur ces chiffres. Ils n’ont pas été testés en jeu.
- **Victoire courte** : objectifs lus dans les scripts de campagne du même projet, reformulés. Certains noms de lieux sont traduits par le guide ou laissés en anglais.
- **Conseils de joueur** : guides de campagne de SusaVile sur Steam, passages relus, reformulés et datés, pour 102 seigneurs. La plupart datent de 2023 et 2024. Leurs objectifs de victoire et leurs chiffres ne sont pas repris : ils sont dépassés. Une mention signale les factions citées que les fichiers 9.0.6 confirment comme cible, ennemi ou allié de départ. Sans guide retenu : Gelt, dont le départ a changé, et les seigneurs que l’auteur n’a pas traités.
- **Fiabilité des sources, sur 100** : le barème est sur la page Sources, le détail par seigneur dans [DOCUMENTATION.md](DOCUMENTATION.md).

## Limites

- Gotrek et Félix : les noms de leurs compétences propres restent en anglais, sauf ceux déjà vérifiés en français.
- Objets : leurs noms restent en anglais, sauf ceux de la Forge, car le fichier français des objets n’était pas disponible. L’entretien affiché est la valeur de base du jeu, sans bonus ni difficulté, et sans les personnages.
- Une mise à jour du jeu peut changer un chiffre ou un nom. La 9.1 est annoncée pour février 2027.
- Guerriers du Chaos : ils recrutent par bandes. Le guide donne le bâtiment, la promotion ou le Don du Chaos de chaque unité, mais pas le nombre de tours ni d’âmes que cela demande.
- Kairos : ses Fragments de sorcellerie ne sont pas listés un par un.
- Trois personnages n’ont aucun arbre de compétences dans les données du jeu.

## Quand le jeu change

Dans `evidence.js`, ajoute le patch à `GAME_UPDATES` avec `out:true` et les pages touchées : elles affichent une alerte. Après contrôle, change `GAME_CHECKED` et retire la ligne.

## Fichiers

| Fichier | Rôle |
|---|---|
| `app.js`, `guide.js`, `coach.js` | Pages, navigation, onglets du guide |
| `engine.js` | Unités accessibles, choix de l’armée, notes |
| `data.js`, `expansion.js`, `campaigns.js`, `characters.js`, `roster.js` | Seigneurs, races, personnages |
| `units.js`, `recruit.js` | Unités et chiffres ; bâtiments et niveaux par faction |
| `heroes.js` | Personnages de chaque armée conseillée : rôle, raison, accès, place cédée ; armées suivantes, leur entretien et leur version plus forte |
| `favoris.js` | Seigneurs et personnages favoris, gardés dans le navigateur |
| `legends.js` | Parcours de compétences de Gotrek et Félix |
| `items.js` | Objets de quête et ensembles de chaque seigneur, objets communs, plan de la Forge des Nains |
| `routes.js`, `progression.js` | Parcours de compétences ; montures, règles des provinces |
| `spells.js`, `spellbook.js` | Domaines de magie ; sorts et notes |
| `tech.js`, `techplan.js` | Technologies conseillées ; leur ordre |
| `faction.js`, `effects.js` | Mécaniques et plateaux ; bonus et malus |
| `strategy.js`, `deployment.js` | Formations, placement des régiments, Académie |
| `victory.js` | Victoire courte de chaque seigneur |
| `players.js` | Conseils tirés des guides écrits de joueurs |
| `evidence.js`, `fun.js` | Sources et fiabilité ; indice de plaisir |
| `french.js` | Noms français du jeu |
| `saves.js`, `desk.js` | Sauvegardes et préférences |

`recruit.js`, `routes.js` et `techplan.js` sont calculés à partir des tables du jeu : ne pas les modifier à la main. `corrections.cjs` recalcule les bâtiments de Nurgle, les unités de Wulfrik et Throgg, la gloire du Prince Démon, les technologies exigées par une autre et les sceaux de Nagash.

Les sauvegardes désignent les unités par leur identifiant et les personnages par leur position dans la liste. Ajouter à la fin, ne jamais réordonner ni renommer.

## Sauvegardes

Jusqu’à 50 campagnes, dans le navigateur. Export et import en JSON (format version 1) ; un import ajoute des copies et n’écrase rien. Effacer les données du navigateur efface les campagnes : exporter avant.

## Vérifier

Avec Node.js, à la racine du dépôt :

```
node jeu-check.cjs         # faits du jeu : niveaux, prérequis, gloire
node audit-check.cjs       # sécurité, liens, données malformées
node guide-check.cjs       # armées, recrutement, bâtiments, personnages
node learning-check.cjs    # compétences, sorts, technologies, faction, forge
node strategy-check.cjs    # formations et placements
node regression-check.cjs  # menus, sauvegardes, adresses
node registre.cjs          # réécrit DOCUMENTATION.md
```

Ces tests vérifient les données et le fonctionnement. Ils ne disent pas si un conseil gagne une partie.

## Historique

- **2.19** : un raccourci vers un personnage ne met plus son seigneur en favori. Les raccourcis font partie de la campagne enregistrée, et de son export.
- **2.18** : armées rééquilibrées avec un critère chiffré, le même pour les 110 seigneurs (voir DOCUMENTATION.md). Un héros prend sa place chez les tireurs quand ils sont plus nombreux que la ligne. Chaque personnage garde la même note dans Armée et dans Personnages.
- **2.17** : raccourcis vers un personnage. Dans Compétences et dans Sorts (ou Runes), « Mettre en raccourci » ajoute le personnage affiché à la barre de favoris, seigneur ou héros ; un toucher rouvre sa page.
- **2.16** : favoris, en raccourcis à gauche (en haut sur téléphone) : chacun retient sa phase, son adversaire, son onglet et sa campagne. Gotrek et Félix ajoutés aux héros des Nains, de l’Empire, de la Bretonnie, de Kislev et de Cathay, avec leurs compétences ; ils font partie de l’armée conseillée de Malakai.
- **2.15** : les 2e et 3e armées sont montrées en entier, avec leur entretien, la raison de ce prix et une version plus forte pour les 110 seigneurs. Objets de quête de 109 seigneurs (rang, emplacement, effets) et conseils pour les emplacements libres. La Forge des Nains est refaite : par seigneur, par rôle de héros, par ennemi et par régiment.
- **2.14** : « Ta victoire courte » pour les 110 seigneurs, d’après les fichiers du jeu. Conseils de joueur pour 102 seigneurs : début de campagne, diplomatie, armée. Barème de fiabilité étendu aux guides écrits.
- **2.13** : « Ton départ » dans Faction (villes, province, guerres et accords du tour 1), comparaison de deux unités dans la tier list, trois leçons sur les sièges, alerte quand un patch du jeu touche une page.
- **2.12** : passe complète. Chaque armée dit quel héros ou sorcier ajouter et pourquoi, et donne une 2e et une 3e armée. « Contre qui ? » dit quoi changer. Bâtiments exacts pour Nurgle et les Guerriers du Chaos, recherches obligatoires comptées, sceaux de Nagash. Conseils par phase, noms exacts du jeu, recherche plus souple, nom de sauvegarde gardé en cas d’échec, onglets lisibles sur tablette.
- **2.11** : les DLC comptent dans les armées. Une unité de DLC entre dans l’armée quand elle est meilleure, et chaque ligne dit quoi prendre du jeu de base sans ce DLC. Le choix de tes DLC est au-dessus de l’armée.
- **2.10** : même visuel pour les onglets Bâtiments (chaque niveau de ville en panneau, chaque bâtiment en carte) et Technologies (un chemin de recherche numéroté). Trois effets de technologies réécrits.
- **2.9** : nouveau visuel de l’onglet Compétences, pour tous les personnages.
- **2.8** : contrôle complet. Vrai niveau de ville et vrai bâtiment pour chaque unité, faction par faction ; unités impossibles à construire retirées ; armées corrigées en conséquence ; onglet Bâtiments refait ; montures de tous les personnages ; recherche en anglais ; retour à la même place dans la liste ; anciennes données et ancien code supprimés.
- **2.7** : Forge des Nains, noms, prix et effets exacts des 87 objets.
- **2.6** : parcours de compétences complet et file unique de technologies.
- **2.5** : noms français du jeu.
- **2.4** : personnages complets pour chaque seigneur.
- **2.3** : fiabilité des sources sur 100.
- **2.2** : sorts notés un par un, 801 unités ajoutées, adversaires mesurés.
- **2.1** : bonus et malus de départ.
- **2.0** : refonte de la présentation, technologies et mécaniques de faction.
- **0.4 à 1.4** (22 au 27 décembre 2026) : premières versions.
