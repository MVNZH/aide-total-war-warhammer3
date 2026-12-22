/* V0.3 — rosters sélectionnés, niveaux indicatifs, builds de départ éditoriaux. */
const racePlans={};
function addRace(id,name,slug,icon,style,formation,roster,plans,chars,buildings,tech,limit=''){
 const notes={front:'Fixe les ennemis pour protéger les unités de dégâts.',shock:'Frappe une cible déjà engagée ; évite de subir la charge.',archer:'Inflige des dégâts à distance en protégeant sa ligne.',gun:'Tire avec une ligne de vue dégagée.',artillery:'Force l’ennemi à avancer et soutient la ligne.',mobile:'Contourne ou intercepte les unités rapides.',monster:'Concentre sa puissance sur une menace prioritaire.',hero:'Apporte un soutien de mêlée ou de commandement.',caster:'Soutien magique ; privilégie les sorts utiles au plan.'};
 const units=roster.trim().split('\n').map(s=>{const [key,fr,en,role,tier,grade,tags,why,dlc]=s.split('|');return U(key,fr,en,role,+tier,grade,tags,why||notes[role],dlc==='D')});
 const characters=chars.split(';').map(s=>{const [n,r,w,k]=s.split('|');return H(n,r,w,k)});
 DB[id]=R(name,slug,icon,style,units,characters,buildings.split(';').map(s=>s.split('|')),tech.split(';'),formation);
 racePlans[id]={builds:plans.split(';').map(build),limit};
}
addRace('beastmen','Hommes-bêtes','beastmen','♈','Embuscades & choc','flank',`
ungor|Lanciers Ungors (boucliers)|Ungor Spearmen Herd (Shields)|front|1|B|cheap shield hold
raiders|Pillards Ungors|Ungor Raiders|archer|1|B|cheap infantry range
hounds|Chiens du Chaos|Chaos Warhounds|mobile|1|B|fast artillery
gor|Gors (boucliers)|Gor Herd (Shields)|front|2|A|hold shield
cent|Centigors (armes lourdes)|Centigors (Great Weapons)|mobile|2|A|fast armor
razor|Razorgors|Razorgor Herd|monster|2|B|fast infantry
best|Bestigors|Bestigor Herd|shock|3|A|armor infantry
mino|Minotaures (armes lourdes)|Minotaurs (Great Weapons)|monster|3|S|large armor
cygor|Cygor|Cygor|artillery|4|A|infantry range
ghorgon|Ghorgon|Ghorgon|monster|5|S|large armor||D
`,'ungor:9 raiders:5 hounds:5;gor:8 best:4 cent:3 razor:2 mino:2;gor:5 best:4 mino:5 cent:2 cygor:2 ghorgon:1','Seigneur des bêtes|Seigneur secondaire|Renfort de mêlée|Mobilité et buffs des Gors;Chaman Bray|Sorcier|Magie de soutien et dégâts de zone|Sorts de zone puis réserve;Gorebull|Héros|Fixe les cibles au contact|Survie et mêlée','Horde|Débloque d’abord les chaînes des troupes de base;Pierres de harde|Détruis les menaces avant de consolider le rituel;Capacités|Augmente les plafonds des unités que tu emploies','Capacités de recrutement;Infanterie et embuscades;Monstres','Les hordes, plafonds et récompenses de destruction gouvernent le recrutement ; le tour ne suffit pas.');
addRace('bretonnia','Bretonnie','bretonnia','⚜','Cavalerie & charges','flank',`
spears|Lanciers (boucliers)|Spearmen-at-Arms (Shields)|front|1|B|cheap hold large shield
bow|Archers paysans|Peasant Bowmen|archer|1|B|cheap infantry range
yeo|Yeomen montés|Mounted Yeomen|mobile|1|C|fast artillery
pil|Pèlerins de bataille|Battle Pilgrims|front|2|A|hold infantry
err|Chevaliers errants|Knights Errant|mobile|2|A|fast infantry
realm|Chevaliers du Royaume|Knights of the Realm|mobile|2|A|fast large
quest|Chevaliers de la Quête|Questing Knights|shock|3|A|armor infantry
treb|Trébuchets|Field Trebuchets|artillery|2|B|range infantry
grail|Chevaliers du Graal|Grail Knights|mobile|4|S|fast large armor
guard|Gardiens du Graal|Grail Guardians|front|4|S|hold armor
hippo|Chevaliers sur hippogriffes|Royal Hippogryph Knights|monster|5|S|fast armor
`,'spears:8 bow:6 yeo:2 err:3;pil:5 bow:4 realm:5 quest:3 treb:2;guard:5 grail:6 quest:3 hippo:3 treb:2','Seigneur bretonnien|Seigneur secondaire|Commandement et mêlée à cheval|Vœux et cavalerie;Paladin|Héros|Fixe les ennemis et mène les charges|Défense et monture;Damoiselle de la Vie|Sorcier|Soigne les chevaliers coûteux|Soins puis magie de soutien','Économie|Choisis fermes ou industrie selon les synergies;Écuries|Débloque les chevaliers par étapes;Vœux|Vérifie les vœux avant d’empiler la cavalerie élite','Économie;Cavalerie et chevalerie;Défense et alliances','Respecte les vœux et le plafond des paysans ; charges répétées plutôt que mêlée prolongée.');
addRace('chorfs','Nains du Chaos','chaos-dwarfs','⚒','Industrie & artillerie','gun',`
lab|Travailleurs gobelins|Goblin Labourers|front|1|C|cheap hold
orc|Travailleurs orques|Orc Labourers|front|1|B|cheap infantry
hob|Hobgobelins|Hobgoblin Cutthroats|front|1|B|cheap shield hold
hb|Archers hobgobelins|Hobgoblin Archers|archer|2|B|range infantry
war|Guerriers nains du Chaos|Chaos Dwarf Warriors|front|2|A|hold armor shield
blun|Tromblons|Chaos Dwarf Blunderbusses|gun|2|S|armor infantry
magma|Canon à magma|Magma Cannon|artillery|3|S|infantry range
guard|Garde infernale|Infernal Guard|front|3|A|hold armor shield
fire|Garde infernale (glaives de feu)|Infernal Guard (Fireglaives)|gun|4|S|armor large
bull|Centaure-taureaux (armes lourdes)|Bull Centaur Renders (Great Weapons)|mobile|4|S|fast armor large
dread|Mortier Tremble-effroi|Dreadquake Mortar|artillery|5|S|infantry range
`,'lab:4 orc:4 hob:4 hb:5 blun:2;war:6 hob:3 blun:5 magma:3 hb:2;guard:6 fire:5 blun:3 bull:2 dread:2 magma:1','Sorcier-prophète|Seigneur secondaire|Magie de Hashut et soutien du tir|Sorts de zone et buffs;Castellan infernal|Héros|Protège et soutient les tireurs|Tir et survie;Sorcier démoniste|Sorcier|Affaiblit les ennemis avant le feu|Magie de Hashut','Avant-postes|Produis les matières premières;Usines|Transforme les ressources et produis armements;Tours|Développe les chaînes de recrutement;Manufacture|Augmente les capacités nécessaires','Économie et main-d’œuvre;Capacités et tirs;Artillerie et armements','Les plafonds de troupes et l’économie matières premières/armements peuvent empêcher ces compositions.');
addRace('daemons','Démons du Chaos','daemons-of-chaos','♜','Démons polyvalents','flank',`
blue|Horreurs bleues|Blue Horrors of Tzeentch|archer|1|B|cheap range
nurg|Nurglings|Nurglings|front|1|B|cheap hold
blood|Sanguinaires|Bloodletters of Khorne|shock|2|A|armor infantry
daemon|Démonettes|Daemonettes of Slaanesh|shock|2|A|fast armor
plague|Portepestes|Plaguebearers of Nurgle|front|2|A|hold infantry
pink|Horreurs roses|Pink Horrors of Tzeentch|archer|2|A|range infantry
hounds|Chiens de chair|Flesh Hounds of Khorne|mobile|2|A|fast artillery
flamer|Incendiaires de Tzeentch|Flamers of Tzeentch|gun|3|A|armor infantry
exalt|Sanguinaires exaltés|Exalted Bloodletters of Khorne|shock|3|S|armor infantry
thirst|Buveur de sang|Bloodthirster|monster|5|S|fast large armor
`,'nurg:7 blue:6 blood:4 hounds:2;plague:6 pink:5 blood:4 hounds:2 flamer:2;plague:5 exalt:5 pink:3 flamer:3 hounds:2 thirst:1','Héraut de Nurgle|Seigneur secondaire|Soutient la ligne si voie accessible|Survie et buffs;Héraut de Tzeentch|Sorcier|Dégâts et contrôle|Sorts de zone;Cultiste|Héros|Renforce l’armée selon le dieu choisi|Soutien et survie','Colonies|Dédie les régions aux dieux compatibles avec ton plan;Économie|Consolide les revenus;Recrutement|Vérifie les déblocages par gloire','Gloire et accès aux unités;Spécialisation divine;Soutien des unités','Les troupes accessibles dépendent fortement de la gloire et des dieux : exemple de mixte, pas une liste garantie.');
addRace('darkelves','Elfes noirs','dark-elves','♠','Tir perforant & violence','archer',`
spear|Lanciers noirs|Dreadspears|front|1|B|hold shield large
bleak|Épéistes noirs|Bleakswords|front|1|B|hold infantry
rider|Cavaliers noirs|Dark Riders|mobile|1|B|fast artillery
cors|Corsaires des Arches noires|Black Ark Corsairs|shock|2|A|infantry
shard|Sombres-traits (boucliers)|Darkshards (Shields)|archer|2|S|armor range shield
shade|Ombres|Shades|archer|2|S|armor infantry
bolt|Balistes faucheuses|Reaper Bolt Throwers|artillery|3|A|range infantry
guard|Garde noire de Naggarond|Black Guard of Naggarond|front|3|S|hold large armor
exec|Exécuteurs de Har Ganeth|Har Ganeth Executioners|shock|4|A|armor infantry
hydra|Hydre de guerre|War Hydra|monster|4|A|infantry hold
dragon|Dragon noir|Black Dragon|monster|5|S|fast armor
`,'spear:8 bleak:3 shard:6 rider:2;spear:6 shard:5 shade:4 cors:2 bolt:2;guard:5 shade:7 exec:3 bolt:2 hydra:1 dragon:1','Dynaste|Seigneur secondaire|Renfort solide pour armes combinées|Ligne rouge et mobilité;Sorcière|Sorcier|Dégâts de zone ou soutien|Sorts utiles puis économie de magie;Matriarche|Héros|Soutient les mêlées|Survie et soutien','Économie|Revenu et gestion des esclaves;Arches noires|Développe leurs capacités de recrutement;Chaine militaire|Sombres-traits puis Ombres et garde','Revenu;Tirs et ligne;Unités élite','Les Arches noires et les mécaniques spécifiques de chaque faction modifient l’accès aux unités.');
addRace('greenskins','Peaux-vertes','greenskins','☠','Waaagh! & surnombre','flank',`
gob|Gobelins|Goblins|front|1|B|cheap hold shield
boy|Orques|Orc Boyz|front|1|B|hold infantry
arch|Archers gobelins|Goblin Archers|archer|1|B|cheap infantry
wolf|Chevaucheurs de loups|Goblin Wolf Riders|mobile|1|B|fast artillery
squig|Troupeau de squigs|Squig Herd|shock|1|B|fast infantry
night|Gobelins de la nuit (fanatiques)|Night Goblins (Fanatics)|shock|2|A|infantry
big|Kostos orques|Orc Big 'Uns|front|3|A|large hold
troll|Trolls|Trolls|monster|3|A|armor infantry
rock|Catapulte gobeline|Goblin Rock Lobbers|artillery|3|A|infantry range
black|Orques noirs (armes lourdes)|Black Orcs (Great Weapons)|shock|4|S|armor infantry
doom|Catapulte à plongeurs de la mort|Doom Diver Catapults|artillery|4|A|range armor
spider|Arachnarok|Arachnarok Spider|monster|5|S|large armor
`,'gob:3 boy:7 arch:5 wolf:2 squig:2;big:6 boy:3 night:3 troll:3 rock:2 wolf:2;big:5 black:6 troll:3 doom:2 wolf:2 spider:1','Chef de guerre orque|Seigneur secondaire|Combat et commandement|Ligne rouge et mobilité;Chaman orque|Sorcier|Magie de zone du Grand Waaagh!|Pied de Gork et réserve;Chef orque noir|Héros|Fixe les ennemis au contact|Survie et mêlée','Économie|Revenus et pillages pour soutenir les armées;Casernes|Infanterie principale, gobelins ou orques selon le seigneur;Machines et monstres|Ajoute une réponse aux grandes cibles','Économie et Waaagh!;Troupes favorites;Monstres et artillerie','Skarsnik doit déverrouiller les Orques ; les bonus de cuisine, Waaagh! et plans sont propres à certains chefs.');
addRace('kislev','Kislev','kislev','❄','Infanterie hybride & ours','archer',`
kos|Kossars|Kossars|archer|1|A|cheap infantry range
ksp|Kossars (lances)|Kossars (Spears)|archer|2|A|large range
der|Derviches kossovites|Kossovite Dervishes|mobile|1|B|fast artillery
arm|Kossars cuirassés|Armoured Kossars|front|2|A|hold shield
strel|Streltsi|Streltsi|gun|2|A|armor infantry
wing|Lanciers ailés|Winged Lancers|mobile|2|A|fast infantry
tzar|Garde du Tsar|Tzar Guard|front|3|S|hold shield
ice|Garde de glace (glaives)|Ice Guard (Glaives)|archer|3|S|large range
grom|Petit Grom|Little Grom|artillery|4|A|large range armor
bear|Chevaucheurs d’ours|War Bear Riders|mobile|4|S|large armor
elem|Ours élémentaire|Elemental Bear|monster|5|A|large hold
`,'kos:9 ksp:4 arm:4 der:2;arm:5 strel:4 ice:5 wing:3 ksp:2;tzar:5 ice:6 strel:3 bear:3 grom:1 elem:1','Boyard|Seigneur secondaire|Maintient la ligne|Mobilité et unités hybrides;Patriarche|Héros|Soutien et endurance des troupes|Soins et survie;Damoiselle de givre|Sorcier|Ralentit la menace pour faire durer les tirs|Glace ou Tempête et coût des sorts','Économie|Croissance et revenu des colonies;Recrutement|Kossars puis Streltsi et Garde du Tsar;Soutien|Accès aux personnages et unités d’ours','Économie et contrôle;Infanterie hybride;Garde de glace ou ours','Les campagnes d’Ostankya et de Boris ont des recrutements et priorités particuliers.');
addRace('norsca','Norsca','norsca','ᛟ','Raid & monstres','flank',`
mar|Maraudeurs|Marauders|front|1|B|cheap hold
spear|Maraudeurs (lances)|Marauder Spearmen|front|1|B|large hold
dog|Chiens de guerre norses|Norscan Warhounds|mobile|1|B|fast artillery
hunt|Chasseurs maraudeurs (javelots)|Marauder Hunters (Javelins)|archer|2|A|large range
bers|Berserkers maraudeurs|Marauder Berserkers|shock|2|A|infantry
troll|Trolls norses|Norscan Trolls|monster|2|A|armor infantry
skin|Loups-garous|Skin Wolves|mobile|3|S|fast large armor
champ|Champions maraudeurs|Marauder Champions|front|3|A|hold armor
fimir|Fimir (armes lourdes)|Fimir Warriors (Great Weapons)|shock|4|A|armor large
mam|Mammouth de guerre|War Mammoth|monster|5|S|infantry armor
`,'mar:8 spear:5 dog:3 hunt:3;mar:5 spear:3 bers:4 troll:3 hunt:2 skin:2;champ:6 fimir:4 skin:4 mam:3 hunt:2','Chef maraudeur|Seigneur secondaire|Combat de mêlée|Mobilité et buffs;Chaman-sorcier|Sorcier|Contrôle ou dégâts de zone|Sorts importants puis réduction du coût;Skin Wolf Werekin|Héros|Mobilité et élimination des menaces|Survie et attaque','Économie|Combine revenus, raids et pillages;Troupes|Maraudeurs et chasseurs puis monstres;Frontières|Protège les revenus avant de lancer de nouvelles guerres','Économie;Mêlée et monstres;Soutien des personnages','Les unités de monstres et récompenses de campagne sont différentes selon les chefs.');
addRace('nurgle','Nurgle','nurgle','☣','Attrition & soins','melee',`
nurg|Nurglings|Nurglings|front|1|B|cheap hold
dog|Chiens du Chaos (poison)|Chaos Warhounds (Poison)|mobile|1|A|fast artillery
plague|Portepestes|Plaguebearers of Nurgle|front|2|A|hold infantry
for|Déchus de Nurgle|Forsaken of Nurgle|shock|2|A|armor infantry
toad|Crapauds de la peste|Plague Toads of Nurgle|monster|2|B|fast infantry
fly|Mouches de Nurgle|Rot Flies|mobile|2|B|fast artillery
beast|Bête de Nurgle|Beast of Nurgle|monster|2|A|hold infantry
ex|Portepestes exaltés|Exalted Plaguebearers of Nurgle|front|3|S|hold infantry
spawn|Enfants de Nurgle|Spawn of Nurgle|monster|3|A|hold infantry
soul|Broyeur d’âmes de Nurgle|Soul Grinder of Nurgle|artillery|4|S|range infantry
unclean|Grand Immonde|Great Unclean One|monster|5|S|hold armor
`,'nurg:8 plague:5 dog:3 toad:3;plague:6 ex:4 for:3 beast:2 spawn:2 fly:2;ex:6 for:3 spawn:3 soul:3 unclean:2 fly:2','Héraut de Nurgle|Seigneur secondaire|Soutien d’endurance|Soins et buffs;Plagueridden|Sorcier|Soins et dégâts de zone|Magie de Nurgle;Cultiste|Héros|Protège l’armée et appuie la mêlée|Soutien et résistance','Économie|Revenus et infections selon les chaînes;Recrutement|Prévois le cycle des bâtiments et le stock de troupes;Pestes|Adapte les concoctions à la guerre','Économie et infections;Pestes et endurance;Déblocage des monstres','Recrutement par stocks et cycles : le niveau de bâtiment seul ne garantit pas la disponibilité.');
addRace('ogres','Royaumes Ogres','ogre-kingdoms','♟','Charges & gros gabarits','flank',`
gnob|Gnoblars|Gnoblars|front|1|B|cheap hold
trap|Trappeurs gnoblars|Gnoblar Trappers|archer|2|B|cheap range
bull|Buffles ogres (poings de fer)|Ogre Bulls (Ironfists)|front|2|A|hold shield
dual|Buffles ogres (armes doubles)|Ogre Bulls (Dual Weapons)|shock|2|A|infantry
cat|Dents de sabre|Sabretusk Pack|mobile|2|B|fast artillery
scrap|Catapulte gnoblar|Gnoblar Scraplauncher|artillery|2|A|infantry range
mourn|Cavalerie férox (armes lourdes)|Mournfang Cavalry (Great Weapons)|mobile|3|A|armor large
iron|Ventre-durs|Ironguts|shock|3|S|armor infantry
lead|Crache-plomb|Leadbelchers|gun|3|S|armor range
stone|Mastauroc|Stonehorn|monster|5|S|infantry armor
blast|Boute-fer|Ironblaster|artillery|5|S|armor large range
`,'gnob:7 bull:5 dual:4 trap:2 cat:1;bull:6 iron:5 lead:4 mourn:2 scrap:2;bull:4 iron:5 lead:4 mourn:3 stone:2 blast:1','Tyran|Seigneur secondaire|Grosse menace de mêlée|Mobilité et survie;Boucher|Sorcier|Soutien et soins via Grande Gueule|Sorts clés et réserve;Chasseur|Héros|Traque les grandes menaces|Mobilité et dégâts','Camps|Concentre les recrutements militaires;Nourriture|Sécurise le ravitaillement des armées;Économie|Finance les unités coûteuses','Camps et revenus;Mêlée et charge;Poudre et monstres','Les camps, la viande et les contrats changent la progression ; attention au coût et aux petites unités adverses.');
addRace('tomb','Rois des Tombes','tomb-kings','☥','Squelettes & constructions','archer',`
skel|Guerriers squelettes|Skeleton Warriors|front|1|B|cheap hold
spear|Lanciers squelettes|Skeleton Spearmen|front|1|B|cheap large hold
bow|Archers squelettes|Skeleton Archers|archer|1|B|range infantry
chariot|Chars squelettes|Skeleton Chariots|mobile|2|A|fast infantry
guard|Garde des tombes|Tomb Guard|front|3|A|hold shield
halb|Garde des tombes (hallebardes)|Tomb Guard (Halberds)|front|3|A|hold large armor
ush|Ushabti|Ushabti|shock|3|A|armor infantry
great|Ushabti (grands arcs)|Ushabti (Great Bows)|archer|3|S|large armor range
scorp|Scorpion des tombes|Tomb Scorpion|monster|4|A|infantry armor
casket|Arche des âmes damnées|Casket of Souls|artillery|4|S|range infantry
necro|Nécrosphinx|Necrosphinx|monster|5|S|large armor
`,'skel:7 spear:7 bow:4 chariot:1;guard:4 spear:4 bow:4 ush:3 chariot:2 great:2;halb:5 guard:3 great:4 ush:3 scorp:2 casket:1 necro:1','Roi des tombes|Seigneur secondaire|Commandement et soutien de ligne|Capacité d’armée et buffs;Prêtre liche|Sorcier|Soutient les troupes sans tenir la première ligne|Sorts de Nehekhara et réserve;Nécrotecte|Héros|Soutien des constructions|Soins et buffs des constructions','Capacités|Débloque progressivement les bâtiments qui augmentent les plafonds;Dynasties|Recherche les capacités d’armée;Économie|Finance les bâtiments élites','Dynasties et armées;Plafonds de troupes;Constructions','Sans entretien conventionnel, mais plafonds d’unités et d’armées stricts. L’arche est spéciale : vérifier le rite.');
addRace('tzeentch','Tzeentch','tzeentch','✴','Magie, barrières & tir','archer',`
blue|Horreurs bleues|Blue Horrors of Tzeentch|archer|1|B|cheap range
pink|Horreurs roses|Pink Horrors of Tzeentch|archer|2|A|range infantry
for|Déchus de Tzeentch|Forsaken of Tzeentch|front|2|A|hold infantry
scream|Hurleurs|Screamers of Tzeentch|mobile|2|A|fast large
fury|Furies de Tzeentch|Chaos Furies (Tzeentch)|mobile|1|B|fast artillery
spawn|Enfants de Tzeentch|Spawn of Tzeentch|monster|3|A|hold armor
ex|Horreurs roses exaltées|Exalted Pink Horrors of Tzeentch|archer|3|S|range infantry
flam|Incendiaires|Flamers of Tzeentch|gun|3|S|armor infantry
soul|Broyeur d’âmes de Tzeentch|Soul Grinder of Tzeentch|monster|4|A|large armor
lord|Duc du changement|Lord of Change|monster|5|S|fast armor
`,'blue:11 pink:4 fury:4;for:6 pink:6 flam:3 scream:2 spawn:2;for:5 ex:6 flam:4 scream:2 soul:1 lord:1','Héraut de Tzeentch|Seigneur secondaire|Sorcier et contrôle des ennemis|Sorts et réserve;Iridescent Horror|Sorcier|Soutien de dégâts magiques|Magie de Tzeentch;Cultiste|Héros|Appui et survie de l’armée|Soutien des troupes','Économie|Revenus et réserve de grimoires;Recrutement|Horreurs, Déchus puis Incendiaires;Magie|Débloque les personnages de soutien','Grimoires et économie;Tir et barrières;Magie et monstres','Le Changelin dépend de cultes et stratagèmes, pas des colonies ordinaires.');
addRace('undead','Légions des morts-vivants','undead-legions','☠','Magie & morts-vivants','melee',`
zom|Zombies|Zombies|front|1|B|cheap hold
skel|Squelettes|Skeleton Warriors|front|1|B|cheap hold
spear|Lanciers squelettes|Skeleton Spearmen|front|1|B|large hold
bow|Archers squelettes|Skeleton Archers|archer|1|B|range infantry
grave|Gardes des cryptes|Grave Guard|front|3|A|hold armor
ush|Ushabti|Ushabti|shock|3|A|armor infantry
blood|Chevaliers de sang|Blood Knights|mobile|4|S|fast large armor
mor|Morghasts Harbingers|Morghast Harbingers|monster|4|S|fast armor
titan|Titan de Khemri|Khemric Titan|monster|5|A|hold armor
`,'zom:7 skel:4 spear:5 bow:3;grave:6 spear:3 bow:4 ush:4 mor:2;grave:6 ush:4 mor:4 blood:3 titan:2','Seigneur vampire|Seigneur secondaire|Mélange de magie et mêlée|Sorts et résistance;Nécromancien|Sorcier|Soutien des morts-vivants|Soins puis invocations;Prêtre liche|Sorcier|Soutien de la ligne|Sorts utiles','Économie|Priorité aux ressources nécessaires aux mécanismes de Nagash;Recrutement|Débloque les lignées de morts-vivants compatibles;Mécanique unique|Vérifie les conditions des unités spécialisées','Déblocages de campagne;Soutien des morts-vivants;Constructions et élite','Roster mixte : les déblocages propres à Nagash ne sont pas modélisés. Vérifie chaque unité et héros.');
addRace('coast','Côte Vampire','vampire-coast','⚓','Poudre noire & monstres','gun',`
deck|Pirates zombies (sabres)|Zombie Pirate Deckhand Mob|front|1|B|cheap hold
pole|Pirates zombies (armes d’hast)|Zombie Pirate Deckhand Mob (Polearms)|front|1|B|large hold
gun|Pirates zombies (pistolets)|Zombie Pirate Gunnery Mob|gun|1|B|infantry range
dogs|Chiens de mer|Scurvy Dogs|mobile|2|B|fast artillery
hand|Pirates zombies (arquebuses)|Zombie Pirate Gunnery Mob (Handgunners)|gun|3|S|armor range
mort|Mortiers|Mortars|artillery|2|A|infantry range
carr|Caronades|Carronades|artillery|3|A|large armor range
depth|Gardes des profondeurs|Depth Guard|front|4|A|hold armor
prom|Prométhéens pourrissants|Rotting Prometheans|monster|4|A|hold large
necro|Colosse nécrofex|Necrofex Colossus|artillery|4|S|armor large range
lev|Léviathan pourrissant|Rotting Leviathan|monster|5|A|hold armor
`,'deck:6 pole:5 gun:6 dogs:2;pole:5 hand:7 mort:3 carr:2 dogs:2;depth:4 pole:2 hand:6 necro:4 carr:1 prom:1 lev:1','Amiral vampire|Seigneur secondaire|Soutient troupes et tir|Ligne rouge et mobilité;Artilleur revenant|Héros|Soutien des armes à feu|Munitions et bonus de tir;Capitaine vampire|Sorcier|Soins ou magie des Profondeurs|Sorts utiles puis réserve','Navire|Développe les chaînes de recrutement embarqué;Économie|Ports et criques pirates lorsque accessibles;Armes à feu|Priorise les arquebuses, mortiers puis colosses','Revenu et navire;Tirs et munitions;Monstres et artillerie','Le développement du navire et les criques modifient l’accès aux unités. Les couloirs de tir sont essentiels.');
addRace('warriors','Guerriers du Chaos','warriors-of-chaos','⛧','Troupes vétéranes & mêlée','flank',`
mar|Maraudeurs|Marauders|front|1|B|cheap hold
great|Maraudeurs (armes lourdes)|Marauders (Great Weapons)|shock|1|B|armor infantry
dog|Chiens du Chaos|Chaos Warhounds|mobile|1|B|fast artillery
war|Guerriers du Chaos|Chaos Warriors|front|2|A|hold armor shield
halb|Guerriers du Chaos (hallebardes)|Chaos Warriors (Halberds)|front|2|A|large hold armor
gw|Guerriers du Chaos (armes lourdes)|Chaos Warriors (Great Weapons)|shock|2|A|armor infantry
troll|Trolls du Chaos|Chaos Trolls|monster|3|B|armor infantry
knight|Chevaliers du Chaos|Chaos Knights|mobile|3|A|fast armor
chosen|Élus|Chosen|front|4|S|hold armor
chgw|Élus (armes lourdes)|Chosen (Great Weapons)|shock|4|S|armor infantry
chhal|Élus (hallebardes)|Chosen (Halberds)|front|4|S|large armor hold
champ|Aspirants champions|Aspiring Champions|front|4|S|hold armor
`,'mar:9 great:6 dog:4;war:6 halb:4 gw:4 knight:3 troll:2;chosen:5 chhal:4 chgw:4 knight:4 champ:2','Seigneur du Chaos|Seigneur secondaire|Mêlée et commandement|Survie et buffs de troupe;Héros exalté|Héros|Fixe les grandes menaces|Survie et dégâts;Sorcier du Chaos|Sorcier|Dégâts de zone ou soutien, si autorisé|Sorts principaux','Forteresses sombres|Développe les points essentiels à l’économie;Bandes de guerre|Fais gagner de l’expérience aux troupes et promeus-les;Vassaux|Sécurise des frontières utiles','Économie et âmes;Promotions et dons du Chaos;Unités vétéranes','Bandes de guerre : les promotions nécessitent expérience, recherches et allégeance. Les sorciers sont incompatibles avec Khorne.');
addRace('wood','Elfes sylvains','wood-elves','♣','Tir mobile & esprits','archer',`
et|Garde éternelle|Eternal Guard|front|1|B|hold large
dry|Dryades|Dryads|front|2|A|hold infantry
glade|Gardes sylvains|Glade Guard|archer|2|A|range infantry
star|Gardes sylvains (flèches stellaires)|Glade Guard (Starfire Shafts)|archer|2|A|armor range
rider|Cavaliers sylvains|Glade Riders|mobile|2|B|fast artillery
kin|Lémures|Tree Kin|front|2|A|hold armor
ward|Danseurs de guerre|Wardancers|shock|2|A|infantry
way|Forestiers|Waywatchers|archer|3|S|armor range
wild|Cavaliers sauvages|Wild Riders|mobile|3|A|fast infantry
treeman|Homme-arbre|Treeman|monster|5|S|hold armor
dragon|Dragon des forêts|Forest Dragon|monster|5|A|fast armor
`,'et:6 dry:3 glade:8 rider:2;kin:4 et:4 star:6 ward:2 wild:3;kin:5 way:7 wild:3 treeman:2 dragon:2','Seigneur sylvain|Seigneur secondaire|Soutient les archers mobiles|Tir et mobilité;Chanteuse de sorts|Sorcier|Soins ou contrôle selon le domaine|Sorts clés;Capitaine sylvain|Héros|Soutien des archers ou de mêlée|Mobilité et dégâts','Forêts magiques|Restaure la santé de la forêt et maîtrise les environs;Recrutement|Développe les chaînes de tireurs et d’esprits;Économie|Ne traite pas les avant-postes comme des provinces classiques','Santé et économie des forêts;Tir et mobilité;Esprits et unités élites','Drycha favorise les esprits et limite les Elfes ; adapte la liste à ses troupes réellement disponibles.');
