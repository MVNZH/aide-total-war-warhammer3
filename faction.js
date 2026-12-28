/* Faction mechanics. Rules and figures: game files 9.0.6 (in-game help and effect tables). Advice: editorial. French names are indicative.
   Card: title ~ English name ~ what it does ~ what to do with it. */
const mechanicRow=s=>s.split('~');
const RACE_MECHANICS={
dwarfs:[
 'La forge~The Forge~Fabrique des objets magiques et des runes avec l’or des serments (Oathgold). Certains demandent aussi des ressources de commerce.~Équipe d’abord ton seigneur avec quatre petits objets. Recycle ceux que tu n’utilises plus : tu récupères de l’or des serments.',
 'Le Livre des rancunes~Age of Reckoning~Un cycle de 15 tours. Plus tu règles de rancunes, plus le bonus des 15 tours suivants est fort.~Vise les armées et les villes qui portent un grand chiffre au-dessus d’elles. Vers le tour 10, regarde la jauge : le palier suivant est peut-être à une bataille.',
 'La voie souterraine~The Underway~Passe sous les montagnes au lieu de les contourner.~Prépare-toi à être intercepté : une armée ennemie proche peut te forcer à te battre pendant le trajet.'],
empire:[
 'Autorité impériale~Imperial Authority~Mesure combien de provinces de l’Empire sont tenues par des Impériaux. Revenu, croissance et contrôle en dépendent.~Aide un voisin impérial attaqué : s’il perd sa province, tu perds de l’autorité toi aussi. Si tu commences hors de l’Empire, la jauge s’active quand tu y prends une ville.',
 'Les Comtes électeurs~Elector Counts~Leur fidélité monte ou baisse selon tes choix. Haute, elle peut mener à la confédération ; basse, à la guerre.~Garde tes voisins directs fidèles : ils te donnent du prestige chaque tour. Quand tu prends une capitale, nomme aussitôt un nouveau comte pour gagner ses troupes et son croc runique.'],
elves:[
 'L’influence~Influence~Ta monnaie politique. Elle paie les patronages, les intrigues, et les meilleurs seigneurs et héros.~Paie pour un personnage que tu garderas longtemps. Ceux qui sont gratuits ont souvent un trait négatif.',
 'Les patronages~Patrons of the Realms~Place tes seigneurs aux postes d’Ulthuan. Tu gagnes des bonus et la faveur du Roi Phénix, qui ouvre la confédération.~Monte un poste jusqu’au niveau 3 avant d’en ouvrir un autre. En dessous, un rival peut te le disputer.',
 'Les intrigues à la cour~Intrigue at the Court~Améliore ou abîme la relation entre deux factions.~Sers-t’en pour éviter une deuxième guerre. Chaque nouvelle intrigue coûte plus cher.'],
cathay:[
 'La boussole Wu Xing~Wu Xing Compass~Oriente les Vents de magie. Ses bonus touchent toutes les régions cathayennes.~Choisis une direction et tiens-la : sa réserve monte de 2 par tour, jusqu’à 20. Changer bloque la boussole pendant plusieurs tours.',
 'L’harmonie~Harmony~Tes bâtiments font pencher chaque province vers le Yin ou le Yang.~Regarde la fleur de lotus du panneau de province avant de construire. Vise l’équilibre partout, sauf dans ta province de recrutement.',
 'La Route d’ivoire~Ivory Road~Tes caravanes partent vers l’ouest et rapportent beaucoup d’or.~Commence par une route courte et peu risquée. Investis dans la cargaison quand ton escorte tient seule.',
 'Le Grand Bastion~The Great Bastion~Trois portes arrêtent le Chaos : Serpent, Dragon et Tortue. Une porte perdue fait bondir la menace.~Surveille la jauge en haut de l’écran. Quand elle monte, garde une armée à portée, même si un allié tient la porte.'],
skaven:[
 'La nourriture~Food~Chaque armée et chaque ville en mange. La jauge donne des bonus quand elle est haute, des malus quand elle est basse.~Gagne une bataille ou mets une ville à sac avant de recruter une armée de plus.',
 'L’Empire souterrain~Under-Empire~Tu caches des cités sous les villes des autres. Elles t’aident en secret, jusqu’à la marée de vermine.~Installe-toi après une bataille gagnée, puis développe lentement avec un bâtiment de dissimulation. Trop vite, tu es découvert.',
 'La menace d’en bas~The Menace Below~Fait surgir des Guerriers des clans n’importe où sur le champ de bataille.~Fais-les apparaître sur l’artillerie ou les tireurs ennemis. Une forte corruption skaven donne des utilisations gratuites ; sinon, paie en nourriture.',
 'La loyauté~Skaven Loyalty~Un seigneur à 0 se rebelle et emmène son armée.~Donne-lui des objets et des unités, et garde ton chef de faction au rang le plus haut.'],
lizards:[
 'Le réseau géomantique~Geomantic Web~Relie tes capitales de province. Plus un nœud est fort, plus tes édits le sont.~Construis ce bâtiment dans des capitales voisines : un nœud a besoin d’un voisin aussi puissant que lui.',
 'Les pontes bénies~Blessed Spawnings~Une mission réussie donne accès à des unités bénies, meilleures que les normales, contre de la séquence de ponte.~Garde-la pour une unité que tu joues déjà : elle arrive tout de suite et comble tes pertes.',
 'Les rites~Rites~Des bonus forts mais temporaires, avec un délai avant de recommencer.~Lance un rite juste avant de t’en servir, pas dès qu’il est prêt.',
 'Seigneur Kroak~Deliverer of Itza~Ce héros légendaire peut démolir un niveau du bâtiment principal d’une ville.~Suis sa chaîne de quêtes, puis envoie-le sur la ville que tu vas assiéger.'],
vampires:[
 'Relever les morts~Raise Dead~Recrute sur place, prêt à combattre. Les petites unités coûtent des cadavres, les grandes du sang.~Cherche les marqueurs de grandes batailles : tu y relèves des unités d’élite. Refais ton armée là plutôt qu’en rentrant chez toi.',
 'Le sang et les lignées~Bloodlines~Le sang vient surtout des cadavres convertis en ville. Il renforce les cinq lignées et leurs seigneurs.~Commence par la lignée des seigneurs que tu joues. Le prix monte à chaque achat.',
 'Les repaires de vampires~Vampire Lairs~Des seigneurs vampires dorment dans certaines villes du monde.~Prends la ville ou envoie un héros. Un rituel les réveille, et ils commandent tes armées suivantes.',
 'La corruption vampirique~Vampiric Corruption~Tes troupes s’usent là où elle manque. Les vivants s’usent là où elle domine.~Fais monter la corruption dans la province voisine avant de l’envahir.'],
slaanesh:[
 'La séduction~Seduction~Avant la bataille, une unité ennemie passe dans ton camp pour la durée du combat.~Séduis celle qui bloque ton plan : les lances ou l’artillerie. C’est impossible en bataille de quête ou en renfort.',
 'Les adeptes~Devotees~Ils viennent de tes cultes, de tes Dons, des raids et des batailles.~Garde une réserve. Elle paie les armées de disciples, les cultes et les plaisirs de province.',
 'Les armées de disciples~Disciple Armies~Une armée temporaire apparaît près de ton seigneur, si la corruption de Slaanesh est assez forte.~Appelle-la juste avant un siège. Elle ne recrute pas, ne se soigne pas et fond avec le temps.',
 'Les Dons de Slaanesh~Gifts of Slaanesh~Un seigneur que tu as battu reste marqué : il répand ta corruption, te donne des adeptes et te montre où il est.~Si tu ne peux pas l’achever, laisse-le partir : il travaille pour toi.'],
khorne:[
 'Les crânes~Skulls~Il en faut pour occuper une ville et pour certaines technologies. Chaque mort en bataille en donne, des deux côtés.~Bats-toi souvent, même petit, et ramasse les piles de crânes laissées par les autres.',
 'Le Trône de crânes~The Skull Throne~Échange tes crânes contre de puissants rituels. Le total versé débloque les suivants.~Garde de quoi occuper ta prochaine ville, puis verse le reste.',
 'Les osts de sang~Blood Hosts~Raser une ville peut faire apparaître une armée gratuite et sans entretien.~Lance-la aussitôt sur la ville suivante. Elle ne se soigne pas et s’use après quelques tours.',
 'La saignée~Bloodletting~Chaque victoire d’affilée renforce l’armée et la croissance de tes provinces.~Choisis la bataille suivante avant de finir celle-ci : une défaite ou une longue pause remet tout à zéro.'],
beastmen:[
 'Les pierres des hardes~Herdstones & Blood-grounds~Dressée dans une ville conquise, la pierre transforme les environs en terrain de sang.~Avant de la poser, sélectionne la ville : la zone s’affiche en rouge. Choisis l’endroit qui couvre le plus de villes à raser.',
 'Les marques de ruine~Marks of Ruination~Le Rituel de Ruine change la dévastation en marques. Elles débloquent des unités et des armées.~Rase d’abord les villes de haut niveau : elles rapportent plus. Lance le rituel ensuite.',
 'L’effroi~Rewards of Dread~Une monnaie gagnée surtout en bataille.~Achète les plafonds d’unités de ton armée principale, puis un seigneur légendaire.',
 'La rage bestiale~Bestial Rage~Elle fait grandir ta horde. Elle monte au combat et en raid, elle baisse quand tu attends.~Pas de bataille ce tour-ci ? Passe en posture de raid.'],
bretonnia:[
 'La chevalerie~Chivalry~Elle monte avec tes victoires et baisse si tu pilles ou rases des villes humaines.~Occupe les villes humaines au lieu de les piller. À 2 000, tu peux appeler le Chevalier vert.',
 'L’économie paysanne~Peasants~Chaque région donne droit à quelques unités de paysans. Au-delà, tes fermes rapportent moins.~Regarde le compteur en haut de l’écran avant de recruter. Renvoie des paysans dès que tes chevaliers suffisent.',
 'Les vœux~Vows & Troths~Seigneurs, paladins et prophétesses gagnent trois vœux en remplissant des promesses.~Choisis la promesse dès l’arrivée du personnage, puis emmène-le là où il peut la tenir.',
 'La bénédiction de la Dame~Blessing of the Lady~Une victoire héroïque protège ton armée contre les dégâts.~Évite la retraite : elle te fait perdre la bénédiction.'],
chorfs:[
 'La main-d’œuvre~Labour~Elle vient des batailles, des raids et des convois. Sans elle, tes mines produisent moins.~Envoie-la dans les provinces qui ont des mines. N’en stocke pas trop : 100 de main-d’œuvre coûtent 1 de contrôle.',
 'L’industrie~Industrial Economy~Les avant-postes extraient les matières premières. Les usines en font des armements. Les tours recrutent et gouvernent.~Ouvre assez de mines avant une usine de plus : chaque chaîne d’assemblage consomme des matières premières à chaque tour.',
 'La forge infernale~Hell-Forge~Les armements augmentent tes plafonds d’unités et améliorent des catégories entières.~Monte d’abord les plafonds. Une amélioration coûte des armements à chaque tour, selon le nombre d’unités concernées.',
 'La Tour de Zharr et les convois~Tower of Zharr · Military Convoys~L’influence achète des sièges puissants. Les convois échangent tes biens contre ce qui te manque.~Vise un district presque complet : son bonus profite à tous les Nains du Chaos. Envoie un convoi vers la ressource qui te bloque.'],
daemons:[
 'La gloire démoniaque~Daemonic Glory~Dédie tes victoires, tes villes et tes bâtiments à un dieu pour gagner sa gloire et ses récompenses.~Avance avec un ou deux dieux. En les servant tous, tu attends plus longtemps chaque palier.',
 'Les Dons démoniaques~Daemonic Gifts~Des morceaux de corps pour ton prince : ils changent ses armes et ses capacités.~Regarde l’armée ennemie avant la bataille, puis change une pièce ou deux.',
 'La dévotion~Dedication~Avec assez de gloire, tu choisis un dieu, ou le Chaos universel. C’est définitif.~Attends d’avoir essayé les unités de chacun. Après ce choix, les autres dieux ne donnent plus de gloire.'],
darkelves:[
 'Les esclaves~Slaves~Gagnés en bataille et par les ports. Tes bâtiments d’infrastructure en consomment pour rapporter bien plus.~Garde un stock moyen. Trop haut, il fait baisser le contrôle : dépense-le en diktat, en rite ou en construction immédiate.',
 'Les Arches noires~Black Arks~Des forteresses flottantes. Autour d’elles, tes armées recrutent, se soignent et reçoivent un bombardement.~Avance le long des côtes. Le rite de Mathlann rend une arche disponible.',
 'La loyauté~Dark Elf Loyalty~Un seigneur à 0 se rebelle et emmène son armée.~Donne-lui des objets et des unités, et garde ton chef de faction au rang le plus haut.'],
greenskins:[
 'La réputation et le Waaagh!~Call to Waaagh!~La jauge monte quand tu te bats et quand tu rases. Pleine, elle ajoute une seconde bande à chacune de tes armées.~Choisis une capitale que tu peux prendre à temps. La réussite donne un trophée qui dure jusqu’au Waaagh! suivant.',
 'La ferraille~Scrap~Ramassée après les batailles et les villes rasées. Elle améliore tes unités.~Améliore celles que tu garderas longtemps, et gardes-en : huit technologies en demandent aussi.',
 'Le plus fort commande~Tribal Confederation~Bats en bataille le chef d’une autre tribu : sa faction rejoint la tienne.~Attaque la tribu voisine tôt, quand son chef voyage avec une petite armée.',
 'La voie souterraine~The Underway~Passe sous les montagnes au lieu de les contourner.~Prépare-toi à être intercepté pendant le trajet.'],
kislev:[
 'La dévotion~Devotion~Elle remplace le contrôle. À 25, une province peut lancer une Invocation de la Mère Patrie.~Lance l’Invocation avant une guerre. Une dévotion trop basse peut déclencher une incursion du Chaos.',
 'La Cour et l’Orthodoxie~Court & Orthodoxy~Deux jauges de soutien, deux séries de faveurs permanentes.~Monte-les presque ensemble. Un trop grand écart entre les deux te donne des malus.',
 'Les atamans~Atamans~Un gouverneur pour deux provinces : revenu, dévotion, croissance.~Place-le dans une province à faible dévotion ou avec une ressource : il y gagne plus d’expérience.',
 'La Cour de glace~The Ice Court~Forme tes lanceuses de Glace pendant plusieurs tours pour choisir leurs traits.~Débloque une place par la recherche, puis lance la formation avant d’en avoir besoin.'],
norsca:[
 'Le butin~Spoils~Piller une ville rapporte tout de suite, puis une petite force ramène le reste chez toi.~Escorte cette force jusqu’à une de tes villes. Le butin paie les villes lointaines et de gros bâtiments.',
 'L’allégeance aux dieux~Allegiance to the Gods~Chaque autel dressé pour un dieu renforce ses bonus. Au maximum, il t’offre un champion.~Choisis un dieu et tiens-t’y : accepter son champion vexe les trois autres.',
 'L’Arcane monstrueux~Monstrous Arcanum~Des chasses aux monstres, une à la fois et limitées dans le temps.~Lance une chasse quand ton armée principale est libre et proche. Certains monstres vaincus deviennent recrutables.',
 'Le plus fort commande~Tribal Confederation~Tue en bataille le chef d’une autre tribu norse : elle rejoint la tienne.~Commence par ta voisine la plus faible.'],
nurgle:[
 'Les pestes~Plagues of Nurgle~Assemble trois symptômes contre des infections. Une peste aide tes armées et abîme celles des autres.~Infecte ta propre armée avant d’avancer : elle garde les bonus et contamine l’ennemi.',
 'Les bâtiments cycliques~Cyclical Buildings~Ils grandissent seuls, donnent des unités, puis repartent de zéro.~Regarde l’étape avant de recruter. En urgence, accélère le cycle contre des infections.',
 'Les Manifestations impies~Unholy Manifestations~Des pouvoirs débloqués par la corruption de Nurgle dans le monde.~Répands la corruption chez toi et chez tes voisins. Garde une Manifestation pour un siège.'],
ogres:[
 'La viande~Meat~Chaque armée en mange. Bien nourrie, elle charge plus fort et coûte moins cher.~Finis ton tour près d’une bataille ou en raid. Ne laisse jamais une armée à zéro.',
 'Les camps~Ogre Camps~Une ville mobile, sans entretien, qui se paie en viande. Elle recrute, nourrit et soigne autour d’elle.~Pose-la derrière ton front, puis déplace-la quand la guerre avance. Elle garde ses bâtiments.',
 'Les offrandes à la Grande Gueule~Offerings to the Great Maw~Dépense de la viande à chaque tour contre un bonus d’armée.~Active une offrande avant une série de batailles, coupe-la quand tu marches.',
 'Les grands noms et les primes~Big Names · Bounties~Un exploit donne un nom à ton personnage. Une prime paie pour frapper une cible.~Lis la liste des noms avant une bataille : un détail suffit parfois à en gagner un. Accepte la prime qui vise un ennemi actuel.'],
tomb:[
 'Le Jour de l’éveil~Day of Awakening~Recruter et entretenir tes unités est gratuit, mais leur nombre est plafonné par tes bâtiments militaires.~Construis un deuxième exemplaire du même bâtiment pour en avoir plus. Guerriers et lanciers squelettes n’ont pas de limite.',
 'Le Culte mortuaire~Mortuary Cult~Les jarres canopes paient des objets, des régiments de renom et des confédérations.~Garde des jarres pour les dynasties : la plupart de tes technologies utiles en demandent.',
 'Les dynasties~Dynasties~Chaque dynastie étudiée ajoute une armée, des héros et un grand roi à recruter.~Une armée de plus vaut plus qu’un petit bonus : prends la dynastie, puis remplis l’armée.',
 'Les Livres de Nagash~Books of Nagash~Neuf livres cachés dans des villes ou des armées errantes, chacun avec un fort bonus.~Ouvre leur panneau, repère le plus proche et mets-le sur ta route de conquête.'],
tzeentch:[
 'Les grimoires~Grimoires~Ils viennent des bibliothèques, des cultes et des victoires. Ils paient la recherche et les manipulations.~Construis une bibliothèque tôt, et garde une réserve pour une urgence diplomatique.',
 'Le Changement des Voies~Changing of the Ways~Révèle une faction, casse une alliance, impose la paix ou transfère une ville.~Sers-t’en pour séparer deux ennemis avant d’attaquer le premier.',
 'La téléportation~Teleport Stance~Ton armée saute sans pouvoir être interceptée et peut attaquer à l’arrivée.~Elle ne bouge plus ensuite ce tour-ci : vérifie qui peut t’atteindre. La technologie du même nom rend le saut gratuit.',
 'Les Manifestations impies~Unholy Manifestations~Des pouvoirs débloqués par la corruption de Tzeentch dans le monde.~Répands la corruption, puis garde une Manifestation pour un siège.'],
undead:[
 'La Terre des morts~Land of the Dead~Une nécropole dans une capitale change sa province et les provinces voisines.~Place tes nécropoles à deux provinces d’écart pour couvrir plus de terrain. Prends au moins la moitié des villes d’une province pour y lancer le Rituel de non-mort.',
 'L’énergie nécromantique~Necromantic Energy~Produite par la Terre des morts. Elle paie tes villes et tes armées.~Étends d’abord la zone, puis recrute. Une armée de plus sans énergie ne grandit pas.',
 'La Pyramide noire~The Black Pyramid~Elle remplace les technologies : tu y actives des sceaux pour tes troupes, tes personnages et Nagash.~Une nécropole apporte des sceaux renforcés. Active ceux de tes unités les plus nombreuses.',
 'Les Mortarques~Mortarchs~Neuf grands serviteurs à soumettre. Certains apportent toute leur faction.~Vise en premier celui dont les terres touchent les tiennes.'],
coast:[
 'L’infamie~Infamy~Elle monte avec les batailles, les villes et les criques. Au sommet t’attendent les couplets du Chant marin perdu.~Prépare ton armée avant de doubler un rival : il viendra te défier.',
 'Les criques de pirates~Pirate Coves~Une base cachée dans le port d’un autre. Elle rapporte sans que tu tiennes la ville.~Bats-toi dans un port riche, installe ta crique et repars. Le propriétaire n’en souffre pas.',
 'La construction navale~Shipbuilding~Le navire de ton chef est une ville qui voyage : recrutement, canons, bonus.~Développe d’abord ce qui recrute, puis ce qui renforce tes tireurs.',
 'La loyauté et les trésors~Loyalty · Treasure Maps~La loyauté de tes amiraux baisse avec le temps. Les cartes cachent de l’or à terre.~Lis le trait de l’amiral : il dit comment lui plaire. Cherche un trésor quand il est sur ta route.'],
warriors:[
 'Les bandes de guerre~Warbands~Tu lèves des troupes simples sur place, puis tu les transformes en unités plus fortes.~Garde tes vétérans en vie : c’est leur expérience qui permet l’amélioration.',
 'Les âmes et les Dons du Chaos~Souls · Gifts of Chaos~Les âmes viennent des batailles et des villes rasées. Elles paient des bonus de faction.~Un Don coûte aussi des âmes à chaque tour. N’en active pas plus que tu ne peux entretenir.',
 'Les forteresses sombres~Dark Fortresses~Tes seules vraies villes. En Norsca, prendre la capitale d’une tribu en fait ta vassale.~Prends d’abord les capitales norses : elles donnent une ville et un allié.',
 'L’autorité sombre et la Voie de la gloire~Dark Authority · Path to Glory~Un seigneur marqué renforce les unités du même dieu. Assez d’âmes, et il devient prince démon.~Une armée, un dieu. Mélanger les marques fait payer plus cher.'],
wood:[
 'Les forêts magiques~Magical Forests~Une forêt en bonne santé permet un Rituel de renaissance, avec une récompense durable.~Autour de la forêt, rase, occupe ou allie-toi. Tu n’as pas besoin de garder chaque ville.',
 'Les racines du monde~Worldroots · Deeproots~Les racines franchissent les obstacles proches. Les racines profondes relient toutes les forêts du monde.~Garde les racines profondes pour une urgence : il faut attendre longtemps avant le trajet suivant.',
 'L’ambre~Amber~Chaque Rituel de renaissance en donne. Il paie dix technologies.~Dépense-le pour toute l’armée avant un bonus qui ne touche qu’une unité.',
 'Le conseil~Offices~Des postes à confier à tes seigneurs expérimentés.~Remplis un poste dès qu’un seigneur a le rang : une place vide ne rapporte rien.']
};
const LORD_MECHANICS={
thorek:['Le Coffre des artéfacts~Artefact Vault~Huit artéfacts légendaires, chacun en deux morceaux. Reforgés, ils donnent de grands bonus.~Un morceau se gagne en prenant sa ville, ou par une alliance militaire avec son propriétaire. L’alliance évite souvent une guerre.'],
belegar:['Karak aux Huit Pics~Karak Eight Peaks~Ta vraie capitale : ses bâtiments uniques et ta victoire en dépendent. Tes héros ancêtres t’accompagnent.~Ne pars pas trop faible : renforce ton armée en route, puis prends la ville avant de t’étendre.'],
malakai:['Les aventures de Malakai~Malakai’s Adventures~Des missions améliorent pour toujours une machine de guerre, puis mènent à une bataille légendaire.~Commence par l’aventure de la machine que tu joues le plus. Elle devient aussi recrutable en mercenaire.','L’Esprit de Grungni~The Spirit of Grungni~Un dirigeable suit ton armée : bâtiments embarqués et frappe en bataille.~Développe d’abord ce qui renforce l’appel en bataille : tu t’en sers à chaque combat.'],
thorgrim:['Le Haut Roi~High King~Tous tes édits de province sont plus forts, et tu as plus de décrets royaux.~Prends des provinces entières : un édit demande de tenir toute la province.'],
franz:['Les machinations électorales~Electoral Machinations~Le prestige paie des décrets de l’Empereur et des pourparlers entre factions.~Garde du prestige pour confédérer ou secourir un électeur : ces décrets ne touchent pas à sa fidélité.'],
gelt:['Les Collèges de magie~Colleges of Magic~Les essais arcaniques paient des sorciers, des sorts puissants et des objets.~Mets plusieurs sorciers dans l’armée de Gelt : chaque bataille avec eux rapporte plus d’essais.'],
volkmar:['Les Livres de Nagash~Books of Nagash~Chaque livre pris au monde augmente le zèle de Volkmar et donne une récompense.~Repère le plus proche dans le panneau en haut de l’écran. Sécurise la route avant d’y aller.'],
wulfhart:['Le mandat de l’Empereur~Emperor’s Mandate~Ton prestige à la cour décide de la qualité des renforts envoyés du Vieux Monde.~Étends-toi, améliore tes ports et ne perds pas de ville : une perte fait reculer la jauge.','L’hostilité~Hostility~Tes attaques énervent la Lustrie. Plus elle monte, plus les renforts viennent vite, mais plus tu es visé.~Monte-la quand ton armée est entière. Défends-toi et attends pour la faire redescendre.'],
elspeth:['L’École impériale d’artillerie~Imperial Gunnery School~Les dégâts de tes armes à poudre rapportent des schémas, qui améliorent ces armes.~Améliore d’abord la pièce la plus nombreuse de ton armée. Le niveau II ouvre l’armurerie améthyste.','Les Jardins de Morr~Gardens of Morr~Des tours noires dans des villes impériales. Ton armée voyage de l’une à l’autre.~Place-en une près de chaque front : ton armée y arrive d’un coup, contre un coût et un délai.'],
todbringer:['Le Grand Temple d’Ulric~Great Temple of Ulric~La ferveur gagnée en bataille construit six sanctuaires.~Attaque les cibles qui portent un chiffre au-dessus d’elles : elles seules donnent de la ferveur.'],
tyrion:['Champion d’Ulthuan~Champion of Ulthuan~Tes victoires rapportent plus d’influence, à dépenser en actions militaires.~Garde de l’influence pour une urgence : ces actions aident une armée ou une ville tout de suite.'],
teclis:['Les secrets de la Tour blanche~Secrets of the White Tower~Les batailles avec des mages rapportent des parchemins : mages, sorts cataclysmiques, bonus.~Emmène un deuxième mage dans l’armée de Teclis. Achète d’abord les effets permanents.'],
alarielle:['Défenseure d’Ulthuan~Defender of Ulthuan~Si une ville d’Ulthuan tombe, tu es pénalisée. Si toute l’île est elfique, tu es récompensée.~Secours les portes et l’anneau intérieur en priorité : leur perte coûte le plus cher.','La puissance de la nature~Power of Nature~Là où Alarielle commence son tour, la province gagne en contrôle et perd sa corruption.~Fais-la passer par une province troublée avant d’y laisser un bâtiment de contrôle.'],
alith:['Marqués pour la mort~Marked for Death~Trois seigneurs à tuer avant une date. C’est ta principale source d’influence.~Choisis la cible déjà en guerre avec toi, et tends une embuscade.'],
eltharion:['Athel Tamarha~Athel Tamarha~Capture des seigneurs, interroge-les et gagne des provisions pour réparer la forteresse.~Vise le seigneur ennemi avec la Cage du Gardien en bataille. Restaure d’abord l’entraînement des Marchebrumes.'],
imrik:['Les dragons sauvages~Dragon Taming~Des dragons apparaissent sur la carte. Tribut contre un bonus, ou combat pour les gagner.~Combats les dragons nommés avec une armée pleine : vaincus, ils se recrutent.'],
aislinn:['La domination asur~Asur Domination~Donne des villes à d’autres Hauts Elfes : tu y gagnes un avant-poste et du dévouement.~Offre la ville que tu ne peux pas défendre, garde celle qui peut devenir une colonie.','Les navires-dragons~Dragonships~Des armées-forteresses qui recrutent sur mer et sur terre.~Paie leurs bâtiments avec les provisions venues de tes colonies. Garde ta Patrouille maritime à côté.'],
miao:['La gardienne du Bastion~The Great Bastion~Tu pars à côté des trois portes. Leur chute ouvre Cathay au Chaos.~Tourne la boussole vers le Grand Bastion quand la menace monte : elle baisse de 2 % par tour.'],
yuan:['Les quatre directions secrètes~Empowering the Compass~Quatre relais astromantiques, bâtis loin de Cathay, ouvrent quatre nouvelles directions.~Laisse une armée au relais : des Hommes-lézards l’attaquent plusieurs tours avant que la direction s’ouvre.','Les affaires d’État~Matters of State~Des jetons d’acier et de pierre paient des actions sur la carte. Utilisé, un jeton passe dans l’autre camp.~Alterne les deux types d’action, et gagne des batailles : tes jetons reviennent plus vite.'],
bhashiva:['La Cour du Tigre~The Tiger Court~Chaque relique trouvée renforce un des trois piliers.~Mets tes premières reliques dans un seul pilier : au niveau 3, il débloque un serment.','La faveur de fer~Armies of Shang-Yang~Zhao Ming te récompense pour les cibles qu’il désigne et les caravanes livrées.~Un seul objectif à la fois : prends celui qui est sur ta route.'],
ikit:['L’Atelier interdit~The Forbidden Workshop~Le combustible et la nourriture achètent des améliorations définitives, et des roquettes funestes.~Améliore d’abord l’équipe d’armes la plus nombreuse. Une barre complète donne un régiment de renom.'],
skrolk:['Les pestes de Pestilens~Rite of Pestilence~Tes pestes aident tes villes et tes armées, et affaiblissent les autres.~Lance le rite quand tu vas entrer en territoire ennemi, pas en te repliant.'],
snikch:['Les affaires de l’ombre~Shadowy Dealings~Des manigances payent des actions qui réussissent toujours : saboter, voler, tuer.~Une grande action éloigne le personnage plusieurs tours. N’envoie pas le seul seigneur qui défend ta ville.'],
throt:['Le laboratoire de chair~Flesh Laboratory~La cuve produit des monstres. Le mutagène améliore chaque unité.~Trop d’améliorations rendent l’unité instable. Garde-en une ou deux sur tes unités durables, plus sur les sacrifiables.'],
thanquol:['Les plans magistraux~Masterplans~Tes sous-fifres volent, conquièrent ou creusent pour toi contre de la malepierre.~Lance un plan qui ouvre la voie à ton armée du moment, et protège tes mines de malepierre.'],
gorrok:['Kroak dès le départ~Lord Kroak~Tu commences avec le héros que les autres Hommes-lézards doivent débloquer.~Envoie-le démolir le bâtiment principal d’une ville juste avant ton siège.'],
tehenhauin:['Les sacrifices à Sotek~Sacrifices to Sotek~Les prisonniers deviennent des offrandes, contre des unités et des bonus.~Choisis « marquer pour le sacrifice » après la bataille. La prophétie ouvre les paliers suivants.'],
nakai:['Les temples des Anciens~Temples of the Old Ones~Tes conquêtes passent à un vassal. En échange, un Ancien te donne de la faveur.~Suis un seul Ancien au début : ses paliers arrivent plus vite. La faveur paie aussi des technologies.','Le nexus de la jungle~Jungle Nexus~Ce que la horde de Nakai débloque devient recrutable par toutes tes hordes.~Mets les bâtiments militaires chez Nakai, la croissance et le soutien chez les autres.'],
oxyotl:['Les visions des Anciens~Visions of the Old Ones~Des missions contre le Chaos partout dans le monde, où tu te téléportes.~Prends la mission la plus facile d’abord : les gemmes ouvrent des sanctuaires qui te servent de relais.'],
tiktaqto:['Le rite de Tzunki~Rite of Tzunki~Tous tes personnages vont plus loin. Tes chefs skinks arrivent avec leur Terradon.~Lance le rite au début d’une offensive, quand plusieurs armées doivent bouger.'],
mannfred:['Les Livres de Nagash~Books of Nagash~Chaque livre donne un grand pouvoir. Le musée du château Drakenhof les amplifie.~Prends Drakenhof, puis le livre le plus proche de ta frontière.'],
vlad:['Le couple von Carstein~Vlad & Isabella~Ensemble dans la même armée, Vlad et Isabella sont bien plus forts.~Garde-les côte à côte. À Drakenhof, la vieille salle de cour donne tôt des héros vampires.'],
isabella:['Le couple von Carstein~Vlad & Isabella~Ensemble dans la même armée, Isabella et Vlad sont bien plus forts.~Garde-les côte à côte. À Drakenhof, la vieille salle de cour donne tôt des héros vampires.'],
neferata:['La toile du pouvoir~Web of Power~Tes suivantes cachent des cercles dans les villes étrangères. Ils produisent de la manipulation.~Installe un cercle chez un voisin riche avant de lui faire la guerre. La manipulation vole, déplace des armées et retourne la diplomatie.'],
nkari:['L’influence séductrice~Seductive Influence~Humains, Elfes et Hommes-bêtes cèdent peu à peu, jusqu’à devenir tes vassaux.~Commence par un voisin humain ou elfe. Un seigneur séduit peut aussi rejoindre ta faction.'],
dechala:['Les esclaves et les palais~Thralls · Pleasure Palaces~Les camps fournissent des esclaves. Les palais les changent en décadence.~Une région vidée ne produit presque plus : change de camp avant la fin.','Les tributs de la Tourmenteuse~Tormentor’s Tributes~La décadence achète des capacités de bataille, des objets et des améliorations.~Achète d’abord une amélioration durable, puis des marques à usage limité.'],
masque:['La Danse éternelle~The Eternal Dance~Chaque seigneur suit une danse. Le tempo gagné au combat ouvre quatre paliers de bonus.~Va au bout d’une danse avant d’en changer : changer fait perdre du tempo.'],
skulltaker:['La Cape de crânes~Cloak of Skulls~Chaque seigneur vaincu donne de l’essence, qui renforce l’un des dix crânes de la cape.~Lis le chiffre au-dessus des seigneurs ennemis : attaque le plus haut que tu peux battre.'],
arbaal:['Les défis de Khorne~Challenges of Khorne~Tu te téléportes vers des batailles choisies par Khorne. La faveur gagnée paie des bienfaits.~Un bienfait coûte de la faveur à chaque tour : coupe-le hors combat. Et ne perds pas.'],
taurox:['Le carnage~Rampage~Chaque victoire rapide remplit une barre de récompenses, tant que l’élan ne tombe pas à zéro.~Repère trois cibles proches avant la première bataille. Au premier palier, l’élan rend du déplacement.'],
repanse:['Les réserves d’eau~Water Supplies~Une armée qui passe par une ville ne souffre pas du désert pendant quelques tours.~Fais étape dans une de tes villes avant chaque traversée.'],
morathi:['Les murmures de Slaanesh~Slaanesh Corruption~Chez toi, la corruption de Slaanesh aide la population d’esclaves.~Répands-la dans tes provinces au lieu de la combattre.'],
hellebron:['La Nuit de la mort~Death Night~Des esclaves sacrifiés remplissent une barre de bonus. Vide, elle donne des malus.~Relance-la avant le dernier palier. Tenir le sanctuaire de Khaine empêche la barre de tomber trop bas.'],
malus:['La possession~Possession~Le démon Tz’arkan prend peu à peu Malus. Chaque niveau a des bonus et des malus.~L’élixir coûte de plus en plus cher : bois-le quand tes villes grondent, laisse monter avant une grande bataille.'],
lokhir:['Le maître des arches~Blessed Dread~Chaque grand port pris permet une Arche noire de plus.~Vise les grands ports avant l’intérieur des terres. Les armées près d’une arche profitent de ses bâtiments.'],
rakarth:['Les enclos à monstres~Monster Pens~Des bêtes capturées, recrutables tout de suite par toutes tes armées.~Raide dans le climat où vit la bête que tu cherches. Un seigneur de haut niveau trouve mieux.'],
skarsnik:['Karak aux Huit Pics~Karak Eight Peaks~Cette ville débloque les Orques et des bâtiments uniques.~Joue tes Gobelins et tes embuscades jusque-là. Ne construis pas de bâtiment orque trop tôt.'],
grom:['Le chaudron de Grom~Grom’s Cauldron~Des ingrédients trouvés partout font des recettes : quelques tours de bonus contre de la ferraille.~Cuisine avant une campagne, pas après. Achète au marchand l’ingrédient qui te manque.'],
gorbad:['Da Plan~Da Plan~Des tactiques à équiper si l’armée a les bonnes unités.~Regarde les tactiques avant de recruter : une seule unité peut en ouvrir une. Les places viennent avec le rang.'],
ostankya:['La Hutte de la sorcière~Witch’s Hut~Des babioles prises à l’ennemi font des bénédictions et des malédictions, à poser avant la bataille.~Garde une malédiction pour l’unité ennemie la plus dangereuse.','Les six maléfices~Hexes~L’essence spirituelle les révèle un à un. Le dernier fait gagner la campagne.~Dépense ton essence régulièrement : c’est l’usage qui révèle le suivant. Certaines technologies les renforcent.'],
wulfrik:['Le Seafang~Seafang~Depuis la mer, Wulfrik apparaît devant n’importe quel port que tu vois.~Plus il emmène d’unités, plus il attend avant de repartir. Laisse une défense chez toi.'],
throgg:['Le Roi des Trolls~Troll King~Tes Trolls produisent du Trollkind, qui construit ton royaume.~Garde des Trolls dans chaque armée. L’appel de la horde sert avant une grande bataille.'],
sayl:['Le Rituel sombre~The Dark Ritual~Chaque autel le fait avancer et ouvre de plus fortes manipulations.~Prépare une défense à chaque étape : Empire, Hauts Elfes et Hommes-lézards viendront t’arrêter.','Les manipulations~Manipulations~Tu tords le sort d’une armée ou d’une ville, mais les dieux te remarquent.~Espace-les : l’attention des dieux redescend quand tu en fais moins.'],
tamurkhan:['Les chefs du Chaos~Tamurkhan’s Chieftains~Chaque chef apporte des unités d’une autre race et des capacités.~Fais progresser d’abord celui dont les unités manquent à ton armée. La domination les achète.'],
epidemius:['Le registre des pestes~Tally of Pestilence~Plus d’armées et de villes sont malades en même temps, plus tes bonus montent.~Prends des symptômes qui durent et se propagent. Quand une peste s’éteint, le compteur baisse.'],
greasus:['Les exigences du Tyran~Tyrant’s Demands~Ton or achète huit actions sur la carte.~Tu es riche, sers-t’en : une action au bon moment évite souvent une bataille.'],
skrag:['La Voie du boucher~Path of the Butcher~Plus tes armées ont d’offrandes actives, plus Skrag et tes sorts sont forts.~Garde une offrande par armée. Le compteur baisse dès qu’une s’arrête.'],
golgfag:['Les contrats de mercenaire~Mercenary Contracts~Un client te paie pour frapper son ennemi. Tu peux te téléporter chez lui une fois.~Atteins la satisfaction demandée, puis choisis : prolonger pour l’or, ou faire la paix et changer de client.'],
arkhan:['Le premier livre~Books of Nagash~Tu commences avec un Livre de Nagash.~Tes voisins convoitent les autres. Prends le suivant sur ta route plutôt que de traverser la carte.'],
kairos:['Les fragments de sorcellerie~Fragments of Sorcery~Tu composes toi-même la liste de sorts de Kairos, entre deux batailles.~Change-la à chaque ennemi : zone contre l’infanterie, sort ciblé contre un monstre.'],
changeling:['Les stratagèmes~Schemes~Tu ne conquiers pas : tu sèmes le désordre, région du monde par région du monde.~Réussis au moins la moitié des petits stratagèmes d’une région pour ouvrir le grand.','Les cultes~Trickster Cults~Tes bâtiments vivent en cachette dans les villes des autres.~Place un culte là où ton prochain stratagème aura lieu.'],
archaon:['Unir le Chaos~Subjugation~Les autres grands seigneurs du Chaos peuvent devenir tes vassaux.~Bats le plus proche en premier : il protégera ton flanc pendant que tu pars au sud.'],
valkia:['La saignée~Bloodletting~Des batailles à la suite donnent des bonus de plus en plus forts.~Prépare la bataille suivante avant de finir celle-ci.'],
festus:['Les pestes~Plagues of Nurgle~Assemble des symptômes contre des infections, comme les armées de Nurgle.~Infecte ton armée avant d’avancer : elle garde les bonus et contamine l’ennemi.'],
azazel:['La séduction~Seduction~Avant la bataille, retourne une unité ennemie. Sur la carte, séduis des factions entières.~Vise l’unité qui bloque ton plan, et un voisin humain ou elfe pour en faire un vassal.'],
sigvald:['Les faveurs de Slaanesh~Seduction~Le Prince Noir aide Sigvald : séduction d’unités et troupes offertes.~Avant chaque bataille, regarde quelle unité ennemie tu peux retourner.'],
vilitch:['Le Changement des Voies~Changing of the Ways~Manipule les factions contre des âmes, et téléporte ton armée.~Après un saut, l’armée ne bouge plus : vérifie qui peut l’atteindre.'],
glottkin:['Les Jardins de Corruption~Gardens of Corruption~Plantés dans des villes dévastées, ils donnent des démons, des pestes et des bonus de faction.~Leur nombre est limité : place-les sur tes routes de renfort, pas au bout du monde.','Les Dons de Nurgle~Gifts of Nurgle~Tes exploits rapportent des bénédictions pour tes seigneurs et tes jardins.~Donne la première à ton armée principale. Les Rituels de pourriture renforcent celui qui en a déjà une.'],
belakor:['Les dieux au service de Be’lakor~Gifts of Chaos~Tu utilises les quatre dieux à la fois, avec des démons exaltés de chacun.~Garde une armée par dieu : l’autorité sombre récompense les armées cohérentes.'],
drycha:['Les esprits sauvages~Wild Spirits & Beasts~Tu appelles esprits et bêtes sur place, prêts à combattre.~Donne un aspect à chaque esprit selon son rôle. Tu peux le changer après une bataille, contre paiement.'],
sisters:['La Forge de Daith~Forge of Daith~Une victoire donne une faveur, une par tour et trois au maximum. Elle paie un équipement.~Améliore pour toujours une pièce que tu utilises à chaque bataille. Reforge seulement avant un grand combat.']
};
/* Common cards that do not apply, or that the files do not confirm, for these campaigns. */
const MECHANICS_SKIP={dechala:['Les adeptes','Les armées de disciples'],nakai:['Le réseau géomantique'],gorrok:['Seigneur Kroak'],sayl:['L’allégeance aux dieux'],changeling:['La téléportation'],miao:['Le Grand Bastion'],ostankya:['La Cour et l’Orthodoxie','La Cour de glace'],aislinn:['Les patronages']};
const MECHANICS_OWN_RULES=new Set(['dechala','nakai','sayl','changeling','ostankya','aislinn','wulfhart','glottkin']);

