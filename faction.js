/* Faction mechanics. Rules and figures: game files 9.0.6 (in-game help and effect tables). Advice: editorial. French names are indicative.
   Card: title ~ English name ~ what it does ~ what to do with it. */
const mechanicRow=s=>s.split('~');
const RACE_MECHANICS={
dwarfs:[
 'La Forge~The Forge~Fabrique des objets magiques et des runes avec le Sermandor.~Équipe d’abord ton seigneur avec quatre petits objets, un par emplacement. Recycle ceux que tu n’utilises plus : tu récupères du Sermandor.',
 'Âge du jugement~Age of Reckoning~Un cycle de 15 tours. Plus tu règles de rancunes, plus le bonus des 15 tours suivants est fort.~Vise les armées et les villes qui portent un grand chiffre au-dessus d’elles. Vers le tour 10, regarde la jauge : le palier suivant est peut-être à une bataille.',
 'Le Souterrain~The Underway~Passe sous les montagnes au lieu de les contourner.~Prépare-toi à être intercepté : une armée ennemie proche peut te forcer à te battre pendant le trajet.'],
empire:[
 'Autorité impériale~Imperial Authority~Mesure combien de provinces de l’Empire sont tenues par des Impériaux. Revenu, croissance et autorité en dépendent.~Aide un voisin impérial attaqué : s’il perd sa province, tu perds de l’autorité toi aussi. Si tu commences hors de l’Empire, la jauge s’active quand tu y prends une ville.',
 'Comtes Électeurs~Elector Counts~Leur fidélité monte ou baisse selon tes choix. Haute, elle peut mener à la confédération ; basse, à la guerre.~Garde tes voisins directs fidèles : ils te donnent du prestige chaque tour. Quand tu prends une capitale, nomme aussitôt un nouveau comte pour gagner ses troupes et son croc runique.'],
elves:[
 'Influence~Influence~Ta monnaie politique. Elle paie les patronages, les intrigues, et les meilleurs seigneurs et héros.~Paie pour un personnage que tu garderas longtemps. Ceux qui sont gratuits ont souvent un trait négatif.',
 'Protecteurs des Royaumes~Patrons of the Realms~Place tes seigneurs aux postes d’Ulthuan. Tu gagnes des bonus et la faveur du Roi Phénix, qui ouvre la confédération.~Monte un poste jusqu’au niveau 3 avant d’en ouvrir un autre. En dessous, un rival peut te le disputer.',
 'Intrigue à la Cour~Intrigue at the Court~Améliore ou abîme la relation entre deux factions.~Sers-t’en pour éviter une deuxième guerre. Chaque nouvelle intrigue coûte plus cher.'],
cathay:[
 'Boussole de Wu Xing~Wu Xing Compass~Oriente les Vents de Magie. Ses bonus touchent toutes les régions cathayennes.~Choisis une direction et tiens-la : sa réserve monte de 2 par tour, jusqu’à 20. Changer bloque la boussole pendant plusieurs tours.',
 'Harmonie~Harmony~Tes bâtiments font pencher chaque province vers le Yin ou le Yang.~Regarde la fleur de lotus du panneau de province avant de construire. Vise l’équilibre partout, sauf dans ta province de recrutement.',
 'Route de l’Ivoire~Ivory Road~Tes caravanes partent vers l’ouest et rapportent beaucoup d’or.~Commence par une route courte et peu risquée. Investis dans la cargaison quand ton escorte tient seule.',
 'Le Grand Bastion~The Great Bastion~Trois portes arrêtent le Chaos : Serpent, Dragon et Tortue. Une porte perdue fait bondir la menace.~Surveille la jauge en haut de l’écran. Quand elle monte, garde une armée à portée, même si un allié tient la porte.'],
skaven:[
 'Nourriture~Food~Chaque armée et chaque ville en mange. La jauge donne des bonus quand elle est haute, des malus quand elle est basse.~Gagne une bataille ou mets une ville à sac avant de recruter une armée de plus.',
 'Empire Souterrain~Under-Empire~Tu caches des cités sous les villes des autres. Elles t’aident en secret, jusqu’au Flot de Vermine.~Installe-toi après une bataille gagnée, puis développe lentement avec un bâtiment de dissimulation. Trop vite, tu es découvert.',
 'La Menace Souterraine~The Menace Below~Fait surgir des Guerriers des Clans n’importe où sur le champ de bataille.~Fais-les apparaître sur l’artillerie ou les tireurs ennemis. Une forte corruption skaven donne des utilisations gratuites ; sinon, paie en nourriture.',
 'Loyauté Skaven~Skaven Loyalty~Un seigneur à 0 se rebelle et emmène son armée.~Donne-lui des objets et des unités, et garde ton chef de faction au rang le plus haut.'],
lizards:[
 'Toile géomantique~Geomantic Web~Relie tes capitales de province. Plus un nœud est fort, plus tes ordres le sont.~Construis ce bâtiment dans des capitales voisines : un nœud a besoin d’un voisin aussi puissant que lui.',
 'Éclosions bénies~Blessed Spawnings~Une mission réussie donne accès à des unités bénies, meilleures que les normales, contre de la Séquence de frai.~Garde-la pour une unité que tu joues déjà : elle arrive tout de suite et comble tes pertes.',
 'Rites~Rites~Des bonus forts mais temporaires, avec un délai avant de recommencer.~Lance un rite juste avant de t’en servir, pas dès qu’il est prêt.',
 'Libérateur d’Itza~Deliverer of Itza~Ce héros légendaire peut démolir un niveau du bâtiment principal d’une ville.~Suis sa chaîne de quêtes, puis envoie-le sur la ville que tu vas assiéger.'],
vampires:[
 'Résurrection~Raise Dead~Recrute sur place, prêt à combattre. Les petites unités coûtent des cadavres, les grandes du sang.~Cherche les marqueurs de grandes batailles : tu y relèves des unités d’élite. Refais ton armée là plutôt qu’en rentrant chez toi.',
 'Lignées~Bloodlines~Le sang vient surtout des cadavres convertis en ville. Il renforce les cinq lignées et leurs seigneurs.~Commence par la lignée des seigneurs que tu joues. Le prix monte à chaque achat.',
 'Repaires vampires~Vampire Lairs~Des seigneurs vampires dorment dans certaines villes du monde.~Prends la ville ou envoie un héros. Un rituel les réveille, et ils commandent tes armées suivantes.',
 'Corruption vampirique~Vampiric Corruption~Tes troupes s’usent là où elle manque. Les vivants s’usent là où elle domine.~Fais monter la corruption dans la province voisine avant de l’envahir.'],
slaanesh:[
 'La séduction~Seduction~Avant la bataille, une unité ennemie passe dans ton camp pour la durée du combat.~Séduis celle qui bloque ton plan : les lances ou l’artillerie. C’est impossible en bataille de quête ou en renfort.',
 'Dévots~Devotees~Ils viennent de tes cultes, de tes Dons, des raids et des batailles.~Garde une réserve. Elle paie les armées de disciples, les cultes et les plaisirs de province.',
 'Armées de disciples~Disciple Armies~Une armée temporaire apparaît près de ton seigneur, si la corruption de Slaanesh est assez forte.~Appelle-la juste avant un siège. Elle ne recrute pas, ne se soigne pas et fond avec le temps.',
 'Dons de Slaanesh~Gifts of Slaanesh~Un seigneur que tu as battu reste marqué : il répand ta corruption, te donne des dévots et te montre où il est.~Si tu ne peux pas l’achever, laisse-le partir : il travaille pour toi.'],
khorne:[
 'Crânes~Skulls~Il en faut pour occuper une ville et pour certaines technologies. Chaque mort en bataille en donne, des deux côtés.~Bats-toi souvent, même petit, et ramasse les piles de crânes laissées par les autres.',
 'Le Trône de Khorne~The Skull Throne~Échange tes crânes contre de puissants rituels. Le total versé débloque les suivants.~Garde de quoi occuper ta prochaine ville, puis verse le reste.',
 'Osts de sang~Blood Hosts~Raser une ville peut faire apparaître une armée gratuite et sans entretien.~Lance-la aussitôt sur la ville suivante. Elle ne se soigne pas et s’use après quelques tours.',
 'Saignée~Bloodletting~Chaque victoire d’affilée renforce l’armée et la croissance de tes provinces.~Choisis la bataille suivante avant de finir celle-ci : une défaite ou une longue pause remet tout à zéro.'],
beastmen:[
 'Pierres des Hardes et sols-de-sang~Herdstones & Blood-grounds~Dressée dans une ville conquise, la pierre transforme les environs en sol-de-sang.~Avant de la poser, sélectionne la ville : la zone s’affiche en rouge. Choisis l’endroit qui couvre le plus de villes à raser.',
 'Marques de la Ruine~Marks of Ruination~Le Rituel de la Ruine change la dévastation en marques. Elles débloquent des unités et des armées.~Rase d’abord les villes de haut niveau : elles rapportent plus. Lance le rituel ensuite.',
 'Récompenses de l’Effroi~Rewards of Dread~Une monnaie gagnée surtout en bataille.~Achète les plafonds d’unités de ton armée principale, puis un seigneur légendaire.',
 'Rage bestiale~Bestial Rage~Elle fait grandir ta horde. Elle monte au combat et en raid, elle baisse quand tu attends.~Pas de bataille ce tour-ci ? Passe en mode Raid.'],
bretonnia:[
 'Chevalerie~Chivalry~Elle monte avec tes victoires et baisse si tu pilles ou rases des villes humaines.~Occupe les villes humaines au lieu de les piller. À 2 000, tu peux appeler le Chevalier de Sinople.',
 'Paysans~Peasants~Chaque région donne droit à quelques unités de paysans. Au-delà, tes fermes rapportent moins.~Regarde le compteur en haut de l’écran avant de recruter. Renvoie des paysans dès que tes chevaliers suffisent.',
 'Vœux et Serments~Vows & Troths~Seigneurs, paladins et prophétesses gagnent trois vœux en remplissant des promesses.~Choisis la promesse dès l’arrivée du personnage, puis emmène-le là où il peut la tenir.',
 'Bénédiction de la Dame~Blessing of the Lady~Une victoire héroïque protège ton armée contre les dégâts.~Évite la retraite : elle te fait perdre la bénédiction.'],
chorfs:[
 'Main-d’œuvre~Labour~Elle vient des batailles, des raids et des convois. Sans elle, tes mines produisent moins.~Envoie-la dans les provinces qui ont des mines. N’en stocke pas trop : 100 de main-d’œuvre coûtent 1 d’autorité.',
 'Économie industrielle~Industrial Economy~Les postes avancés extraient les matières premières. Les usines en font des armements. Les tours recrutent et gouvernent.~Ouvre assez de mines avant une usine de plus : chaque chaîne d’assemblage consomme des matières premières à chaque tour.',
 'Forge de l’enfer~Hell-Forge~Les armements augmentent tes plafonds d’unités et améliorent des catégories entières.~Monte d’abord les plafonds. Une amélioration coûte des armements à chaque tour, selon le nombre d’unités concernées.',
 'Tour de Zharr · Convois militaires~Tower of Zharr · Military Convoys~L’influence achète des sièges puissants. Les convois échangent tes biens contre ce qui te manque.~Vise un district presque complet : son bonus profite à tous les Nains du Chaos. Envoie un convoi vers la ressource qui te bloque.'],
daemons:[
 'Gloire démoniaque~Daemonic Glory~Dédie tes victoires, tes villes et tes bâtiments à un dieu pour gagner sa gloire et ses récompenses.~Les premiers paliers (35 à 660) ouvrent les unités de base de chaque dieu. Ensuite, avance avec un ou deux dieux : en les servant tous, tu attends plus longtemps chaque palier.',
 'Dons démoniaques~Daemonic Gifts~Des morceaux de corps pour ton prince : ils changent ses armes et ses capacités.~Regarde l’armée ennemie avant la bataille, puis change une pièce ou deux.',
 'Dévouement~Dedication~Avec assez de gloire, tu choisis un dieu, ou le Chaos universel. C’est définitif.~Attends d’avoir essayé les unités de chacun. Un seul dieu ouvre son plus grand démon à 4 400 de gloire ; le Chaos universel ouvre ceux des quatre, entre 5 060 et 5 390. Avec un seul dieu, les autres ne donnent plus de gloire.'],
darkelves:[
 'Esclaves~Slaves~Gagnés en bataille et par les ports. Tes bâtiments d’infrastructure en consomment pour rapporter bien plus.~Garde un stock moyen. Trop haut, il fait baisser l’autorité : dépense-le en dictat, en rite ou en construction immédiate.',
 'Arches Noires~Black Arks~Des forteresses flottantes. Autour d’elles, tes armées recrutent, se soignent et reçoivent un bombardement.~Avance le long des côtes. Le rite de Mathlann rend une arche disponible.',
 'Loyauté des Elfes Noirs~Dark Elf Loyalty~Un seigneur à 0 se rebelle et emmène son armée.~Donne-lui des objets et des unités, et garde ton chef de faction au rang le plus haut.'],
greenskins:[
 'Appel à la Waaagh~Call to Waaagh!~La jauge monte quand tu te bats et quand tu rases. Pleine, elle ajoute une seconde bande à chacune de tes armées.~Choisis une capitale que tu peux prendre à temps. La réussite donne un trophée qui dure jusqu’à la Waaagh! suivante.',
 'Matériaux~Scrap~Tu les ramasses après les batailles et les villes rasées. Ils améliorent tes unités.~Améliore les unités que tu garderas longtemps, et mets-en de côté : huit technologies en demandent aussi.',
 'Confédération tribale~Tribal Confederation~Bats en bataille le chef d’une autre tribu : sa faction rejoint la tienne.~Attaque la tribu voisine tôt, quand son chef voyage avec une petite armée.',
 'Le Souterrain~The Underway~Passe sous les montagnes au lieu de les contourner.~Prépare-toi à être intercepté pendant le trajet.'],
kislev:[
 'Dévotion~Devotion~Elle remplace l’autorité. À 25, une province peut lancer une Invocation de la Mère Patrie.~Lance l’Invocation avant une guerre. Une dévotion trop basse peut déclencher une incursion du Chaos.',
 'La Cour et l’Orthodoxie~Court & Orthodoxy~Deux jauges de soutien, deux séries de faveurs permanentes.~Monte-les presque ensemble. Un trop grand écart entre les deux te donne des malus.',
 'Atamans~Atamans~Un gouverneur pour deux provinces : revenu, dévotion, croissance.~Place-le dans une province à faible dévotion ou avec une ressource : il y gagne plus d’expérience.',
 'La Cour de Givre~The Ice Court~Forme tes lanceuses de Glace pendant plusieurs tours pour choisir leurs traits.~Débloque une place par la recherche, puis lance la formation avant d’en avoir besoin.'],
norsca:[
 'Butin~Spoils~Piller une ville rapporte tout de suite, puis une petite force ramène le reste chez toi.~Escorte cette force jusqu’à une de tes villes. Le butin paie les villes lointaines et de gros bâtiments.',
 'Allégeance aux Dieux~Allegiance to the Gods~Chaque autel dressé pour un dieu renforce ses bonus. Au maximum, il t’offre un champion.~Choisis un dieu et tiens-t’y : accepter son champion vexe les trois autres.',
 'Monstrous Arcanum~Monstrous Arcanum~Des chasses aux monstres, une à la fois et limitées dans le temps.~Lance une chasse quand ton armée principale est libre et proche. Certains monstres vaincus deviennent recrutables.',
 'Confédération tribale~Tribal Confederation~Tue en bataille le chef d’une autre tribu norse : elle rejoint la tienne.~Commence par ta voisine la plus faible.'],
nurgle:[
 'Pestes de Nurgle~Plagues of Nurgle~Assemble trois symptômes contre des infections. Une peste aide tes armées et abîme celles des autres.~Infecte ta propre armée avant d’avancer : elle garde les bonus et contamine l’ennemi.',
 'Bâtiments cycliques~Cyclical Buildings~Ils grandissent seuls, donnent des unités, puis repartent de zéro.~Regarde l’étape avant de recruter. En urgence, accélère le cycle contre des infections.',
 'Manifestations impies~Unholy Manifestations~Des pouvoirs débloqués par la corruption de Nurgle dans le monde.~Répands la corruption chez toi et chez tes voisins. Garde une Manifestation pour un siège.'],
ogres:[
 'Viande~Meat~Chaque armée en mange. Bien nourrie, elle charge plus fort et coûte moins cher.~Finis ton tour près d’une bataille ou en raid. Ne laisse jamais une armée à zéro.',
 'Camps Ogres~Ogre Camps~Une ville mobile, sans entretien, qui se paie en viande. Elle recrute, nourrit et soigne autour d’elle.~Pose-la derrière ton front, puis déplace-la quand la guerre avance. Elle garde ses bâtiments.',
 'Offrandes à La Gueule~Offerings to the Great Maw~Dépense de la viande à chaque tour contre un bonus d’armée.~Active une offrande avant une série de batailles, coupe-la quand tu marches.',
 'Grands Noms · Primes~Big Names · Bounties~Un exploit donne un nom à ton personnage. Une prime paie pour frapper une cible.~Lis la liste des noms avant une bataille : un détail suffit parfois à en gagner un. Accepte la prime qui vise un ennemi actuel.'],
tomb:[
 'Jour de l’Éveil~Day of Awakening~Recruter et entretenir tes unités est gratuit, mais leur nombre est plafonné par tes bâtiments militaires.~Construis un deuxième exemplaire du même bâtiment pour en avoir plus. Guerriers et lanciers squelettes n’ont pas de limite.',
 'Culte Mortuaire~Mortuary Cult~Les jarres canopes paient des objets, des régiments de renom et des confédérations.~Garde des jarres pour les dynasties : la plupart de tes technologies utiles en demandent.',
 'Dynasties~Dynasties~Chaque dynastie étudiée ajoute une armée, des héros et un grand roi à recruter.~Une armée de plus vaut plus qu’un petit bonus : prends la dynastie, puis remplis l’armée.',
 'Livres de Nagash~Books of Nagash~Neuf livres cachés dans des villes ou des armées errantes, chacun avec un fort bonus.~Ouvre leur panneau, repère le plus proche et mets-le sur ta route de conquête.'],
tzeentch:[
 'Grimoires~Grimoires~Ils viennent des bibliothèques, des cultes et des victoires. Ils paient la recherche et les manipulations.~Construis une bibliothèque tôt, et garde une réserve pour une urgence diplomatique.',
 'Changement des Us~Changing of the Ways~Révèle une faction, casse une alliance, impose la paix ou transfère une ville.~Sers-t’en pour séparer deux ennemis avant d’attaquer le premier.',
 'Mode Téléportation~Teleport Stance~Ton armée saute sans pouvoir être interceptée et peut attaquer à l’arrivée.~Elle ne bouge plus ensuite ce tour-ci : vérifie qui peut t’atteindre. La technologie du même nom rend le saut gratuit.',
 'Manifestations impies~Unholy Manifestations~Des pouvoirs débloqués par la corruption de Tzeentch dans le monde.~Répands la corruption, puis garde une Manifestation pour un siège.'],
undead:[
 'Terre des Morts~Land of the Dead~Une nécropole dans une capitale change sa province et les provinces voisines.~Place tes nécropoles à deux provinces d’écart. Prends plus de la moitié des villes d’une province pour y lancer le Rituel de la Non-Mort. La limite de nécropoles monte d’une toutes les trois provinces dévastées ; au-delà, tu reçois une pénalité.',
 'Énergie nécromancienne~Necromantic Energy~Produite par la Terre des Morts. Elle paie tes villes et tes armées.~Étends d’abord la zone, puis recrute. Une armée de plus sans énergie ne grandit pas.',
 'La Pyramide Noire~The Black Pyramid~Elle remplace les technologies : tu y actives des sceaux pour tes troupes, tes personnages et Nagash.~Une nécropole n’apporte ses sceaux qu’après le Rituel de la Non-Mort dans sa province. L’ordre conseillé est à la page Technologies.',
 'Mortarques~Mortarchs~Neuf grands serviteurs à soumettre. Certains apportent toute leur faction.~Vise en premier celui dont les terres touchent les tiennes.'],
coast:[
 'Infamie~Infamy~Elle monte avec les batailles, les villes et les criques. Au sommet t’attendent les couplets du Chant marin perdu.~Prépare ton armée avant de doubler un rival : il viendra te défier.',
 'Criques pirates~Pirate Coves~Une base cachée dans le port d’un autre. Elle rapporte sans que tu tiennes la ville.~Bats-toi dans un port riche, installe ta crique et repars. Le propriétaire n’en souffre pas.',
 'Construction de navires~Shipbuilding~Le navire de ton chef est une ville qui voyage : recrutement, canons, bonus.~Développe d’abord ce qui recrute, puis ce qui renforce tes tireurs.',
 'Loyauté · Cartes au trésor~Loyalty · Treasure Maps~La loyauté de tes amiraux baisse avec le temps. Les cartes cachent de l’or à terre.~Lis le trait de l’amiral : il dit comment lui plaire. Cherche un trésor quand il est sur ta route.'],
warriors:[
 'Bandes~Warbands~Tu lèves des troupes simples sur place, puis tu les transformes en unités plus fortes.~Garde tes vétérans en vie : c’est leur expérience qui permet l’amélioration.',
 'Âmes · Dons du Chaos~Souls · Gifts of Chaos~Les âmes viennent des batailles et des villes rasées. Elles paient des bonus de faction.~Un Don coûte aussi des âmes à chaque tour. N’en active pas plus que tu ne peux entretenir.',
 'Forteresses sombres~Dark Fortresses~Tes seules vraies villes. En Norsca, prendre la capitale d’une tribu en fait ta vassale.~Prends d’abord les capitales norses : elles donnent une ville et un allié.',
 'Autorité sombre · Chemin vers la Gloire~Dark Authority · Path to Glory~Un seigneur marqué renforce les unités du même dieu. Assez d’âmes, et il devient prince démon.~Une armée, un dieu. Mélanger les marques fait payer plus cher.'],
wood:[
 'Forêts magiques~Magical Forests~Une forêt en bonne santé permet un Rituel de renaissance, avec une récompense durable.~Autour de la forêt, rase, occupe ou allie-toi. Tu n’as pas besoin de garder chaque ville.',
 'Racines du monde · Racines profondes~Worldroots · Deeproots~Les racines franchissent les obstacles proches. Les racines profondes relient toutes les forêts du monde.~Garde les racines profondes pour une urgence : il faut attendre longtemps avant le trajet suivant.',
 'Ambre~Amber~Chaque Rituel de renaissance en donne. Il paie dix technologies.~Dépense-le pour toute l’armée avant un bonus qui ne touche qu’une unité.',
 'Fonctions~Offices~Des postes à confier à tes seigneurs expérimentés.~Remplis un poste dès qu’un seigneur a le rang : une place vide ne rapporte rien.']
};
const LORD_MECHANICS={
thorek:['Chambre forte d’artéfacts~Artefact Vault~Huit artéfacts légendaires, chacun en deux morceaux. Reforgés, ils donnent de grands bonus.~Un morceau se gagne en prenant sa ville, ou par une alliance militaire avec son propriétaire. L’alliance évite souvent une guerre.'],
belegar:['Karak aux Huit Pics~Karak Eight Peaks~Ta vraie capitale : ses bâtiments uniques et ta victoire en dépendent. Tes héros ancêtres t’accompagnent.~Ne pars pas trop faible : renforce ton armée en route, puis prends la ville avant de t’étendre.'],
malakai:['Aventures de Malakai~Malakai’s Adventures~Des missions améliorent pour toujours une machine de guerre, puis mènent à une bataille légendaire.~Commence par l’aventure de la machine que tu joues le plus. Elle devient aussi recrutable en mercenaire.','L’Esprit de Grungni~The Spirit of Grungni~Un dirigeable suit ton armée : bâtiments embarqués et frappe en bataille.~Développe d’abord ce qui renforce l’appel en bataille : tu t’en sers à chaque combat.'],
thorgrim:['Haut Roi~High King~Tous tes ordres de province sont plus forts, et tu as plus de décrets royaux.~Prends des provinces entières : un ordre demande de tenir toute la province.'],
franz:['Machinations électorales~Electoral Machinations~Le prestige paie des décrets de l’Empereur et des pourparlers entre factions.~Garde du prestige pour confédérer ou secourir un électeur : ces décrets ne touchent pas à sa fidélité.'],
gelt:['Collèges de Magie~Colleges of Magic~Les essais arcaniques paient des sorciers, des sorts puissants et des objets.~Mets plusieurs sorciers dans l’armée de Gelt : chaque bataille avec eux rapporte plus d’essais.'],
volkmar:['Livres de Nagash~Books of Nagash~Chaque livre pris au monde augmente le zèle de Volkmar et donne une récompense.~Repère le plus proche dans le panneau en haut de l’écran. Sécurise la route avant d’y aller.'],
wulfhart:['Mandat de l’Empereur~Emperor’s Mandate~Ton prestige à la cour décide de la qualité des renforts envoyés du Vieux Monde.~Étends-toi, améliore tes ports et ne perds pas de ville : une perte fait reculer la jauge.','Hostilité~Hostility~Tes attaques énervent la Lustrie. Plus elle monte, plus les renforts viennent vite, mais plus tu es visé.~Monte-la quand ton armée est entière. Défends-toi et attends pour la faire redescendre.'],
elspeth:['École Impériale d’Artillerie~Imperial Gunnery School~Les dégâts de tes armes à poudre rapportent des schémas, qui améliorent ces armes.~Améliore d’abord la pièce la plus nombreuse de ton armée. Le niveau II ouvre l’armurerie améthyste.','Jardins de Morr~Gardens of Morr~Des tours noires dans des villes impériales. Ton armée voyage de l’une à l’autre.~Place-en une près de chaque front : ton armée y arrive d’un coup, contre un coût et un délai.'],
todbringer:['Grand Temple d’Ulric~Great Temple of Ulric~La ferveur gagnée en bataille construit six sanctuaires.~Attaque les cibles qui portent un chiffre au-dessus d’elles : elles seules donnent de la ferveur.'],
tyrion:['Champion d’Ulthuan~Champion of Ulthuan~Tes victoires rapportent plus d’influence, à dépenser en actions militaires.~Garde de l’influence pour une urgence : ces actions aident une armée ou une ville tout de suite.'],
teclis:['Secrets de la Tour Blanche~Secrets of the White Tower~Les batailles avec des mages rapportent des parchemins : mages, sorts cataclysmiques, bonus.~Emmène un deuxième mage dans l’armée de Teclis. Achète d’abord les effets permanents.'],
alarielle:['Défenseur d’Ulthuan~Defender of Ulthuan~Si une ville d’Ulthuan tombe, tu es pénalisée. Si toute l’île est elfique, tu es récompensée.~Secours les portes et l’anneau intérieur en priorité : leur perte coûte le plus cher.','Pouvoir de la nature~Power of Nature~Là où Alarielle commence son tour, la province gagne en autorité et perd sa corruption.~Fais-la passer par une province troublée avant d’y laisser un bâtiment d’autorité.'],
alith:['Condamné à mort~Marked for Death~Trois seigneurs à tuer avant une date. C’est ta principale source d’influence.~Choisis la cible déjà en guerre avec toi, et tends une embuscade.'],
eltharion:['Athel Tamarha~Athel Tamarha~Capture des seigneurs, interroge-les et gagne des provisions pour réparer la forteresse.~Vise le seigneur ennemi avec la Cage du Gardien en bataille. Restaure d’abord l’entraînement des Arpenteurs de brume.'],
imrik:['Domptage de Dragons~Dragon Taming~Des dragons apparaissent sur la carte. Tribut contre un bonus, ou combat pour les gagner.~Combats les dragons nommés avec une armée pleine : vaincus, ils se recrutent.'],
aislinn:['Domination Asur~Asur Domination~Donne des villes à d’autres Hauts Elfes : tu y gagnes un poste avancé et du dévouement.~Offre la ville que tu ne peux pas défendre, garde celle qui peut devenir une colonie.','Vaisseaux-Dragons~Dragonships~Des armées-forteresses qui recrutent sur mer et sur terre.~Paie leurs bâtiments avec les provisions venues de tes colonies. Garde ta Patrouille maritime à côté.'],
miao:['Le Grand Bastion~The Great Bastion~Tu pars à côté des trois portes. Leur chute ouvre Cathay au Chaos.~Tourne la boussole vers le Grand Bastion quand la menace monte : elle baisse de 2 % par tour.'],
yuan:['Renforcement de la Boussole~Empowering the Compass~Quatre relais astromanciens, bâtis loin de Cathay, ouvrent quatre nouvelles directions.~Laisse une armée au relais : des Hommes-lézards l’attaquent plusieurs tours avant que la direction s’ouvre.','Affaires d’État~Matters of State~Des jetons d’acier et de pierre paient des actions sur la carte. Utilisé, un jeton passe dans l’autre camp.~Alterne les deux types d’action, et gagne des batailles : tes jetons reviennent plus vite.'],
bhashiva:['La Cour du Tigre~The Tiger Court~Chaque relique trouvée renforce un des trois piliers.~Mets tes premières reliques dans un seul pilier : au niveau 3, il débloque un serment.','Armées de Shang-Yang~Armies of Shang-Yang~Zhao Ming te récompense pour les cibles qu’il désigne et les caravanes livrées.~Un seul objectif à la fois : prends celui qui est sur ta route.'],
ikit:['L’Atelier Interdit~The Forbidden Workshop~Le combustible et la nourriture achètent des améliorations définitives, et des roquettes funestes.~Améliore d’abord l’équipe d’armes la plus nombreuse. Une barre complète donne un régiment de renom.'],
skrolk:['Pestes de Pestilens~Rite of Pestilence~Tes pestes aident tes villes et tes armées, et affaiblissent les autres.~Lance le rite quand tu vas entrer en territoire ennemi, pas en te repliant.'],
snikch:['Opérations douteuses~Shadowy Dealings~Des manigances payent des actions qui réussissent toujours : saboter, voler, tuer.~Une grande action éloigne le personnage plusieurs tours. N’envoie pas le seul seigneur qui défend ta ville.'],
throt:['Labo de chair~Flesh Laboratory~La cuve produit des monstres. Le mutagène améliore chaque unité.~Trop d’améliorations rendent l’unité instable. Garde-en une ou deux sur tes unités durables, plus sur les sacrifiables.'],
thanquol:['Manigances~Masterplans~Tes sous-fifres volent, conquièrent ou creusent pour toi contre de la malepierre.~Lance un plan qui ouvre la voie à ton armée du moment, et protège tes mines de malepierre.'],
gorrok:['Seigneur Kroak~Lord Kroak~Tu commences avec le héros que les autres Hommes-lézards doivent débloquer.~Envoie-le démolir le bâtiment principal d’une ville juste avant ton siège.'],
tehenhauin:['Sacrifices à Sotek~Sacrifices to Sotek~Les prisonniers deviennent des offrandes, contre des unités et des bonus.~Choisis « marquer pour le sacrifice » après la bataille. La prophétie ouvre les paliers suivants.'],
nakai:['Temples des Anciens~Temples of the Old Ones~Tes conquêtes passent à un vassal. En échange, un Ancien te donne de la faveur.~Suis un seul Ancien au début : ses paliers arrivent plus vite. La faveur paie aussi des technologies.','Réseau de la jungle~Jungle Nexus~Ce que la horde de Nakai débloque devient recrutable par toutes tes hordes.~Mets les bâtiments militaires chez Nakai, la croissance et le soutien chez les autres.'],
oxyotl:['Visions des Anciens~Visions of the Old Ones~Des missions contre le Chaos partout dans le monde, où tu te téléportes.~Prends la mission la plus facile d’abord : les gemmes ouvrent des sanctuaires qui te servent de relais.'],
tiktaqto:['Rite de Tzunki~Rite of Tzunki~Tous tes personnages vont plus loin. Tes chefs skinks arrivent avec leur Terradon.~Lance le rite au début d’une offensive, quand plusieurs armées doivent bouger.'],
mannfred:['Livres de Nagash~Books of Nagash~Chaque livre donne un grand pouvoir. Le musée du château Drakenhof les amplifie.~Prends Drakenhof, puis le livre le plus proche de ta frontière.'],
vlad:['Vlad et Isabella~Vlad & Isabella~Ensemble dans la même armée, Vlad et Isabella sont bien plus forts.~Garde-les côte à côte. À Drakenhof, la vieille salle de cour donne tôt des héros vampires.'],
isabella:['Vlad et Isabella~Vlad & Isabella~Ensemble dans la même armée, Isabella et Vlad sont bien plus forts.~Garde-les côte à côte. À Drakenhof, la vieille salle de cour donne tôt des héros vampires.'],
neferata:['Réseau de pouvoir~Web of Power~Tes suivantes cachent des cercles dans les villes étrangères. Ils produisent de la manipulation.~Installe un cercle chez un voisin riche avant de lui faire la guerre. La manipulation vole, déplace des armées et retourne la diplomatie.'],
nkari:['Influence séductrice~Seductive Influence~Humains, Elfes et Hommes-bêtes cèdent peu à peu, jusqu’à devenir tes vassaux.~Commence par un voisin humain ou elfe. Un seigneur séduit peut aussi rejoindre ta faction.'],
dechala:['Serviteurs · Palais des Plaisirs~Thralls · Pleasure Palaces~Les camps fournissent des esclaves. Les palais les changent en décadence.~Une région vidée ne produit presque plus : change de camp avant la fin.','Tributs du Tourmenteur~Tormentor’s Tributes~La décadence achète des capacités de bataille, des objets et des améliorations.~Achète d’abord une amélioration durable, puis des marques à usage limité.'],
masque:['La Danse éternelle~The Eternal Dance~Chaque seigneur suit une danse. Le tempo gagné au combat ouvre quatre paliers de bonus.~Va au bout d’une danse avant d’en changer : changer fait perdre du tempo.'],
skulltaker:['Cape de Crânes~Cloak of Skulls~Chaque seigneur vaincu donne de l’essence, qui renforce l’un des dix crânes de la cape.~Lis le chiffre au-dessus des seigneurs ennemis : attaque le plus haut que tu peux battre.'],
arbaal:['Défis de Khorne~Challenges of Khorne~Tu te téléportes vers des batailles choisies par Khorne. La faveur gagnée paie des bienfaits.~Un bienfait coûte de la faveur à chaque tour : coupe-le hors combat. Et ne perds pas.'],
taurox:['Déchaînement~Rampage~Chaque victoire rapide remplit une barre de récompenses, tant que l’élan ne tombe pas à zéro.~Repère trois cibles proches avant la première bataille. Au premier palier, l’élan rend du déplacement.'],
repanse:['Ravitaillement en eau~Water Supplies~Une armée qui passe par une ville ne souffre pas du désert pendant quelques tours.~Fais étape dans une de tes villes avant chaque traversée.'],
morathi:['Corruption de Slaanesh~Slaanesh Corruption~Chez toi, la corruption de Slaanesh aide la population d’esclaves.~Répands-la dans tes provinces au lieu de la combattre.'],
hellebron:['Nuit de la Mort~Death Night~Des esclaves sacrifiés remplissent une barre de bonus. Vide, elle donne des malus.~Relance-la avant le dernier palier. Tenir le sanctuaire de Khaine empêche la barre de tomber trop bas.'],
malus:['Possession~Possession~Le démon Tz’arkan prend peu à peu Malus. Chaque niveau a des bonus et des malus.~L’élixir coûte de plus en plus cher : bois-le quand tes villes grondent, laisse monter avant une grande bataille.'],
lokhir:['L’Effroi Béni~Blessed Dread~Chaque grand port pris permet une Arche Noire de plus.~Vise les grands ports avant l’intérieur des terres. Les armées près d’une arche profitent de ses bâtiments.'],
rakarth:['Enclos à monstres~Monster Pens~Des bêtes capturées, recrutables tout de suite par toutes tes armées.~Raide dans le climat où vit la bête que tu cherches. Un seigneur de haut niveau trouve mieux.'],
skarsnik:['Karak aux Huit Pics~Karak Eight Peaks~Cette ville débloque les Orques et des bâtiments uniques.~Joue tes Gobelins et tes embuscades jusque-là. Ne construis pas de bâtiment orque trop tôt.'],
grom:['Chaudron de Grom~Grom’s Cauldron~Des ingrédients trouvés partout font des recettes : quelques tours de bonus contre des matériaux.~Cuisine avant une campagne, pas après. Achète au marchand l’ingrédient qui te manque.'],
gorbad:['L’Plan~Da Plan~Des tactiques à équiper si l’armée a les bonnes unités.~Regarde les tactiques avant de recruter : une seule unité peut en ouvrir une. Les places viennent avec le rang.'],
ostankya:['Hutte de la sorcière~Witch’s Hut~Des babioles prises à l’ennemi font des bénédictions et des malédictions, à poser avant la bataille.~Garde une malédiction pour l’unité ennemie la plus dangereuse.','Maléfices~Hexes~L’essence spirituelle les révèle un à un. Le dernier fait gagner la campagne.~Dépense ton essence régulièrement : c’est l’usage qui révèle le suivant. Certaines technologies les renforcent.'],
wulfrik:['Croc des Mers~Seafang~Depuis la mer, Wulfrik apparaît devant n’importe quel port que tu vois.~Plus il emmène d’unités, plus il attend avant de repartir. Laisse une défense chez toi.'],
throgg:['Roi Troll~Troll King~Tes Trolls produisent la ressource Frères Trolls, qui construit ton royaume.~Garde des Trolls dans chaque armée. L’appel de la horde sert avant une grande bataille.'],
sayl:['Le Sombre rituel~The Dark Ritual~Chaque autel le fait avancer et ouvre de plus fortes manipulations.~Prépare une défense à chaque étape : Empire, Hauts Elfes et Hommes-lézards viendront t’arrêter.','Manipulations~Manipulations~Tu tords le sort d’une armée ou d’une ville, mais les dieux te remarquent.~Espace-les : l’attention des dieux redescend quand tu en fais moins.'],
tamurkhan:['Chefs de Tamurkhan~Tamurkhan’s Chieftains~Chaque chef apporte des unités d’une autre race et des capacités.~Fais progresser d’abord celui dont les unités manquent à ton armée. La domination les achète.'],
epidemius:['Décompte des plaies~Tally of Pestilence~Plus d’armées et de villes sont malades en même temps, plus tes bonus montent.~Prends des symptômes qui durent et se propagent. Quand une peste s’éteint, le compteur baisse.'],
greasus:['Exigences du Tyran~Tyrant’s Demands~Ton or achète huit actions sur la carte.~Tu es riche, sers-t’en : une action au bon moment évite souvent une bataille.'],
skrag:['Voie du Boucher~Path of the Butcher~Plus tes armées ont d’offrandes actives, plus Skrag et tes sorts sont forts.~Garde une offrande par armée. Le compteur baisse dès qu’une s’arrête.'],
golgfag:['Contrats de mercenaire~Mercenary Contracts~Un client te paie pour frapper son ennemi. Tu peux te téléporter chez lui une fois.~Atteins la satisfaction demandée, puis choisis : prolonger pour l’or, ou faire la paix et changer de client.'],
arkhan:['Premier Livre de Nagash~Books of Nagash~Tu commences avec un Livre de Nagash.~Tes voisins convoitent les autres. Prends le suivant sur ta route plutôt que de traverser la carte.'],
kairos:['Fragments de sorcellerie~Fragments of Sorcery~Tu composes toi-même la liste de sorts de Kairos, entre deux batailles.~Change-la à chaque ennemi : zone contre l’infanterie, sort ciblé contre un monstre.'],
changeling:['Complots~Schemes~Tu ne conquiers pas : tu sèmes le désordre, région du monde par région du monde.~Réussis au moins la moitié des petits complots d’une région pour ouvrir le grand.','Cultes Trompeurs~Trickster Cults~Tes bâtiments vivent en cachette dans les villes des autres.~Place un culte là où ton prochain complot aura lieu.'],
archaon:['Unir le Chaos~Subjugation~Les autres grands seigneurs du Chaos peuvent devenir tes vassaux.~Bats le plus proche en premier : il protégera ton flanc pendant que tu pars au sud.'],
valkia:['Saignée~Bloodletting~Des batailles à la suite donnent des bonus de plus en plus forts.~Prépare la bataille suivante avant de finir celle-ci.'],
festus:['Pestes de Nurgle~Plagues of Nurgle~Assemble des symptômes contre des infections, comme les armées de Nurgle.~Infecte ton armée avant d’avancer : elle garde les bonus et contamine l’ennemi.'],
azazel:['La séduction~Seduction~Avant la bataille, retourne une unité ennemie. Sur la carte, séduis des factions entières.~Vise l’unité qui bloque ton plan, et un voisin humain ou elfe pour en faire un vassal.'],
sigvald:['Les faveurs de Slaanesh~Seduction~Le Prince Noir aide Sigvald : séduction d’unités et troupes offertes.~Avant chaque bataille, regarde quelle unité ennemie tu peux retourner.'],
vilitch:['Changement des Us~Changing of the Ways~Manipule les factions contre des âmes, et téléporte ton armée.~Après un saut, l’armée ne bouge plus : vérifie qui peut l’atteindre.'],
glottkin:['Jardins de la corruption~Gardens of Corruption~Plantés dans des villes dévastées, ils donnent des démons, des pestes et des bonus de faction.~Leur nombre est limité : place-les sur tes routes de renfort, pas au bout du monde.','Dons de Nurgle~Gifts of Nurgle~Tes exploits rapportent des bénédictions pour tes seigneurs et tes jardins.~Donne la première à ton armée principale. Les Rituels de pourriture renforcent celui qui en a déjà une.'],
belakor:['Dons du Chaos~Gifts of Chaos~Tu utilises les quatre dieux à la fois, avec des démons exaltés de chacun.~Garde une armée par dieu : l’autorité sombre récompense les armées cohérentes.'],
drycha:['Esprits Sauvages et Bêtes~Wild Spirits & Beasts~Tu appelles esprits et bêtes sur place, prêts à combattre.~Donne un aspect à chaque esprit selon son rôle. Tu peux le changer après une bataille, contre paiement.'],
sisters:['Forge de Daith~Forge of Daith~Une victoire donne une faveur, une par tour et trois au maximum. Elle paie un équipement.~Améliore pour toujours une pièce que tu utilises à chaque bataille. Reforge seulement avant un grand combat.']
};
/* Common cards that do not apply, or that the files do not confirm, for these campaigns. */
const MECHANICS_SKIP={dechala:['Dévots','Armées de disciples'],nakai:['Toile géomantique'],gorrok:['Libérateur d’Itza'],sayl:['Allégeance aux Dieux'],changeling:['Mode Téléportation'],miao:['Le Grand Bastion'],ostankya:['La Cour et l’Orthodoxie','La Cour de Givre'],aislinn:['Protecteurs des Royaumes']};
const MECHANICS_OWN_RULES=new Set(['dechala','nakai','sayl','changeling','ostankya','aislinn','wulfhart','glottkin']);

