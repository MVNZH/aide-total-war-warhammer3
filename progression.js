/* Skill tree links and mounts, provinces, and where each unit is recruited. */
// Tree page on twdatabase.com, then the mounts with the rank that unlocks them.
const SKILL_TREES={
"thorek":["skill-planner/thorek-ironbrow",[[9,"Anvil of Doom"]]],
"gelt":["skill-planner/balthasar-gelt",[[7,"Barded Warhorse"],[16,"Quicksilver"]]],
"franz":["skill-planner/emperor-karl-franz",[[4,"Barded Warhorse"],[12,"Imperial Pegasus"],[16,"Deathclaw"]]],
"tyrion":["skill-planner/tyrion",[[7,"Malhandir"]]],
"miao":["skill-planner/miao-ying-the-storm-dragon",[]],
"ikit":["skill-planner/ikit-claw",[[7,"Doom-Flayer"],[15,"Doomwheel"]]],
"gorrok":["skill-planner/gor-rok",[]],
"vlad":["skill-planner/vlad-von-carstein",[]],
"nkari":["skill-planner/nkari",[]],
"skarbrand":["skill-planner/skarbrand-the-exiled",[]],
"katarin":["skill-planner/tzarina-katarin",[[8,"Warhorse"],[14,"War Bear"],[18,"Frost Wyrm"],[23,"Ice Court Sled"]]],
"zhao":["skill-planner/zhao-ming-the-iron-dragon",[]],
"kugath":["skill-planner/kugath-plaguefather",[]],
"kairos":["skill-planner/kairos-fateweaver",[]],
"daemon-prince":["skill-planner/daemon-prince-daemons-of-chaos",[]],
"kostaltyn":["skill-planner/kostaltyn",[[5,"Warhorse"],[11,"War Bear"]]],
"boris":["skill-planner/boris-ursus",[[5,"Warhorse"],[11,"Urskin"]]],
"ostankya":["skill-planner/mother-ostankya",[]],
"yuan":["skill-planner/yuan-bo-the-jade-dragon",[]],
"bhashiva":["skill-planner/bhashiva-the-white-tiger",[]],
"skulltaker":["skill-planner/skulltaker",[[6,"Blood Throne"],[9,"Kuhl'tyran"]]],
"arbaal":["skill-planner/arbaal-the-undefeated",[[10,"Flesh Hound of Khorne"]]],
"tamurkhan":["skill-planner/tamurkhan-the-maggot-lord",[[15,"Bubebolos"]]],
"epidemius":["skill-planner/epidemius",[]],
"glottkin":["skill-planner/the-glottkin",[]],
"changeling":["skill-planner/the-changeling",[]],
"dechala":["skill-planner/dechala-the-denied-one",[]],
"masque":["skill-planner/the-masque-of-slaanesh",[]],
"belakor":["skill-planner/belakor",[]],
"greasus":["skill-planner/greasus-goldtooth",[]],
"skrag":["skill-planner/skrag-the-slaughterer",[]],
"golgfag":["skill-planner/golgfag-maneater",[]],
"astragoth":["skill-planner/astragoth-ironhand",[]],
"drazhoath":["skill-planner/drazhoath-the-ashen",[[11,"Cinderbreath"]]],
"zhatan":["skill-planner/zhatan-the-black",[[7,"Great Taurus"],[11,"Lammasu"]]],
"archaon":["skill-planner/archaon-the-everchosen",[[10,"Dorghar"]]],
"kholek":["skill-planner/kholek-suneater",[]],
"sigvald":["skill-planner/prince-sigvald-the-magnificent",[]],
"azazel":["skill-planner/azazel",[]],
"festus":["skill-planner/festus-the-leechlord",[]],
"valkia":["skill-planner/valkia-the-bloody",[]],
"vilitch":["skill-planner/vilitch-the-curseling",[]],
"volkmar":["skill-planner/volkmar-the-grim",[[4,"Barded Warhorse"],[16,"War Altar of Sigmar"]]],
"wulfhart":["skill-planner/markus-wulfhart",[]],
"elspeth":["skill-planner/elspeth-von-draken",[[7,"Barded Warhorse"],[16,"Carmine Dragon"]]],
"todbringer":["skill-planner/boris-todbringer",[[4,"Barded Warhorse"],[12,"Imperial Pegasus"],[16,"Imperial Griffon"]]],
"thorgrim":["skill-planner/thorgrim-grudgebearer",[]],
"ungrim":["skill-planner/ungrim-ironfist",[]],
"belegar":["skill-planner/belegar-ironhammer",[]],
"grombrindal":["skill-planner/grombrindal-the-white-dwarf",[]],
"malakai":["skill-planner/malakai-makaisson",[]],
"mannfred":["skill-planner/mannfred-von-carstein",[[8,"Barded Nightmare"],[10,"Hellsteed"],[18,"Zombie Dragon"],[22,"Ashigaroth, Gorger Upon the Meek"]]],
"kemmler":["skill-planner/heinrich-kemmler",[[8,"Barded Nightmare"]]],
"isabella":["skill-planner/isabella-von-carstein",[[8,"Barded Nightmare"],[10,"Hellsteed"]]],
"ghorst":["skill-planner/helman-ghorst",[[8,"The Brothers Ghorst Corpse Cart"]]],
"neferata":["skill-planner/neferata",[[8,"Barded Nightmare"],[10,"Hellsteed"],[18,"Zombie Dragon"],[20,"Coven Throne"],[22,"Nagadron, the Adevore"]]],
"grimgor":["skill-planner/grimgor-ironhide",[]],
"azhag":["skill-planner/azhag-the-slaughterer",[[14,"Skullmuncha"]]],
"wurrzag":["skill-planner/wurrzag",[[10,"Spleenrippa"]]],
"skarsnik":["skill-planner/skarsnik",[]],
"grom":["skill-planner/grom-the-paunch",[]],
"gorbad":["skill-planner/gorbad-ironclaw",[[6,"Gnarla"]]],
"louen":["skill-planner/king-louen-leoncoeur",[[1,"Barded Warhorse"],[8,"Royal Pegasus"],[14,"Beaquis"]]],
"alberic":["skill-planner/alberic-de-bordeleaux",[[1,"Barded Warhorse"],[8,"Royal Pegasus"],[14,"Tempete"]]],
"fay":["skill-planner/fay-enchantress",[[5,"Silvaron"]]],
"repanse":["skill-planner/repanse-de-lyonesse",[[1,"Suleman"]]],
"khazrak":["skill-planner/khazrak-the-one-eye",[[8,"Tuskgor Chariot"],[12,"Razorgor Chariot"]]],
"malagor":["skill-planner/malagor-the-dark-omen",[]],
"morghur":["skill-planner/morghur-the-shadowgave",[]],
"taurox":["skill-planner/taurox-the-brass-bull",[]],
"orion":["skill-planner/orion",[]],
"durthu":["skill-planner/durthu",[]],
"drycha":["skill-planner/drycha",[]],
"sisters":["skill-planner/sisters-of-twilight",[]],
"wulfrik":["skill-planner/wulfrik-the-wanderer",[[4,"Norscan Warhorse"],[10,"Marauder Chariot"],[18,"War Mammoth"]]],
"throgg":["skill-planner/throgg",[]],
"sayl":["skill-planner/sayl-the-faithless",[[4,"Norscan Warhorse"],[10,"Marauder Chariot"],[22,"War Mammoth (Warshrine)"]]],
"teclis":["skill-planner/teclis",[[11,"Barded Ithilmar Steed"],[18,"Arcane Phoenix"]]],
"alarielle":["skill-planner/alarielle-the-radiant",[[7,"Barded Ithilmar Steed"],[16,"Great Eagle"]]],
"alith":["skill-planner/alith-anar",[]],
"eltharion":["skill-planner/eltharion-the-grim",[[8,"Barded Ithilmar Steed"],[14,"Stormwing"]]],
"imrik":["skill-planner/imrik",[[1,"Mautererius"],[14,"Minaithnir"]]],
"aislinn":["skill-planner/sea-lord-aislinn",[[10,"Skycutter Chariot"],[18,"Star Dragon"]]],
"malekith":["skill-planner/malekith",[[7,"Cold One"],[10,"Cold One Chariot"],[18,"Seraphon"]]],
"morathi":["skill-planner/morathi",[[12,"Sulephet"]]],
"hellebron":["skill-planner/crone-hellebron",[[4,"Dark Steed"],[10,"Cauldron of Blood"],[14,"Manticore"]]],
"malus":["skill-planner/malus-darkblade",[[7,"Spite"]]],
"lokhir":["skill-planner/lokhir-fellheart",[[18,"Maelstrom"]]],
"rakarth":["skill-planner/rakarth",[[6,"Scourgerunner Chariot"],[9,"Manticore"],[16,"Bracchus"]]],
"mazda":["skill-planner/lord-mazdamundi",[[18,"Zlaaq"]]],
"kroq":["skill-planner/kroq-gar",[[7,"Cold One"],[10,"Horned One"],[18,"Grymloq"]]],
"tehenhauin":["skill-planner/tehenhauin",[[7,"Horned One"],[10,"Ripperdactyl"],[20,"Ancient Stegadon (Engine of the Gods)"]]],
"nakai":["skill-planner/nakai-the-wanderer",[]],
"tiktaqto":["skill-planner/tiktaqto",[]],
"oxyotl":["skill-planner/oxyotl",[]],
"queek":["skill-planner/queek-headtaker",[]],
"skrolk":["skill-planner/lord-skrolk",[[10,"Cauldron of a Thousand Poxes"]]],
"snikch":["skill-planner/deathmaster-snikch",[]],
"throt":["skill-planner/throt-the-unclean",[[14,"Brood Horror"]]],
"tretch":["skill-planner/tretch-craventail",[]],
"thanquol":["skill-planner/thanquol",[[10,"Boneripper (Warpfire Braziers)"],[16,"Boneripper (Warpfire Projectors)"]]],
"settra":["skill-planner/settra-the-imperishable",[[4,"Skeletal Steed"],[14,"Khemrian Warsphinx"],[18,"Chariot of the Gods"]]],
"khalida":["skill-planner/high-queen-khalida",[[10,"Skeleton Chariot"],[14,"Necroserpent"]]],
"khatep":["skill-planner/grand-hierophant-khatep",[[7,"Skeletal Steed"],[14,"Skeleton Chariot"],[18,"Casket of Souls"]]],
"arkhan":["skill-planner/arkhan-the-black",[[7,"Skeletal Steed"],[14,"Skeleton Chariot"],[22,"Razarak, the Doom of Traitors"]]],
"harkon":["skill-planner/luthor-harkon",[[18,"Death Shriek Terrorgheist"]]],
"noctilus":["skill-planner/count-noctilus",[[18,"Necrofex Colossus"]]],
"aranessa":["skill-planner/aranessa-saltspite",[[10,"Rotting Promethean"]]],
"cylostra":["skill-planner/cylostra-direfin",[[18,"Rotting Leviathan"]]],
"nagash":["skill-planner/nagash",[]]};
const HERO_TREES={
"dwarfs|Seigneur":["skill-planner/lord-dwarfs"],
"dwarfs|Maître Ingénieur":["skill-planner/master-engineer"],
"Thane":["skill-planner/thane"],
"Maître des Runes":["skill-planner/runesmith"],
"Seigneur des Runes":["skill-planner/runelord"],
"Tueur de Dragons":["skill-planner/dragon-slayer"],
"Général de l’Empire":["skill-planner/general-of-the-empire"],
"Prêtre-Guerrier":["skill-planner/warrior-priest"],
"Sorcier de Jade":["skill-planner/jade-wizard"],
"Sorcier Lumineux":["skill-planner/light-wizard"],
"Sorcier Flamboyant":["skill-planner/bright-wizard"],
"Capitaine de l’Empire":["skill-planner/empire-captain"],
"Ingénieur":["skill-planner/engineer"],
"Technomage":["skill-planner/warlock-engineer"],
"Chef de Guerre orque":["skill-planner/orc-warboss"],
"Chaman Orque":["skill-planner/orc-shaman"],
"Grand Chef Orque Noir":["skill-planner/black-orc-big-boss"],
"Chaman Gobelin de la Nuit":["skill-planner/night-goblin-shaman"],
"Despote":["skill-planner/dreadlord-sword-shield"],
"Sorcière":["skill-planner/sorceress-dark"],
"Matriarche":["skill-planner/death-hag"]};
// Montures des autres personnages : [rang, monture], noms français et rangs des tables du jeu 9.0.6.
const HERO_MOUNTS={
dwarfs:{"Seigneur des Runes":[[14,"Enclume du Destin"]]},
empire:{"Général de l’Empire":[[4,"Cheval de guerre bardé"],[12,"Pégase Impérial"],[16,"Griffon Impérial"]],"Prêtre-Guerrier":[[4,"Cheval de guerre bardé"]],"Sorcier de Jade":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Sorcier Lumineux":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Sorcier Flamboyant":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Capitaine de l’Empire":[[4,"Cheval de guerre bardé"],[12,"Pégase Impérial"]],"Ingénieur":[[7,"Cheval de guerre bardé"],[13,"Coursier Mécanique"]],"Maître Ingénieur":[[7,"Cheval de guerre bardé"],[13,"Coursier Mécanique"],[20,"Tank à vapeur"]],"Sorcier d’Or":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Sorcier Céleste":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Sorcier Gris":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]],"Sorcier d’Ambre":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"],[22,"Griffon Impérial"]],"Sorcier d’Améthyste":[[7,"Cheval de guerre bardé"],[16,"Pégase Impérial"]]},
elves:{"Prince":[[7,"Coursier Elfique en ithilmar"],[12,"Grand Aigle"],[14,"Griffon"],[16,"Dragon solaire"],[20,"Dragon stellaire"]],"Noble":[[7,"Coursier Elfique en ithilmar"],[12,"Char en ithilmar"],[12,"Grand Aigle"]],"Mage (Vie)":[[7,"Coursier Elfique en ithilmar"],[14,"Char en ithilmar"]],"Mage (Feu)":[[7,"Coursier Elfique en ithilmar"],[14,"Char en ithilmar"],[22,"Dragon solaire"]],"Archimage (Vie)":[[11,"Coursier Elfique en ithilmar"],[14,"Char en ithilmar"],[16,"Grand Aigle"],[22,"Dragon lunaire"]]},
cathay:{"Seigneur Magistrat":[[4,"Cheval de guerre"],[10,"Lanterne Céleste"]],"Alchimiste":[[7,"Cheval de guerre"],[15,"Lanterne Céleste"]],"Astromancien":[[5,"Cheval de guerre"],[13,"Grand Oiseau de Lune"],[18,"Boussole de guerre de Wu Xing"]],"Seigneur Shugengan au Sang de Dragon":[[5,"Cheval de guerre"],[15,"Longma de Jade"]]},
skaven:{"Technomaître":[[7,"Ratasphère"],[15,"Roue Infernale"]],"Prêtre de la Peste":[[11,"Chaudron des Mille Véroles"],[16,"Creuset de la Peste"]],"Prophète Gris":[[16,"Cloche Hurlante"]]},
lizards:{"Sang Ancien Saurus":[[7,"Sang-froid"],[18,"Carnosaure"]],"Vétéran Scarifié Saurus":[[7,"Sang-froid"],[18,"Carnosaure"]],"Prêtre skink":[[14,"Téradon"],[22,"Stégadon"],[24,"Stégadon ancestral"],[27,"Stégadon ancestral (Machine des Dieux)"]]},
vampires:{"Nécromancien":[[8,"Cauchemar"],[10,"Charrette macabre"],[13,"Charrette macabre (Brasero Infernal)"],[16,"Charrette macabre (Bourdon Maudit)"]],"Roi Revenant":[[4,"Coursier Squelette bardé"]]},
slaanesh:{"Héraut de Slaanesh":[[5,"Monture de Slaanesh"],[12,"Coursier démoniaque"],[16,"Char Traqueur"],[22,"Char Traqueur Exalté"]],"Cultiste":[[4,"Destrier du Chaos"],[14,"Autel de Guerre du Chaos"]],"Tentatrice (Ombres)":[[5,"Monture de Slaanesh"],[12,"Coursier démoniaque"],[16,"Char Traqueur"],[22,"Char Traqueur Exalté"]],"Tentatrice (Slaanesh)":[[5,"Monture de Slaanesh"],[12,"Coursier démoniaque"],[16,"Char Traqueur"],[22,"Char Traqueur Exalté"]]},
khorne:{"Héraut de Khorne":[[9,"Dévastateur"],[9,"Trône de sang"]],"Faucheur de Sang":[[9,"Dévastateur"],[9,"Trône de sang"]],"Cultiste de Khorne":[[4,"Destrier du Chaos"],[14,"Autel de Guerre du Chaos"]]},
kislev:{"Boyard":[[5,"Cheval de guerre"],[11,"Ours de guerre"]],"Patriarche":[[5,"Cheval de guerre"],[11,"Ours de guerre"]],"Demoiselle de Givre":[[8,"Cheval de guerre"],[14,"Ours de guerre"]]},
nurgle:{"Héraut de Nurgle":[[7,"Palanquin de Nurgle"],[11,"Mouche à Peste"]],"Pouacre":[[11,"Palanquin de Nurgle"],[15,"Mouche à Peste"]],"Cultiste":[[4,"Destrier du Chaos"],[14,"Autel de Guerre du Chaos"]]},
tzeentch:{"Héraut de Tzeentch":[[6,"Disque de Tzeentch"],[16,"Char Incendiaire"]],"Horreur irisée":[[6,"Disque de Tzeentch"],[16,"Char Incendiaire"]],"Cultiste":[[4,"Destrier du Chaos"],[14,"Autel de Guerre du Chaos"]]},
daemons:{"Héraut de Nurgle":[[7,"Palanquin de Nurgle"],[11,"Mouche à Peste"]],"Héraut de Tzeentch":[[6,"Disque de Tzeentch"],[16,"Char Incendiaire"]]},
warriors:{"Seigneur du Chaos":[[4,"Destrier du Chaos"],[10,"Char du Chaos"],[14,"Manticore"],[18,"Dragon du Chaos"]],"Héros Exalté":[[4,"Destrier du Chaos"],[12,"Char du Chaos"],[14,"Manticore"]],"Sorcier du Chaos":[[4,"Destrier du Chaos"],[14,"Autel de Guerre du Chaos"],[18,"Manticore"]]},
ogres:{"Chasseur":[[15,"Mastauroc"]]},
chorfs:{"Sorcier-Prophète":[[10,"Grand Taurus"],[15,"Lammasu"],[19,"Taurus Calamitas"]],"Sorcier Artisan démoniaque":[[10,"Grand Taurus"],[15,"Lammasu"],[19,"Taurus Calamitas"]]},
greenskins:{"Chef de Guerre orque":[[6,"Sanglier de guerre"],[10,"Char à Sangliers Orque"],[15,"Vouivre"]],"Chaman Orque":[[6,"Sanglier de guerre"]],"Grand Chef Orque Noir":[[4,"Sanglier de guerre"]]},
bretonnia:{"Seigneur":[[1,"Cheval de guerre bardé"],[8,"Pégase Royal"],[14,"Hippogriffe"]],"Paladin":[[1,"Cheval de guerre bardé"],[8,"Pégase"]],"Damoiselle (Vie)":[[5,"Cheval de guerre bardé"],[10,"Licorne"]],"Prophétesse (Vie)":[[5,"Cheval de guerre bardé"],[13,"Pégase Royal"]]},
beastmen:{"Seigneur des Bêtes":[[8,"Char à Sangleboucs"],[12,"Char à Razorgor"]],"Chaman Bray":[[12,"Char à Sangleboucs"],[16,"Char à Razorgor"]]},
wood:{"Seigneur Sylvain":[[4,"Coursier Elfique"],[10,"Grand Cerf"],[12,"Grand Aigle"],[18,"Dragon des Forêts"]],"Enchanteur":[[7,"Coursier Elfique"],[10,"Licorne"],[16,"Grand Aigle"]],"Capitaine de Clairière":[[4,"Coursier Elfique"],[10,"Grand Cerf"],[12,"Grand Aigle"]]},
norsca:{"Chef de tribu Maraudeur":[[4,"Cheval de guerre norse"],[10,"Char à Maraudeur"],[18,"Mammouth de guerre"]],"Sorcier chaman":[[7,"Cheval de guerre norse"],[14,"Char à Maraudeur"]]},
darkelves:{"Despote":[[4,"Coursier Noir"],[7,"Sang-froid"],[14,"Pégase Noir"],[18,"Dragon noir"]],"Sorcière":[[7,"Coursier Noir"],[11,"Sang-froid"],[16,"Pégase Noir"]],"Matriarche":[[10,"Chaudron de sang"]]},
tomb:{"Roi des Tombes":[[4,"Coursier Squelette"],[10,"Char Squelette"],[14,"Sphinx de guerre de Khemri"]],"Prêtre Liche":[[7,"Coursier Squelette"]],"Nécrotecte":[[10,"Char Squelette"]]},
coast:{"Amiral de la flotte vampire":[[10,"Prométhéen pourrissant"]],"Artilleur revenant":[[10,"Prométhéen pourrissant"]],"Capitaine de flotte vampire":[[10,"Prométhéen pourrissant"]]},
undead:{"Seigneur Vampire":[[8,"Cauchemar bardé"],[10,"Destrier Infernal"],[18,"Dragon Zombie"]],"Nécromancien":[[8,"Cauchemar"],[10,"Charrette macabre"],[13,"Charrette macabre (Brasero Infernal)"],[16,"Charrette macabre (Bourdon Maudit)"]],"Prêtre Liche":[[7,"Coursier Squelette"]]}
};
const treeOf=(l,c)=>c?HERO_TREES[l.race+'|'+c.name]||HERO_TREES[c.name]:SKILL_TREES[l.id];
const treeUrl=t=>'https://twdatabase.com/'+t[0];
function cleanCities(raw){
 if(!Array.isArray(raw))return [];
 const safeName=x=>typeof x==='string'?x.trim().slice(0,60):'';
 return raw.slice(0,80).filter(x=>isRecord(x)&&LORDS.some(l=>l.id===own(x,'lordId'))&&safeName(own(x,'name'))).map(x=>{
 const type=x.type==='minor'?'minor':'capital';
 return {lordId:x.lordId,province:safeName(own(x,'province')),name:safeName(x.name),type,purpose:['recruit','economy','frontier'].includes(x.purpose)?x.purpose:'economy',rank:int(own(x,'rank'),1,type==='minor'?3:5,1),slots:int(own(x,'slots'),0,7,2),resource:x.resource===true,control:x.control===true,done:Array.isArray(x.done)?[...new Set(x.done.slice(0,30).filter(y=>typeof y==='string'&&/^[a-z-]{1,24}$/.test(y)))]:[]};
 });
}
const PROVINCE_ROLES=['capital','minor1','minor2','minor3'];
const ROMAN=['','I','II','III','IV','V'];
// Smaller towns of a province: one job each.
const MINOR_CITIES=[["Croissance", "Une seule ville de croissance suffit : toute la province monte plus vite. Remplace-la par du revenu quand tout est au maximum."], ["Revenu", "Le bâtiment qui rapporte le plus d’abord. Un port ou une ressource vaut souvent mieux qu’un bâtiment ordinaire."], ["Défense ou ressource", "Une garnison si l’ennemi peut arriver avant ton armée. Sinon, encore du revenu."]];
// One line that changes how this race builds.
const PROVINCE_CAVEATS={
 skaven:"Chaque région mange de la nourriture : regarde ta jauge avant de prendre une ville de plus.",
 darkelves:"Une Arche Noire recrute déjà : évite de répéter à terre les mêmes bâtiments.",
 bretonnia:"Ferme ou atelier de tissage, jamais les deux dans la même ville : au niveau III, chacune annule le revenu de l’autre. La ferme rapporte plus, 600 contre 400.",
 tomb:"Chaque bâtiment militaire donne quelques places : construis en double ceux des unités que tu joues.",
 khorne:"Raser une ville peut te donner une armée gratuite : inutile de bâtir partout.",
 daemons:"Chaque ville se dédie à un dieu : choisis celui dont tu veux les unités avant de construire.",
 cathay:"Vise l’équilibre du Yin et du Yang dans chaque province, sauf dans celle qui recrute.",
 dwarfs:"Une ville avec une mine, une ressource ou un monument commence par ce bâtiment-là : il rapporte plus.",
 kislev:"Praag, Erengrad et Kislev ont leurs propres bâtiments : vise-les tôt.",
 vampires:"Fais monter la corruption vampirique d’abord : là où elle manque, tes troupes s’usent, même chez toi."
};
// Campaigns that do not grow province by province: [title, idea, [start, middle, end]].
const SPECIAL_PROVINCES={
 glottkin:{title:"Forteresses sombres et jardins",intro:"Tu as deux sources de troupes : les bandes du Chaos, levées sur place, et les démons de tes jardins.",steps:[
  ["Tenir la Norsca", "Prends une forteresse sombre comme base. Garde tes jardins pour la route que tu vas suivre."],
  ["Planter un relais", "Dévaste une ville proche de ton prochain front et plantes-y un jardin : il donne des démons au fil de ses cycles."],
  ["Refaire tes pertes", "Compare le cycle du jardin et la distance à marcher : lever une bande sur place va parfois plus vite."]]},
 dechala:{title:"Camps, bastions et palais",intro:"Chaque type de ville a son rôle, et la population des camps s’épuise.",steps:[
  ["Des camps à l’arrière", "Un Camp de serviteurs fournit des captifs. Sur une frontière menacée, préfère un Bastion du Tourmenteur : il défend et recrute."],
  ["Préparer la relève", "Ouvre un Palais des Plaisirs avant que tes premiers camps ne donnent plus rien."],
  ["Les démons", "Tes palais permettent de recruter des Gardiens des Secrets : regarde leur entretien avant d’en prendre plusieurs."]]},
 changeling:{title:"Tes cultes",intro:"Un culte se cache dans la ville d’un autre. Il suit la ville : plus elle est grande, plus tu peux construire.",steps:[
  ["Les premiers", "Place un culte là où aura lieu ton prochain complot."],
  ["Un réseau", "Ajoute des cultes qui rapportent, puis ceux qui donnent tes unités."],
  ["Partout", "Garde un culte près de chaque région où il te reste des complots."]]},
 nakai:{title:"Ta horde et ton vassal",intro:"Tu construis dans ta horde. Les villes prises vont à ton vassal.",steps:[
  ["Grandir", "La croissance de la horde d’abord, puis le bâtiment de tes premières troupes."],
  ["Choisir tes unités", "Vise les Kroxigors : ce que la horde de Nakai débloque devient recrutable par toutes tes hordes."],
  ["Répartir", "Garde le militaire chez Nakai, la croissance et le soutien dans les autres hordes."]]},
 beastmen:{title:"Tes hordes",intro:"Chaque armée porte ses bâtiments avec elle.",steps:[
  ["Grandir", "La croissance de la horde d’abord, puis le bâtiment de tes premières unités."],
  ["Choisir tes unités", "Débloque les Gors et les Bestigors, puis les Minotaures. L’effroi relève leurs plafonds."],
  ["Une deuxième horde", "Donne-lui d’abord la croissance : elle sera prête quand la première s’éloignera."]]},
 chorfs:{title:"Tours, postes avancés et usines",intro:"Trois types de villes, trois rôles : les tours recrutent, les postes avancés extraient, les usines fabriquent.",steps:[
  ["Une tour et des mines", "La tour donne tes unités. Ouvre plusieurs postes avancés et envoie-leur de la main-d’œuvre."],
  ["Une première usine", "Ajoute-la quand tes mines produisent assez : elle change les matières premières en armements."],
  ["Les plafonds", "Dépense les armements à la Forge de l’enfer pour avoir plus de tes meilleures unités."]]},
 wood:{title:"Tes forêts magiques",intro:"Tes vrais bâtiments sont dans les forêts magiques. Les autres villes offrent peu de choses.",steps:[
  ["La première forêt", "Revenu et croissance, puis le bâtiment de tes archers."],
  ["La suivante", "Prends une deuxième forêt par les racines, et partage : les archers dans l’une, les esprits dans l’autre."],
  ["L’élite", "Monte les bâtiments d’élite seulement dans les forêts où tu recrutes vraiment."]]},
 ogres:{title:"Camps et villes",intro:"Le camp recrute, nourrit et soigne. Les villes rapportent l’or.",steps:[
  ["Un camp", "De quoi recruter tes Buffles d’abord, puis de quoi produire de la viande."],
  ["Spécialiser", "Un camp par front. Donne à chacun le bâtiment de l’unité que l’armée voisine utilise."],
  ["Les villes", "Vise le revenu : inutile d’y répéter ce que tes camps recrutent déjà."]]},
 coast:{title:"Navire, villes et criques",intro:"Le navire de ton chef recrute partout. Les villes et les criques rapportent.",steps:[
  ["Le navire", "Commence par ce qui recrute tes tireurs."],
  ["Les criques", "Installe des criques dans les ports riches, et ajoute l’artillerie au navire."],
  ["L’élite", "Termine par les bâtiments de la Garde des profondeurs et des Colosses."]]},
 warriors:{title:"Forteresses sombres et vassaux",intro:"Tu ne construis vraiment que dans les forteresses sombres. Ailleurs, rase, pille ou laisse la ville à un vassal.",steps:[
  ["Une base", "Monte ta première forteresse : revenu et croissance d’abord."],
  ["Plus de bandes", "Ajoute les bâtiments qui augmentent les bandes que tu utilises."],
  ["Tenir la frontière", "Prends les forteresses sombres qui barrent la route, et laisse tes vassaux garder le reste."]]},
 undead:{title:"Nécropoles et villes",intro:"Les capitales reçoivent tes nécropoles. Les autres villes donnent tes unités : criques, chambres funéraires ou mausolées.",steps:[
  ["La première nécropole", "Elle change la province et ses voisines en Terre des Morts : c’est ta source d’énergie."],
  ["Choisir tes morts", "Dans les villes secondaires, prends le bâtiment qui donne les unités que tu joues."],
  ["Couvrir la carte", "Place les nécropoles à deux provinces d’écart, et garde de l’énergie pour une armée de plus."]]},
 nurgle:{title:"Des bâtiments qui poussent par cycles",intro:"Ils grandissent seuls, donnent des unités, puis repartent de zéro.",steps:[
  ["Grandir", "Bâtiment principal et croissance d’abord, puis le bâtiment de tes Portepestes."],
  ["Décaler les cycles", "Construis le deuxième bâtiment militaire quelques tours après le premier : tes unités n’arriveront pas toutes au même moment."],
  ["Les monstres", "Ajoute les bâtiments des Drones, des Broyeurs d’Âmes et du Grand Immonde. En urgence, accélère un cycle contre des infections."]]}
};
const specialProvince=l=>SPECIAL_PROVINCES[l.id]||SPECIAL_PROVINCES[l.race]||null;
// Fields of older saves, still checked before they are exported again.
function cleanProvinceRole(value){return PROVINCE_ROLES.includes(value)?value:'capital'}
function cleanProvinceRank(value,role){const max=role==='capital'?5:3;return value==='auto'?'auto':Number.isInteger(value)&&value>=1&&value<=max?value:'auto'}
/* Where a unit is recruited, in one line. Buildings and levels: recruit.js. */
const PLACE_KIND={'':'ville',h:'horde',a:'Arche noire',n:'navire',p:'camp',d:'dirigeable',v:'vaisseau-dragon',k:'culte',g:'Jardin de Morr',f:'forteresse sombre',u:'autel du Chaos',j:'Jardin de la Corruption'};
const placeLevel=([level,kind])=>kind==='s'?'site particulier':PLACE_KIND[kind]+' niveau '+ROMAN[level];
const placeText=p=>(p[2]||'Bâtiment principal')+' ('+placeLevel(p)+')';
const ACCESS_TEXT={
 dead:'Résurrection, avec les cadavres de la province. Aucun plafond.',
 dead2:'Résurrection, si le panneau la propose.',
 carstein:'Lignée Von Carstein : éveille-la avec du sang, puis cherche dans les régiments de renom.',
 chief:'Un chef de Tamurkhan : fais-le progresser, puis achète ses unités avec la domination.',
 nuln:'Armurerie d’Améthyste, au niveau II de l’École Impériale d’Artillerie. Cinq unités d’Améthyste au plus par armée.',
 rite:'Grande Incantation de Tahoth : elle en rend une recrutable, dans n’importe quelle armée.'
};
function warbandText(l,x){
 const from=x.from&&esc(getUnit(l,x.from).name),tech=x.tech?' Technologie : '+esc(x.tech)+'.':'';
 if(x.kind==='s')return 'Déjà dans la réserve de bandes de tes provinces, sans bâtiment.';
 if(x.kind==='f')return (x.name?esc(x.name)+', forteresse sombre':'Ta forteresse sombre elle-même,')+' niveau '+ROMAN[x.level]+'.';
 if(x.kind==='j')return 'Jardin de la Corruption niveau '+ROMAN[x.level]+' : '+esc(x.name)+'.';
 if(x.kind==='g')return 'Don du Chaos « '+esc(x.name)+' », payé en âmes : tout de suite, puis tous les '+x.turns+' tours.';
 if(x.kind==='v')return 'Change les armes de : '+from+'.'+tech;
 if(x.kind==='d')return 'Donne la marque de son dieu à : '+from+'.'+tech;
 return 'Promotion de : '+from+(x.rank?', au rang '+x.rank:', sans rang minimal')+'.'+tech;
}
function recruitmentHint(l,id){
 const access=heroAccess(l,getUnit(l,id));if(access)return access[1];
 const special=SPECIAL_ACCESS[l.race]?.[id],paths=recruitPaths(l,id);
 if(special)return ACCESS_TEXT[special];
 if(l.race==='warriors'&&!getUnit(l,id)?.staff)return warbandAccess(l,id).map(x=>warbandText(l,x)).join(' Ou ');
 if(!paths?.length)return 'Lieu de recrutement inconnu, à vérifier en jeu.';
 return (l.race==='vampires'&&!['hero','caster'].includes(getUnit(l,id)?.role)&&paths[0][1]!=='s'?'Résurrection, une fois construit : ':paths[0][1]==='s'?'Site particulier : ':'')+esc(paths.map(p=>p[1]==='s'?p[2]:placeText(p)).join(' ou '));
}
const GLORY_GODS={khorne:'Khorne',nurgle:'Nurgle',slaanesh:'Slaanesh',tzeentch:'Tzeentch',undivided:'Chaos universel'};
const points=n=>String(n).replace(/(?=\d{3}$)/,n>999?'\u202f':'');
const gloryText=(l,u)=>l.race==='daemons'&&GLORY[u.id]?' · gloire '+Object.entries(GLORY[u.id]).map(([g,n])=>points(n)+' '+GLORY_GODS[g]).join(' ou '):'';
function needLabel(l,u){
 const special=SPECIAL_ACCESS[l.race]?.[u.id],paths=recruitPaths(l,u.id);
 const access=heroAccess(l,u);if(access)return access[0];
 if(special)return {nuln:'Armurerie d’Améthyste',rite:'incantation',chief:'chef de Tamurkhan'}[special]||'Résurrection';
 if(l.race==='warriors'&&!u.staff){const x=warbandAccess(l,u.id)?.[0];return !x?'':x.kind==='s'?'sans bâtiment':x.kind==='g'?'Don du Chaos':x.level?PLACE_KIND[x.kind]+' niveau '+ROMAN[x.level]:x.rank?'promotion au rang '+x.rank:x.kind==='d'?'marque d’un dieu':x.kind==='v'?'changement d’armes':'promotion'}
 if(!paths?.length)return 'rang '+ROMAN[u.tier];
 return placeLevel(paths.find(p=>p[0]===u.tier)||paths[0])+gloryText(l,u);
}