/* At-a-glance boards, shown inside the card named in `on`. Row: label, note, effect, tone (good, mid, bad), English names. */
const FACTION_BOARDS={
dwarfs:[
 {on:'La forge',title:'Quoi forger, selon ton or des serments',note:'Un objet par emplacement : arme, armure, talisman, objet enchanté.',rows:[
  ['30','Premiers tours','Pioche du mineur : dégâts perforants +32. Gantelets du vétéran : armure +20, défense +3. Anneau du Tueur : résistance totale +5 %.','','Miner’s Pickaxe · Veteran’s Gauntlets · Slayer’s Ring'],
  ['90','Seigneur en ligne','Armure de Barbe-de-fer : armure +40. Hache de Barbe-de-fer : puissance +16 %, défense +8. Tonnelet de la vieille garde : aura de commandement +10.','','Ironbeard’s Armour · Ironbeard’s Axe · Old Guard’s Keg'],
  ['200','Tireur ou perceur','Arbalète du ranger : tirs +50, portée +10 %. Pioche du prospecteur : dégâts perforants +80. Lanterne du mineur : perforants +50, avant-garde.','','Ranger’s Crossbow · Prospector’s Pickaxe · Miner’s Lantern'],
  ['300 · 500','Runes','Rune de chance : résistance totale +10 %. Rune maîtresse de gromril (500) : armure +50, résistance physique +10 %.','','Rune of Luck · Master Rune of Gromril'],
  ['500 · 1 000','Fin de partie','Ceinture du gardien : indémoralisable, armure +20. Armure d’Alaric (1 000) : armure +35, résistance totale +20 %.','good','Gatekeeper’s Belt · Alaric’s Armour']]},
 {on:'Le Livre des rancunes',title:'Le Livre des rancunes, tous les 15 tours',note:'Part de l’objectif atteinte à la fin du cycle.',rows:[
  ['0–24 %','Elgi','Croissance −15, contrôle −2.','bad'],['25–49 %','Skruff','Arbalétriers et Tueurs rancuniers à louer.','mid'],['50–74 %','Tromm','Croissance +10, contrôle +1. Longues-barbes et catapultes des rancunes à louer.','mid'],['75–99 %','Gorm','Croissance +25, contrôle +3. Dracs de fer et Marteliers à louer.','good'],['100 %','Gnollengrom','Croissance +50, contrôle +5. Une armée temporaire offerte.','good']]}],
cathay:[
 {compass:true,on:'La boussole Wu Xing',title:'Vers où tourner la boussole ?',note:'Le second bonus grandit avec la réserve.',rows:[
  ['Grand Bastion','Tu te défends ou tu recrutes','Recrutement −10 % chez toi, menace −2 % par tour. Réserve pleine : renouvellement des pertes +10 %, garnisons mieux ravitaillées.',''],
  ['Lac céleste','Tu es tranquille et tu veux de l’or','Revenu +15 %, Vents de magie plus souvent forts. Réserve pleine : contrôle +4.','good'],
  ['Désert de malepierre','Tes caravanes partent','Cargaison +20 % et vendue 20 % plus cher. Corruption −8.',''],
  ['Courroux de l’Empereur','Le Chaos est chez toi','Réserve pleine : corruption −6, et une frappe d’attrition sur les armées au-delà du Bastion. Elle vide la réserve.','']]},
 {on:'L’harmonie',title:'Yin, Yang ou équilibre ?',note:'Par province, selon tes bâtiments.',rows:[
  ['Équilibre','Presque partout','Revenu +15 %, entretien −25 %, déplacement +20 %.','good'],
  ['Yin','Province qui grandit','Croissance +10 à +30, contrôle +1 à +3, bâtiments moins chers. Mais recrues plus chères et moins bonnes.','mid'],
  ['Yang','Province qui recrute','Recrutement −10 à −30 %, recrues +1 à +3 rangs. Mais croissance et contrôle en baisse.','mid']]}],
empire:[{on:'Autorité impériale',title:'Ce que change l’autorité impériale',rows:[['0–25','L’Empire s’écroule','Revenu −10 %, croissance −20, contrôle −4.','bad'],['26–50','En déclin','Croissance −10, contrôle −2.','bad'],['51–75','Stable','Croissance +5, contrôle +1.','mid'],['76–99','Prospère','Croissance +10, contrôle +2, troupes d’État plus vite prêtes.','good'],['100','Héritiers de Sigmar','Revenu +10 %, croissance +20, contrôle +3.','good']]}],
skaven:[{on:'La nourriture',title:'Ta jauge de nourriture',rows:[['0–20 %','Famine','Commandement −10, croissance −20, bâtiments +30 % plus chers, butin −25 %.','bad'],['21–40 %','Manque','Commandement −5, croissance −5, bâtiments +20 %.','bad'],['41–60 %','Normal','Croissance +3, bâtiments +10 %.','mid'],['61–80 %','Surplus','Commandement +5 chez toi, croissance +10, contrôle +1.','good'],['81–100 %','Abondance','Commandement +10 chez toi, croissance +20, contrôle +2.','good']]}],
bretonnia:[{on:'La chevalerie',title:'Les paliers de chevalerie',rows:[['0','Noble','Commandement +2.','mid'],['2 000','Honorable','Chevalier vert disponible. Commandement +4, chevaliers +1 rang.','mid'],['4 000','Chevaleresque','Seigneurs avec le Vœu du chevalier. Commandement +6, chevaliers +2 rangs.','good'],['6 000','Vertueux','Commandement +8, chevaliers et seigneurs +3 rangs.','good'],['8 000','Exemplaire','Seigneurs avec le Vœu de la quête. Commandement +10, chevaliers +4 rangs.','good']]}],
darkelves:[{on:'Les esclaves',title:'Combien d’esclaves garder ?',note:'Total de la faction.',rows:[['0–800','Peu','Contrôle +3, mais tes bâtiments tournent au ralenti s’ils manquent.','mid'],['801–2 000','Stable','Contrôle +1.','good'],['2 001–5 000','Beaucoup','Contrôle −1.','mid'],['5 001–10 000','Trop','Contrôle −3 : lance un diktat ou un rite.','bad'],['10 000 et +','Ingérable','Contrôle −5.','bad']]}],
greenskins:[{on:'La réputation et le Waaagh!',title:'Les paliers de réputation',rows:[['0–25','Tout en bas','Croissance −50, contrôle −5, recrutement +50 % plus cher.','bad'],['26–50','À la traîne','Croissance +2, contrôle +1, commandement +2.','mid'],['51–75','Costaud','Croissance +10, contrôle +2, commandement +5.','good'],['76–100','Waaagh!','Croissance +30, contrôle +5, commandement +10, recrutement −10 %.','good']]}],
ogres:[{on:'La viande',title:'La faim de ton armée',rows:[['Vide','Affamée','Renouvellement des pertes −15 %, entretien +10 %, commandement −5.','bad'],['Basse','Le ventre creux','Bonus de charge +3, vitesse +3 %.','mid'],['Haute','Vorace','Bonus de charge +6, entretien −5 %, vitesse +6 %. Mange 10 % de plus.','good'],['Pleine','Gloutonne','Bonus de charge +10, entretien −10 %, vitesse +10 %. Mange 25 % de plus.','good']]}],
beastmen:[{on:'Les marques de ruine',title:'Combien d’armées, selon ta ruine ?',note:'Niveau de ruine atteint avec les marques.',rows:[['Niveau 2','','+1 armée','mid'],['Niveau 3','','+2 armées','mid'],['Niveau 4','','+3 armées','good'],['Niveau 6','','+4 armées','good'],['Niveau 8','','La bataille finale s’ouvre.','good']]}]
};
const YUAN_BOARD={on:'Les quatre directions secrètes',title:'Les quatre directions de Yuan Bo',note:'À débloquer avec un relais astromantique.',rows:[
 ['Bassin de Nongchang','Tu développes','Bâtiments −15 % et −1 tour. Réserve pleine : croissance +30.','good'],
 ['Fleuve du Dragon','Tu pars loin','Attrition −75 %, personnages immortels.',''],
 ['Terres désolées','Tu recrutes','Expérience des unités +33 %, des personnages +50 %. Réserve pleine : recrues +6 rangs.','good'],
 ['Ashshair','Tu joues la magie','Vents de magie +5 par tour, et leur manipulation.','']]};