/* The whole dwarf forge, from the crafting tables 9.0.6 and the French names shown in the forge. Generated. Group: plural title, slot, rows. Row: cost, name, effect, how many you get when it is more than one. */
const FORGE=[
["Armes","Arme",[
 [30,"Marteau du Vétéran","Défense experte contre les charges · Défense en mêlée +6"],
 [30,"Pioche du Mineur","Dégâts perforants +32 · Bonus contre l’infanterie +6"],
 [90,"Hache de Barbe de Fer","Attaques enflammées · Défense en mêlée +8 · Puissance des armes +16 %"],
 [90,"Hache du Pourfendeur de Trolls","Attaques enflammées · Bonus contre les grands +20"],
 [90,"Marteau de l’Ancien Garde","Contre les Peaux-Vertes, les Ogres… : résistance ultime +5 %, attaque en mêlée +12, puissance des armes +12 %"],
 [200,"Arbalète du Ranger","Dégâts des tirs +50 · Portée +10 % · Vitesse de rechargement +15 %"],
 [200,"Hache du Tueur","Bonus de charge +20 · Attaque en mêlée +8 · Vitesse +10 %"],
 [200,"Pioche du Prospecteur","Attaques destructrices : la cible perd de l’armure · Dégâts perforants +80"],
 [500,"Hache de Tueur de Dragons","Pouvoir : attaque en mêlée +5, puissance des armes +10 % · Bonus contre les grands +15 · Puissance des armes +15 %"],
 [500,"Maillet du Gardien de Fer","Pouvoir : parfaite vigueur · Bonus contre l’infanterie +15 · Puissance des armes +15 %"],
 [500,"Marteau du Gardien","Pouvoir, ennemis proches : vitesse −30 % · Attaques d’engelure · Défense en mêlée +10"],
 [1000,"Brisétoile","Attaques qui découragent : la cible perd du commandement · Pouvoir : puissance des armes +50 % · Attaque en mêlée +6 · Puissance des armes +20 %"],
 [1000,"Fléau des Elfes","Contre les Elfes : puissance des armes +25 %, attaque en mêlée +10 · Attaques magiques"]]],
["Armures","Armure",[
 [30,"Brassards du Tueur","Bonus de charge +10 · Vitesse +10 %"],
 [30,"Heaume du Mineur","Immunisé contre la psychologie · Armure +25"],
 [90,"Armure de Barbe de Fer","Armure +40 · Résistance au feu +20 %"],
 [90,"Armure de l’Ancien Garde","Résistance ultime +15 % contre les Peaux-Vertes, les Ogres… · Armure +15"],
 [90,"Peau du Pourfendeur de Trolls","Armure +15 · Bonus contre les grands +5 · Résistance aux sorts +25 %"],
 [200,"Armure du Vétéran","Armure +35 · Défense en mêlée +5"],
 [200,"Cape du Ranger","Déploiement de l’avant-garde · Résistance aux projectiles +10 % · Résistance physique +8 %"],
 [200,"Cotte de mailles du Prospecteur","Tir embusqué · Traquer · Coureur · Vitesse +5 %"],
 [500,"Armure d’écailles de Tueur de Dragons","Provoque la terreur · Résistance physique +15 % · Vitesse +10 %"],
 [500,"Bouclier du Gardien de Fer","Pouvoir : résistance ultime +10 % · Défense en mêlée +10 · Chance de bloquer les tirs +20 %"],
 [500,"Heaume du Gardien","Pouvoir, alliés proches : résistance aux sorts +20 %, résistance aux projectiles +10 % · Armure +20 · Commandement des alliés proches +4 · Aura de commandement plus large +30 %"],
 [1000,"Armure d’Alaric","Masse d’unité +20 % · Défense experte contre les charges · Armure +35 · Résistance ultime +20 %"],
 [1000,"Plates en métal stellaire","Pouvoir, ennemis proches : attaque en mêlée −8 · Armure +10 · Défense en mêlée +15 · Résistance aux projectiles +10 %"]]],
["Talismans","Talisman",[
 [30,"Anneau du Tueur","Bonus contre les grands +5 · Résistance ultime +5 %"],
 [30,"Gourde du Vétéran","Attaque en mêlée +3 · Défense en mêlée +3 · Fatigue −10 %"],
 [90,"Amulette du Pourfendeur de Trolls","Défense contre les charges des grands · Provoque la peur · Bonus de charge +25 · Vitesse +10 %"],
 [90,"Charge du Prospecteur","Attaques enflammées · Dégâts des armes +60 · Casseur de murs"],
 [200,"Attrape-rats du Gardien","Attaques qui étourdissent : la cible perd vitesse et défense · Bonus contre l’infanterie +10 · Puissance des armes +10 % contre les Skavens"],
 [200,"Lanterne du Mineur","Pouvoir : repéreur · Déploiement de l’avant-garde · Dégâts perforants +50"],
 [200,"Pierre de bannissement du Gardien de Fer","Contre les Guerriers du Chaos, les Démons du Chaos… : résistance ultime +15 %, puissance des armes +10 % · Corruption −5"],
 [200,"Sacoche du Ranger","Reconstitution des pertes +15 % · Munitions +15 % · Résistance physique +10 %"],
 [500,"Anneau de Barbe de Fer","Pouvoir, ennemis proches : résistance au feu −20 % · Résistance au feu +50 %"],
 [500,"Choppe de l’Ancien Garde","Pouvoir : soigne · Fatigue −33 %"],
 [500,"Croc de Tueur de Dragons","Pouvoir : défense en mêlée +10, résistance ultime +10 % · Résistance ultime +10 %"],
 [1000,"Anneau de Grimnir","Pouvoir, alliés proches : attaque en mêlée +5, commandement +12 · Attaque en mêlée +10 · Puissance des armes +10 %"],
 [1000,"La Chaîne de l’Ankor","Immunisé contre la psychologie · Défense en mêlée +6 · Résistance physique +15 %"]]],
["Objets enchantés","Objet enchanté",[
 [30,"Ceinture du Tueur","Pouvoir : attaque en mêlée +10, puissance des armes +30 %"],
 [30,"Corne à boire du Mineur","Fatigue −20 %"],
 [30,"Gantelets du Vétéran","Armure +20 · Défense en mêlée +3"],
 [30,"Perçoir du Ranger","Traquer · Coureur · Résistance physique +5 % · Vitesse +10 %"],
 [90,"Fût de l’Ancien Garde","Commandement des alliés proches +10 · Aura de commandement plus large +25 % · Fatigue −15 %"],
 [200,"Brassards de Barbe de Fer","Pouvoir : vitesse +10 %, résistance physique +20 % · Armure +15 · Défense en mêlée +4"],
 [200,"Gantelets du Pourfendeur de Trolls","Coureur · Bonus contre les grands +10 · Attaque en mêlée +5"],
 [200,"Longue-vue du Prospecteur","Pouvoir, alliés proches : précision +15 · Puissance des tirs +20 %"],
 [500,"Bottes de Tueur de Dragons","Armure +20 · Bonus de charge +25 · Résistance au feu +30 % · Vitesse +10 %"],
 [500,"Ceinture du Gardien","Pouvoir : résistance ultime +40 % · Indémoralisable · Armure +20"],
 [500,"Chope du Gardien de Fer","Pouvoir : soigne · Immunisé contre la psychologie · Fatigue −20 %"],
 [1000,"Cor des Ancêtres","Pouvoir : invoque une unité · Résistance physique +15 %"],
 [1000,"Sceptre de Pierre","Pouvoir : une attaque de zone · Attaque en mêlée +15"]]],
["Runes de personnage","Rune de personnage",[
 [300,"Rune Tranchante","Dégâts perforants +50",3],
 [300,"Rune de Chance","Résistance ultime +10 %",3],
 [300,"Rune de Fer","Armure +20 · Résistance physique +5 %",3],
 [300,"Rune de Feu","Attaques enflammées · Dégâts des armes +70",3],
 [300,"Rune de Force","Bonus contre les grands +15",3],
 [300,"Rune de Frappe","Puissance des armes +20 %",3],
 [300,"Rune de Fureur","Pouvoir : bonus de charge +10 %, attaque en mêlée +10, puissance des armes +10 % · Attaque en mêlée +5",3],
 [300,"Rune de Parade","Défense en mêlée +8",3],
 [300,"Rune de Peur","Provoque la peur · Provoque la terreur · Commandement ennemi −3",3],
 [300,"Rune de Protection","Résistance aux projectiles +15 %",3],
 [300,"Rune d’Impact","Attaques qui étourdissent : la cible perd vitesse et défense · Bonus de charge +25",3],
 [500,"Rune Majeure de Gromril","Armure +50 · Résistance physique +10 %"],
 [500,"Rune Majeure de Passage","Coureur · Vitesse +25 %"],
 [500,"Rune Majeure de Skalf Marteau Noir","Dégâts perforants +10 · Puissance des armes +30 %"],
 [500,"Rune Majeure de Snorri Joues de Fer","Attaque en mêlée +25"],
 [500,"Rune Majeure de Vol","Pouvoir : un tir puissant"],
 [500,"Rune Majeure d’Alaric le Fou","Dégâts des armes −75 · Dégâts perforants +75"],
 [500,"Rune Majeure d’Inflexibilité","Défense en mêlée +12"],
 [500,"Rune Majeure d’Insulte","Pouvoir : blesse les ennemis proches"]]],
["Runes d’étendard, pour un régiment","Pour un régiment",[
 [300,"Rune de Bataille","Bonus contre l’infanterie +8 · Commandement +4 · Attaque en mêlée +6",3],
 [300,"Rune de Courage","Bonus de charge +15 · Pouvoir, alliés proches : immunisé à la psychologie",3],
 [300,"Rune de Désarroi","Pouvoir, ennemis proches : vitesse −10 %, bonus de charge −10 %",3],
 [300,"Rune de Sanctuaire","Résistance aux sorts +30 % · Résistance physique +15 %",3],
 [300,"Rune de Stoïcisme","Pouvoir, alliés proches : indémoralisable · Défense experte contre les charges · Bonus contre les grands +8",3],
 [300,"Rune de Strollaz","Déploiement de l’avant-garde · Vitesse +20 %",3],
 [300,"Rune des Ancêtres","Pouvoir, alliés proches : défense experte contre les charges · Fatigue −25 %",3],
 [500,"Rune Majeure de Groth le Borgne","Provoque la peur contre les Peaux-Vertes · Attaques qui découragent : la cible perd du commandement · Pouvoir, alliés proches : commandement +8 · Provoque la terreur"],
 [500,"Rune Majeure de Grungni","Pouvoir, alliés proches : résistance aux projectiles +20 % · Résistance ultime +10 %"],
 [500,"Rune Majeure de Stromni Barberouge","Pouvoir, alliés proches : attaque en mêlée +5, commandement +4 · Attaque en mêlée +8"],
 [500,"Rune Majeure de Valaya","Parfaite vigueur · Résistance aux sorts +50 %"]]],
["Runes de machine, pour ton artillerie","Pour l’artillerie",[
 [300,"Rune Chercheuse de Flakkson","Bonus contre les grands en hausse, tirs autoguidés",3],
 [300,"Rune Incandescente","Dégâts explosifs en plus, et le commandement ennemi baisse",3],
 [300,"Rune de Pénétration","Tirs plus perforants, qui traversent mieux",3],
 [500,"Rune Majeure de Camouflage","Tir embusqué · Traquer · Résistance aux projectiles +20 %"],
 [500,"Rune Majeure d’Immolation","Pouvoir : une attaque de zone · Puissance des tirs +20 %"]]]
];
const FORGE_ITEMS=new Map(FORGE.flatMap(([,slot,rows])=>rows.map(r=>[r[1],[slot,r]])));

