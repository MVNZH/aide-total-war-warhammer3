"use strict";
/* Victoire courte de chaque seigneur, Empires immortels. Source : victory_objectives_config.lua, jeu 9.0.6.
   @id = faction d’un seigneur du guide ; « Nom » = nom anglais gardé faute de nom français vérifié. Une ligne = un objectif du jeu. */
const LANDMARK=name=>'Construis le monument « '+name+' ».';
const RUIN='Atteins le niveau 3 de Ruine.',HERD='Monte une pierre des hardes spéciale au niveau 4.';
const SPAWN='Dépense 1 000 points de Spawning Sequence, la ressource des unités bénies.',KROAK='Débloque le Seigneur Kroak.';
const GORM='Termine deux Âges du jugement au palier « Gorm ».',GRUDGE='Règle une rancune légendaire.',CHIVALRY='Atteins le niveau de Chevalerie « Honourable ».';
const UNDER=n=>'Tiens '+n+' cités souterraines chez les autres.',SKULLS='Envoie 15 000 crânes au Trône de Crânes.';
const MANIF=n=>'Lance '+n+' Manifestations impies.',SCRAP='Dépense 500 Matériaux pour équiper tes unités.';
const FORT='Monte une forteresse sombre au niveau demandé par l’objectif.',SOULS='Sacrifie 5 000 âmes à ton dieu.',GIFTS='Active quatre Dons du Chaos à des emplacements différents.';
const PROMOTE='Transforme trois unités en Géants de siège du Chaos, Aspirants Champions ou Chars Éventreurs.',INFAMY='Atteins 8 000 d’infamie.';
const REBIRTH='Accomplis deux rituels de renaissance dans les forêts magiques.',OAK='Monte la santé de la forêt à 300 au Chêne des Âges.',FORESTS='Contrôle les cinq provinces d’Athel Loren : Argwylon, Wydrioth, Yn Edri Eternos, Talsyn et Torgovann.';
const MAW='Construis un site de la Grande Gueule dans un camp.',QUEST=name=>'Gagne la bataille de quête '+name+'.';
const VICTORY_SHORT={
khazrak:[['@todbringer'],['Débloque un autre seigneur légendaire homme-bête avec l’Effroi.','Relève trois fois le plafond des Bestigors avec l’Effroi.','Tue 2 800 soldats avec tes Bestigors.',RUIN,HERD]],
taurox:[[],['Prends deux récompenses de Déchaînement.',RUIN,'Gagne trois batailles dans le même tour.','Relève trois fois le plafond des Minotaures avec l’Effroi.','Tue 2 800 soldats avec tes Minotaures.','Pille ou rase 30 colonies différentes.',HERD]],
morghur:[[],[RUIN,'Pille ou rase 30 colonies différentes.',HERD,QUEST('du bâton de Morghur')]],
malagor:[[],['Pille ou rase 30 colonies différentes.','Relève trois fois le plafond des Chamans avec l’Effroi.','Monte trois Chamans au rang 10.',HERD,RUIN]],
mazda:[[],['Contrôle trois provinces : les jungles de Pahualaxa, l’Isthme de Lustrie et la côte de l’Isthme.',SPAWN,LANDMARK('Stellar Pyramids of the Southern Skies'),KROAK]],
kroq:[['« Clan Morbidus »','Clan Mordkin'],['Recrute huit unités de Saurus bénis.','Recherche six technologies de la branche demandée.',LANDMARK('Golden Tower of the Gods'),KROAK,SPAWN]],
tiktaqto:[[],['Contrôle deux provinces : Jungles Occidentales et Jungles Centrales.',SPAWN,'Recherche six technologies de la branche demandée.','Monte cinq unités volantes au rang 6.']],
tehenhauin:[['@skrolk','« Clan Spittel »','Clan Skrat'],['Termine l’étape 1 de la Prophétie de Sotek.','Dépense 1 000 offrandes sacrificielles.',SPAWN,KROAK]],
nakai:[['@dechala'],['Dédie cinq temples à un Ancien.','Accomplis cinq rites.',SPAWN,'Recherche quatre technologies d’expansion propres à Nakai.']],
gorrok:[['@skrolk','Nourrissons blafards','@skulltaker','« Clan Spittel »'],['Construis les monuments « The Emerald Pools » et « Serpent Lairs of Sotek ».',SPAWN,'Lance vingt fois Délivrance d’Itza avec le Seigneur Kroak.']],
oxyotl:[[],['Réussis dix missions de vision faciles ou moyennes.','Construis dix sanctuaires silencieux.',SPAWN]],
tyrion:[['Culte de l’Excès','@noctilus'],['Accomplis dix actions de Champion d’Ulthuan.','Tiens le siège de mécène d’Eataine et améliore-le au maximum.','Améliore le port de Lothern jusqu’aux Portes de Lothern.']],
teclis:[['« Clan Morbidus »','@kairos','@wurrzag'],['Tiens un siège de mécène en Ulthuan et améliore-le au maximum.','Accomplis douze actions des Secrets de la Tour Blanche.','Construis une Grande Pierre-guide dans la colonie demandée.','Recrute deux Mages par ces Secrets et monte-les au rang 15.']],
alarielle:[['Fléau de Khaine','Culte de l’Excès','@nkari'],['Tiens le siège de mécène du Val de Gaean, amélioré au maximum.','Améliore au maximum la racine-monde dans la colonie demandée.']],
alith:[['Karond Kar','@malekith','@cylostra','Fléau de Khaine'],['Élimine trois personnages marqués.','Contrôle toute la province de Nagarythe.','Tiens le siège de mécène de Nagarythe et améliore-le au maximum.']],
eltharion:[['« Top Knotz »','« Teef Snatchaz »','@gorbad'],['Améliore cinq fois Athel Tamarha.','Tiens deux sièges de mécène, dont un amélioré au maximum.',LANDMARK('Warworn Stronghold')]],
imrik:[['@tretch','@kugath','« Thunderguts »','@drazhoath'],['Rencontre deux dragons légendaires.','Contrôle toute la province de la Plaine des Os.','Tiens un siège de mécène en Ulthuan et améliore-le au maximum.','Garde trois unités de dragons.']],
aislinn:[['Corsaires du Rocher de l’effroi'],['Débloque trois vaisseaux-dragons.','Fonde trois colonies.','Donne cinq colonies à d’autres Hauts Elfes.','Rends trois anciennes colonies aux Hauts Elfes, dont la Tour du Soleil, la Tour des Étoiles et Tor Elasor.']],
thorgrim:[['@skarsnik','@gorbad'],[GORM,'Confédère un autre seigneur légendaire nain.',GRUDGE,LANDMARK('Throne Hall of the High King')]],
ungrim:[['@azhag','L’Œil Rouge'],[GRUDGE,'Monte dix unités de Tueurs au rang 6.',GORM,LANDMARK('Great Slayer Shrine of Karak Kadrin'),QUEST('de la Couronne des Tueurs')]],
belegar:[['Imbéciles mutins de la Lune Crochue','@skarsnik'],['Reprends Karak aux Huit Pics.',GRUDGE,'Cumule 60 rangs entre Belegar et ses héros ancêtres.',GORM]],
grombrindal:[['@malekith','@hellebron'],['Monte cinq unités « Grudge Settler » au rang 6.',GORM,GRUDGE]],
thorek:[['@kroq','@wurrzag','@skarbrand'],['Reforge le Collier de contrôle bestial de Raton.',GORM,QUEST('de Klad Brakak'),LANDMARK('Hall of the Ancestors'),GRUDGE]],
malakai:[[],['Gagne quatre batailles légendaires des Aventures de Malakai.','Renforce une fois la structure de l’aéronef.',GORM,LANDMARK('The Silver Hall'),GRUDGE]],
astragoth:[['@grimgor'],[LANDMARK('Gromril-Tipped Drill Assembly Line'),'Occupe dix sièges de la Tour de Zharr.']],
drazhoath:[['@imrik','@kugath'],['Construis les monuments « Gromril-Tipped Drill Assembly Line » et « Karum ».',QUEST('de l’amulette de Drazhoath'),'Dépense 10 000 armements à la Forge de l’enfer.']],
zhatan:[['@miao','@sayl'],['Construis les monuments « Gromril-Tipped Drill Assembly Line » et « Tomb of Khengai Khan ».','Termine six trajets de convoi.','Gagne 15 000 de main-d’œuvre au total.']],
louen:[['Mousillon','@kemmler'],['Contrôle cinq provinces : Marches de la Couronne, côte de Lyonesse, Montagnes Grises du nord, trouée de Gisoreux et forêt d’Arden.',LANDMARK('Couronne Tournament Grounds'),CHIVALRY]],
alberic:[['@skulltaker','@harkon','@masque'],[CHIVALRY,'Termine le vœu du Graal avec Albéric.']],
fay:[['@grom','@ikit'],['Termine le serment de vertu avec la Fée Enchanteresse.',LANDMARK('Tower of the Enchantress'),CHIVALRY]],
repanse:[['@mannfred','@arkhan','@nagash'],[CHIVALRY,QUEST('de l’Épée de Lyonesse'),LANDMARK('Holy Monastery of the Divine Origo')]],
orion:[[],[REBIRTH,FORESTS,OAK,'Rase quinze colonies.']],
durthu:[[],['Donne un aspect de la forêt à quinze unités d’esprits.',OAK,REBIRTH,FORESTS]],
sisters:[['@taurox'],[REBIRTH,'Dépense 20 faveurs à la Forge de Daith.',LANDMARK('Temple of Anath Raema')]],
drycha:[['Ostermark','« Talabecland »'],[REBIRTH,'Donne un aspect de la forêt à quinze unités d’esprits.','Gagne la quête de Coeddil pour le recruter.','Recrute sept esprits sauvages.',LANDMARK('Overgrown Temple of Ereth Khial')]],
nagash:[['@settra','@volkmar'],['Débloque deux Mortarchs.',LANDMARK('Nagash\'s Vaulted Chamber'),'Renforce 75 sceaux de la Pyramide Noire.']],
queek:[['@skarsnik','@belegar'],['Prends Karak aux Huit Pics.',LANDMARK('Pillar-City Hub'),UNDER('cinq')]],
skrolk:[['@gorrok','« Xlanhuapec »','Tlaxtlan','@tehenhauin'],[LANDMARK('The Emerald Pools (Plagued)'),'Construis dans une cité souterraine le bâtiment demandé.',UNDER('cinq')]],
tretch:[['@imrik','@neferata'],['Contrôle Nagashizzar ou Zharr-Naggrund.','Tue 2 800 soldats avec tes Vermines de Choc.',UNDER('cinq')]],
ikit:[['@louen','@fay'],['Monte l’Atelier Interdit au rang 3.',LANDMARK('Warpstone Tractor Beam'),UNDER('cinq'),'Construis dans une cité souterraine le bâtiment demandé.']],
snikch:[['@lokhir','@miao'],['Atteins la réputation Honoré auprès d’un clan.','Contrôle deux des villes demandées, toi, un vassal ou un allié.',UNDER('deux')]],
throt:[['@kostaltyn','@katarin'],['Dépense 2 000 mutagènes au Labo de chair.','Achète deux améliorations du Labo.',UNDER('cinq')]],
thanquol:[['@ungrim'],['Obtiens 7 500 de malepierre et dépense-la pour tes subalternes.',UNDER('cinq'),QUEST('« Death from Within »')]],
skarbrand:[[],[SKULLS,LANDMARK('Pillar of Bone'),QUEST('« Slaughter & Carnage »'),MANIF('huit')]],
skulltaker:[[],[SKULLS,'Monte trois crânes de la Cape de Crânes au niveau 3.',MANIF('huit'),'Tue 25 seigneurs en bataille.']],
arbaal:[[],[SKULLS,'Réussis trois batailles de défi parfaites.',QUEST('« Destroyer of Khorne »'),'Gagne 80 faveurs de Khorne.']],
nkari:[['@alarielle','@tyrion','@eltharion'],[LANDMARK('Altar to the Ecstatic Hunt'),'Prends l’Autel d’Asuryan.',MANIF('six'),'Vassalise une faction par la séduction.']],
dechala:[['@nakai','@gelt'],['Construis un Palais des Plaisirs et développe son aile « Wing of Satisfaction ».','Contrôle quatre provinces, dont l’Arrière-pays cathayen. La liste est dans tes objectifs.','Dépense 2 000 points de décadence.']],
masque:[['@wulfhart','@yuan'],['Contrôle trois provinces : Jungles de la Brume Sinople, La Jungle Rampante et la côte du Scorpion.','Accomplis les quatre finals de danse.',MANIF('six')]],
kugath:[['@ghorst','@imrik','@greasus'],['Construis le port « The Sea Dragon\'s Teeth ».','Lance sept pestes avec au moins un symptôme béni.',MANIF('sept')]],
tamurkhan:[['@kholek','@grimgor'],['Réussis trois batailles de dévotion de tes Chefs.','Recrute sept unités de tes Chefs.']],
epidemius:[['@malus','@boris','@malakai'],['Contrôle trois provinces, dont La Tumeur Malsaine. La liste est dans tes objectifs.',MANIF('sept'),'Atteins le palier « Surging » du Décompte des plaies.']],
kairos:[['@teclis','@oxyotl'],['Contrôle quatre provinces du sud, dont Les Plaines de Feu et de Glace et Le Glacier Abyssal.',MANIF('neuf'),'Fais vingt actions du Changement des Us.','Recrute un Magus du culte.']],
changeling:[[],['Débloque et gagne deux grands Complots.','Débloque cinq formes de seigneurs légendaires.','Fais dix actions du Changement des Us.','Améliore au niveau 2 trois bâtiments de culte.']],
'daemon-prince':[['@malus','@epidemius'],['Dédie-toi à un dieu du Chaos, ou au Chaos universel.','Équipe des dons démoniaques du même dieu, ou universels, à sept emplacements au moins.']],
katarin:[['@throt','@azazel'],['Monte le soutien de la Cour de Givre à 10.',LANDMARK('Bokha Square'),'Recrute deux héroïnes « Frost Maiden » formées à la Cour de Givre.','Recrute deux seigneurs « Ice Witch » formées à la Cour de Givre.']],
kostaltyn:[['@throt','@azazel'],['Monte le soutien de l’Orthodoxie à 10.',LANDMARK('Njevski\'s Citadel'),'Monte trois Patriarches au rang 10.']],
boris:[['@archaon','Lame Sanglante'],['Monte à 5 le soutien de la Cour et celui de l’Orthodoxie.','Tue 2 800 soldats avec tes Chevaucheurs d’Ours de guerre.','Occupe dix colonies des Désolations du Chaos.']],
ostankya:[[],['Obtiens trois maléfices interdits.','Débloque neuf ingrédients de la hutte.','Monte trois héroïnes « Hag Witch » au rang 10.',LANDMARK('Ostankya\'s Hut')]],
archaon:[[],['Réunis les cinq Trésors du Chaos : Dorghar, l’Armure de Morkar, l’Œil de Sheerian, la Tueuse de Rois et la Couronne de Domination.','Possède 80 unités.','Monte Archaon au rang 40.','Contrôle huit forteresses sombres.','Confédère ou vassalise une faction de chaque dieu du Chaos.']],
glottkin:[[],['Contrôle quatre forteresses sombres.',QUEST('finale des Glottkin'),'Construis un Jardin de la corruption dans les villes demandées.','Garde trois unités de Pesticrates Putrides.','Termine la chaîne de missions « Maggoth Riders ».']],
kholek:[['@bhashiva','@miao'],[PROMOTE,FORT,GIFTS,'Tue 3 000 soldats avec tes Dragons-Ogres et tes Shaggoths.',QUEST('« Starcrusher »')]],
sigvald:[[],[QUEST('« Sliverslash »'),'Séduis vingt unités en bataille.',SOULS,'Vassalise par la séduction deux factions elfes ou hommes-bêtes.',FORT]],
belakor:[['@glottkin','@azazel'],['Transforme un seigneur en Prince Démon.',GIFTS,PROMOTE,FORT]],
festus:[[],['Contrôle Middenheim, Altdorf et Kislev.',FORT,SOULS,'Transforme trois unités en Élus de Nurgle.','Propage tes pestes cinquante fois.']],
azazel:[[],['Contrôle trois provinces : les monts Trollheim, le Pays des Trolls et la Cité Maudite.',FORT,'Vassalise deux factions humaines par la séduction.','Séduis vingt unités en bataille.',SOULS,'Transforme trois unités en Élus de Slaanesh.']],
vilitch:[[],['Contrôle quatre provinces : les Désolations rouges et les trois provinces du Grand Bastion.','Fais vingt actions du Changement des Us.','Monte deux forteresses sombres au niveau 4.',SOULS,'Transforme trois unités en Chevaliers de la Ruine de Tzeentch.']],
valkia:[[],['Contrôle trois provinces, dont La Route des Crânes. La liste est dans tes objectifs.','Transforme trois unités en Massacreurs ou en Chars Éventreurs de Khorne.',FORT,SOULS,'Tue 25 seigneurs en bataille.']],
todbringer:[['@kemmler','@vlad','@festus'],['Construis les deux chapitres de chevaliers : « Knights Panther Chapterhouse » et « Chapterhouse of the White Wolf ».','Accomplis quatre rituels d’armée différents.','Atteins le palier 2 de la Flamme sacrée au Grand Temple d’Ulric.',QUEST('du duel final')]],
franz:[['@kemmler','@vlad','@festus'],['Utilise trois actions impériales différentes.','Nomme des Comtes Électeurs à trois sièges.','Monte cinq troupes d’État électorales au rang 6.',LANDMARK('Castle Reikguard'),QUEST('de Ghal Maraz')]],
gelt:[[],['Accomplis douze actions répétables des Collèges de Magie.','Accomplis une action à usage unique d’un Collège.','Monte au rang 15 deux Sorciers de domaines différents.',QUEST('du Bâton de Volans'),LANDMARK('Temple of Elemental Winds')]],
wulfhart:[['@harkon','@gorrok'],['Atteins 60 de renommée.','Débloque les quatre Chasseurs de Wulfhart.','Reçois cinq fois le ravitaillement impérial.']],
volkmar:[['@mannfred','@arkhan','@nagash'],['Contrôle quatre provinces : Terre des Derviches, grand désert d’Arabie, Delta du Grand Mortis et la Terre craquelée.','Construis les monuments « Buried Caravanserai » et « Vault of Nagash ».','Scelle cinq Livres de Nagash.']],
elspeth:[['@vlad','@festus'],['Monte l’École Impériale d’Artillerie à son étape 3.','Améliore dix fois des unités à l’École.','Achète deux unités d’Escorteurs d’Améthyste.',LANDMARK('Nuln Cannon Foundry'),'Construis deux Jardins de Morr.']],
wulfrik:[[],['Atteins le niveau 3 d’allégeance avec un dieu.','Tiens cinq ports.','Dépense 2 000 de butin en occupant des colonies non norses et en maraudant.','Bats cinq seigneurs légendaires.']],
throgg:[[],['Réussis quatre chasses aux monstres.','Atteins le palier 3 de l’Empire des Trolls.','Tiens le Repaire du Roi des Trolls.',LANDMARK('Cave of the Rocky Throne')]],
sayl:[[],['Accomplis six manipulations différentes.','Atteins 10 au Sombre rituel, le palier « The Binding ».','Résous cinq dilemmes de l’Attention des dieux.','Dépense 1 000 de butin en occupant des colonies non norses et en maraudant.',QUEST('des vents de magie')]],
malekith:[['@taurox','@alith','@valkia'],['Construis les monuments « Towers of the Black Guard » et « The Altar of Ultimate Darkness ».','Contrôle trois provinces : Contreforts de fer, L’Inondation Noire et les Pics d’obsidienne.','Confédère une autre faction elfe noire.']],
morathi:[['@hellebron'],[LANDMARK('Vaults of Quintex'),'Monte un bâtiment du Culte du Plaisir au dernier niveau.','Monte cinq unités de Démonettes au rang 6.','Monte deux héroïnes Sorcières au rang 10.']],
hellebron:[[],[LANDMARK('Shrine of Widowmaker'),'Prends l’Épée de Khaine.','Accomplis le rite de Mathlann.','Monte deux héroïnes « Death Hag » au rang 10.','Déclenche huit fois la Nuit de la Mort.']],
lokhir:[[],['Occupe les cinq ports de Cathay demandés : Beichai, Zhanshi, Li Zhu, Fu-Chow et Dai Cheng.','Recrute deux Arches Noires et améliore-les.',LANDMARK('Great Dragon Fleet Harbour')]],
malus:[[],['Contrôle quatre provinces des Désolations du Chaos. La liste est dans tes objectifs.','Utilise trois fois la forme démoniaque de Tz’arkan en bataille.',QUEST('« Warpsword of Khaine »'),'Termine trois quêtes des Murmures de Tz’arkan.','Améliore une Arche Noire au niveau « Enormous ».']],
rakarth:[[],['Recrute sept unités différentes à l’Enclos à monstres.',QUEST('du Fouet d’Agonie'),'Contrôle toute la province des Îles des Tortues.',LANDMARK('Chamber of Visions')]],
grimgor:[[],['Gagne deux trophées de Waaagh!.','Prends Zharr-Naggrund.',SCRAP,LANDMARK('Big Fort'),QUEST('de Gitsnik')]],
azhag:[['@katarin','@kostaltyn'],[SCRAP,'Gagne un trophée de Waaagh! contre Kislev ou les Nains.',QUEST('de la Couronne de Sorcellerie')]],
skarsnik:[['@thorgrim','Imbéciles mutins de la Lune Crochue'],['Prends Karak aux Huit Pics.','Monte deux Grands Chefs gobelins au rang 10.',SCRAP,LANDMARK('Brightstone Mine')]],
wurrzag:[['@tiktaqto','@kroq'],[SCRAP,LANDMARK('Bone Nose Idols'),'Monte dix unités d’Orques sauvages au rang 9.','Gagne une des batailles de quête de Wurrzag.','Construis trois idoles de Gork et Mork.']],
grom:[[],['Réussis deux fois le défi de cuisine de la marchande.','Débloque quinze ingrédients.','Gagne un trophée de Waaagh! contre la Bretonnie.',SCRAP]],
gorbad:[[],[LANDMARK('Dork\'s Rock'),'Équipe dix tactiques différentes.','Confédère une autre faction peau-verte.',SCRAP]],
greasus:[[],['Contrôle trois provinces : Route de l’Ivoire, montagnes des Larmes et Route de l’Os.',MAW,'Construis les monuments « Goldtooth\'s Toll Gate » et « Bells of the Lazarghs ».','Utilise douze fois les exigences du Tyran.','Confédère deux factions ogres.']],
skrag:[['Principautés Frontalières'],[QUEST('du chaudron de Skrag'),MAW,'Garde cinq tours le palier 2 de la Voie du Boucher.','Dépense 500 viandes en offrandes à la Grande Gueule.']],
golgfag:[[],['Termine sept contrats de mercenaire.','Gagne 2 000 d’or grâce aux clients très satisfaits.','Réussis trois objectifs spéciaux de contrat.',MAW]],
settra:[['@mannfred','@arkhan','@nagash'],['Contrôle quatre provinces : Sables Mouvants, Terre des Morts, Terre des Derviches et Delta du Grand Mortis.','Construis les quatre monuments demandés, dont la Grande Pyramide de Settra.',QUEST('de la Couronne de Nehekhara'),'Réunis trois Livres de Nagash.','Possède 36 unités du type demandé.']],
khatep:[[],['Contrôle quatre provinces, dont le Désert Rouge. La liste est dans tes objectifs.','Réveille les quatre légions légendaires au Culte mortuaire.','Fabrique deux bannières au Culte mortuaire.',QUEST('du Bâton de liche')]],
khalida:[['Armée Argentée','Confrérie des Nécrarques','@mannfred','Sires de Mourkain'],[LANDMARK('Hall of Rebirth'),'Contrôle deux provinces : Cratère de la Résurrection et l’échine du Diable.','Réunis trois Livres de Nagash.','Dépense 1 000 vases canopes au Culte mortuaire.']],
arkhan:[['@repanse','@settra','@khalida'],['Contrôle la Tour Noire d’Arkhan.','Réunis quatre Livres de Nagash, en comptant ceux de Nagash.']],
harkon:[[],['Répare l’esprit d’Harkon, grâce au monument « Ancient Vault » et à la quête de l’or des Slanns.','Donne une cabine de capitaine à un navire.',INFAMY,'Fais les deux déblocages demandés dans l’écran des objectifs.','Installe trois criques de pirates en Lustrie.']],
noctilus:[[],[INFAMY,'Donne une cabine de capitaine à deux navires.','Installe trois criques de pirates chez les Hauts Elfes.',LANDMARK('Wreck of the Heldenhammer')]],
aranessa:[[],[INFAMY,'Construis les monuments « Peg Street Pawnshop » et « Smithy\'s Tavern ».','Donne une cabine de capitaine à un navire.','Fais les deux déblocages demandés dans l’écran des objectifs.','Déterre cinq trésors avec les cartes.',QUEST('« Kraken\'s Bane »')]],
cylostra:[[],[INFAMY,'Obtiens le premier couplet du chant de marin.','Installe cinq criques de pirates.',QUEST('contre la Bretonnie'),'Monte cinq unités « Syreens » au rang 6.']],
neferata:[[],['Accomplis six actions du Réseau de pouvoir.','Renforce trois fois la lignée lahmiane.','Monte au niveau 5 la ville demandée.','Recherche cinq technologies des suivantes de Neferata.','Fonde six sabbats de vampires.']],
mannfred:[['@settra','@volkmar','@repanse','@nagash'],['Réunis quatre Livres de Nagash.','Éveille trois seigneurs de lignée.',LANDMARK('Vault of Nagash'),'Donne le climat vampirique à une région dans quatre provinces.']],
vlad:[[],['Renforce trois fois la lignée von Carstein.',LANDMARK('Von Carstein Court Hall'),'Confédère, vassalise ou détruis une des factions vampires demandées.','Contrôle quatre provinces : les deux Sylvanie, Reikland et Wissenland.']],
isabella:[['@todbringer','@elspeth'],['Dépense 7 500 de sang pour relever des morts.','Monte deux héros vampires au rang 20.','Tue neuf seigneurs humains en bataille.','Construis à Swartzhafen le bâtiment vampire de niveau 3.']],
kemmler:[['@louen','@fay'],['Contrôle Couronne et le Château de Gasconnie.','Utilise cinq décrets de sang.',QUEST('du Bâton au crâne'),LANDMARK('Castle Drachenfels\' Library'),'Monte huit unités de Spectres des Cairns ou « Hexwraiths » au rang 7.']],
ghorst:[['@kugath'],['Dépense 10 000 cadavres pour relever des morts.','Monte sept unités de Zombies au rang 7.',LANDMARK('Copse of Sacrilege'),'Monte au niveau 5 la ville demandée.',QUEST('du Liber Noctus')]],
miao:[['@zhatan','@vilitch','@sayl'],['Contrôle les provinces du nord et du Grand Bastion. La liste est dans tes objectifs.','Transforme les portes du Bastion en citadelles.',LANDMARK('Terracotta Road'),'Gagne vingt batailles contre le Chaos, les Démons ou les Nains du Chaos.']],
zhao:[[],['Détruis la faction demandée, ou allie-toi militairement avec elle.','Contrôle cinq provinces, dont Les Terres Désolées de Jinshen, Route de l’Ivoire et Forêts de la Lune.','Règle vingt événements de caravane.']],
yuan:[[],['Construis deux des quatre relais astromantiques.',QUEST('du Croc du Dragon'),'Accomplis deux fois des actions équilibrées dans les Affaires d’État.']],
bhashiva:[['« Mountaineaters »','Fils de la Montagne','@grimgor','Fulg'],['Monte un pilier de la Cour du Tigre au niveau 5.','Réussis quatre objectifs de Zhao Ming.','Dépense 1 500 de Faveur du Fer pour les armées de Shang-Yang.']]
};
const goalTarget=x=>{const l=x[0]==='@'&&LORDS.find(o=>o.id===x.slice(1));return l?l.faction+(l.id==='vlad'?' (Vlad et Isabella)':l.faction.includes(l.name.split(' ')[0])?'':' ('+l.name.split(',')[0]+')'):x};
/* Avis du guide, tiré du nombre et du type d’objectifs. Rien ici ne vient d’une partie jouée. */
function victoryTip(l){
 const [foes,goals]=VICTORY_SHORT[l.id],near=foes.filter(x=>STARTS[l.id].war.includes(x[0]==='@'?LORDS.find(o=>o.id===x.slice(1)).faction:x));
 if(near.length)return 'Commence par '+near.map(goalTarget).join(' et ')+' : tu es déjà en guerre au tour 1 et c’est un objectif.';
 if(goals.some(g=>/rang (6|7|9|10|15|20)\b|Tue [\d ]+ soldats/.test(g)))return 'Recrute tôt les unités ou les héros nommés ci-dessus : leur expérience et leurs victimes demandent beaucoup de tours.';
 if(goals.some(g=>/^Construis|monument/.test(g)))return 'Repère d’abord la ville du monument dans l’écran des objectifs : elle te dit dans quelle direction t’étendre.';
 return 'Ouvre l’écran des objectifs au tour 1 et choisis ta première conquête d’après cette liste.';
}
function victoryBox(l){
 const [foes,goals]=VICTORY_SHORT[l.id];
 return '<section class="box g-start g-victory">'+gTitle('Ta victoire courte','Empires immortels')+(foes.length?'<p>Détruis ou confédère :</p><ul>'+foes.map(x=>'<li><strong>'+nb(goalTarget(x))+'</strong></li>').join('')+'</ul>':'')+
 '<ul>'+goals.map(g=>'<li>'+nb(g)+'</li>').join('')+'</ul><p><strong>Avis du guide.</strong> '+nb(victoryTip(l))+'</p>'+
 '<p class="g-legend">Objectifs : fichiers du jeu '+GAME_CHECKED+'. L’écran des objectifs donne les villes exactes. Un nom entre guillemets est le nom anglais. Quelques noms de provinces sont traduits par le guide.</p></section>';
}