const SKRAG_BOARD={on:'La Voie du boucher',title:'La Voie du boucher',note:'Selon le nombre d’offrandes actives.',rows:[['Palier 1','Suivant','Sorts −5 %, viande +10 %.','mid'],['Palier 2','Nourricier','Sorts −10 %, viande +20 %.','mid'],['Palier 3','Fils de la Gueule','Sorts −15 %, viande +30 %.','good'],['Palier 4','Prophète de la Gueule','Sorts −25 %, viande +50 %.','good']]};

const FACTION_ASK={
changeling:['Quel stratagème viser en premier ?','Celui qui complète la région où tu es déjà. La moitié des petits stratagèmes suffit pour ouvrir le grand : finis une région avant d’en commencer une autre.'],
nakai:['Suivre un seul Ancien, ou plusieurs ?','Un seul au début : ses bonus dépendent du nombre de temples à son nom. Change quand son prochain palier ne sert plus ta horde.'],
ostankya:['Garder ton essence spirituelle, ou la dépenser ?','La dépenser : c’est l’usage qui révèle les maléfices suivants. Garde juste de quoi préparer une malédiction avant une grande bataille.'],
dwarfs:['Forger un grand objet, ou payer une technologie ?','Les deux puisent dans le même or des serments : vingt technologies en coûtent 250, 500 ou 1 000. Un objet aide un seul personnage, une technologie aide toute la faction. Paie d’abord celle qui débloque ta route, puis forge.'],
empire:['Conquérir un Comte électeur, ou le garder fidèle ?','Fidèle, il te donne du prestige et tient sa frontière. Conquis, il ne donne plus de prestige, mais tu gagnes sa capitale et ses troupes d’État. Prends celui qui te bloque, garde les autres.'],
elves:['Où dépenser ton influence en premier ?','Là où elle t’économise des tours : une guerre évitée vaut mieux qu’un petit bonus. Ensuite, un patronage qui dure. Les intrigues répétées coûtent de plus en plus cher.'],
cathay:['Changer de direction souvent, est-ce une bonne idée ?','Non. La direction choisie gagne 2 de réserve par tour, les autres en perdent. Un changement bloque aussi la boussole. Garde ton choix une dizaine de tours : c’est le temps de remplir la réserve.'],
skaven:['Prendre la ville, ou t’installer dessous ?','Prends-la si elle te nourrit ou ferme ta frontière. Chaque ville prise mange aussi de la nourriture : quand ta jauge est basse, une cité cachée affaiblit l’ennemi sans agrandir ton front.'],
lizards:['Un bâtiment géomantique dans une province isolée ?','Rarement. Sans voisin relié au même niveau, le nœud ne donne pas toute sa puissance. Relie d’abord deux capitales proches.'],
vampires:['Où refaire ton armée après une grande bataille ?','Souvent sur place : la bataille laisse des cadavres et parfois un marqueur qui relève de meilleures unités. Rentrer te coûte des tours, et l’ennemi se soigne pendant ce temps.'],
slaanesh:['Quelle unité séduire ?','Pas la plus chère : celle dont l’absence change le combat. Sans ses lances, l’ennemi ne tient plus ta cavalerie.'],
khorne:['Raser ou occuper ?','Rase si une autre cible est à un ou deux tours : l’ost de sang ouvre la route. Occupe si la ville protège ton arrière ou te permet de recruter.'],
beastmen:['Quand lancer le Rituel de Ruine ?','Quand les grosses villes autour de la pierre sont rasées. Le rituel donne des marques selon la dévastation déjà gagnée : trop tôt, il rapporte peu.'],
bretonnia:['Combien de paysans garder ?','Assez pour tenir la ligne pendant que tes chevaliers contournent. Dès que le compteur dépasse la limite, tes fermes rapportent moins : renvoie les plus abîmés.'],
chorfs:['Pourquoi tes armements n’augmentent-ils plus ?','Remonte la chaîne : armements, matières premières, main-d’œuvre. Le premier maillon à sec est le bon à réparer. Une usine de plus aggrave le manque.'],
daemons:['Quel dieu servir en premier ?','Celui dont les unités comblent ton plus gros manque : ligne solide avec Nurgle ou Khorne, tir avec Tzeentch, vitesse avec Slaanesh.'],
darkelves:['Dépenser tes esclaves, ou les garder ?','Garde de quoi nourrir tes bâtiments, dépense le reste. Au-delà de 2 000, ils commencent à coûter du contrôle.'],
greenskins:['Quand appeler le Waaagh! ?','Quand la cible est à portée et que tes armées sont entières. Les bandes en plus ne restent qu’un temps, et une cible trop loin les gâche.'],
kislev:['Cour de glace ou Orthodoxie ?','Les deux, presque ensemble : l’écart entre elles est puni. Regarde la limite dans l’infobulle, puis avance celle dont la prochaine faveur t’aide maintenant.'],
norsca:['Piller, occuper ou dresser un autel ?','Pille quand tu as besoin de butin et que ton armée repart. Dresse un autel si tu peux défendre la région. Occupe surtout en Norsca, où tu t’installes bien.'],
nurgle:['Infecter tes troupes ou celles de l’ennemi ?','Souvent les tiennes : elles gagnent les bonus et transmettent la peste au contact. Vise l’ennemi quand tu veux l’affaiblir sans l’approcher.'],
ogres:['Nourrir l’armée ou construire le camp ?','L’armée d’abord si une bataille arrive : pleine, elle charge plus fort et coûte moins cher. Le camp ensuite, avec le surplus.'],
tomb:['Une armée de plus, est-ce toujours utile ?','Seulement si tu peux la remplir. Tes unités fortes sont plafonnées pour toute la faction : une armée de squelettes tient une ville, mais gagne peu de batailles.'],
tzeentch:['Où attaquer après une téléportation ?','Là où une seule armée peut te répondre. Après le saut, tu ne bouges plus de ce tour : si la bataille tourne mal, tu restes sur place.'],
undead:['Une nécropole de plus, ou une ville secondaire ?','La nécropole agrandit la Terre des morts. Les villes secondaires donnent des troupes précises. Prends la nécropole quand l’énergie te manque, la ville quand il te manque un type d’unité.'],
coast:['Prendre le port, ou y poser une crique ?','Prends-le s’il ferme ta frontière. Pose une crique s’il est loin : elle rapporte sans garnison à défendre.'],
warriors:['Une armée avec les marques des quatre dieux ?','C’est tentant, mais l’autorité sombre récompense la cohérence. Peu d’autorité pour un dieu, et ses unités coûtent plus cher à recruter et à entretenir.'],
wood:['Faut-il occuper toutes les villes autour de la forêt ?','Non. Raser ou s’allier compte aussi pour la santé de la forêt. Garde tes armées mobiles.']
};
function mechanicCards(l){
 const skip=MECHANICS_SKIP[l.id]||[];
 return {own:(LORD_MECHANICS[l.id]||[]).map(mechanicRow),race:RACE_MECHANICS[l.race].map(mechanicRow).filter(c=>!skip.includes(c[0]))};
}
function factionBoards(l){return [...(FACTION_BOARDS[l.race]||[]),...(l.id==='yuan'?[YUAN_BOARD]:[]),...(l.id==='skrag'?[SKRAG_BOARD]:[])]}