/* At-a-glance boards, shown inside the card named in `on`. Row: label, note, effect, tone (good, mid, bad), English names.
   `picks` replaces `rows` for the forge: price, when, item names taken from FORGE, tone. */
const FACTION_BOARDS={
dwarfs:[
 {on:'La Forge',title:'Quoi forger, selon ton Sermandor',note:'Le nombre est le prix de chaque objet. Une arme de quête occupe déjà l’emplacement de ton seigneur ? Forge les autres pièces.',picks:[
  ['30','Premiers tours',['Pioche du Mineur','Heaume du Mineur','Anneau du Tueur','Gantelets du Vétéran']],
  ['90','Seigneur en première ligne',['Hache de Barbe de Fer','Armure de Barbe de Fer','Charge du Prospecteur','Fût de l’Ancien Garde']],
  ['200','Pour percer les armures',['Pioche du Prospecteur','Lanterne du Mineur','Brassards de Barbe de Fer']],
  ['200','Personnage qui tire',['Arbalète du Ranger','Longue-vue du Prospecteur']],
  ['300 · 500','Runes',['Rune de Chance','Rune Majeure de Gromril','Rune de Stoïcisme','Rune de Pénétration']],
  ['500 · 1 000','Fin de partie',['Maillet du Gardien de Fer','Armure d’Alaric','Croc de Tueur de Dragons','Ceinture du Gardien'],'good']]},
 {on:'Âge du jugement',title:'L’Âge du jugement, tous les 15 tours',note:'Part de l’objectif atteinte à la fin du cycle.',rows:[
  ['0–24 %','Elgi','Croissance −15, autorité −2.','bad'],['25–49 %','Skruff','Arbalétriers et Tueurs rancuniers à louer.','mid'],['50–74 %','Tromm','Croissance +10, autorité +1. Longues Barbes et catapultes des rancunes à louer.','mid'],['75–99 %','Gorm','Croissance +25, autorité +3. Dracs de fer et Marteliers à louer.','good'],['100 %','Gnollengrom','Croissance +50, autorité +5. Une armée temporaire offerte.','good']]}],
cathay:[
 {compass:true,on:'Boussole de Wu Xing',title:'Vers où tourner la boussole ?',note:'Le second bonus grandit avec la réserve.',rows:[
  ['Grand Bastion','Tu te défends ou tu recrutes','Recrutement −10 % chez toi, menace −2 % par tour. Réserve pleine : reconstitution des victimes +10 %, garnisons mieux ravitaillées.',''],
  ['Lac Céleste','Tu es tranquille et tu veux de l’or','Revenu +15 %, Vents de Magie plus souvent forts. Réserve pleine : autorité +4.','good'],
  ['Désert de Malepierre','Tes caravanes partent','Cargaison +20 % et vendue 20 % plus cher. Corruption −8.',''],
  ['Colère de l’Empereur Dragon','Le Chaos est chez toi','Réserve pleine : corruption −6, et une frappe d’attrition sur les armées au-delà du Bastion. Elle vide la réserve.','']]},
 {on:'Harmonie',title:'Yin, Yang ou équilibre ?',note:'Par province, selon tes bâtiments.',rows:[
  ['Équilibre','Presque partout','Revenu +15 %, entretien −25 %, déplacement +20 %.','good'],
  ['Yin','Province qui grandit','Croissance +10 à +30, autorité +1 à +3, bâtiments moins chers. Mais recrues plus chères et moins bonnes.','mid'],
  ['Yang','Province qui recrute','Recrutement −10 à −30 %, recrues +1 à +3 rangs. Mais croissance et autorité en baisse.','mid']]}],
empire:[{on:'Autorité impériale',title:'Ce que change l’autorité impériale',rows:[['0–25','La Nation s’effondre !','Revenu −10 %, croissance −20, autorité −4.','bad'],['26–50','En déclin','Croissance −10, autorité −2.','bad'],['51–75','Stagnation','Croissance +5, autorité +1.','mid'],['76–99','Prospérité','Croissance +10, autorité +2, troupes d’État plus vite prêtes.','good'],['100','Véritables Héritiers de Sigmar','Revenu +10 %, croissance +20, autorité +3.','good']]}],
skaven:[{on:'Nourriture',title:'Ta jauge de nourriture',rows:[['0–20 %','Famine','Commandement −10, croissance −20, bâtiments +30 % plus chers, butin −25 %.','bad'],['21–40 %','Pénurie alimentaire','Commandement −5, croissance −5, bâtiments +20 %.','bad'],['41–60 %','Niveau normal','Croissance +3, bâtiments +10 %.','mid'],['61–80 %','Surplus de vivres','Commandement +5 chez toi, croissance +10, autorité +1.','good'],['81–100 %','Nourriture abondante','Commandement +10 chez toi, croissance +20, autorité +2.','good']]}],
bretonnia:[{on:'Chevalerie',title:'Les paliers de chevalerie',rows:[['0','Noble','Commandement +2.','mid'],['2 000','Honorable','Chevalier de Sinople disponible. Commandement +4, chevaliers +1 rang.','mid'],['4 000','Galant','Seigneurs avec le Serment du Chevalier. Commandement +6, chevaliers +2 rangs.','good'],['6 000','Vertueux','Commandement +8, chevaliers et seigneurs +3 rangs.','good'],['8 000','Chevaleresque','Seigneurs avec le Serment de la Quête. Commandement +10, chevaliers +4 rangs.','good']]}],
darkelves:[{on:'Esclaves',title:'Combien d’esclaves garder ?',note:'Population d’esclaves de toute la faction.',rows:[['0–800','Faible','Autorité +3, mais tes bâtiments tournent au ralenti s’ils manquent.','mid'],['801–2 000','Stable','Autorité +1.','good'],['2 001–5 000','Élevée','Autorité −1.','mid'],['5 001–10 000','Très élevée','Autorité −3 : lance un dictat ou un rite.','bad'],['10 000 et +','Excessive','Autorité −5.','bad']]}],
greenskins:[{on:'Appel à la Waaagh',title:'Les paliers de réputation',rows:[['0–25','Minus','Croissance −50, autorité −5, recrutement +50 % plus cher.','bad'],['26–50','Galérien','Croissance +2, autorité +1, commandement +2.','mid'],['51–75','Truand','Croissance +10, autorité +2, commandement +5.','good'],['76–100','Waaagh-pro','Croissance +30, autorité +5, commandement +10, recrutement −10 %.','good']]}],
ogres:[{on:'Viande',title:'La faim de ton armée',rows:[['Vide','Mort de faim','Reconstitution des victimes −15 %, entretien +10 %, commandement −5.','bad'],['Basse','Famélique','Bonus de charge +3, vitesse +3 %.','mid'],['Haute','Affamé','Bonus de charge +6, entretien −5 %, vitesse +6 %. Mange 10 % de plus.','good'],['Pleine','Goinfre','Bonus de charge +10, entretien −10 %, vitesse +10 %. Mange 25 % de plus.','good']]}],
beastmen:[{on:'Marques de la Ruine',title:'Combien d’armées, selon ta ruine ?',note:'Niveau de ruine atteint avec les marques.',rows:[['Niveau 2','','+1 armée','mid'],['Niveau 3','','+2 armées','mid'],['Niveau 4','','+3 armées','good'],['Niveau 6','','+4 armées','good'],['Niveau 8','','La bataille finale s’ouvre.','good']]}]
};
const YUAN_BOARD={on:'Renforcement de la Boussole',title:'Les quatre directions de Yuan Bo',note:'À débloquer avec un relais astromancien.',rows:[
 ['Bassin de Nongchang','Tu développes','Bâtiments −15 % et −1 tour. Réserve pleine : croissance +30.','good'],
 ['Fleuve du Dragon','Tu pars loin','Attrition −75 %, personnages immortels.',''],
 ['Terres Désolées','Tu recrutes','Expérience des unités +33 %, des personnages +50 %. Réserve pleine : recrues +6 rangs.','good'],
 ['Tour d’Ashshair','Tu joues la magie','Vents de Magie +5 par tour, et leur manipulation.','']]};
