/* V0.3 — rosters sélectionnés, niveaux indicatifs, builds de départ éditoriaux. */
function addRace(id,name,slug,icon,style,formation,roster,chars,buildings,tech){
 const notes={front:'Fixe les ennemis pour protéger les unités de dégâts.',shock:'Frappe une cible déjà engagée ; évite de subir la charge.',archer:'Inflige des dégâts à distance en protégeant sa ligne.',gun:'Tire avec une ligne de vue dégagée.',artillery:'Force l’ennemi à avancer et soutient la ligne.',mobile:'Contourne ou intercepte les unités rapides.',monster:'Concentre sa puissance sur une menace prioritaire.',hero:'Apporte un soutien de mêlée ou de commandement.',caster:'Soutien magique ; privilégie les sorts utiles au plan.'};
 const units=roster.trim().split('\n').map(s=>{const [key,fr,en,role,tier,grade,tags,why,dlc]=s.split('|');return U(key,fr,en,role,+tier,grade,tags,why||notes[role],dlc==='D')});
 const characters=chars.split(';').map(s=>{const [n,r,w,k]=s.split('|');return H(n,r,w,k)});
 DB[id]=R(name,slug,icon,style,units,characters,buildings.split(';').map(s=>s.split('|')),tech.split(';'),formation);
}
addRace('beastmen','Hommes-bêtes','beastmen','♈','Embuscades & choc','flank',`
ungor|Harde de lanciers Ungors (Boucliers)|Ungor Spearmen Herd (Shields)|front|1|B|cheap shield hold
raiders|Pillards Ungors|Ungor Raiders|archer|1|B|cheap infantry range
hounds|Chiens de Guerre du Chaos|Chaos Warhounds|mobile|1|B|fast artillery
gor|Harde de Gors (Boucliers)|Gor Herd (Shields)|front|2|A|hold shield
cent|Centigors (Armes lourdes)|Centigors (Great Weapons)|mobile|2|A|fast armor
razor|Harde de Razorgors|Razorgor Herd|monster|2|B|fast infantry
best|Harde de Bestigors|Bestigor Herd|shock|3|A|armor infantry
mino|Minotaures (Armes lourdes)|Minotaurs (Great Weapons)|monster|3|S|large armor
cygor|Cygor|Cygor|artillery|4|A|infantry range
ghorgon|Ghorgon|Ghorgon|monster|5|S|large armor||D
`,'Seigneur des Bêtes|Seigneur secondaire|Renfort de mêlée|Mobilité et buffs des Gors;Chaman Bray|Sorcier|Magie de soutien et dégâts de zone|Sorts de zone puis réserve;Chef Minotaure|Héros|Fixe les cibles au contact|Survie et mêlée','Horde|Débloque d’abord les chaînes des troupes de base;Pierres de harde|Détruis les menaces avant de consolider le rituel;Capacités|Augmente les plafonds des unités que tu emploies','Capacités de recrutement;Infanterie et embuscades;Monstres');
addRace('bretonnia','Bretonnie','bretonnia','⚜','Cavalerie & charges','flank',`
spears|Hommes d’Armes lanciers (Boucliers)|Spearmen-at-Arms (Shields)|front|1|B|cheap hold large shield
bow|Archers paysans|Peasant Bowmen|archer|1|B|cheap infantry range
yeo|Sergents Montés|Mounted Yeomen|mobile|1|C|fast artillery
pil|Pèlerins de bataille|Battle Pilgrims|front|2|A|hold infantry
err|Chevaliers Errants|Knights Errant|mobile|2|A|fast infantry
realm|Chevaliers du Royaume|Knights of the Realm|mobile|2|A|fast large
quest|Chevaliers de la Quête|Questing Knights|shock|3|A|armor infantry
treb|Trébuchets de terrain|Field Trebuchets|artillery|2|B|range infantry
grail|Chevaliers du Graal|Grail Knights|mobile|4|S|fast large armor
guard|Gardiens du Graal|Grail Guardians|front|4|S|hold armor
hippo|Chevaliers Hippogriffes royaux|Royal Hippogryph Knights|monster|5|S|fast armor
`,'Seigneur bretonnien|Seigneur secondaire|Commandement et mêlée à cheval|Vœux et cavalerie;Paladin|Héros|Fixe les ennemis et mène les charges|Défense et monture;Damoiselle (Vie)|Sorcier|Soigne les chevaliers coûteux|Soins puis magie de soutien','Économie|Choisis fermes ou industrie selon les synergies;Écuries|Débloque les chevaliers par étapes;Vœux|Vérifie les vœux avant d’empiler la cavalerie élite','Économie;Cavalerie et chevalerie;Défense et alliances');
addRace('chorfs','Nains du Chaos','chaos-dwarfs','⚒','Industrie & artillerie','gun',`
lab|Travailleurs gobelins|Goblin Labourers|front|1|C|cheap hold
orc|Travailleurs orques|Orc Labourers|front|1|B|cheap infantry
hob|Égorgeurs hobgobelins|Hobgoblin Cutthroats|front|1|B|cheap shield hold
hb|Archers hobgobelins|Hobgoblin Archers|archer|2|B|range infantry
war|Guerriers Nains du Chaos|Chaos Dwarf Warriors|front|2|A|hold armor shield
blun|Tromblons Nains du Chaos|Chaos Dwarf Blunderbusses|gun|2|S|armor infantry
magma|Canon à Magma|Magma Cannon|artillery|3|S|infantry range
guard|Garde Infernale|Infernal Guard|front|3|A|hold armor shield
fire|Garde Infernale (Glaives ardents)|Infernal Guard (Fireglaives)|gun|4|S|armor large
bull|Hacheurs Centaures-Taureaux (Armes lourdes)|Bull Centaur Renders (Great Weapons)|mobile|4|S|fast armor large
dread|Mortier Trembleffroi|Dreadquake Mortar|artillery|5|S|infantry range
`,'Sorcier-Prophète|Seigneur secondaire|Magie de Hashut et soutien du tir|Sorts de zone et buffs;Châtelain Infernal|Héros|Protège et soutient les tireurs|Tir et survie;Sorcier Artisan démoniaque|Sorcier|Affaiblit les ennemis avant le feu|Magie de Hashut','Postes avancés|Produis les matières premières;Usines|Transforme les ressources et produis armements;Tours|Développe les chaînes de recrutement;Manufacture|Augmente les capacités nécessaires','Économie et main-d’œuvre;Capacités et tirs;Artillerie et armements');
addRace('daemons','Démons du Chaos','daemons-of-chaos','♜','Démons polyvalents','flank',`
blue|Horreurs bleues de Tzeentch|Blue Horrors of Tzeentch|archer|1|B|cheap range
nurg|Nurglings|Nurglings|front|1|B|cheap hold
blood|Sanguinaires de Khorne|Bloodletters of Khorne|shock|2|A|armor infantry
daemon|Démonettes de Slaanesh|Daemonettes of Slaanesh|shock|2|A|fast armor
plague|Portepestes de Nurgle|Plaguebearers of Nurgle|front|2|A|hold infantry
pink|Horreurs roses de Tzeentch|Pink Horrors of Tzeentch|archer|2|A|range infantry
hounds|Chiens de Khorne|Flesh Hounds of Khorne|mobile|2|A|fast artillery
flamer|Incendiaires de Tzeentch|Flamers of Tzeentch|gun|3|A|armor infantry
exalt|Sanguinaires de Khorne Exaltés|Exalted Bloodletters of Khorne|shock|3|S|armor infantry
thirst|Buveur de Sang|Bloodthirster|monster|5|S|fast large armor
`,'Héraut de Nurgle|Seigneur secondaire|Soutient la ligne si voie accessible|Survie et buffs;Héraut de Tzeentch|Sorcier|Dégâts et contrôle|Sorts de zone;Cultiste|Héros|Renforce l’armée selon le dieu choisi|Soutien et survie','Colonies|Dédie les régions aux dieux compatibles avec ton plan;Économie|Consolide les revenus;Recrutement|Vérifie les déblocages par gloire','Gloire et accès aux unités;Spécialisation divine;Soutien des unités');
addRace('darkelves','Elfes Noirs','dark-elves','♠','Tir perforant & violence','archer',`
spear|Affrelances|Dreadspears|front|1|B|hold shield large
bleak|Tristelames|Bleakswords|front|1|B|hold infantry
rider|Cavaliers Noirs|Dark Riders|mobile|1|B|fast artillery
cors|Corsaires des Arches Noires|Black Ark Corsairs|shock|3|A|infantry
shard|Sombretraits (Boucliers)|Darkshards (Shields)|archer|2|S|armor range shield
shade|Ombres|Shades|archer|2|S|armor infantry
bolt|Balistes Faucheuses|Reaper Bolt Throwers|artillery|3|A|range infantry
guard|Garde Noire de Naggarond|Black Guard of Naggarond|front|3|S|hold large armor
exec|Exécuteurs de Har Ganeth|Har Ganeth Executioners|shock|4|A|armor infantry
hydra|Hydre de Guerre|War Hydra|monster|4|A|infantry hold
dragon|Dragon noir|Black Dragon|monster|5|S|fast armor
`,'Despote|Seigneur secondaire|Renfort solide pour armes combinées|Ligne rouge et mobilité;Sorcière|Sorcier|Dégâts de zone ou soutien|Sorts utiles puis économie de magie;Matriarche|Héros|Soutient les mêlées|Survie et soutien','Économie|Revenu et gestion des esclaves;Arches Noires|Développe leurs capacités de recrutement;Chaine militaire|Sombretraits puis Ombres et garde','Revenu;Tirs et ligne;Unités élite');
addRace('greenskins','Peaux-Vertes','greenskins','☠','Waaagh! & surnombre','flank',`
gob|Gobelins|Goblins|front|1|B|cheap hold shield
boy|Boyz orques|Orc Boyz|front|1|B|hold infantry
arch|Archers Gobelins|Goblin Archers|archer|1|B|cheap infantry
wolf|Gobelins chevaucheurs de loup|Goblin Wolf Riders|mobile|1|B|fast artillery
squig|Troupeau de Squigs|Squig Herd|shock|1|B|fast infantry
night|Gobelins de la Nuit (Fanatiques)|Night Goblins (Fanatics)|shock|3|A|infantry
big|Orques Kosto|Orc Big 'Uns|front|2|A|large hold
troll|Trolls|Trolls|monster|2|A|armor infantry
rock|Lance-rocs Gobelins|Goblin Rock Lobbers|artillery|2|A|infantry range
black|Orques Noirs (Armes lourdes)|Black Orcs (Great Weapons)|shock|3|S|armor infantry
doom|Catapultes à Plongeurs de la Mort|Doom Diver Catapults|artillery|4|A|range armor
spider|Araignée Arachnarok|Arachnarok Spider|monster|5|S|large armor
`,'Chef de Guerre orque|Seigneur secondaire|Combat et commandement|Ligne rouge et mobilité;Chaman Orque|Sorcier|Magie de zone du Grand Waaagh!|Pied de Gork et réserve;Grand Chef Orque Noir|Héros|Fixe les ennemis au contact|Survie et mêlée','Économie|Revenus et pillages pour soutenir les armées;Casernes|Infanterie principale, gobelins ou orques selon le seigneur;Machines et monstres|Ajoute une réponse aux grandes cibles','Économie et Waaagh!;Troupes favorites;Monstres et artillerie');
addRace('kislev','Kislev','kislev','❄','Infanterie hybride & ours','archer',`
kos|Kossars|Kossars|archer|1|A|cheap infantry range
ksp|Kossars (Lances)|Kossars (Spears)|archer|2|A|large range
der|Derviches Kossovites|Kossovite Dervishes|mobile|1|B|fast artillery
arm|Kossars en armure|Armoured Kossars|front|2|A|hold shield
strel|Streltsi|Streltsi|gun|2|A|armor infantry
wing|Lanciers Ailés|Winged Lancers|mobile|2|A|fast infantry
tzar|Garde du Tsar|Tzar Guard|front|3|S|hold shield
ice|Garde de Givre (Glaives)|Ice Guard (Glaives)|archer|3|S|large range
grom|Petit Grom|Little Grom|artillery|4|A|large range armor
bear|Chevaucheurs d’Ours de guerre|War Bear Riders|mobile|4|S|large armor
elem|Ours Élémentaire|Elemental Bear|monster|5|A|large hold
`,'Boyard|Seigneur secondaire|Maintient la ligne|Mobilité et unités hybrides;Patriarche|Héros|Soutien et endurance des troupes|Soins et survie;Demoiselle de Givre|Sorcier|Ralentit la menace pour faire durer les tirs|Glace ou Tempête et coût des sorts','Économie|Croissance et revenu des colonies;Recrutement|Kossars puis Streltsi et Garde du Tsar;Soutien|Accès aux personnages et unités d’ours','Économie et autorité;Infanterie hybride;Garde de Givre ou ours');
addRace('norsca','Norsca','norsca','ᛟ','Raid & monstres','flank',`
mar|Maraudeurs|Marauders|front|1|B|cheap hold
spear|Lanciers Maraudeurs|Marauder Spearmen|front|1|B|large hold
dog|Chiens de Guerre norses|Norscan Warhounds|mobile|1|B|fast artillery
hunt|Chasseurs Maraudeurs (Javelots)|Marauder Hunters (Javelins)|archer|2|A|large range
bers|Berserks Maraudeurs|Marauder Berserkers|shock|2|A|infantry
troll|Trolls norses|Norscan Trolls|monster|2|A|armor infantry
skin|Loups écorcheurs|Skin Wolves|mobile|3|S|fast large armor
champ|Champions Maraudeurs|Marauder Champions|front|3|A|hold armor
fimir|Guerriers Fimir (Armes lourdes)|Fimir Warriors (Great Weapons)|shock|4|A|armor large
mam|Mammouth de guerre|War Mammoth|monster|5|S|infantry armor
`,'Chef de tribu Maraudeur|Seigneur secondaire|Combat de mêlée|Mobilité et buffs;Sorcier chaman|Sorcier|Contrôle ou dégâts de zone|Sorts importants puis réduction du coût;Loup-garou écorcheur|Héros|Mobilité et élimination des menaces|Survie et attaque','Économie|Combine revenus, raids et pillages;Troupes|Maraudeurs et chasseurs puis monstres;Frontières|Protège les revenus avant de lancer de nouvelles guerres','Économie;Mêlée et monstres;Soutien des personnages');
addRace('nurgle','Nurgle','nurgle','☣','Attrition & soins','melee',`
nurg|Nurglings|Nurglings|front|1|B|cheap hold
dog|Chiens de Guerre du Chaos (Poison)|Chaos Warhounds (Poison)|mobile|1|A|fast artillery
plague|Portepestes de Nurgle|Plaguebearers of Nurgle|front|2|A|hold infantry
for|Déchus de Nurgle|Forsaken of Nurgle|shock|2|A|armor infantry
toad|Crapauds de la Peste de Nurgle|Plague Toads of Nurgle|monster|2|B|fast infantry
fly|Mouches à Peste|Rot Flies|mobile|2|B|fast artillery
beast|Bête de Nurgle|Beast of Nurgle|monster|2|A|hold infantry
ex|Portepestes de Nurgle Exaltés|Exalted Plaguebearers of Nurgle|front|3|S|hold infantry
spawn|Enfants de Nurgle|Spawn of Nurgle|monster|3|A|hold infantry
soul|Broyeur d’Âmes de Nurgle|Soul Grinder of Nurgle|artillery|4|S|range infantry
unclean|Grand Immonde|Great Unclean One|monster|5|S|hold armor
`,'Héraut de Nurgle|Seigneur secondaire|Soutien d’endurance|Soins et buffs;Pouacre|Sorcier|Soins et dégâts de zone|Magie de Nurgle;Cultiste|Héros|Protège l’armée et appuie la mêlée|Soutien et résistance','Économie|Revenus et infections selon les chaînes;Recrutement|Prévois le cycle des bâtiments et le stock de troupes;Pestes|Adapte les concoctions à la guerre','Économie et infections;Pestes et endurance;Déblocage des monstres');
addRace('ogres','Royaumes Ogres','ogre-kingdoms','♟','Charges & gros gabarits','flank',`
gnob|Gnoblars|Gnoblars|front|1|B|cheap hold
trap|Trappeurs Gnoblars|Gnoblar Trappers|archer|2|B|cheap range
bull|Buffles Ogres (Poings d’acier)|Ogre Bulls (Ironfists)|front|2|A|hold shield
dual|Buffles Ogres (Armes doubles)|Ogre Bulls (Dual Weapons)|shock|2|A|infantry
cat|Meute de Crocs de Sabre|Sabretusk Pack|mobile|2|B|fast artillery
scrap|Lance-ferraille Gnoblar|Gnoblar Scraplauncher|artillery|2|A|infantry range
mourn|Cavalerie Férox (Armes lourdes)|Mournfang Cavalry (Great Weapons)|mobile|3|A|armor large
iron|Ventre-durs|Ironguts|shock|3|S|armor infantry
lead|Crache-plomb|Leadbelchers|gun|3|S|armor range
stone|Mastauroc|Stonehorn|monster|5|S|infantry armor
blast|Boute-Fer|Ironblaster|artillery|5|S|armor large range
`,'Tyran|Seigneur secondaire|Grosse menace de mêlée|Mobilité et survie;Boucher|Sorcier|Soutien et soins via La Gueule|Sorts clés et réserve;Chasseur|Héros|Traque les grandes menaces|Mobilité et dégâts','Camps|Concentre les recrutements militaires;Nourriture|Sécurise le ravitaillement des armées;Économie|Finance les unités coûteuses','Camps et revenus;Mêlée et charge;Poudre et monstres');
addRace('tomb','Rois des Tombes','tomb-kings','☥','Squelettes & constructions','archer',`
skel|Guerriers Squelettes|Skeleton Warriors|front|1|B|cheap hold
spear|Lanciers Squelettes|Skeleton Spearmen|front|1|B|cheap large hold
bow|Archers Squelettes|Skeleton Archers|archer|1|B|range infantry
chariot|Chars Squelettes|Skeleton Chariots|mobile|2|A|fast infantry
guard|Gardiens des Tombes|Tomb Guard|front|3|A|hold shield
halb|Gardiens des Tombes (Hallebardes)|Tomb Guard (Halberds)|front|3|A|hold large armor
ush|Ushabti|Ushabti|shock|3|A|armor infantry
great|Ushabti (Grands Arcs)|Ushabti (Great Bows)|archer|3|S|large armor range
scorp|Scorpion des Tombes|Tomb Scorpion|monster|4|A|infantry armor
casket|Arche des Âmes Damnées|Casket of Souls|artillery|4|S|range infantry
necro|Nécrosphinx|Necrosphinx|monster|5|S|large armor
`,'Roi des Tombes|Seigneur secondaire|Commandement et soutien de ligne|Capacité d’armée et buffs;Prêtre Liche|Sorcier|Soutient les troupes sans tenir la première ligne|Sorts de Nehekhara et réserve;Nécrotecte|Héros|Soutien des constructions|Soins et buffs des constructions','Capacités|Débloque progressivement les bâtiments qui augmentent les plafonds;Dynasties|Recherche les capacités d’armée;Économie|Finance les bâtiments élites','Dynasties et armées;Plafonds de troupes;Constructions');
addRace('tzeentch','Tzeentch','tzeentch','✴','Magie, barrières & tir','archer',`
blue|Horreurs bleues de Tzeentch|Blue Horrors of Tzeentch|archer|1|B|cheap range
pink|Horreurs roses de Tzeentch|Pink Horrors of Tzeentch|archer|2|A|range infantry
for|Déchu de Tzeentch|Forsaken of Tzeentch|front|2|A|hold infantry
scream|Hurleurs de Tzeentch|Screamers of Tzeentch|mobile|2|A|fast large
fury|Gargouilles du Chaos (Tzeentch)|Chaos Furies (Tzeentch)|mobile|1|B|fast artillery
spawn|Enfants de Tzeentch|Spawn of Tzeentch|monster|3|A|hold armor
ex|Horreurs roses Exaltées de Tzeentch|Exalted Pink Horrors of Tzeentch|archer|3|S|range infantry
flam|Incendiaires de Tzeentch|Flamers of Tzeentch|gun|3|S|armor infantry
soul|Broyeur d’Âmes de Tzeentch|Soul Grinder of Tzeentch|monster|4|A|large armor
lord|Duc du Changement|Lord of Change|monster|5|S|fast armor
`,'Héraut de Tzeentch|Seigneur secondaire|Sorcier et contrôle des ennemis|Sorts et réserve;Horreur irisée|Sorcier|Soutien de dégâts magiques|Magie de Tzeentch;Cultiste|Héros|Appui et survie de l’armée|Soutien des troupes','Économie|Revenus et réserve de grimoires;Recrutement|Horreurs, Déchus puis Incendiaires;Magie|Débloque les personnages de soutien','Grimoires et économie;Tir et barrières;Magie et monstres');
addRace('undead','Légions mortes-vivantes','undead-legions','☠','Magie & morts-vivants','melee',`
zom|Zombies|Zombies|front|1|B|cheap hold
skel|Guerriers Squelettes|Skeleton Warriors|front|1|B|cheap hold
spear|Lanciers Squelettes|Skeleton Spearmen|front|1|B|large hold
bow|Archers Squelettes|Skeleton Archers|archer|1|B|range infantry
grave|Garde des Cryptes|Grave Guard|front|3|A|hold armor
ush|Ushabti|Ushabti|shock|3|A|armor infantry
blood|Chevaliers de Sang|Blood Knights|mobile|4|S|fast large armor
mor|Émissaires de Morghast|Morghast Harbingers|monster|4|S|fast armor
titan|Titan Khemrique|Khemric Titan|monster|5|A|hold armor
`,'Seigneur Vampire|Seigneur secondaire|Mélange de magie et mêlée|Sorts et résistance;Nécromancien|Sorcier|Soutien des morts-vivants|Soins puis invocations;Prêtre Liche|Sorcier|Soutien de la ligne|Sorts utiles','Économie|Priorité aux ressources nécessaires aux mécanismes de Nagash;Recrutement|Débloque les lignées de morts-vivants compatibles;Mécanique unique|Vérifie les conditions des unités spécialisées','Déblocages de campagne;Soutien des morts-vivants;Constructions et élite');
addRace('coast','Côte Vampire','vampire-coast','⚓','Poudre noire & monstres','gun',`
deck|Boucaniers Pirates Zombies|Zombie Pirate Deckhand Mob|front|1|B|cheap hold
pole|Boucaniers Pirates Zombies (Armes d’hast)|Zombie Pirate Deckhand Mob (Polearms)|front|1|B|large hold
gun|Artilleurs Pirates Zombies|Zombie Pirate Gunnery Mob|gun|1|B|infantry range
dogs|Chiens galeux|Scurvy Dogs|mobile|2|B|fast artillery
hand|Artilleurs Pirates Zombies (Arquebusiers)|Zombie Pirate Gunnery Mob (Handgunners)|gun|3|S|armor range
mort|Mortiers|Mortars|artillery|2|A|infantry range
carr|Caronades|Carronades|artillery|3|A|large armor range
depth|Garde des profondeurs|Depth Guard|front|4|A|hold armor
prom|Prométhéens pourrissants|Rotting Prometheans|monster|4|A|hold large
necro|Colosse Nécrofex|Necrofex Colossus|artillery|4|S|armor large range
lev|Léviathan pourrissant|Rotting Leviathan|monster|5|A|hold armor
`,'Amiral de la flotte vampire|Seigneur secondaire|Soutient troupes et tir|Ligne rouge et mobilité;Artilleur revenant|Héros|Soutien des armes à feu|Munitions et bonus de tir;Capitaine de flotte vampire|Sorcier|Soins ou magie des Profondeurs|Sorts utiles puis réserve','Navire|Développe les chaînes de recrutement embarqué;Économie|Ports et criques pirates lorsque accessibles;Armes à feu|Priorise les arquebuses, mortiers puis colosses','Revenu et navire;Tirs et munitions;Monstres et artillerie');
addRace('warriors','Guerriers du Chaos','warriors-of-chaos','⛧','Troupes vétéranes & mêlée','flank',`
mar|Maraudeurs|Marauders|front|1|B|cheap hold
great|Maraudeurs (Armes lourdes)|Marauders (Great Weapons)|shock|1|B|armor infantry
dog|Chiens de Guerre du Chaos|Chaos Warhounds|mobile|1|B|fast artillery
war|Guerriers du Chaos|Chaos Warriors|front|2|A|hold armor shield
halb|Guerriers du Chaos (Hallebardes)|Chaos Warriors (Halberds)|front|2|A|large hold armor
gw|Guerriers du Chaos (Armes lourdes)|Chaos Warriors (Great Weapons)|shock|2|A|armor infantry
troll|Trolls du Chaos|Chaos Trolls|monster|3|B|armor infantry
knight|Chevaliers du Chaos|Chaos Knights|mobile|3|A|fast armor
chosen|Élus|Chosen|front|4|S|hold armor
chgw|Élus (Armes lourdes)|Chosen (Great Weapons)|shock|4|S|armor infantry
chhal|Élus (Hallebardes)|Chosen (Halberds)|front|4|S|large armor hold
champ|Aspirants Champions|Aspiring Champions|front|4|S|hold armor
`,'Seigneur du Chaos|Seigneur secondaire|Mêlée et commandement|Survie et buffs de troupe;Héros Exalté|Héros|Fixe les grandes menaces|Survie et dégâts;Sorcier du Chaos|Sorcier|Dégâts de zone ou soutien, si autorisé|Sorts principaux','Forteresses sombres|Développe les points essentiels à l’économie;Bandes de guerre|Fais gagner de l’expérience aux troupes et promeus-les;Vassaux|Sécurise des frontières utiles','Économie et âmes;Promotions et dons du Chaos;Unités vétéranes');
addRace('wood','Elfes Sylvains','wood-elves','♣','Tir mobile & esprits','archer',`
et|Garde éternelle|Eternal Guard|front|1|B|hold large
dry|Dryades|Dryads|front|1|A|hold infantry
glade|Garde Sylvain|Glade Guard|archer|2|A|range infantry
star|Gardes Sylvains (Pointes de Lumière Stellaire)|Glade Guard (Starfire Shafts)|archer|2|A|armor range
rider|Chevaliers Sylvains|Glade Riders|mobile|2|B|fast artillery
kin|Lémure|Tree Kin|front|2|A|hold armor
ward|Danseurs de Guerre|Wardancers|shock|2|A|infantry
way|Forestiers|Waywatchers|archer|3|S|armor range
wild|Cavaliers Sauvages|Wild Riders|mobile|3|A|fast infantry
treeman|Homme-Arbre|Treeman|monster|5|S|hold armor
dragon|Dragon des Forêts|Forest Dragon|monster|5|A|fast armor
`,'Seigneur Sylvain|Seigneur secondaire|Soutient les archers mobiles|Tir et mobilité;Enchanteur|Sorcier|Soins ou contrôle selon le domaine|Sorts clés;Capitaine de Clairière|Héros|Soutien des archers ou de mêlée|Mobilité et dégâts','Forêts magiques|Restaure la santé de la forêt et maîtrise les environs;Recrutement|Développe les chaînes de tireurs et d’esprits;Économie|Ne traite pas les postes avancés comme des provinces classiques','Santé et économie des forêts;Tir et mobilité;Esprits et unités élites');