const SKRAG_BOARD={on:'Voie du Boucher',title:'Voie du Boucher',note:'Selon le nombre d’offrandes actives.',rows:[['Palier 1','Disciple','Sorts −5 %, viande +10 %.','mid'],['Palier 2','Nourrisseur','Sorts −10 %, viande +20 %.','mid'],['Palier 3','Enfant de La Gueule','Sorts −15 %, viande +30 %.','good'],['Palier 4','Prophète de La Gueule','Sorts −25 %, viande +50 %.','good']]};

const FACTION_ASK={
changeling:['Quel complot viser en premier ?','Celui qui complète la région où tu es déjà. La moitié des petits complots suffit pour ouvrir le grand : finis une région avant d’en commencer une autre.'],
nakai:['Suivre un seul Ancien, ou plusieurs ?','Un seul au début : ses bonus dépendent du nombre de temples à son nom. Change quand son prochain palier ne sert plus ta horde.'],
ostankya:['Garder ton essence spirituelle, ou la dépenser ?','La dépenser : c’est l’usage qui révèle les maléfices suivants. Garde juste de quoi préparer une malédiction avant une grande bataille.'],
dwarfs:['Forger un grand objet, ou payer une technologie ?','Les deux puisent dans le même Sermandor : vingt technologies en coûtent 250, 500 ou 1 000. Un objet aide un seul personnage, une technologie aide toute la faction. Paie d’abord celle qui débloque ta route, puis forge.'],
empire:['Conquérir un Comte électeur, ou le garder fidèle ?','Fidèle, il te donne du prestige et tient sa frontière. Conquis, il ne donne plus de prestige, mais tu gagnes sa capitale et ses troupes d’État. Prends celui qui te bloque, garde les autres.'],
elves:['Où dépenser ton influence en premier ?','Là où elle t’économise des tours : une guerre évitée vaut mieux qu’un petit bonus. Ensuite, un patronage qui dure. Les intrigues répétées coûtent de plus en plus cher.'],
cathay:['Changer de direction souvent, est-ce une bonne idée ?','Non. La direction choisie gagne 2 de réserve par tour, les autres en perdent. Un changement bloque aussi la boussole. Garde ton choix une dizaine de tours : c’est le temps de remplir la réserve.'],
skaven:['Prendre la ville, ou t’installer dessous ?','Prends-la si elle te nourrit ou ferme ta frontière. Chaque ville prise mange aussi de la nourriture : quand ta jauge est basse, une cité cachée affaiblit l’ennemi sans agrandir ton front.'],
lizards:['Un bâtiment géomantique dans une province isolée ?','Rarement. Sans voisin relié au même niveau, le nœud ne donne pas toute sa puissance. Relie d’abord deux capitales proches.'],
vampires:['Où refaire ton armée après une grande bataille ?','Souvent sur place : la bataille laisse des cadavres et parfois un marqueur qui relève de meilleures unités. Rentrer te coûte des tours, et l’ennemi se soigne pendant ce temps.'],
slaanesh:['Quelle unité séduire ?','Pas la plus chère : celle dont l’absence change le combat. Sans ses lances, l’ennemi ne tient plus ta cavalerie.'],
khorne:['Raser ou occuper ?','Rase si une autre cible est à un ou deux tours : l’ost de sang ouvre la route. Occupe si la ville protège ton arrière ou te permet de recruter.'],
beastmen:['Quand lancer le Rituel de la Ruine ?','Quand les grosses villes autour de la pierre sont rasées. Le rituel donne des marques selon la dévastation déjà gagnée : trop tôt, il rapporte peu.'],
bretonnia:['Combien de paysans garder ?','Assez pour tenir la ligne pendant que tes chevaliers contournent. Dès que le compteur dépasse la limite, tes fermes rapportent moins : renvoie les plus abîmés.'],
chorfs:['Pourquoi tes armements n’augmentent-ils plus ?','Remonte la chaîne : armements, matières premières, main-d’œuvre. Le premier maillon à sec est le bon à réparer. Une usine de plus aggrave le manque.'],
daemons:['Quel dieu servir en premier ?','Celui dont les unités comblent ton plus gros manque : ligne solide avec Nurgle ou Khorne, tir avec Tzeentch, vitesse avec Slaanesh.'],
darkelves:['Dépenser tes esclaves, ou les garder ?','Garde de quoi nourrir tes bâtiments, dépense le reste. Au-delà de 2 000, ils commencent à coûter de l’autorité.'],
greenskins:['Quand appeler la Waaagh! ?','Quand la cible est à portée et que tes armées sont entières. Les bandes en plus ne restent qu’un temps, et une cible trop loin les gâche.'],
kislev:['Cour de Givre ou Orthodoxie ?','Les deux, presque ensemble : l’écart entre elles est puni. Regarde la limite dans l’infobulle, puis avance celle dont la prochaine faveur t’aide maintenant.'],
norsca:['Piller, occuper ou dresser un autel ?','Pille quand tu as besoin de butin et que ton armée repart. Dresse un autel si tu peux défendre la région. Occupe surtout en Norsca, où tu t’installes bien.'],
nurgle:['Infecter tes troupes ou celles de l’ennemi ?','Souvent les tiennes : elles gagnent les bonus et transmettent la peste au contact. Vise l’ennemi quand tu veux l’affaiblir sans l’approcher.'],
ogres:['Nourrir l’armée ou construire le camp ?','L’armée d’abord si une bataille arrive : pleine, elle charge plus fort et coûte moins cher. Le camp ensuite, avec le surplus.'],
tomb:['Une armée de plus, est-ce toujours utile ?','Seulement si tu peux la remplir. Tes unités fortes sont plafonnées pour toute la faction : une armée de squelettes tient une ville, mais gagne peu de batailles.'],
tzeentch:['Où attaquer après une téléportation ?','Là où une seule armée peut te répondre. Après le saut, tu ne bouges plus de ce tour : si la bataille tourne mal, tu restes sur place.'],
undead:['Une nécropole de plus, ou une ville secondaire ?','La nécropole agrandit la Terre des Morts. Les villes secondaires donnent des troupes précises. Prends la nécropole quand l’énergie te manque, la ville quand il te manque un type d’unité.'],
coast:['Prendre le port, ou y poser une crique ?','Prends-le s’il ferme ta frontière. Pose une crique s’il est loin : elle rapporte sans garnison à défendre.'],
warriors:['Une armée avec les marques des quatre dieux ?','C’est tentant, mais l’autorité sombre récompense la cohérence. Peu d’autorité pour un dieu, et ses unités coûtent plus cher à recruter et à entretenir.'],
wood:['Faut-il occuper toutes les villes autour de la forêt ?','Non. Raser ou s’allier compte aussi pour la santé de la forêt. Garde tes armées mobiles.']
};
function mechanicCards(l){
 const skip=MECHANICS_SKIP[l.id]||[];
 return {own:(LORD_MECHANICS[l.id]||[]).map(mechanicRow),race:RACE_MECHANICS[l.race].map(mechanicRow).filter(c=>!skip.includes(c[0]))};
}
function factionBoards(l){return [...(FACTION_BOARDS[l.race]||[]).map(b=>b.picks&&l.id==='thorek'?{...b,note:b.note+' Thorek paie les runes moitié prix.'}:b),...(l.id==='yuan'?[YUAN_BOARD]:[]),...(l.id==='skrag'?[SKRAG_BOARD]:[])]}
