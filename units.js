/* Complete unit rosters. Generated from the 9.0.6 game data (github.com/Shazbot/WH3-Dump, commit ca81f8b):
   names, recruitment level, buildings, DLC and combat stats. Roles, grades and tips are editorial. */
const UNIT_PACKS={"hunter":"The Hunter & The Beast","grim":"The Grim and the Grave","king":"The King and the Warlord","realm":"Realm of the Wood Elves","queen":"The Queen & The Crone","tombs":"Rise of the Tomb Kings","vcoast":"Curse of the Vampire Coast","prophet":"The Prophet & The Warlock","shadow":"The Shadow & The Blade","warden":"The Warden & The Paunch","twilight":"The Twisted & The Twilight","silence":"The Silence & The Fury","ogrek":"Ogre Kingdoms","champions":"Champions of Chaos","socYuan":"Shadows of Change · Yuan Bo","socOst":"Shadows of Change · Ostankya","socChg":"Shadows of Change · Le Changelin","todMal":"Thrones of Decay · Malakai","todEls":"Thrones of Decay · Elspeth","todTam":"Thrones of Decay · Tamurkhan","oodGor":"Omens of Destruction · Gorbad","oodSku":"Omens of Destruction · Skulltaker","oodGol":"Omens of Destruction · Golgfag","totAis":"Tides of Torment · Aislinn","totSay":"Tides of Torment · Sayl","totDec":"Tides of Torment · Dechala","letBor":"Lords of the End Times · Boris Todbringer","letGlo":"Lords of the End Times · Le Glottkin","letNag":"Lords of the End Times · Nagash","letTha":"Lords of the End Times · Thanquol","bhashiva":"Pack de personnage Bhashiva"};
// Pack that comes with the lord himself: his own units stay available when DLC units are hidden.
const LORD_PACK={"wulfhart":"hunter","nakai":"hunter","ghorst":"grim","volkmar":"grim","belegar":"king","skarsnik":"king","alarielle":"queen","hellebron":"queen","ikit":"prophet","tehenhauin":"prophet","snikch":"shadow","malus":"shadow","eltharion":"warden","grom":"warden","sisters":"twilight","throt":"twilight","taurox":"silence","oxyotl":"silence","valkia":"champions","vilitch":"champions","azazel":"champions","festus":"champions","yuan":"socYuan","ostankya":"socOst","changeling":"socChg","malakai":"todMal","elspeth":"todEls","tamurkhan":"todTam","gorbad":"oodGor","skulltaker":"oodSku","golgfag":"oodGol","aislinn":"totAis","sayl":"totSay","dechala":"totDec","todbringer":"letBor","glottkin":"letGlo","thanquol":"letTha","nagash":"letNag","bhashiva":"bhashiva"};
const UNIT_WHY=["Découpe l’infanterie peu blindée. Engage-la après ta ligne ou sur un côté, jamais seule en premier.",
"Perce les armures. Engage-la sur une unité déjà retenue par ta ligne.",
"Écrase les groupes d’infanterie. Garde-la loin des lances et des tireurs perforants.",
"Tire en se déplaçant. Harcèle les flancs et décroche avant le contact.",
"Fait face aux autres monstres. Évite les hallebardes et les tirs concentrés.",
"Très rapide. Force l’ennemi à protéger ses tireurs et poursuis les fuyards.",
"Tire en cloche par-dessus tes troupes. Vise l’infanterie peu blindée ou un groupe déjà bloqué.",
"Ligne blindée à bouclier : elle tient longtemps, même sous les tirs.",
"Le bouclier la protège des tirs. Elle tient le temps que tes autres unités travaillent.",
"Couvre un flanc et attaque les tireurs isolés. Ne la laisse pas bloquée au contact.",
"Fonce à travers l’infanterie sans s’arrêter. Évite les lances et les hallebardes.",
"Infanterie lourde qui perce les armures. Engage-la après ta première ligne.",
"Passe par-dessus la ligne. Attaque les tireurs et l’artillerie, puis repars.",
"Arrête la cavalerie et les grandes cibles. Garde-la aux ailes ou en réserve, prête à bloquer une charge.",
"Frappe des groupes serrés de loin. Vise une troupe à l’arrêt et protège la batterie des flancs.",
"Vole : choisis son combat. Attaque une cible isolée, puis repars avant les lances.",
"Chasse la cavalerie et les monstres. Charge, puis ressors avant de t’enliser.",
"Sa force est la charge. Frappe un flanc ou des tireurs, ressors, recommence.",
"Perce les armures, mais encaisse moins qu’une unité à bouclier. Place-la à côté d’une ligne plus solide.",
"Ligne blindée qui arrête la cavalerie et les monstres. Place-la face à leurs charges.",
"Charge lourde et perforante. Frappe un flanc, ressors, recommence.",
"Tire droit devant : laisse un couloir libre dans ta ligne. Vise les unités blindées.",
"Tue les grandes cibles blindées. Attends qu’une autre unité les ait bloquées, puis attaque.",
"Résistance physique +10 % et commandement +10 pour les unités proches. Un seul, au centre.",
"Tire droit devant : laisse un couloir libre dans ta ligne. Vise les monstres et la cavalerie lourde.",
"Tir précis et perforant. Vise un monstre, un seigneur ou une autre batterie.",
"Peu chère : elle fixe l’ennemi pendant que tes tireurs ou ta cavalerie font les dégâts.",
"Portée courte (90 m). Place-la juste derrière la ligne ou sur un côté, puis tire de près.",
"Tient la ligne le temps que le reste de l’armée frappe. Ne la laisse pas seule face à une élite.",
"Armure lourde : elle tient le centre longtemps. Garde un soutien contre les grandes cibles.",
"Tire en cloche par-dessus tes troupes. Vise les unités blindées.",
"Tire en cloche par-dessus tes troupes. Vise les monstres et la cavalerie lourde.",
"Portée courte (70 m). Place-la juste derrière la ligne ou sur un côté, puis tire de près.",
"Tire en cloche par-dessus tes troupes. Son bouclier l’aide à gagner un échange de tirs.",
"Volante bon marché pour chasser l’artillerie et les sorciers.",
"Gros dégâts, mais lent et facile à viser. Garde-le derrière la ligne pendant l’approche.",
"Vole et paralyse sa cible. Très bien contre un seigneur ou un monstre.",
"Fait très mal aux grandes cibles. Garde-la hors des tirs jusqu’au contact.",
"Vole et crache le feu. Contre une cible isolée, puis repli.",
"Très forte attaque contre infanterie, si protégées des tirs.",
"Neutralisent des tireurs ou artilleries non protégés.",
"Un vortex magique sur pattes. Au milieu de l’infanterie, loin des anti-grandes cibles.",
"Portée courte (55 m). Place-la juste derrière la ligne ou sur un côté, puis tire de près.",
"Vole vite et frappe fort les grandes cibles.",
"Soutien de mêlée et fixation."];
// id|name|english|role|tier|grade|qualities|tip|packs|lords allowed|buildings
const UNIT_ROWS={
dwarfs:`bolt-throwers|Balistes|Bolt Throwers|R|2|B|armor large range|#25|king||Siege Workshop · 1
bugmans-rangers|Rangers de Bugman|Bugman's Rangers|A|3|S|infantry range shield|#33|king||Ranger Barracks · 1
doomseekers|Cherchemorts|Doomseekers|S|4|A|infantry armor|#1|todMal||Monument of Grimnir · 2
dwarf-warriors-great-weapons|Guerriers nains (Armes lourdes)|Dwarf Warriors (Great Weapons)|S|2|B|armor infantry|#11|||Sparring Chamber · 1
flame-cannons|Canons à Flammes|Flame Cannons|R|4|A|infantry range|#14|||Foundry · 3
goblin-hewers|Faucheuses de Gobelins|Goblin Hewers|R|3|A|armor large|#25|todMal||Gunsmith's Forge · 2
gyrobombers|Gyrobombardiers|Gyrobombers|M|4|A|armor fast artillery|Bombardent les paquets d’infanterie. Survole la mêlée, pas les tireurs.|||Engineers' Guild Hall · 3
gyrocopters-brimstone-guns|Gyrocoptères (Canons à soufre)|Gyrocopters (Brimstone Guns)|M|2|A|fast artillery|#12|||Engineer's Workshop · 2
longbeards-great-weapons|Longues Barbes (Armes lourdes)|Longbeards (Great Weapons)|S|3|A|armor infantry|#11|||Mustering Hall · 3
miners-blasting-charges|Mineurs (Charges explosives)|Miners (Blasting Charges)|F|1|B|hold armor|#18|||Sparring Chamber · 1
quarrellers-great-weapons|Arbalétriers (Armes lourdes)|Quarrellers (Great Weapons)|A|2|A|infantry range|#6|||Clan Barracks · 2
rangers|Rangers|Rangers|A|2|A|infantry range shield|#33|king||Ranger Barracks · 1 / Ranger Outpost · 1
rangers-great-weapons|Rangers (Armes lourdes)|Rangers (Great Weapons)|G|2|B|armor|#21|king||Ranger Barracks · 1 / Ranger Outpost · 1
slayer-pirates|Pirates Tueurs|Slayer Pirates|G|3|B|hold|#27|todMal||Slayer Shrine · 1
thunderbarge|Barge-tonnerre|Thunderbarge|X|5|S|armor infantry large|Une forteresse volante. Très chère, elle domine le champ de bataille.|todMal||Guild Masters' Council · 4
thunderers-grudge-rakers|Arquebusiers (Récolte-la-rancune)|Thunderers (Grudge-Rakers)|G|2|A|armor shield|#21|todMal||Arms Foundry · 2`,
empire:`amethyst-helstorm-rocket-battery|Batterie Tonnerre de Feu d’Améthyste|Amethyst Helstorm Rocket Battery|R|3|S|armor infantry range|#14|todEls|elspeth|École d’artillerie de Nuln, mécanisme d’Elspeth : vois l’onglet Faction
amethyst-ironsides|Cuirassiers d’Améthyste|Amethyst Ironsides|G|3|S|armor large|#24|todEls|elspeth|École d’artillerie de Nuln, mécanisme d’Elspeth : vois l’onglet Faction
amethyst-land-ship|Navire Terrestre d’Améthyste|Amethyst Land Ship|M|5|S|armor large range|#3|todEls|elspeth|École d’artillerie de Nuln, mécanisme d’Elspeth : vois l’onglet Faction
amethyst-outriders|Escorteurs d’Améthyste|Amethyst Outriders|M|3|A|infantry fast artillery|#3|todEls|elspeth|École d’artillerie de Nuln, mécanisme d’Elspeth : vois l’onglet Faction
archers|Archers|Archers|A|1|B|infantry cheap|Dégâts efficaces et placement facile dès le début.|hunter||Bâtiment central de la ville
celestial-hurricanum|Hurricanum Céleste|Celestial Hurricanum|M|5|A|infantry|Attaque +8 pour tes unités proches, et des météores sur l’ennemi. Au centre de la ligne.|letBor||Wizard's Tower · 3
demigryph-knights|Chevaliers Demigriffons|Demigryph Knights|M|4|S|armor fast artillery infantry|#20|||Menagerie · 3
free-company-militia|Milice des Franches-Compagnies|Free Company Militia|G|1|C|infantry|#27|grim||Shooting Range · 1
hochland-long-rifles|Longs fusils du Hochland|Hochland Long Rifles|G|3|A|armor large range|Snipers. Donne-leur un seigneur ou un monstre, pas une infanterie.|todEls||Gunnery School · 3
hunting-hounds|Chiens de chasse|Hunting Hounds|M|2|C|fast artillery cheap|#5|letBor||Shrine of Ulric · 1
knights-panther|Chevaliers Panthères|Knights Panther|M|3|A|large fast artillery|#16|letBor||Livery · 2
knights-of-the-black-rose|Chevaliers de la Rose Noire|Knights of the Black Rose|M|3|A|infantry fast artillery|#9|todEls||Livery · 2
knights-of-the-blazing-sun|Chevaliers du Soleil Flamboyant|Knights of the Blazing Sun|M|3|A|fast artillery infantry|#17|grim||Livery · 2
knights-of-the-white-wolf|Chevaliers du Loup Blanc|Knights of the White Wolf|M|3|A|armor fast artillery|#9|letBor||Chapel of Ulric · 2
land-ship|Navire Terrestre|Land Ship|M|4|S|armor large range|#3|todEls||Engineer's Workshop · 3
luminark-of-hysh|Héliobolis de Hysh|Luminark of Hysh|R|5|A|armor infantry range|Un rayon perforant contre les monstres, et une protection pour tes voisins.|||Wizard's Tower · 3
nuln-ironsides|Cuirassiers de Nuln|Nuln Ironsides|G|3|S|armor large|#24|todEls||Gunnery School · 3
outriders|Escorteurs|Outriders|M|2|B|armor fast artillery|#3|||Firearms Academy · 2
outriders-grenade-launchers|Escorteurs (Lance-grenades)|Outriders (Grenade Launchers)|M|3|S|infantry fast artillery|#3|||Gunnery School · 3
spearmen|Lanciers|Spearmen|F|1|B|hold large cheap|Ligne économique anti-large, idéale devant les archers.|||Bâtiment central de la ville
steam-tank-volley-gun|Tank à vapeur (Canon à Répétition)|Steam Tank (Volley Gun)|F|5|S|hold infantry armor shield|#7|todEls||Engineer's Guildhall · 4
teutogen-guard|Garde des Teutogens|Teutogen Guard|S|4|A|armor infantry|#11|letBor||Grand Altar of Ulric · 3
war-wagons|Chariots de guerre|War Wagons|M|2|A|armor|#3|hunter||Gunsmith · 1
war-wagons-mortars|Chariots de guerre (Mortiers)|War Wagons (Mortars)|R|3|A|infantry range|#14|hunter||Foundry · 2
warriors-of-ulric|Guerriers d’Ulric|Warriors of Ulric|S|2|B|infantry|#0|letBor||Shrine of Ulric · 1
wolf-kin|Frère-loup|Wolf-kin|S|3|A|armor infantry|#1|letBor||Chapel of Ulric · 2`,
elves:`arcane-phoenix|Phénix arcanique|Arcane Phoenix|X|4|S|armor infantry fast artillery|#15|warden||Sanctuary of Asuryan · 3
archers-light-armour|Archers (Armure Légère)|Archers (Light Armour)|A|1|A|infantry range|#6|||Asur Martial Field · 1 / Militia Camp · 1
athel-tamarha-faithbearers|Hérauts de la Foi d’Athel Tamarha|Athel Tamarha Faithbearers|F|3|A|hold shield|#7|warden||Mistwalkers' Sanctum · 1
dryads|Dryades|Dryads|F|2|A|hold|#28|queen||Entrée des Racines du monde, site particulier
ellyrian-reaver-archers|Patrouilleurs archers ellyriens|Ellyrian Reaver Archers|M|2|B|infantry fast artillery|#3|||Ellyrian Steading · 1 / Grazing Meadows · 1
flamespyre-phoenix|Phénix spire-de-feu|Flamespyre Phoenix|X|3|A|armor infantry fast artillery|Laisse du feu sous lui. Survole les paquets, ne le pose pas.|||Shrine of Asuryan · 1
frostheart-phoenix|Phénix cœur-de-givre|Frostheart Phoenix|X|4|S|armor infantry fast artillery|Affaiblit tout ce qui l’entoure. L’un des meilleurs monstres elfes contre un seigneur.|||Temple of Asuryan · 2
gate-guard|Garde des portes|Gate Guard|A|2|A|infantry range|#6|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
great-eagle|Grand Aigle|Great Eagle|X|2|C|infantry fast artillery|#15|||Grove · 1 / Eagle Perch · 1
ithilmar-chariots|Chars en ithilmar|Ithilmar Chariots|M|2|B|infantry fast artillery|#10|||Elven Workshop · 0
knights-of-tor-gaval|Chevaliers de Tor Gaval|Knights of Tor Gaval|M|4|A|armor fast artillery infantry|#12|warden||Mistwalkers' Citadel · 3
lion-chariots-of-chrace|Chars à Lions de Chrace|Lion Chariots of Chrace|M|4|A|infantry armor fast artillery|#10|warden||Ithilmar Smith · 2
lothern-sea-guard-shields|Gardes maritimes de Lothern (Boucliers)|Lothern Sea Guard (Shields)|A|2|S|infantry range shield|#33|||Barracks of the Ten Realms · 3 / War Hall · 3
lothern-skycutters|Cotres volants de Lothern|Lothern Skycutters|M|3|B|infantry fast artillery|#3|totAis||Elven Forge · 1 / Skycutter Landing · 2
lothern-skycutters-bolt-throwers|Cotres volants de Lothern (Balistes)|Lothern Skycutters (Bolt Throwers)|M|3|A|armor large range fast artillery|#3|totAis||Ithilmar Smith · 2 / Skycutter Perch · 3
merwyrm|Wyrm des Mers|Merwyrm|X|5|S|large armor fast|#4|totAis||Tower of Mages · 3 / Hold of the Deeps · 3
moon-dragon|Dragon lunaire|Moon Dragon|X|4|A|armor infantry fast artillery large|#15|||Dragon's Lair · 1 / Dragon Mast · 1
oceanids|Océanides|Oceanids|S|3|A|infantry|#0|totAis||Grand Repository · 2 / Blessed Hull · 1
rangers|Rangers|Rangers|S|2|B|infantry|#0|warden||Asur Martial Field · 1 / Militia Camp · 1
sea-elemental|Élémentaire des Mers|Sea Elemental|X|4|A|infantry armor|#2|totAis||Grand Repository · 2 / Shrine of Mathlann · 2
sentinels-of-astaril|Sentinelles d’Astaril|Sentinels of Astaril|A|3|S|armor large range shield|#31|warden||Mistwalkers' Keep · 2
shadow-walkers|Rôdeurs Fantômes|Shadow-walkers|A|3|S|infantry range|#6|||Aesanar Camp · 1
ships-company|Marins|Ship's Company|F|1|B|hold shield cheap|#8|totAis||Asur Martial Field · 1 / Militia Camp · 1
silver-helms|Heaumes d’Argent|Silver Helms|M|3|B|fast artillery infantry|#17|||Farrier · 2 / Ithilmar Stables · 2
silver-helms-shields|Heaumes d’Argent (Boucliers)|Silver Helms (Shields)|M|3|A|fast artillery infantry|#17|||Farrier · 2 / Ithilmar Stables · 2
silverin-guard|Garde Argentée|Silverin Guard|F|2|S|hold large shield|#13|warden||Barracks of the Ten Realms · 3 / War Hall · 3
spire-guard-of-tor-yvresse|Garde du pinacle de Tor Yvresse|Spire Guard of Tor Yvresse|A|3|A|infantry range|#6|warden||Mistwalkers' Sanctum · 1
sun-dragon|Dragon solaire|Sun Dragon|X|4|A|armor infantry fast artillery|#15|||Dragon's Lair · 1 / Dragon Mast · 1
the-skyhawks|Les Faucons Célestes|The Skyhawks|G|4|B|infantry|Tire droit devant : laisse un couloir libre dans ta ligne. Vise l’infanterie peu blindée ou un groupe déjà bloqué.|warden||Mistwalkers' Keep · 2
tiranoc-chariots|Chars de Tiranoc|Tiranoc Chariots|M|3|B|infantry range fast artillery|#3|||Elven Forge · 1
tree-kin|Lémure|Tree Kin|F|2|A|hold|#29|queen||Entrée des Racines du monde, site particulier
treeman|Homme-Arbre|Treeman|X|4|S|armor infantry large|#4|queen||Entrée des Racines du monde, site particulier
war-lions-of-chrace|Lions de guerre de Chrace|War Lions of Chrace|M|2|B|infantry armor fast artillery|#9|warden||Grove · 1 / Primal Sanctuary · 2
white-lions-of-chrace|Lions blancs de Chrace|White Lions of Chrace|S|2|A|armor infantry|#11|||Greater Grove · 2 / Primal Sanctuary · 2`,
cathay:`celestial-lion|Lion Céleste|Celestial Lion|X|3|A|armor infantry fast artillery|#15|socYuan||Star-Forged Eyrie · 1 / Celestial Tower · 1
great-longma-riders|Grands Chevaucheurs de Longma|Great Longma Riders|M|4|S|fast artillery infantry|Cavalerie volante et blindée. La meilleure mobilité de Cathay.|||Heavenwing Roost · 2
great-moon-bird|Grand Oiseau de Lune|Great Moon Bird|X|4|A|infantry fast artillery|#15|socYuan||Heavenwing Roost · 2 / Celestial Observatory · 2
iron-claw-tiger-warriors|Guerriers tigres de la Griffe de Fer|Iron Claw Tiger Warriors|S|4|A|large armor|#22|bhashiva||Iron Claw Barracks · 1
jade-lion|Lion de Jade|Jade Lion|X|3|B|armor infantry fast|#2|socYuan||Celestial Tower · 1
jade-warrior-crossbows-shields|Arbalètes des Guerriers de Jade (Boucliers)|Jade Warrior Crossbows (Shields)|A|2|A|infantry range shield|#33|||Dragon Armoury · 2
jet-lion|Lion de Jais|Jet Lion|X|3|B|armor infantry fast|#2|socYuan||Celestial Tower · 1
nan-gau-grenadiers|Grenadiers de Nan-Gau|Nan-Gau Grenadiers|G|2|B|hold|#42|||Nan-Gau Forge · 1
onyx-crowmen|Hommes-corbeaux d’Onyx|Onyx Crowmen|M|3|B|fast artillery|#12|socYuan||Sky Lantern Lookouts · 1
peasant-horsemen|Cavaliers paysans|Peasant Horsemen|M|1|C|fast artillery cheap|#5|||Jade Stables · 2 / Peasant Stables · 2
sky-lantern|Lanterne Céleste|Sky Lantern|R|3|B|armor large range|Tireur volant perforant. Hors de portée des lances, pas des archers.|||Alchemist Tower · 1
sky-junk|Jonque volante|Sky-junk|R|5|A|infantry range|Artillerie volante explosive. Garde-la derrière ta ligne.|||Mooring Tower · 3 / Smog-Bound Spire · 3
tiger-warrior-stalkers|Traqueurs guerriers tigres|Tiger Warrior Stalkers|G|3|A|hold|#32|bhashiva||Clawspeaker Shrine · 1 / Iron Claw Barracks · 1
tiger-warriors|Guerriers tigres|Tiger Warriors|S|2|A|infantry|#0|bhashiva||Clawspeaker Shrine · 1 / Iron Claw Barracks · 1
wu-xing-war-compass|Boussole de guerre de Wu Xing|Wu Xing War Compass|M|3|B|infantry|Appelle un éclair et une comète sans dépenser tes Vents de Magie.|||Celestial Observatory · 2
zhangu-war-drum|Tambours de guerre de Zhangu|Zhangu War Drum|M|3|A|infantry|Commandement +8 autour de lui, puis attaque ou armure en plus au bon moment. Un seul, derrière la ligne.|socYuan||Powder Magazine · 2`,
skaven:`cauldron-of-a-thousand-poxes|Chaudron des Mille Véroles|Cauldron of a Thousand Poxes|X|4|A|infantry|Défense +5 autour de lui, et un nuage de peste sur l’ennemi. Un seul, au milieu de la ligne.|letTha||Plague Abbey · 3
clanrat-spears-shields|Guerriers des Clans lanciers (Boucliers)|Clanrat Spears (Shields)|F|1|C|hold large shield cheap|#13|||Clan Barracks · 2
clanrats-shields|Guerriers des Clans (Boucliers)|Clanrats (Shields)|F|1|B|hold shield cheap|#8|||Clan Barracks · 2
death-globe-bombardiers|Bombardiers à Sphères de Mort|Death Globe Bombardiers|G|3|A|armor infantry|#21|||Arsenal · 2
death-runners|Coureurs Mortels|Death Runners|S|3|A|infantry armor|#1|||Den of Secrets · 3
doom-flayers|Ratasphères|Doom-Flayers|M|4|B|infantry armor|#10|prophet||Warp-Forge · 2
eshin-triads|Triades d’Eshin|Eshin Triads|S|3|B|large armor|#22|shadow||Den of Secrets · 3
gutter-runner-slingers|Coureurs d’Égouts frondeurs|Gutter Runner Slingers|A|2|B|infantry|#6|||Assassin's Hideout · 2
gutter-runner-slingers-poison|Coureurs d’Égouts frondeurs (Poison)|Gutter Runner Slingers (Poison)|A|2|A|infantry|#6|||Assassin's Hideout · 2
gutter-runners-poison|Coureurs d’Égouts (Poison)|Gutter Runners (Poison)|G|3|A|infantry|#32|||Assassin's Hideout · 2
hell-pit-abomination|Abomination de Malefosse|Hell Pit Abomination|X|5|S|large armor|#4|||Laboratory · 4
mutant-rat-ogre|Rat-Ogre Mutant|Mutant Rat Ogre|X|4|B|armor infantry fast|#2|twilight||Force-Feeding Chambers · 3
night-runners-slings|Coureurs Nocturnes (Frondes)|Night Runners (Slings)|A|2|C|infantry|#6|||Hidden Lair · 1
plague-monk-censer-bearers|Moines Encenseurs de la Peste|Plague Monk Censer Bearers|S|4|A|armor infantry|#1|||Pestilent Nave · 2
poisoned-wind-globadiers|Globadiers à Vent Empoisonné|Poisoned Wind Globadiers|G|3|A|armor|#21|||Weapon Burrow · 1
poisoned-wind-mortars|Mortiers à Globes Toxiques|Poisoned Wind Mortars|R|4|S|armor infantry range|#14|shadow||Arsenal · 2
pusbags|Sacs à Pus|Pusbags|F|1|C|hold cheap|#26|letTha||Clan Pit · 1
skavenslave-slingers|Skavens esclaves frondeurs|Skavenslave Slingers|A|1|D|infantry cheap|#6|||Bâtiment central de la ville
skavenslave-spears|Skavens esclaves à lance|Skavenslave Spears|F|1|D|hold cheap|#26|||Bâtiment central de la ville
stormfiends-doom-flayer-gauntlets|Colosses de Choc (Gantelets Ratasphères)|Stormfiends (Doom-flayer Gauntlets)|S|4|A|infantry armor|#11|letTha||Brain-Breeding Facilities · 1
stormfiends-grinderfists|Colosses de choc (Poings Broyeurs)|Stormfiends (Grinderfists)|S|4|B|armor infantry|#11|letTha||Brain-Breeding Facilities · 1
stormfiends-ratling-cannons|Colosses de Choc (Canons Ratling)|Stormfiends (Ratling Cannons)|G|4|S|armor large|#24|letTha||Equipment Warpforge · 2
stormfiends-shock-gauntlets|Colosses de choc (Gantelets de choc)|Stormfiends (Shock Gauntlets)|S|4|A|armor infantry|#11|letTha||Equipment Warpforge · 2
stormfiends-warpfire-projectors|Colosses de Choc (Projecteurs de Maleflamme)|Stormfiends (Warpfire Projectors)|G|4|A|infantry|#27|letTha||Equipment Warpforge · 2
stormfiends-windlaunchers|Colosses de Choc (Lance-vents)|Stormfiends (Windlaunchers)|G|4|A|armor infantry range|#21|letTha||Brain-Breeding Facilities · 1
stormvermin-swords-shields|Vermines de Choc (Épées et boucliers)|Stormvermin (Swords & Shields)|F|2|A|hold shield|#7|||Clan Armoury · 3
warp-doom-magma-cannon|Canon à Magma de Malefoudre|Warp-Doom Magma-Cannon|R|5|S|armor infantry range|#14|letTha||Warp-Turbine Plant · 3
warp-grinders|Foreuses à Malepierre|Warp-Grinders|S|2|C|armor infantry|#1|shadow||Weapon Burrow · 1 / Weapons Dump · 1
wolf-rats|Rats-Loups|Wolf Rats|M|2|B|fast artillery|#5|twilight||Breeding Stock · 1
wolf-rats-poison|Rats-Loups (Poison)|Wolf Rats (Poison)|M|2|B|fast artillery|#5|twilight||Breeding Stock · 1`,
lizards:`ancient-salamander|Salamandre ancestrale|Ancient Salamander|X|3|A|armor infantry fast|#2|prophet||Blood Shrines of Sotek · 2
ancient-stegadon|Stégadon ancestral|Ancient Stegadon|X|5|A|infantry armor|#2|||Pyramid of Itzl · 4
ancient-stegadon-engine-of-the-gods|Stégadon ancestral (Machine des Dieux)|Ancient Stegadon (Engine of the Gods)|X|5|S|infantry armor|Protège tes unités proches et brûle les lignes ennemies. Au centre de l’armée.|prophet||Pyramid of Itzl · 4
bastiladon-ark-of-sotek|Bastiladon (Arche de Sotek)|Bastiladon (Ark of Sotek)|X|3|B|infantry armor|#2|prophet||Beast Lair · 2
bastiladon-revivification-crystal|Bastiladon (Cristal de Renaissance)|Bastiladon (Revivification Crystal)|X|3|A|infantry armor|Soigne et relève tes unités. Un seul, à l’abri derrière la ligne.|||Beast Lair · 2
chameleon-stalkers|Rôdeurs Caméléons|Chameleon Stalkers|G|2|A|hold|Portée courte (50 m). Place-la juste derrière la ligne ou sur un côté, puis tire de près.|silence||Spawn-Pools of the Braves · 2
coatl|Coatl|Coatl|X|4|A|armor infantry fast artillery|#15|silence||Ripperdactyl Hatchery · 1
cold-one-riders|Monteurs de Sang-froid|Cold One Riders|M|3|B|armor|#9|||Cold One Caves · 1
cold-one-spear-riders|Monteurs de Sang-froid à lance|Cold One Spear-Riders|M|3|A|large armor|#16|||Cold One Caves · 1
dread-saurian|Saurien de l’effroi|Dread Saurian|X|5|S|armor infantry large|#4|hunter||Crimson Pyramid of Sotek · 3
feral-bastiladon|Bastiladon sauvage|Feral Bastiladon|X|2|C|infantry armor|#2|||Taming Pen · 1
feral-dread-saurian|Saurien de l’effroi bestial|Feral Dread Saurian|X|5|A|armor infantry large|#4|hunter||Crimson Pyramid of Sotek · 3
feral-stegadon|Stégadon sauvage|Feral Stegadon|X|3|B|infantry armor|#2|||Beast Lair · 2
feral-troglodon|Troglodon sauvage|Feral Troglodon|X|4|A|armor infantry fast|#2|silence||Corral-Arena · 3
horned-ones|Cornus|Horned Ones|M|4|S|armor fast artillery infantry|#9|||Cold One Caves · 1
razordon-hunting-pack|Meute de chasse de Razordons|Razordon Hunting Pack|G|2|A|armor fast|#21|hunter||Sacrificial Altar of Sotek · 1
red-crested-skinks|Skinks à crête rouge|Red Crested Skinks|S|2|B|armor infantry|#1|prophet||Spawn-Pools of the Lower Castes · 1
ripperdactyl-riders|Monteurs d’Étripodactyle|Ripperdactyl Riders|M|3|A|infantry armor fast artillery|#12|prophet||Ripperdactyl Hatchery · 1
sacred-kroxigor|Kroxigors sacrés|Sacred Kroxigor|S|3|S|armor infantry|#11|hunter||Spawn-Pools of the Chosen · 3
salamander-hunting-pack|Meute de chasse de Salamandres|Salamander Hunting Pack|G|2|S|large infantry fast|Tire droit devant : laisse un couloir libre dans ta ligne. Vise l’infanterie peu blindée ou un groupe déjà bloqué.|prophet||Sacrificial Altar of Sotek · 1
saurus-spears|Lanciers Saurus|Saurus Spears|F|2|B|hold large|#13|||Underground Lagoon · 1
saurus-warriors|Guerriers Saurus|Saurus Warriors|F|2|B|hold|#28|||Underground Lagoon · 1
skink-cohort-javelins|Cohorte skink (Javelots)|Skink Cohort (Javelins)|G|1|C|infantry shield|Portée courte (80 m). Place-la juste derrière la ligne ou sur un côté, puis tire de près.|||Bâtiment central de la ville
terradon-riders-fireleech-bolas|Monteurs de Téradon (Bolas à pyrosangsues)|Terradon Riders (Fireleech Bolas)|M|2|A|fast artillery|#3|||Ripperdactyl Hatchery · 1 / Terradon Hatchery · 1
zoats|Zoats|Zoats|S|4|A|large armor|#22|twilight||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu`,
vampires:`black-coach|Carrosse Noir|Black Coach|M|3|A|infantry armor fast artillery|#10|||Lodestone of Darkness · 3
black-knights-lances-barding|Chevaliers Noirs (Lances et bardes)|Black Knights (Lances & Barding)|M|3|A|fast infantry|#17|||Barrow · 2
blood-knights-lances|Chevaliers de Sang (Lances)|Blood Knights (Lances)|M|4|S|large fast|#16|||Vampiric Palace · 4
cairn-wraiths|Spectres des Cairns|Cairn Wraiths|S|2|A|armor infantry|#1|||Spirit Well · 1
corpse-cart|Charrette macabre|Corpse Cart|M|1|B|infantry cheap|Attaque et défense +5 pour les unités proches. Derrière la ligne.|grim||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
corpse-cart-balefire|Charrette macabre (Brasero Infernal)|Corpse Cart (Balefire)|M|2|B|infantry|Attaque et défense +5, et une protection contre le feu, pour les unités proches.|grim||Binding Circle · 2
corpse-cart-unholy-lodestone|Charrette macabre (Bourdon Maudit)|Corpse Cart (Unholy Lodestone)|M|2|A|infantry|Soigne peu à peu les unités proches et renforce leur mêlée. Une seule, derrière la ligne.|grim||Binding Circle · 2
coven-throne|Trône de Sabbat|Coven Throne|M|4|B|infantry armor|Renforce les unités proches et affaiblit toute la ligne ennemie. Un seul.|letNag||Citadel of the Night · 3
dire-wolves|Loups Funestes|Dire Wolves|M|2|C|fast artillery|#5|||Sinister Copse · 1
drakenhof-templars|Templiers de Drakenhof|Drakenhof Templars|M|4|A|large fast|#16|letNag||Citadel of the Night · 3
grave-guard-halberds|Garde des Cryptes (Hallebardes)|Grave Guard (Halberds)|F|2|S|hold large armor|#19|||Graveyard · 1
hexwraiths|Émissaires d’Outre-Tombe|Hexwraiths|M|4|A|armor fast artillery infantry|#20|||Font of Nightmares · 2
lahmian-handmaidens-death|Demoiselles d’honneur de Lahmia (Mort)|Lahmian Handmaidens (Death)|S|3|A|infantry|#0|||Vampire's Keep · 2
lahmian-handmaidens-shadows|Demoiselles d’honneur de Lahmia (Ombre)|Lahmian Handmaidens (Shadows)|S|3|A|infantry|#0|||Vampire's Keep · 2
mortis-engine|Machine Mortis|Mortis Engine|M|4|A|infantry armor|Blesse les ennemis et soigne les tiens autour de lui. Au milieu de la mêlée.|grim||Font of Nightmares · 2
mournguls|Mournguls|Mournguls|S|2|A|infantry armor|#1|letNag vcoast||Abyssal Wood · 2
necrosphinx|Nécrosphinx|Necrosphinx|X|5|S|large armor|#4|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
sepulchral-stalkers|Rôdeurs Sépulcraux|Sepulchral Stalkers|G|3|A|armor|#21|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
spirit-host|Nuées d’Esprits|Spirit Host|F|1|C|hold armor|#18|letNag||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
sylvanian-crossbowmen|Arbalétriers sylvaniens|Sylvanian Crossbowmen|A|1|A|infantry range|#6|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
sylvanian-handgunners|Arquebusiers sylvaniens|Sylvanian Handgunners|G|2|A|armor large|#24|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
tomb-guard|Gardiens des Tombes|Tomb Guard|F|2|A|hold shield|#8|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
tomb-guard-halberds|Gardiens des Tombes (Hallebardes)|Tomb Guard (Halberds)|F|2|A|hold large armor shield|#13|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
tomb-scorpion|Scorpion des Tombes|Tomb Scorpion|X|3|A|infantry armor|#2|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
ushabti|Ushabti|Ushabti|S|2|A|infantry armor|#11|letNag tombs|neferata|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
varghulf|Varghulf|Varghulf|X|4|B|armor infantry fast artillery|#2|||Withered Forest · 4
zombie-dragon|Dragon Zombie|Zombie Dragon|X|5|S|armor infantry fast artillery large|#15|||Dragon Burial Grounds · 4`,
slaanesh:`champions-of-slaanesh|Champions de Slaanesh|Champions Of Slaanesh|S|4|S|infantry armor|#1|totDec||Drifting Forge · 2
chaos-chariots-of-slaanesh|Chars du Chaos de Slaanesh|Chaos Chariots of Slaanesh|M|3|B|infantry fast artillery|#10|champions||Arena of Excess · 1 / Challenge Stone · 1
chaos-knights-of-slaanesh|Chevaliers du Chaos de Slaanesh|Chaos Knights of Slaanesh|M|4|A|fast artillery infantry|#9|champions||Arena of Excess · 1
chaos-knights-of-slaanesh-lances|Chevaliers du Chaos de Slaanesh (Lances)|Chaos Knights of Slaanesh (Lances)|M|4|S|fast artillery infantry|#17|champions||Arena of Excess · 1
chaos-warriors-of-slaanesh|Guerriers du Chaos de Slaanesh|Chaos Warriors of Slaanesh|F|2|A|hold shield|#7|champions||Fragrant Pavilion · 1
chaos-warriors-of-slaanesh-hellscourges|Guerriers du Chaos de Slaanesh (Knouts)|Chaos Warriors of Slaanesh (Hellscourges)|F|3|A|hold shield|#7|||Chaos Warriors' Quarters · 3 / Halls of Blade & Lash · 3
chaos-warshrine-of-slaanesh|Autel de Guerre du Chaos de Slaanesh|Chaos Warshrine of Slaanesh|X|3|B|infantry|#23|champions||Arena of Excess · 1 / Challenge Stone · 1
chosen-of-slaanesh|Élus de Slaanesh|Chosen of Slaanesh|F|4|S|hold shield|#7|champions||Dark Prince's Banner · 1 / Dark Prince's Rally · 1
chosen-of-slaanesh-hellscourges|Élus de Slaanesh (Knouts)|Chosen of Slaanesh (Hellscourges)|F|4|S|hold shield|#7|champions||Dark Prince's Rally · 1
devoted-marauders-of-slaanesh-hellscourges|Maraudeurs de Slaanesh dévoués (Knouts)|Devoted Marauders of Slaanesh (Hellscourges)|F|1|B|hold shield|#8|||Fragrant Pavilion · 1 / Halls of Strife & Succour · 1
devotees-of-slaanesh|Dévots de Slaanesh|Devotees of Slaanesh|S|3|B|infantry|#0|totDec||Dark Prince's Rally · 1 / Drifting Tower · 1
devotees-of-slaanesh-crossbows|Dévots de Slaanesh (arbalètes)|Devotees of Slaanesh (Crossbows)|A|3|A|infantry|#6|totDec||Dark Prince's Banner · 2 / Drifting Forge · 2
exalted-seeker-chariot|Char Traqueur Exalté|Exalted Seeker Chariot|M|4|A|infantry armor fast artillery|#10|||Rapturous Circus · 2
forsaken-of-slaanesh|Déchus de Slaanesh|Forsaken of Slaanesh|S|2|B|infantry|#0|champions||Dark Prince's Banner · 1 / Dark Prince's Icon · 1
hellflayers|Chars Écorcheurs|Hellflayers|M|4|A|infantry armor fast artillery|#10|||Rapturous Circus · 2
hellstriders-of-slaanesh-hellscourges|Rabatteurs de Slaanesh (Knouts)|Hellstriders of Slaanesh (Hellscourges)|M|1|B|fast artillery infantry|#5|||Hellscourge Cages · 1 / Sibilant Stables · 1
marauder-horsemen-of-slaanesh|Chevaliers Maraudeurs de Slaanesh|Marauder Horsemen of Slaanesh|M|2|B|fast artillery|#3|champions||Halls of Strife & Succour · 1 / Hellscourge Cages · 1
pleasureseekers|Voleuses d’Extase|Pleasureseekers|M|5|S|armor fast artillery infantry|#20|totDec||Exalted Circus · 3
preyton|Preyton|Preyton|X|4|A|large armor fast artillery|#43|totDec||Sensuous Caress · 1 / Tormented Whisper · 1
seekers-of-slaanesh|Veneuses de Slaanesh|Seekers of Slaanesh|M|3|B|armor fast artillery infantry|#5|||Divine Circus · 1
slaangors|Slaangors|Slaangors|S|2|B|infantry|#0|totDec||Dark Prince's Banner · 1 / Dark Prince's Icon · 1
spawn-of-slaanesh|Enfants de Slaanesh|Spawn of Slaanesh|S|3|C|infantry|#0|||Temple of Decadence · 1`,
khorne:`blood-shrine-of-khorne|Autel de Sang de Khorne|Blood Shrine of Khorne|M|3|B|infantry armor|Attaque +8 pour les unités proches. Un seul suffit.|||Foundry of Scythes · 1
bloodbeasts-of-khorne|Bêtes Sanglantes de Khorne|Bloodbeasts of Khorne|S|3|B|infantry|#0|oodSku||Abattoir · 3
chaos-chariots-of-khorne|Chars du Chaos de Khorne|Chaos Chariots of Khorne|M|2|B|infantry fast artillery|#10|champions||Skull Harvester · 1
chaos-knights-of-khorne|Chevaliers du Chaos de Khorne|Chaos Knights of Khorne|M|3|A|fast infantry|#9|champions||Juggerplant · 2
chaos-knights-of-khorne-lances|Chevaliers du Chaos de Khorne (Lances)|Chaos Knights of Khorne (Lances)|M|4|S|fast infantry|#17|champions||Juggerplex · 3
chaos-warriors-of-khorne-dual-weapons|Guerriers du Chaos de Khorne (Armes jumelles)|Chaos Warriors of Khorne (Dual Weapons)|S|2|A|infantry|#0|||The Arsenal · 3
chaos-warriors-of-khorne-halberds|Guerriers du Chaos de Khorne (Hallebardes)|Chaos Warriors of Khorne (Halberds)|F|2|A|hold large armor|#19|||The Armoury · 2
chaos-warshrine-of-khorne|Autel de Guerre du Chaos de Khorne|Chaos Warshrine of Khorne|X|3|B|infantry|#23|champions||The Arsenal · 3
chosen-of-khorne|Élus de Khorne|Chosen of Khorne|F|4|S|hold shield|#7|champions||Khornate Tribute · 1
chosen-of-khorne-dual-weapons|Élus de Khorne (Armes jumelles)|Chosen of Khorne (Dual Weapons)|S|4|S|infantry|#0|champions||Khornate Totem · 2
forsaken-of-khorne|Déchus de Khorne|Forsaken of Khorne|S|2|B|infantry|#0|champions||Baleful Lair · 2
gorebeast-chariots-of-khorne|Chars Éventreurs de Khorne|Gorebeast Chariots of Khorne|M|3|A|infantry armor|#10|||Juggerplant · 2
khorngors|Khorngors|Khorngors|F|2|B|hold large armor|#13|oodSku||Baleful Lair · 2
marauder-horsemen-of-khorne-throwing-axes|Chevaliers Maraudeurs de Khorne (Haches de jet)|Marauder Horsemen of Khorne (Throwing Axes)|M|2|B|fast artillery|#5|champions||Skull Harvester · 1
marauders-of-khorne|Maraudeurs de Khorne|Marauders of Khorne|F|1|C|hold shield cheap|#8|champions||The Forge · 1
marauders-of-khorne-dual-weapons|Maraudeurs de Khorne (Armes jumelles)|Marauders of Khorne (Dual Weapons)|S|2|C|infantry|#0|champions||The Forge · 1
minotaurs-of-khorne|Minotaures de Khorne|Minotaurs of Khorne|S|4|A|infantry armor|#1|||Blood-Drenched Herdstones · 4
skullcrushers-of-khorne|Massacreurs de Khorne|Skullcrushers of Khorne|M|5|S|large armor fast|#16|||Brass Ziggurat · 4
skullreapers|Faucheurs de crânes|Skullreapers|S|3|A|infantry|#0|oodSku||Khornate Tribute · 1
slaughterbrute|Carnabrute|Slaughterbrute|X|5|A|armor infantry large|#4|oodSku||Domain of Slaughter · 5
soul-grinder-of-khorne|Broyeur d’Âmes de Khorne|Soul Grinder of Khorne|X|4|A|armor infantry fast large|#4|||Hunting Fields · 1
wrathmongers|Enrageurs|Wrathmongers|S|4|S|armor infantry|#1|oodSku||Khornate Totem · 2`,
beastmen:`basilisk|Basilic|Basilisk|X|4|B|armor infantry fast artillery|Affaiblit tout ce qui l’entoure. Envoie-le au milieu de l’infanterie.|letGlo||Toxic Grounds · 3
centigors|Centigors|Centigors|M|2|B|fast artillery infantry|#9|||Scorched Grass Plains · 1
centigors-throwing-axes|Centigors (Haches de jet)|Centigors (Throwing Axes)|M|2|B|fast artillery|#9|||Centigor's Hollow · 2
centigors-of-tzeentch|Centigors de Tzeentch|Centigors of Tzeentch|M|2|B|armor fast artillery infantry|#9|socChg||Centigor's Hollow · 2
chaos-warhounds-poison|Chiens de Guerre du Chaos (Poison)|Chaos Warhounds (Poison)|M|1|A|fast artillery|#5|||Den · 1
chimera|Chimère|Chimera|X|4|A|infantry fast artillery|#38|totSay||Toxic Grounds · 3
cockatrice|Coquatrice|Cockatrice|X|3|A|armor infantry fast artillery|#36|socChg||Shaman's Pyre · 2
feral-manticore|Manticore sauvage|Feral Manticore|X|2|B|infantry fast artillery|#34|||Pits of Horror · 2
giant|Géant|Giant|X|3|B|armor infantry large|#35|||Ghorgon's Lair · 1 / Giant's Lair · 1
giant-spined-chaos-beast|Bête du chaos géante à épines|Giant Spined Chaos Beast|X|3|B|armor infantry fast|#2|letGlo||Pits of Horror · 2
gor-herd|Harde de Gors|Gor Herd|S|2|B|infantry|#0|||Pit-Hovel · 2
harpies|Harpies|Harpies|M|2|C|fast artillery|Volantes fragiles : artillerie, tireurs isolés, fuyards. Rien d’autre.|||Den · 1
incarnate-elemental-of-beasts|Incarnations Élémentaires de la Bête|Incarnate Elemental of Beasts|X|5|A|infantry armor large|#4|socOst||Ghorgon's Lair · 1
jabberslythe|Jabberslythe|Jabberslythe|X|4|A|infantry armor|Blesse tout ce qui l’approche. À jeter dans un paquet d’infanterie.|silence||Toxic Grounds · 3
khorngors|Khorngors|Khorngors|F|2|B|hold large armor|#13|oodSku||Pit-Hovel · 2
minotaurs|Minotaures|Minotaurs|S|3|A|infantry armor|#1|||Fire Pit · 1
minotaurs-shields|Minotaures (Boucliers)|Minotaurs (Shields)|S|3|A|armor infantry|#1|||Meat Larder · 2
pestigors|Pestigors|Pestigors|S|2|B|armor infantry|#1|todTam||Pit-Hovel · 2
preyton|Preyton|Preyton|X|4|A|large armor fast artillery|#43|totDec||Toxic Grounds · 3
razorgor-chariots|Chars à Razorgor|Razorgor Chariots|M|3|A|infantry armor fast|#10|||Centigor's Hollow · 2 / Scavenged Lumber Pile · 2
slaangors|Slaangors|Slaangors|S|2|B|infantry|#0|totDec||Pit-Hovel · 2
tuskgor-chariots|Chars à Sangleboucs|Tuskgor Chariots|M|2|B|infantry armor fast|#10|silence||Scorched Grass Plains · 1
tzaangors|Tzaangors|Tzaangors|F|2|B|hold shield|#8|socChg||Pit-Hovel · 2
ungor-herd|Harde d’Ungors|Ungor Herd|F|1|C|hold shield cheap|#8|||Dug-Out · 1
ungor-spearmen-herd|Harde de lanciers Ungors|Ungor Spearmen Herd|F|1|C|hold large cheap|#13|||Pyre Clearing · 1`,
bretonnia:`blessed-field-trebuchets|Trébuchets de terrain bénis|Blessed Field Trebuchets|R|3|A|armor infantry range|#14|||Siege Workshop · 2
foot-squires|Écuyers à pied|Foot Squires|S|3|B|infantry armor|La seule infanterie perforante de Bretonnie. Précieuse contre les armures.|||Royal Barracks · 4
grail-reliquae|Reliquaire du Graal|Grail Reliquae|F|2|B|hold cheap|Attaque et commandement en plus pour les unités proches. Un seul, au centre des paysans.|||Grail Chapel · 2
men-at-arms|Hommes d’Armes|Men-at-Arms|F|1|C|hold cheap|#26|||Training Field · 1
men-at-arms-polearms|Hommes d’Armes (Armes d’hast)|Men-at-Arms (Polearms)|F|2|B|hold large armor|#13|||Barracks · 3
men-at-arms-shields|Hommes d’Armes (Boucliers)|Men-at-Arms (Shields)|F|2|B|hold shield cheap|#8|||Rally Field · 2
mounted-yeomen-archers|Sergents Archers Montés|Mounted Yeomen Archers|M|2|C|infantry fast artillery|#3|||Stables · 1
peasant-bowmen-fire-arrows|Archers paysans (Flèches incendiaires)|Peasant Bowmen (Fire Arrows)|A|1|B|infantry range|#6|||Landed Estate · 3
peasant-bowmen-pox-arrows|Archers paysans (Flèches infectieuses)|Peasant Bowmen (Pox Arrows)|A|1|B|infantry range|Le poison ralentit et affaiblit. Deux unités suffisent.|||Landed Estate · 3
peasant-mob|Foule de paysans|Peasant Mob|F|1|D|hold cheap|#26|||Fields · 1
pegasus-knights|Chevaliers Pégases|Pegasus Knights|M|4|A|large fast artillery|#12|||Pegasus Aerie · 4
royal-pegasus-knights|Chevaliers Pégases royaux|Royal Pegasus Knights|M|5|S|large fast artillery|#12|||Royal Menagerie · 5
spearmen-at-arms|Hommes d’Armes lanciers|Spearmen-at-Arms|F|1|C|hold large cheap|#13|||Training Field · 1`,
chorfs:`bale-taurus|Taurus Calamitas|Bale Taurus|X|4|A|armor infantry fast artillery large|#15|||Fire Enclave · 3
bull-centaur-renders|Hacheurs Centaures-Taureaux|Bull Centaur Renders|S|4|A|armor infantry|#1|||Lava Fields · 1
bull-centaur-renders-dual-axes|Hacheurs Centaures-Taureaux (Haches doubles)|Bull Centaur Renders (Dual Axes)|S|4|A|infantry armor|#1|||Monster Pens · 2
chaos-dwarf-warriors-great-weapons|Guerriers Nains du Chaos (Armes lourdes)|Chaos Dwarf Warriors (Great Weapons)|S|2|B|armor infantry|#11|||Ash Level · 1
chaos-siege-giant|Géant de siège du Chaos|Chaos Siege Giant|X|5|A|armor infantry large|#4|letGlo||Experimental Atelier · 4
deathshrieker-rocket-launcher|Lance-Fusée Hurlemort|Deathshrieker Rocket Launcher|R|3|S|armor infantry range|#14|||Grand Manufactory · 2
great-taurus|Grand Taurus|Great Taurus|X|3|A|armor infantry fast artillery|#15|||Lava Fields · 1
hellcannon|Canon Apocalypse|Hellcannon|R|3|A|armor infantry range|#14|||Grand Manufactory · 2
hobgoblin-bolt-thrower|Baliste Hobgobeline|Hobgoblin Bolt Thrower|R|2|B|armor large range|#25|||Hobgoblin Bivouacs · 2
hobgoblin-sneaky-gits|Fourbasses hobgobelines|Hobgoblin Sneaky Gits|S|2|C|infantry|#0|||Hobgoblin Mustering Camp · 1
hobgoblin-wolf-raiders-bows|Chevaucheurs de Loups hobgobelins (Arcs)|Hobgoblin Wolf Raiders (Bows)|M|2|C|infantry fast artillery|#3|||Hobgoblin Bivouacs · 2
hobgoblin-wolf-raiders-spears|Chevaucheurs de Loups hobgobelins (Lances)|Hobgoblin Wolf Raiders (Spears)|M|2|C|fast artillery infantry|#5|||Hobgoblin Bivouacs · 2
infernal-guard-great-weapons|Garde Infernale (Armes lourdes)|Infernal Guard (Great Weapons)|S|4|A|armor infantry|#11|||Ore Level · 2
infernal-ironsworn|Assermenteurs Infernaux|Infernal Ironsworn|F|4|S|hold shield|#7|||Iron Level · 3
iron-daemon|Démon d’Acier|Iron Daemon|M|3|A|armor infantry|Une locomotive de guerre : elle tire et elle écrase. Fais-la traverser l’infanterie.|||Ironworks · 1
iron-daemon-dreadquake-mortar|Démon d’Acier (Mortier Trembleffroi)|Iron Daemon – Dreadquake Mortar|R|5|S|armor large|#25|||Manufactory Complex · 3
kdaai-destroyer|Destructeur K’daai|K'daai Destroyer|X|5|S|armor infantry large|#4|||Great Kiln of Hashut · 3
kdaai-fireborn|Rejetons du feu K’daai|K'daai Fireborn|S|4|A|infantry armor|#11|||Altar of Fire · 2
lammasu|Lammasu|Lammasu|X|3|B|infantry fast artillery|#15|||Monster Pens · 2
skullcracker|Briseur de Crânes|Skullcracker|M|3|A|infantry armor|#10|||Ironworks · 1
skullcracker-dreadquake-mortar|Briseur de Crânes (Mortier Trembleffroi)|Skullcracker – Dreadquake Mortar|R|5|S|armor infantry range|#14|||Manufactory Complex · 3`,
daemons:`beast-of-nurgle|Bête de Nurgle|Beast of Nurgle|X|2|A|armor infantry|#2|||Monolith of Nurgle · 2
bile-trolls|Trolls de bile|Bile Trolls|F|3|A|hold armor|#18|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
blood-shrine-of-khorne|Autel de Sang de Khorne|Blood Shrine of Khorne|M|2|B|infantry armor|Attaque +8 pour les unités proches. Un seul suffit.|||Monolith of Khorne · 2
bloodbeasts-of-khorne|Bêtes Sanglantes de Khorne|Bloodbeasts of Khorne|S|3|B|infantry|#0|oodSku||Bastion of Khorne · 2
bloodcrushers-of-khorne|Équarrisseurs de Khorne|Bloodcrushers of Khorne|M|4|A|infantry armor fast|Charge lourde et menace de flanc.|||Temple of Khorne · 4
burning-chariot-of-tzeentch|Char Incendiaire de Tzeentch|Burning Chariot of Tzeentch|M|4|A|infantry armor fast artillery|#3|||Cathedral of Change · 5
centigors-of-tzeentch|Centigors de Tzeentch|Centigors of Tzeentch|M|2|B|armor fast artillery infantry|#9|socChg||Monument of Tzeentch · 3
champions-of-slaanesh|Champions de Slaanesh|Champions Of Slaanesh|S|4|S|infantry armor|#1|totDec||Temple of Slaanesh · 4
changebringers|Pyrophores|Changebringers|M|4|A|armor fast artillery|#3|socChg||Temple of Tzeentch · 4
chaos-furies|Gargouilles|Chaos Furies|M|2|C|fast artillery|#12|||Bâtiment central de la ville
chaos-furies-khorne|Gargouilles du Chaos (Khorne)|Chaos Furies (Khorne)|M|2|B|fast artillery|Pression aérienne contre les cibles exposées.|||Bâtiment central de la ville
chaos-furies-nurgle|Gargouilles du Chaos (Nurgle)|Chaos Furies (Nurgle)|M|2|C|fast artillery|#12|||Bâtiment central de la ville
chaos-furies-slaanesh|Gargouilles du Chaos (Slaanesh)|Chaos Furies (Slaanesh)|M|2|B|armor fast artillery|Désorganisent l’artillerie non protégée.|||Bâtiment central de la ville
chaos-furies-tzeentch|Gargouilles du Chaos (Tzeentch)|Chaos Furies (Tzeentch)|M|2|B|fast artillery|#12|||Bâtiment central de la ville
chaos-knights-of-tzeentch|Chevaliers du Chaos de Tzeentch|Chaos Knights of Tzeentch|M|3|A|fast infantry|#9|||Flying Tower of Tzeentch · 1
chaos-warhounds-poison|Chiens de Guerre du Chaos (Poison)|Chaos Warhounds (Poison)|M|1|A|fast artillery|#5|||Obelisk of Nurgle · 1
chaos-warhounds-of-khorne|Chiens du Chaos de Khorne|Chaos Warhounds of Khorne|M|1|B|fast artillery|Intercepte les troupes légères et détourne les tirs.|||Bâtiment central de la ville
chaos-warriors-of-khorne|Guerriers du Chaos de Khorne|Chaos Warriors of Khorne|F|2|A|hold shield|Bloc mortel fiable pour avancer.|||Khornate Altar · 2
chaos-warriors-of-khorne-dual-weapons|Guerriers du Chaos de Khorne (Armes jumelles)|Chaos Warriors of Khorne (Dual Weapons)|S|3|A|infantry|#0|||Khornate Shrine · 3
chaos-warriors-of-khorne-halberds|Guerriers du Chaos de Khorne (Hallebardes)|Chaos Warriors of Khorne (Halberds)|F|3|A|hold large armor|#19|||Khornate Shrine · 3
chaos-warriors-of-nurgle-great-weapons|Guerriers du Chaos de Nurgle (Armes lourdes)|Chaos Warriors of Nurgle (Great Weapons)|S|2|A|armor infantry|#11|||Keep of Nurgle · 1
chaos-warriors-of-slaanesh-hellscourges|Guerriers du Chaos de Slaanesh (Knouts)|Chaos Warriors of Slaanesh (Hellscourges)|F|2|A|hold shield|#7|||Keep of Slaanesh · 1
chaos-warriors-of-tzeentch-halberds|Guerriers du Chaos de Tzeentch (Hallebardes)|Chaos Warriors of Tzeentch (Halberds)|F|2|A|hold large armor|#19|||Monument of Tzeentch · 3
chaos-warshrine|Autel de Guerre du Chaos|Chaos Warshrine|X|3|B|infantry|#23|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-warshrine-of-khorne|Autel de Guerre du Chaos de Khorne|Chaos Warshrine of Khorne|X|3|B|infantry|#23|champions||Temple of Khorne · 4
chaos-warshrine-of-nurgle|Autel de Guerre du Chaos de Nurgle|Chaos Warshrine of Nurgle|X|3|B|infantry|#23|champions||Temple of Nurgle · 4
chaos-warshrine-of-slaanesh|Autel de Guerre du Chaos de Slaanesh|Chaos Warshrine of Slaanesh|X|3|B|infantry|#23|champions||Temple of Slaanesh · 4
chaos-warshrine-of-tzeentch|Autel de Guerre du Chaos de Tzeentch|Chaos Warshrine of Tzeentch|X|3|B|infantry|#23|champions||Temple of Tzeentch · 4
cockatrice|Coquatrice|Cockatrice|X|3|A|armor infantry fast artillery|#36|socChg||Temple of Tzeentch · 4
devoted-marauders-of-slaanesh|Maraudeurs de Slaanesh dévoués|Devoted Marauders of Slaanesh|F|2|B|hold shield|Base mortelle pour fixer l’ennemi avant la manœuvre.|||Bâtiment central de la ville
devoted-marauders-of-slaanesh-hellscourges|Maraudeurs de Slaanesh dévoués (Knouts)|Devoted Marauders of Slaanesh (Hellscourges)|F|2|B|hold shield|#8|||Slaaneshi Altar · 2
devoted-marauders-of-slaanesh-spears|Maraudeurs de Slaanesh dévoués (Lances)|Devoted Marauders of Slaanesh (Spears)|F|2|A|hold large shield|Écran anti-large, permet aux unités rapides de choisir leurs combats.|||Slaaneshi Altar · 2
doom-knights-of-tzeentch|Chevaliers de la Ruine de Tzeentch|Doom Knights of Tzeentch|M|4|S|large fast artillery|#12|||Flying Bastion of Tzeentch · 2
exalted-daemonettes-of-slaanesh|Démonettes de Slaanesh Exaltées|Exalted Daemonettes of Slaanesh|S|3|S|armor infantry|#39|||Slaaneshi Shrine · 3
exalted-flamer-of-tzeentch|Incendiaire de Tzeentch Exalté|Exalted Flamer of Tzeentch|G|3|A|armor large range|#24|||Temple of Tzeentch · 4
exalted-pink-horrors-of-tzeentch|Horreurs roses Exaltées de Tzeentch|Exalted Pink Horrors of Tzeentch|A|3|S|infantry|#6|||Tzeenchian Shrine · 3
exalted-plaguebearers-of-nurgle|Portepestes de Nurgle Exaltés|Exalted Plaguebearers of Nurgle|F|3|S|hold|#28|||Bastion of Nurgle · 2
exalted-seeker-chariot|Char Traqueur Exalté|Exalted Seeker Chariot|M|3|A|infantry armor fast artillery|#10|||Fortress of Slaanesh · 3
fiends-of-slaanesh|Bêtes de Slaanesh|Fiends of Slaanesh|X|3|S|armor infantry fast artillery|Menace rapide et forte contre les troupes prises de côté.|||Temple of Slaanesh · 4
forsaken-of-khorne|Déchus de Khorne|Forsaken of Khorne|S|2|B|infantry|#0|champions||Monolith of Khorne · 2
forsaken-of-nurgle|Déchus de Nurgle|Forsaken of Nurgle|S|2|A|infantry|#0|||Monolith of Nurgle · 2
forsaken-of-slaanesh|Déchus de Slaanesh|Forsaken of Slaanesh|S|2|B|infantry|#0|champions||Monolith of Slaanesh · 2
forsaken-of-tzeentch|Déchu de Tzeentch|Forsaken of Tzeentch|F|2|A|hold|#29|||Monolith of Tzeentch · 2
gorebeast-chariots-of-khorne|Chars Éventreurs de Khorne|Gorebeast Chariots of Khorne|M|3|A|infantry armor|#10|||Monument of Khorne · 3
great-unclean-one|Grand Immonde|Great Unclean One|X|4|S|armor infantry large|#4|||Fortress of Nurgle · 3
heartseekers-of-slaanesh|Accroche-cœurs de Slaanesh|Heartseekers of Slaanesh|M|3|S|armor fast artillery infantry|Attaque de flanc et chasse des unités isolées.|||Temple of Slaanesh · 4
hellflayers|Chars Écorcheurs|Hellflayers|M|3|A|infantry armor fast artillery|#10|||Bastion of Slaanesh · 2
hellstriders-of-slaanesh|Rabatteurs de Slaanesh|Hellstriders of Slaanesh|M|2|A|large fast artillery|Pression précoce sur les flancs et tireurs.|||Obelisk of Slaanesh · 1
hellstriders-of-slaanesh-hellscourges|Rabatteurs de Slaanesh (Knouts)|Hellstriders of Slaanesh (Hellscourges)|M|2|B|fast artillery infantry|#5|||Monolith of Slaanesh · 2
keeper-of-secrets|Gardien des Secrets|Keeper of Secrets|X|4|S|armor infantry fast artillery large|Monstre de mêlée mobile et puissant ; éviter l’anti-large concentré.|||Fortress of Slaanesh · 3
khorngors|Khorngors|Khorngors|F|2|B|hold large armor|#13|oodSku||Monolith of Khorne · 2
lord-of-change|Duc du Changement|Lord of Change|X|4|S|armor infantry fast artillery|#15|||Soaring Fortress of Tzeentch · 3
marauder-horsemen-of-slaanesh|Chevaliers Maraudeurs de Slaanesh|Marauder Horsemen of Slaanesh|M|2|B|fast artillery|#3|champions||Obelisk of Slaanesh · 1
marauders-of-khorne-dual-weapons|Maraudeurs de Khorne (Armes jumelles)|Marauders of Khorne (Dual Weapons)|S|2|C|infantry|#0|champions||Bâtiment central de la ville
marauders-of-nurgle|Maraudeurs de Nurgle|Marauders of Nurgle|F|1|C|hold shield|#8|champions||Bâtiment central de la ville
marauders-of-tzeentch-spears|Maraudeurs de Tzeentch (Lances)|Marauders of Tzeentch (Spears)|F|2|C|hold large|#13|champions||Bâtiment central de la ville
minotaurs-of-khorne|Minotaures de Khorne|Minotaurs of Khorne|S|3|A|infantry armor|#1|||Bastion of Khorne · 2
minotaurs-of-khorne-great-weapons|Minotaures de Khorne (Armes lourdes)|Minotaurs of Khorne (Great Weapons)|X|3|S|large armor|Spécialistes des grandes cibles blindées.|||Fortress of Khorne · 3
mutalith-vortex-beast|Mutalithe à Vortex|Mutalith Vortex Beast|X|5|A|infantry armor|#41|socChg||Cathedral of Change · 5
pestigors|Pestigors|Pestigors|S|2|B|armor infantry|#1|todTam||Monolith of Nurgle · 2
plague-drones-of-nurgle|Drones de la Peste de Nurgle|Plague Drones of Nurgle|M|3|A|armor fast artillery|#12|||Bastion of Nurgle · 2
plague-drones-of-nurgle-deaths-heads|Drones de la Peste de Nurgle (Têtes de Mort)|Plague Drones of Nurgle (Death's Heads)|M|4|S|armor fast artillery|#12|||Bastion of Nurgle · 2
plague-ogres|Ogres de la Peste|Plague Ogres|S|3|A|infantry armor|#1|todTam||Monument of Nurgle · 3
plague-ogres-great-weapons|Ogres de la Peste (Armes lourdes)|Plague Ogres (Great Weapons)|S|3|A|large armor|#22|todTam||Monument of Nurgle · 3
plague-toads-of-nurgle|Crapauds de la Peste de Nurgle|Plague Toads of Nurgle|X|2|B|infantry|#2|||Obelisk of Nurgle · 1
pleasureseekers|Voleuses d’Extase|Pleasureseekers|M|4|S|armor fast artillery infantry|#20|totDec||Cathedral of Pain · 5
pox-riders-of-nurgle|Chevaucheurs de Vérole de Nurgle|Pox Riders of Nurgle|M|3|B|infantry|#9|||Temple of Nurgle · 4
rot-flies|Mouches à Peste|Rot Flies|M|2|B|armor fast artillery|#12|||Keep of Nurgle · 1
rot-knights|Chevaliers de la Pourriture|Rot Knights|M|4|S|large armor fast artillery|#16|todTam||Temple of Nurgle · 4
screamers-of-tzeentch|Hurleurs de Tzeentch|Screamers of Tzeentch|M|2|A|large armor fast artillery|#12|||Obelisk of Tzeentch · 1
seeker-chariots|Chars Traqueurs|Seeker Chariots|M|2|A|infantry armor fast artillery|Charges sur l’infanterie légère ou déjà fixée.|||Keep of Slaanesh · 1
seekers-of-slaanesh|Veneuses de Slaanesh|Seekers of Slaanesh|M|3|B|armor fast artillery infantry|#5|||Monument of Slaanesh · 3
skullcannon|Canon à Crânes|Skullcannon|R|3|B|armor infantry range|Une option de tir pour forcer le contact.|||Monument of Khorne · 3
skullcrushers-of-khorne|Massacreurs de Khorne|Skullcrushers of Khorne|M|4|S|large armor fast|#16|||Cathedral of Blood · 5
skullreapers|Faucheurs de crânes|Skullreapers|S|3|A|infantry|#0|oodSku||Monument of Khorne · 3
slaangors|Slaangors|Slaangors|S|2|B|infantry|#0|totDec||Monolith of Slaanesh · 2
slaughterbrute|Carnabrute|Slaughterbrute|X|5|A|armor infantry large|#4|oodSku||Fortress of Khorne · 3
soul-grinder-of-khorne|Broyeur d’Âmes de Khorne|Soul Grinder of Khorne|X|4|A|armor infantry fast large|#4|||Cathedral of Blood · 5
soul-grinder-of-nurgle|Broyeur d’Âmes de Nurgle|Soul Grinder of Nurgle|R|4|S|armor infantry range fast|#14|||Cathedral of Decay · 5
soul-grinder-of-slaanesh|Broyeur d’Âmes de Slaanesh|Soul Grinder of Slaanesh|X|4|A|large armor fast|Pression monstrueuse avec meilleure résistance.|||Cathedral of Pain · 5
soul-grinder-of-tzeentch|Broyeur d’Âmes de Tzeentch|Soul Grinder of Tzeentch|X|4|A|armor infantry fast|#2|||Cathedral of Change · 5
spawn-of-khorne|Enfants de Khorne|Spawn of Khorne|X|3|A|infantry|#44|||Keep of Khorne · 1
spawn-of-nurgle|Enfants de Nurgle|Spawn of Nurgle|X|3|A|infantry|#2|||Monument of Nurgle · 3
spawn-of-slaanesh|Enfants de Slaanesh|Spawn of Slaanesh|S|3|C|infantry|#0|||Monument of Slaanesh · 3
spawn-of-tzeentch|Enfants de Tzeentch|Spawn of Tzeentch|X|3|A|infantry|#2|||Monument of Tzeentch · 3
toad-dragon|Dragon crapaud|Toad Dragon|X|5|S|infantry armor large|#4|todTam||Cathedral of Decay · 5
tzaangors|Tzaangors|Tzaangors|F|2|B|hold shield|#8|socChg||Monolith of Tzeentch · 2
wrathmongers|Enrageurs|Wrathmongers|S|4|S|armor infantry|#1|oodSku||Temple of Khorne · 4`,
darkelves:`black-ark-corsairs-handbows|Corsaires des Arches Noires (Petites arbalètes)|Black Ark Corsairs (Handbows)|G|3|B|infantry|#32|||Halls of Ravaging · 3 / Corsair Cabins · 1
bloodwrack-medusa|Méduse incarnate|Bloodwrack Medusa|X|3|A|large armor|#4|shadow||Sorceress' Abode · 1 / Sorceress Cabin · 1
bloodwrack-shrine|Autel incarnat|Bloodwrack Shrine|M|4|A|armor infantry|#3|shadow||Tower of Dark Sorcery · 2 / Spire of Sorcery · 2
cold-one-chariots|Chars à Sang-froid|Cold One Chariots|M|3|B|armor infantry|#3|||Dread Manse · 1 / Palace of Dread Knights · 2
cold-one-dread-knights|Chevaliers d’Effroi sur Sang-froid|Cold One Dread Knights|M|4|S|armor infantry|#9|||Palace of Dread Knights · 2
cold-one-knights|Chevaliers sur Sang-froid|Cold One Knights|M|3|A|large armor|#16|||Dread Manse · 1 / Palace of Dread Knights · 2
daemonettes-of-slaanesh|Démonettes de Slaanesh|Daemonettes of Slaanesh|S|2|A|armor infantry|Très bons dégâts perforants, fragiles si seules face au tir.||morathi|Den of Indulgence · 2
dark-riders-repeater-crossbows|Cavaliers Noirs (Arbalètes à répétition)|Dark Riders (Repeater Crossbows)|M|2|B|armor fast artillery|#3|||Plateau of Dark Steeds · 1 / Reaver Stables · 1
dark-riders-shields|Cavaliers Noirs (Boucliers)|Dark Riders (Shields)|M|2|C|fast artillery infantry|#5|||Messengers' Lodgehouse · 2
darkshards|Sombretraits|Darkshards|A|2|A|armor|#30|||Conscription Halls · 1 / Raider Lodges · 2
devotees-of-slaanesh|Dévots de Slaanesh|Devotees of Slaanesh|S|3|B|infantry|#0|totDec|morathi|Halls of Hedonism · 4
devotees-of-slaanesh-crossbows|Dévots de Slaanesh (arbalètes)|Devotees of Slaanesh (Crossbows)|A|3|A|infantry|#6|totDec|morathi|Halls of Hedonism · 4
doomfire-warlocks|Mages du Feu Maudit|Doomfire Warlocks|M|3|B|fast artillery infantry|#5|queen||Messengers' Lodgehouse · 2
exalted-daemonettes-of-slaanesh|Démonettes de Slaanesh Exaltées|Exalted Daemonettes of Slaanesh|S|3|S|armor infantry|#39||morathi|Halls of Hedonism · 4
feral-manticore|Manticore sauvage|Feral Manticore|X|3|B|infantry fast artillery|#34|||Beastmaster's Stables · 2 / Monster Holds · 2
harpies|Harpies|Harpies|M|2|C|fast artillery|Volantes fragiles : artillerie, tireurs isolés, fuyards. Rien d’autre.|||Harpy Roost · 1 / Harpy Cages · 1
kharibdyss|Khariabdyss|Kharibdyss|X|4|A|large armor|#4|queen||Beastmaster's Stables · 2 / Monster Holds · 2
scourgerunner-chariots|Chars à courre|Scourgerunner Chariots|M|2|A|armor large range fast artillery|#3|shadow||Harpy Roost · 1 / Harpy Cages · 1
shades-dual-weapons|Ombres (Armes jumelles)|Shades (Dual Weapons)|A|3|A|armor|#30|||House of Exiles · 2
shades-greatswords|Ombres (Épée à deux mains)|Shades (Greatswords)|A|3|S|armor|#30|||House of Exiles · 2
sisters-of-slaughter|Sœurs du Massacre|Sisters of Slaughter|S|3|A|infantry|#0|queen||Halls of Ravaging · 3 / Warrior Hall · 3`,
greenskins:`arachnarok-spider-flinger|Araignée Arachnarok (Lanceur)|Arachnarok Spider (Flinger)|X|5|S|large armor|#4|oodGor||Deep Spider Lairz · 3
black-orcs|Orques Noirs|Black Orcs|F|3|S|hold shield|#7|oodGor||Black Orc Barracks · 3
colossal-squig|Squig colossal|Colossal Squig|X|4|A|infantry armor fast artillery|#2|oodGor||Squig Chasm · 2
forest-goblin-spider-rider-archers|Archers gobelins des Forêts sur Araignées|Forest Goblin Spider Rider Archers|M|2|C|infantry fast artillery|#3|||Gloomy Hollowz · 1
forest-goblin-spider-riders|Gobelins des Forêts sur Araignées|Forest Goblin Spider Riders|M|2|B|fast artillery|#9|||Gloomy Hollowz · 1
giant|Géant|Giant|X|3|B|armor infantry large|#35|||Stompin' Groundz · 2
goblin-bolt-throwa|Baliste gobeline|Goblin Bolt Throwa|R|2|B|armor large range|#25|oodGor||Goblin Toolbox · 1
goblin-wolf-chariots|Chars à Loups Gobelins|Goblin Wolf Chariots|M|2|C|infantry fast artillery|#3|||Boar Sty · 2
goblin-wolf-rider-archers|Archers gobelins chevaucheurs de loup|Goblin Wolf Rider Archers|M|1|C|infantry fast artillery cheap|#3|||Wolf Den · 1
goblins-spears|Gobelins (Lances)|Goblins (Spears)|F|1|C|hold large shield cheap|#13|||Goblin Camp · 1
mangler-squigs|Squigs broyeurs|Mangler Squigs|M|2|B|infantry armor fast artillery|#20|oodGor||Squig Cages · 1
nasty-skulkers|Zigouillards|Nasty Skulkers|S|2|B|armor infantry|#1|king oodGor||Night Goblin Hovels · 2
night-goblin-archers|Archers Gobelins de la Nuit|Night Goblin Archers|A|2|C|infantry|#6|||Night Goblin Hovels · 2
night-goblin-archers-fanatics|Archers Gobelins de la Nuit (Fanatiques)|Night Goblin Archers (Fanatics)|A|3|B|infantry|#6|||Mushroom Distillery · 3
night-goblin-squig-hoppers|Gobelins de la Nuit sur Squig|Night Goblin Squig Hoppers|M|2|B|infantry armor fast artillery|#9|king||Squig Cages · 1
night-goblins|Gobelins de la Nuit|Night Goblins|F|2|C|hold shield cheap|#8|||Night Goblin Hovels · 2
orc-arrer-boyz|Archers orques|Orc Arrer Boyz|A|2|C|infantry|#6|||Fightin' Pit · 2
orc-boar-boy-big-uns|Kosto Orques sur sanglier|Orc Boar Boy Big 'Uns|M|3|A|large armor fast|#16|||Boar Penz · 3
orc-boar-boyz|Orques sur Sangliers|Orc Boar Boyz|M|2|B|armor fast infantry|#20|||Boar Sty · 2
orc-boar-chariots|Chars à Sangliers Orques|Orc Boar Chariots|M|3|B|infantry armor fast|#10|||Boar Penz · 3
orc-boyz-spears|Guerriers orques (Lances)|Orc Boyz (Spears)|F|1|B|hold large shield|#13|||Musta Fieldz · 1
river-trolls|Trolls d’Eau|River Trolls|S|3|B|armor infantry|#1|oodGor warden||Stompin' Groundz · 2
rogue-idol|Idole sauvage|Rogue Idol|X|5|S|infantry armor large|#4|oodGor warden||Rock Mounds · 3
savage-orc-arrer-boyz|Orques sauvages archers|Savage Orc Arrer Boyz|A|2|C|infantry|#6||wurrzag|Chaîne sauvage de Wurrzag
savage-orc-boar-boy-big-uns|Kosto Orques sauvages sur sanglier|Savage Orc Boar Boy Big 'Uns|M|3|A|armor fast infantry|#20||wurrzag|Chaîne sauvage de Wurrzag
savage-orc-boar-boyz|Orques sauvages sur Sangliers|Savage Orc Boar Boyz|M|2|B|armor fast infantry|#20||wurrzag|Chaîne sauvage de Wurrzag
snotling-pump-wagons|Chariots à Pompe Snotlings|Snotling Pump Wagons|M|2|C|infantry armor|#10|oodGor warden||Bâtiment central de la ville
snotling-pump-wagons-flappas|Chariots à Pompe Snotlings (Flap-flaps)|Snotling Pump Wagons (Flappas)|M|2|B|infantry armor fast|#10|warden||Goblin Toolbox · 1
snotling-pump-wagons-spiky-rollers|Chariots à Pompe Snotlings (Rouleaux à Pointes)|Snotling Pump Wagons (Spiky Rollers)|M|3|B|infantry armor|#10|warden||Goblin Tinkerer Bench · 2
spider-hatchlings|Progéniture d’araignée|Spider Hatchlings|M|1|C|fast artillery cheap|#9|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
stone-trolls|Trolls de pierre|Stone Trolls|F|3|A|hold armor|#18|warden||Stompin' Groundz · 2`,
kislev:`akshina-ambushers|Akshinas embusqués|Akshina Ambushers|A|2|A|infantry range|#6|socOst||Eerie Woods · 1
armoured-kossars-great-weapons|Kossars en armure (Armes lourdes)|Armoured Kossars (Great Weapons)|G|2|A|infantry|#27|||Chataz · 2
cave-bats|Chauves-souris des cavernes|Cave Bats|M|1|C|fast artillery cheap|#12|realm socOst twilight||Earthen Hollow · 1
feral-bears|Ours sauvages|Feral Bears|S|3|B|large fast|#37|||Animal Den · 3
feral-ice-bears|Ours polaires sauvages|Feral Ice Bears|S|3|A|large fast|#37|||Animal Den · 3
frost-wyrm|Guivre de Givre|Frost Wyrm|X|3|A|large armor fast|#4|socOst||Ur-Szalas · 2
giant-spiders|Araignées géantes|Giant Spiders|M|2|B|armor fast artillery|#9|||Cavern of Silk · 2
gryphon-legion|Légion du Griffon|Gryphon Legion|M|4|A|fast artillery infantry|#17|||Royal Chapterhouse · 2
heavy-war-sleds|Traîneaux de guerre lourds|Heavy War Sleds|M|4|A|armor infantry|#3|||Smithery · 2
horse-archers|Archers montés|Horse Archers|M|2|B|infantry fast artillery|#3|||Oblast Moot · 2
ice-guard-swords|Garde de Givre (Épées)|Ice Guard (Swords)|A|3|S|infantry range|#6|||Convent of Ice · 2
incarnate-elemental-of-beasts|Incarnations Élémentaires de la Bête|Incarnate Elemental of Beasts|X|5|A|infantry armor large|#4|socOst||Haunted Forest · 3
kislevite-warriors|Guerriers kislevites|Kislevite Warriors|F|1|C|hold large armor|#13|socOst||Erengrad, site particulier
light-war-sleds|Traîneaux de guerre légers|Light War Sleds|M|3|B|armor fast artillery|#3|||Toolmaker · 1
snow-leopard|Léopard des Neiges|Snow Leopard|X|2|B|large armor fast artillery|#4|||Cavern of Silk · 1
spider-hatchlings|Progéniture d’araignée|Spider Hatchlings|M|1|C|fast artillery cheap|#9|realm socOst twilight||Earthen Hollow · 1
the-things-in-the-woods|Les Choses dans les Bois|The Things in the Woods|S|3|B|infantry armor fast|#1|socOst||Silent Grove · 2
tzar-guard-great-weapons|Garde du Tsar (Armes lourdes)|Tzar Guard (Great Weapons)|S|3|A|infantry armor|#11|||Royal Barracks · 1`,
norsca:`bile-trolls|Trolls de bile|Bile Trolls|F|3|A|hold armor|#18|||Bâtiments à trolls réservés à Throgg
chaos-frost-dragon|Dragon de Givre du Chaos|Chaos Frost Dragon|X|4|A|armor infantry fast artillery|#15|||Henge of Totems · 1
chaos-spawn|Rejeton du Chaos|Chaos Spawn|X|3|A|infantry|Retiens une aile pendant le contournement des Gors.|totSay||Autel du Chaos dédié au Chaos universel
chaos-trolls|Trolls du Chaos|Chaos Trolls|X|2|B|armor infantry|#2|||Bâtiments à trolls réservés à Throgg
chaos-trolls-armoured|Trolls du Chaos (En armure)|Chaos Trolls (Armoured)|F|2|A|hold armor|#18|||Bâtiments à trolls réservés à Throgg
chaos-warriors|Guerriers du Chaos|Chaos Warriors|F|2|A|hold shield|#7|totSay||Autel du Chaos dédié au Chaos universel
chaos-warriors-great-weapons|Guerriers du Chaos (Armes lourdes)|Chaos Warriors (Great Weapons)|S|2|A|armor infantry|#11|totSay||Autel du Chaos dédié au Chaos universel
chaos-warriors-halberds|Guerriers du Chaos (Hallebardes)|Chaos Warriors (Halberds)|F|2|A|hold large armor|#19|totSay||Autel du Chaos dédié au Chaos universel
chaos-warriors-of-khorne-dual-weapons|Guerriers du Chaos de Khorne (Armes jumelles)|Chaos Warriors of Khorne (Dual Weapons)|S|2|A|infantry|#0|||Autel du Chaos dédié à Khorne
chaos-warriors-of-nurgle-great-weapons|Guerriers du Chaos de Nurgle (Armes lourdes)|Chaos Warriors of Nurgle (Great Weapons)|S|2|A|armor infantry|#11|||Autel du Chaos dédié à Nurgle
chaos-warriors-of-slaanesh-hellscourges|Guerriers du Chaos de Slaanesh (Knouts)|Chaos Warriors of Slaanesh (Hellscourges)|F|2|A|hold shield|#7|||Autel du Chaos dédié à Slaanesh
chaos-warriors-of-tzeentch-halberds|Guerriers du Chaos de Tzeentch (Hallebardes)|Chaos Warriors of Tzeentch (Halberds)|F|2|A|hold large armor|#19|||Autel du Chaos dédié à Tzeentch
chimera|Chimère|Chimera|X|4|A|infantry fast artillery|#38|||Henge of Totems · 1
cursd-ettin|Ettin Maudit|Curs'd Ettin|X|4|A|infantry large|#2|totSay||Colossal Offerings · 1 / Curs'd Cavern · 1
cursd-ettin-runecaller|Ettin Maudit (Mande-runes)|Curs'd Ettin (Runecaller)|X|4|A|infantry|#2|totSay||Colossal Offerings · 1 / Curs'd Cavern · 1
dread-maw|Gueule de l’Effroi|Dread Maw|X|3|A|armor infantry|Surgit de sous terre au milieu de l’ennemi. Idéale contre l’artillerie et les tireurs.|totSay||Henge of Totems · 1 / Wyrmchasm · 1
feral-mammoth|Mammouth sauvage|Feral Mammoth|X|4|A|infantry armor large|#4|||Shamanic Tribute · 1
feral-manticore|Manticore sauvage|Feral Manticore|X|3|B|infantry fast artillery|#34|||Henge of Totems · 1 / Wyrmchasm · 1
fimir-warriors|Guerriers Fimir|Fimir Warriors|F|4|A|hold infantry armor|#18|||Cave of the Rocky Throne · 1 / Henge of Totems · 1
flayerkin|Écorcheur|Flayerkin|S|3|B|infantry|#0|letGlo||Raiders' Bazaar · 1
kurgan-horsemen-dual-weapons|Cavaliers Kurgans (armes jumelles)|Kurgan Horsemen (Dual Weapons)|M|3|B|infantry fast artillery|#5|totSay||Ruinous Stables · 3
kurgan-horsemen-great-weapons|Cavaliers Kurgans (armes lourdes)|Kurgan Horsemen (Great Weapons)|M|3|B|armor fast artillery infantry|#5|totSay||Ruinous Stables · 3
marauder-bearmen|Hommes-Ours Maraudeurs|Marauder Bearmen|F|2|B|hold shield|#8|totSay||Raiders' Bazaar · 1 / Raiders' Camp · 2
marauder-bearmen-great-weapons|Hommes-Ours Maraudeurs (Armes lourdes)|Marauder Bearmen (Great Weapons)|S|3|B|armor infantry|#1|totSay||Raiders' Bazaar · 1 / Chieftain's Hall · 3
marauder-champions-great-weapons|Champions Maraudeurs (Armes lourdes)|Marauder Champions (Great Weapons)|S|3|A|armor infantry|#11|||Raiders' Bazaar · 1
marauder-horsemasters|Maîtres équestres Maraudeurs|Marauder Horsemasters|M|3|A|fast artillery|#3|||Ruinous Stables · 3
marauder-horsemen|Chevaliers Maraudeurs|Marauder Horsemen|M|2|B|fast artillery|#3|||Shieling · 1 / Ruinous Stables · 3
marauder-horsemen-throwing-axes|Chevaliers Maraudeurs (Haches de jet)|Marauder Horsemen (Throwing Axes)|M|2|B|fast artillery|#5|||Ruinous Stables · 3
marauder-hunters|Chasseurs Maraudeurs|Marauder Hunters|G|2|B|armor|#21|||Bâtiment central de la ville
marauder-ice-wolf-chariots|Chars à Loups des Glaces Maraudeurs|Marauder Ice Wolf Chariots|M|3|A|infantry fast artillery|#10|||Cave of Dark Offerings · 3
marauders-great-weapons|Maraudeurs (Armes lourdes)|Marauders (Great Weapons)|S|2|B|armor infantry|#1|||Proving Pits · 1 / Raiders' Bazaar · 1
norscan-giant|Géant norse|Norscan Giant|X|4|B|armor infantry large|#4|||Colossal Offerings · 1 / Curs'd Cavern · 1
norscan-ice-trolls|Trolls de glace norses|Norscan Ice Trolls|S|2|A|armor infantry|#1|||Colossal Offerings · 1 / Curs'd Cavern · 1
norscan-ice-wolves|Loups des Glaces norses|Norscan Ice Wolves|M|2|B|fast artillery|#5|||Warwolf Dens · 2 / Ruinous Stables · 3
norscan-warhounds-poison|Chiens de Guerre norses (Poison)|Norscan Warhounds (Poison)|M|1|C|fast artillery|#5|||Warhound Kennels · 1
preyton|Preyton|Preyton|X|4|A|large armor fast artillery|#43|totDec||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
river-trolls|Trolls d’Eau|River Trolls|S|2|B|armor infantry|#1|||Bâtiments à trolls réservés à Throgg
skin-wolves-armoured|Loups écorcheurs (En armure)|Skin Wolves (Armoured)|S|4|A|large|#37|||Cave of Dark Offerings · 3
spawn-of-khorne|Enfants de Khorne|Spawn of Khorne|X|3|A|infantry|#44|||Autel du Chaos dédié à Khorne
spawn-of-nurgle|Enfants de Nurgle|Spawn of Nurgle|X|3|A|infantry|#2|||Autel du Chaos dédié à Nurgle
spawn-of-slaanesh|Enfants de Slaanesh|Spawn of Slaanesh|S|3|C|infantry|#0|totDec||Autel du Chaos dédié à Slaanesh
spawn-of-tzeentch|Enfants de Tzeentch|Spawn of Tzeentch|X|3|A|infantry|#2|||Autel du Chaos dédié à Tzeentch
stone-trolls|Trolls de pierre|Stone Trolls|F|3|A|hold armor|#18|||Bâtiments à trolls réservés à Throgg
war-mammoth-warshrine|Mammouth de guerre (Autel de guerre)|War Mammoth (Warshrine)|X|5|S|infantry armor large|Un mammouth qui protège aussi ses voisins : résistance physique +10 %, commandement +10.|||Shamanic Tribute · 1`,
nurgle:`bile-trolls|Trolls de bile|Bile Trolls|F|3|A|hold armor|#18|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-chariots-of-nurgle|Chars du Chaos de Nurgle|Chaos Chariots of Nurgle|M|2|B|infantry fast artillery|#10|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-frost-dragon|Dragon de Givre du Chaos|Chaos Frost Dragon|X|4|A|armor infantry fast artillery|#15|todTam|tamurkhan|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-furies-nurgle|Gargouilles du Chaos (Nurgle)|Chaos Furies (Nurgle)|M|2|C|fast artillery|#12|||Bâtiment central de la ville
chaos-knights-of-nurgle|Chevaliers du Chaos de Nurgle|Chaos Knights of Nurgle|M|3|A|fast infantry|#9|champions letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-knights-of-nurgle-lances|Chevaliers du Chaos de Nurgle (Lances)|Chaos Knights of Nurgle (Lances)|M|4|S|fast infantry|#17|champions letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-warriors-of-nurgle|Guerriers du Chaos de Nurgle|Chaos Warriors of Nurgle|F|2|A|hold shield|#7|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-warriors-of-nurgle-great-weapons|Guerriers du Chaos de Nurgle (Armes lourdes)|Chaos Warriors of Nurgle (Great Weapons)|S|2|A|armor infantry|#11|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chaos-warshrine-of-nurgle|Autel de Guerre du Chaos de Nurgle|Chaos Warshrine of Nurgle|X|3|B|infantry|#23|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chosen-of-nurgle|Élus de Nurgle|Chosen of Nurgle|F|4|S|hold shield|#7|champions letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
chosen-of-nurgle-great-weapons|Élus de Nurgle (Armes lourdes)|Chosen of Nurgle (Great Weapons)|S|4|S|armor infantry|#11|champions letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
fimir-warriors|Guerriers Fimir|Fimir Warriors|F|3|A|hold infantry armor|#18|todTam|tamurkhan|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
fimir-warriors-great-weapons|Guerriers Fimir (Armes lourdes)|Fimir Warriors (Great Weapons)|S|3|A|large armor|#22|todTam|tamurkhan|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
ghorgon|Ghorgon|Ghorgon|X|5|S|large armor|#4|silence|tamurkhan|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
marauder-horsemen-of-nurgle-throwing-axes|Chevaliers Maraudeurs de Nurgle (Haches de jet)|Marauder Horsemen of Nurgle (Throwing Axes)|M|2|B|fast artillery|#5|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
marauders-of-nurgle|Maraudeurs de Nurgle|Marauders of Nurgle|F|1|C|hold shield|#8|champions||Bâtiment central de la ville
marauders-of-nurgle-great-weapons|Maraudeurs de Nurgle (Armes lourdes)|Marauders of Nurgle (Great Weapons)|S|2|C|armor infantry|#1|champions||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
pestigors|Pestigors|Pestigors|S|2|B|armor infantry|#1|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
plague-drones-of-nurgle|Drones de la Peste de Nurgle|Plague Drones of Nurgle|M|3|A|armor fast artillery|#12|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
plague-drones-of-nurgle-deaths-heads|Drones de la Peste de Nurgle (Têtes de Mort)|Plague Drones of Nurgle (Death's Heads)|M|4|S|armor fast artillery|#12|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
plague-ogres|Ogres de la Peste|Plague Ogres|S|3|A|infantry armor|#1|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
plague-ogres-great-weapons|Ogres de la Peste (Armes lourdes)|Plague Ogres (Great Weapons)|S|3|A|large armor|#22|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
pox-riders-of-nurgle|Chevaucheurs de Vérole de Nurgle|Pox Riders of Nurgle|M|3|B|infantry|#9|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
putrid-blightkings|Pesticrates Putrides|Putrid Blightkings|F|4|S|hold armor shield|#7|letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
putrid-blightkings-dual-axes|Pesticrates Putrides (Haches doubles)|Putrid Blightkings (Dual Axes)|S|4|S|infantry armor|#11|letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
putrid-blightkings-great-weapons|Pesticrates Putrides (Armes lourdes)|Putrid Blightkings (Great Weapons)|S|4|S|large armor|#22|letGlo||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
rot-knights|Chevaliers de la Pourriture|Rot Knights|M|4|S|large armor fast artillery|#16|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
toad-dragon|Dragon crapaud|Toad Dragon|X|5|S|infantry armor large|#4|todTam||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu`,
ogres:`blood-vultures|Vautours de Sang|Blood Vultures|M|2|B|fast artillery|#12|oodGol||Pack Cave · 1 / Gorger Cave · 2
crushers-great-weapons|Broyeurs (Armes lourdes)|Crushers (Great Weapons)|M|4|S|large armor fast artillery|#16|||Big Crusher Rock · 3
crushers-ironfists|Broyeurs (Poings d’acier)|Crushers (Ironfists)|M|4|S|armor fast artillery infantry|#20|||Big Crusher Rock · 3
giant|Géant|Giant|X|3|B|armor infantry large|#35|||Gorger Cave · 2 / Giant Pens · 3
gnoblar-flingers|Lanceurs Gnoblars|Gnoblar Flingers|A|2|C|infantry cheap|#6|||Pig-Jousting Fields · 1 / Trapper Huts · 2
golgfags-maneaters|Mangeurs d’Hommes de Golgfag|Golgfag's Maneaters|S|4|S|infantry armor|#11|oodGol||Bounty Tent · 2
maneaters|Mangeurs d’Hommes|Maneaters|S|3|A|armor infantry|#1|||Bounty Pot · 1
maneaters-great-weapons|Mangeurs d’Hommes (Armes lourdes)|Maneaters (Great Weapons)|S|3|A|large armor|#22|||Bounty Tent · 2
maneaters-ironfists|Mangeurs d’Hommes (Poings d’acier)|Maneaters (Ironfists)|F|3|A|hold armor shield|#8|||Bounty Tent · 2
maneaters-ogre-pistols|Mangeurs d’Hommes (Pistolets Ogres)|Maneaters (Ogre Pistols)|G|4|S|armor large|Tirent puis chargent. Efficaces contre presque tout.|||Stash Hut · 3
mournfang-cavalry|Cavalerie Férox|Mournfang Cavalry|M|3|A|armor fast artillery infantry|#20|||Mournfang Cage · 1
mournfang-cavalry-ironfists|Cavalerie Férox (Poings d’acier)|Mournfang Cavalry (Ironfists)|M|3|A|armor fast artillery infantry|#20|||Favoured Mournfang Cage · 2
ogre-bulls|Buffles Ogres|Ogre Bulls|S|2|B|infantry|#0|||Ogre Shelter · 1
pigback-riders|Chevaucheurs à califourchon|Pigback Riders|F|1|C|hold large shield cheap|#13|oodGol||Trapper Huts · 2 / Cast-Off Workyards · 3
stonehorn-harpoon-launcher|Mastauroc (Lance-harpon)|Stonehorn (Harpoon Launcher)|X|5|S|infantry armor|#2|||Boulder Fields · 4
thundertusk|Mégastodonte|Thundertusk|X|5|S|infantry armor|Tire, écrase et ralentit de 30 % les ennemis proches.|oodGol||Boulder Fields · 4
yhetees|Yétis|Yhetees|S|3|A|armor infantry|#1|oodGol||Gorger Cave · 2 / Giant Pens · 3`,
tomb:`bone-giant|Géant d’os|Bone Giant|R|4|A|armor large infantry range|#14|||Ruined Nehekharan Citadel · 1
cairn-wraiths|Spectres des Cairns|Cairn Wraiths|S|2|A|armor infantry|#1||arkhan|Burial Mound · 2
carrion|Charognard|Carrion|M|1|C|fast artillery cheap|#12|||Obelisk · 1
crypt-ghouls|Goules des Cryptes|Crypt Ghouls|S|2|B|infantry|Dégâts contre l’infanterie légère.||arkhan|Burial Mound · 2
crypt-horrors|Horreurs des Cryptes|Crypt Horrors|X|3|A|armor infantry|Force de frappe et synergie avec les soins.||arkhan|Ancient Burial Mound · 3
dire-wolves|Loups Funestes|Dire Wolves|M|2|C|fast artillery infantry|#5||arkhan|Grave Hill · 1
fell-bats|Chauves-souris Géantes|Fell Bats|M|1|B|fast artillery cheap|#40||arkhan|Grave Hill · 1
hexwraiths|Émissaires d’Outre-Tombe|Hexwraiths|M|3|A|armor fast artillery infantry|#20||arkhan|Ancient Burial Mound · 3
hierotitan|Hiérotitan|Hierotitan|X|5|A|armor infantry large|Il renforce la magie de ton armée tout en écrasant l’infanterie.|||Damaged Hierotitan Statue · 1
khemrian-warsphinx|Sphinx de guerre de Khemri|Khemrian Warsphinx|X|4|A|infantry armor|#2|||Damaged Warsphinx Statue · 1
khemric-titan|Titan Khemrique|Khemric Titan|X|5|A|armor infantry large|#4|letNag||Ancient Scarab Dunes · 2
morghast-archai|Archai de Morghast|Morghast Archai|S|4|S|large armor fast artillery|#22|letNag|arkhan|Burial Monument · 4
morghast-harbingers|Émissaires de Morghast|Morghast Harbingers|X|4|S|infantry armor fast artillery|#15|letNag|arkhan|Burial Monument · 4
necropolis-knights|Chevaliers des Nécropoles|Necropolis Knights|M|3|A|armor infantry|#20|||Necroserpent Nest · 3
necropolis-knights-halberds|Chevaliers des Nécropoles (Hallebardes)|Necropolis Knights (Halberds)|M|4|S|large armor|#16|||Royal Menagerie · 4
nehekharan-horsemen|Cavaliers de Nehekhara|Nehekharan Horsemen|M|2|B|fast artillery|#9|||Ancient Battle Site · 2
nehekharan-warriors|Guerriers de Nehekhara|Nehekharan Warriors|S|2|B|infantry|#0|||Open Graves · 1
screaming-skull-catapults|Catapultes à Crânes Hurlants|Screaming Skull Catapults|R|3|A|armor infantry range|#14|||Skull Repository · 3
sepulchral-stalkers|Rôdeurs Sépulcraux|Sepulchral Stalkers|G|3|A|armor|#21|||Necroserpent Nest · 3
skeleton-archer-chariots|Chars à Archers Squelettes|Skeleton Archer Chariots|M|3|A|infantry fast|#3|||Brass Works · 2
skeleton-horse-archers|Éclaireurs squelettes|Skeleton Horse Archers|M|1|C|infantry fast artillery|#3|||Quicksand Swamp · 1
skeleton-horsemen|Cavaliers Squelettes|Skeleton Horsemen|M|1|C|fast artillery cheap|#9|||Quicksand Swamp · 1
spirit-host|Nuées d’Esprits|Spirit Host|F|1|C|hold armor|#18|letNag|arkhan|Grave Hill · 1`,
tzeentch:`burning-chariot-of-tzeentch|Char Incendiaire de Tzeentch|Burning Chariot of Tzeentch|M|5|A|infantry armor fast artillery|#3|||Iridescent Conflagration · 3
centigors-of-tzeentch|Centigors de Tzeentch|Centigors of Tzeentch|M|3|B|armor fast artillery infantry|#9|socChg||Puzzle-Maker's Hovel · 2
changebringers|Pyrophores|Changebringers|M|4|A|armor fast artillery|#3|socChg||Pink Blaze · 2
chaos-chariots-of-tzeentch|Chars du Chaos de Tzeentch|Chaos Chariots of Tzeentch|M|3|B|infantry fast artillery|#10|champions||Transmogrification Locus · 1
chaos-knights-of-tzeentch|Chevaliers du Chaos de Tzeentch|Chaos Knights of Tzeentch|M|4|A|fast infantry|#9|||Inchoate Armoury · 2
chaos-knights-of-tzeentch-lances|Chevaliers du Chaos de Tzeentch (Lances)|Chaos Knights of Tzeentch (Lances)|M|4|S|fast infantry|#17|champions||Inchoate Armoury · 2
chaos-warriors-of-tzeentch|Guerriers du Chaos de Tzeentch|Chaos Warriors of Tzeentch|F|3|A|hold shield|#7|champions||Puzzle-Maker's Hovel · 2
chaos-warriors-of-tzeentch-halberds|Guerriers du Chaos de Tzeentch (Hallebardes)|Chaos Warriors of Tzeentch (Halberds)|F|3|A|hold large armor|#19|||Puzzle-Maker's Hovel · 2
chaos-warshrine-of-tzeentch|Autel de Guerre du Chaos de Tzeentch|Chaos Warshrine of Tzeentch|X|4|B|infantry|#23|champions||Inchoate Armoury · 2
chosen-of-tzeentch|Élus de Tzeentch|Chosen of Tzeentch|F|4|S|hold shield|#7|champions||Chapterhouse of Knowledge · 3
chosen-of-tzeentch-halberds|Élus de Tzeentch (Hallebardes)|Chosen of Tzeentch (Halberds)|F|4|S|hold large armor|#19|champions||Chapterhouse of Knowledge · 3
cockatrice|Coquatrice|Cockatrice|X|3|A|armor infantry fast artillery|#36|socChg||Transmogrification Locus · 1
doom-knights-of-tzeentch|Chevaliers de la Ruine de Tzeentch|Doom Knights of Tzeentch|M|5|S|large fast artillery|#12|||Doom's Hold · 4
exalted-flamer-of-tzeentch|Incendiaire de Tzeentch Exalté|Exalted Flamer of Tzeentch|G|4|A|armor large range|#24|||Pink Blaze · 2
marauder-horsemen-of-tzeentch|Chevaliers Maraudeurs de Tzeentch|Marauder Horsemen of Tzeentch|M|2|B|fast artillery|#3|champions||Many-Eyed Tribute · 1
marauders-of-tzeentch|Maraudeurs de Tzeentch|Marauders of Tzeentch|F|2|C|hold shield|#8|champions||Many-Eyed Tribute · 1
marauders-of-tzeentch-spears|Maraudeurs de Tzeentch (Lances)|Marauders of Tzeentch (Spears)|F|2|C|hold large|#13|champions||Many-Eyed Tribute · 1
mutalith-vortex-beast|Mutalithe à Vortex|Mutalith Vortex Beast|X|5|A|infantry armor|#41|socChg||Iridescent Conflagration · 3
tzaangors|Tzaangors|Tzaangors|F|2|B|hold shield|#8|socChg||Many-Eyed Tribute · 1`,
undead:`animated-hulks|Épaves animées|Animated Hulks|S|2|B|armor infantry|#1|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
black-coach|Carrosse Noir|Black Coach|M|3|A|infantry armor fast artillery|#10|||Statuary Passage · 3
black-knights|Chevaliers Noirs|Black Knights|M|3|A|infantry fast artillery|Percée ou pression sur les tireurs.|||Statuary Passage · 3
black-knights-lances-barding|Chevaliers Noirs (Lances et bardes)|Black Knights (Lances & Barding)|M|3|A|fast infantry|#17|||Statuary Passage · 3
bloated-corpse|Cadavre bouffi|Bloated Corpse|X|1|B|armor infantry cheap|Une bombe : il court dans le paquet et explose. À usage unique.|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
blood-knights-lances|Chevaliers de Sang (Lances)|Blood Knights (Lances)|M|4|S|large fast|#16|||Halls of Glories Past · 5
bone-giant|Géant d’os|Bone Giant|R|4|A|armor large infantry range|#14|||Titanic Weapon-Yard · 3
cairn-wraiths|Spectres des Cairns|Cairn Wraiths|S|2|A|armor infantry|#1|||Altar of Dispossession · 1
carrion|Charognard|Carrion|M|1|C|fast artillery cheap|#12|||Petrified Grove · 1 / Statuary of Nagash · 1
carronades|Caronades|Carronades|R|2|A|armor large range|#25|||Black Powder Drifts · 1
casket-of-souls|Arche des Âmes Damnées|Casket of Souls|R|3|S|armor infantry range|#14|||Reliquary Expanse · 2
corpse-cart|Charrette macabre|Corpse Cart|M|1|B|infantry cheap|Attaque et défense +5 pour les unités proches. Derrière la ligne.|grim||Charnel Labyrinth · 1 / The Place of Endings · 1
corpse-cart-balefire|Charrette macabre (Brasero Infernal)|Corpse Cart (Balefire)|M|2|B|infantry|Attaque et défense +5, et une protection contre le feu, pour les unités proches.|grim||Leeching Obelisks · 2
corpse-cart-unholy-lodestone|Charrette macabre (Bourdon Maudit)|Corpse Cart (Unholy Lodestone)|M|3|A|infantry|Soigne peu à peu les unités proches et renforce leur mêlée. Une seule, derrière la ligne.|grim||Walls of Eternity · 3
coven-throne|Trône de Sabbat|Coven Throne|M|4|B|infantry armor|Renforce les unités proches et affaiblit toute la ligne ennemie. Un seul.|||Ornamental Passage · 4
crypt-ghouls|Goules des Cryptes|Crypt Ghouls|S|2|B|infantry|Dégâts contre l’infanterie légère.|||Groves of Endless Hunger · 1 / Warrior Forges · 1
crypt-horrors|Horreurs des Cryptes|Crypt Horrors|X|2|A|armor infantry|Force de frappe et synergie avec les soins.|||Groves of Endless Hunger · 1
deck-droppers|Abordeurs|Deck Droppers|M|1|C|fast artillery|#3|||Rusty Pistol-Trove · 1 / Whistling Ranges · 1
deck-droppers-bombers|Abordeurs (Bombardiers)|Deck Droppers (Bombers)|M|2|B|fast artillery|Bombardent l’infanterie depuis les airs.|||Shrieking Ranges · 2 / Crow's Nest · 3
deck-droppers-handgunners|Abordeurs (Arquebusiers)|Deck Droppers (Handgunners)|M|3|A|armor fast artillery|#3|||Booming Ranges · 3 / Crow's Nest · 3
deck-gunners|Canonniers|Deck Gunners|G|3|A|armor large range|#24|||Booming Ranges · 3
depth-guard|Garde des profondeurs|Depth Guard|F|3|A|hold|#29|||Mausoleum of First Mates · 4 / Weather Deck · 3
depth-guard-polearms|Garde des profondeurs (Arme d’hast)|Depth Guard (Polearms)|F|4|A|hold large armor|#19|||Mausoleum of First Mates · 4 / Main Deck · 4
dire-wolves|Loups Funestes|Dire Wolves|M|2|C|fast artillery|#5|||Petrified Grove · 1
drakenhof-templars|Templiers de Drakenhof|Drakenhof Templars|M|4|A|large fast|#16|||Ornamental Passage · 4
fell-bats|Chauves-souris Géantes|Fell Bats|M|1|B|fast artillery cheap|#40|||Merciless Shoals · 1 / Petrified Grove · 1
grave-guard-great-weapons|Garde des Cryptes (Armes lourdes)|Grave Guard (Great Weapons)|S|3|S|infantry armor|Dégâts perforants contre l’infanterie lourde.|||Galleries of Observance · 3
grave-guard-halberds|Garde des Cryptes (Hallebardes)|Grave Guard (Halberds)|F|3|S|hold large armor|#19|||Galleries of Observance · 3
hexwraiths|Émissaires d’Outre-Tombe|Hexwraiths|M|4|A|armor fast artillery infantry|#20|||Obsidian Promenades · 3
hierotitan|Hiérotitan|Hierotitan|X|5|A|armor infantry large|Il renforce la magie de ton armée tout en écrasant l’infanterie.|||Chamber of the Servant Gods · 4
khemrian-warsphinx|Sphinx de guerre de Khemri|Khemrian Warsphinx|X|4|A|infantry armor|#2|||Cavern of Hollow Predators · 3
lahmian-handmaidens-death|Demoiselles d’honneur de Lahmia (Mort)|Lahmian Handmaidens (Death)|S|4|A|infantry|#0|||Lahmian Halls · 5
lahmian-handmaidens-shadows|Demoiselles d’honneur de Lahmia (Ombre)|Lahmian Handmaidens (Shadows)|S|4|A|infantry|#0|||Lahmian Halls · 5
morghast-archai|Archai de Morghast|Morghast Archai|S|4|S|large armor fast artillery|#22|||Gorge of Fallen Grace · 4
mortars|Mortiers|Mortars|R|2|B|infantry range|Économiques contre l’infanterie serrée ; éviter les tirs amis.|||Black Powder Drifts · 1 / Cannonry Hoard · 1
mortis-engine|Machine Mortis|Mortis Engine|M|4|A|infantry armor|Blesse les ennemis et soigne les tiens autour de lui. Au milieu de la mêlée.|grim||Obsidian Promenades · 3
mournguls|Mournguls|Mournguls|S|2|A|infantry armor|#1|||Merciless Shoals · 1
necrofex-colossus|Colosse Nécrofex|Necrofex Colossus|R|5|S|armor large range|#25|||Unholy Nexus · 4
necropolis-knights|Chevaliers des Nécropoles|Necropolis Knights|M|4|A|armor infantry|#20|||Cavern of Hollow Predators · 3
necropolis-knights-halberds|Chevaliers des Nécropoles (Hallebardes)|Necropolis Knights (Halberds)|M|4|S|large armor|#16|||Cavern of Hollow Predators · 3
necrosphinx|Nécrosphinx|Necrosphinx|X|5|S|large armor|#4|||Chamber of the Servant Gods · 4
nehekharan-horsemen|Cavaliers de Nehekhara|Nehekharan Horsemen|M|2|B|fast artillery|#9|||Crypt Stables · 2
nehekharan-warriors|Guerriers de Nehekhara|Nehekharan Warriors|S|2|B|infantry|#0|||Open Graves · 1 / Warrior Forges · 1
rotting-leviathan|Léviathan pourrissant|Rotting Leviathan|X|5|A|infantry armor large|#4|||Caverns of Nature's Surrender · 5
rotting-prometheans|Prométhéens pourrissants|Rotting Prometheans|X|3|A|armor infantry|#2|||Abyssal Pits · 2
rotting-prometheans-gunnery-mob|Prométhéens pourrissants (Artilleurs)|Rotting Prometheans (Gunnery Mob)|F|4|A|hold armor|#18|||Sunken Ranges · 4
screaming-skull-catapults|Catapultes à Crânes Hurlants|Screaming Skull Catapults|R|3|A|armor infantry range|#14|||Reliquary Expanse · 2
scurvy-dogs|Chiens galeux|Scurvy Dogs|M|2|B|fast artillery|#5|||Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
sepulchral-stalkers|Rôdeurs Sépulcraux|Sepulchral Stalkers|G|3|A|armor|#21|||Vault of Reckoning · 2
skeleton-archer-chariots|Chars à Archers Squelettes|Skeleton Archer Chariots|M|3|A|infantry fast|#3|||Crypt Stables · 2
skeleton-chariots|Chars Squelettes|Skeleton Chariots|M|2|A|infantry fast|#10|||Fields of Reunification · 1
skeleton-horse-archers|Éclaireurs squelettes|Skeleton Horse Archers|M|1|C|infantry fast artillery|#3|||Bone Repository · 1 / Fields of Reunification · 1
skeleton-horsemen|Cavaliers Squelettes|Skeleton Horsemen|M|1|C|fast artillery cheap|#9|||Bone Repository · 1 / Fields of Reunification · 1
spirit-host|Nuées d’Esprits|Spirit Host|F|1|C|hold armor|#18|||Altar of Dispossession · 1 / Spirit Rent · 1
syreens|Sirènes|Syreens|S|3|A|armor infantry|Attaque les flancs et évite les dégâts magiques.|||Tarn of Terror · 2
terrorgheist|Terreurgheist|Terrorgheist|X|5|S|large armor fast artillery|Menace mobile contre les grosses cibles.|||Caverns of Nature's Surrender · 5 / Crow's Castle · 4
tomb-guard|Gardiens des Tombes|Tomb Guard|F|2|A|hold shield|#8|||Open Graves · 1
tomb-guard-halberds|Gardiens des Tombes (Hallebardes)|Tomb Guard (Halberds)|F|3|A|hold large armor shield|#13|||Galleries of Observance · 3
tomb-scorpion|Scorpion des Tombes|Tomb Scorpion|X|3|A|infantry armor|#2|||Unliving Statuary · 1
ushabti-great-bows|Ushabti (Grands Arcs)|Ushabti (Great Bows)|A|4|S|armor large range|#31|||Vault of Reckoning · 2
vargheists|Vargheists|Vargheists|M|3|A|armor fast artillery|Attaque rapide des points faibles.|||Heights of Disunion · 3
varghulf|Varghulf|Varghulf|X|3|B|armor infantry fast artillery|#2|||Heights of Disunion · 3
zombie-dragon|Dragon Zombie|Zombie Dragon|X|5|S|armor infantry fast artillery large|#15|||Caverns of Nature's Surrender · 5
zombie-pirate-deckhand-mob|Boucaniers Pirates Zombies|Zombie Pirate Deckhand Mob|F|1|B|hold cheap|#26|||Spar Deck · 1
zombie-pirate-deckhand-mob-polearms|Boucaniers Pirates Zombies (Armes d’hast)|Zombie Pirate Deckhand Mob (Polearms)|F|1|B|hold large armor cheap|#13|||Warrior Forges · 1 / Upper Deck · 2
zombie-pirate-gunnery-mob|Artilleurs Pirates Zombies|Zombie Pirate Gunnery Mob|G|1|B|infantry cheap|#27|||Whistling Ranges · 1
zombie-pirate-gunnery-mob-bombers|Artilleurs Pirates Zombies (Bombardiers)|Zombie Pirate Gunnery Mob (Bombers)|G|1|B|hold|#42|||Whistling Ranges · 1
zombie-pirate-gunnery-mob-hand-cannons|Artilleurs Pirates Zombies (Escopettes)|Zombie Pirate Gunnery Mob (Hand Cannons)|G|2|A|armor|#21|||Shrieking Ranges · 2
zombie-pirate-gunnery-mob-handgunners|Artilleurs Pirates Zombies (Arquebusiers)|Zombie Pirate Gunnery Mob (Handgunners)|G|2|S|armor large|#24|||Rusty Pistol-Trove · 1`,
coast:`animated-hulks|Épaves animées|Animated Hulks|S|2|B|armor infantry|#1|||Desolate Shoal · 1 / Ship's Hold · 1
bloated-corpse|Cadavre bouffi|Bloated Corpse|X|1|B|armor infantry cheap|Une bombe : il court dans le paquet et explose. À usage unique.|||Desolate Shoal · 1 / Ship's Hold · 1
death-shriek-terrorgheist|Terreurgheist du Cri Mortel|Death Shriek Terrorgheist|X|5|S|large armor fast artillery|#15|||Giant Feeding Cavern · 4 / Crow's Castle · 4
deck-droppers|Abordeurs|Deck Droppers|M|2|C|fast artillery|#3|||Roosting Trees · 2 / Lookout Cradle · 2
deck-droppers-bombers|Abordeurs (Bombardiers)|Deck Droppers (Bombers)|M|3|B|fast artillery|Bombardent l’infanterie depuis les airs.|||Cave of Flying Horrors · 3 / Crow's Nest · 3
deck-droppers-handgunners|Abordeurs (Arquebusiers)|Deck Droppers (Handgunners)|M|3|A|armor fast artillery|#3|||Cave of Flying Horrors · 3 / Crow's Nest · 3
deck-gunners|Canonniers|Deck Gunners|G|3|A|armor large range|#24|||Black Powder Depot · 3 / Cannons · 3
depth-guard-polearms|Garde des profondeurs (Arme d’hast)|Depth Guard (Polearms)|F|4|A|hold large armor|#19|||Admirals' Mausoleum · 4 / Main Deck · 4
fell-bats|Chauves-souris Géantes|Fell Bats|M|1|B|fast artillery cheap|#40|||Fell Hollows · 1 / Lookout Seat · 1
maneaters|Mangeurs d’Hommes|Maneaters|S|3|A|armor infantry|#1|ogrek oodGol|aranessa|Port de Sartosa, avec Aranessa
maneaters-ogre-pistols|Mangeurs d’Hommes (Pistolets Ogres)|Maneaters (Ogre Pistols)|G|4|S|armor large|Tirent puis chargent. Efficaces contre presque tout.|ogrek oodGol|aranessa|Port de Sartosa, avec Aranessa
mournguls|Mournguls|Mournguls|S|2|A|infantry armor|#1|||Mangrove of Monsters · 2 / Cargo Hold · 2
rotting-prometheans-gunnery-mob|Prométhéens pourrissants (Artilleurs)|Rotting Prometheans (Gunnery Mob)|F|4|A|hold armor|#18|||Dead Pirates' Workshop · 4 / Shuttered Gunports · 4
sartosa-militia|Milice de Sartosa|Sartosa Militia|G|1|B|infantry|#27||aranessa|Port de Sartosa, avec Aranessa
zombie-pirate-gunnery-mob-bombers|Artilleurs Pirates Zombies (Bombardiers)|Zombie Pirate Gunnery Mob (Bombers)|G|2|B|hold|#42|||Hoard of Filched Firearms · 2 / Portholes · 2
zombie-pirate-gunnery-mob-hand-cannons|Artilleurs Pirates Zombies (Escopettes)|Zombie Pirate Gunnery Mob (Hand Cannons)|G|3|A|armor|#21|||Armoury of the Soulless · 3 / Gunports · 3`,
warriors:`basilisk|Basilic|Basilisk|X|4|B|armor infantry fast artillery|Affaiblit tout ce qui l’entoure. Envoie-le au milieu de l’infanterie.|letGlo||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
beast-of-nurgle|Bête de Nurgle|Beast of Nurgle|X|2|A|armor infantry|#2||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
bile-trolls|Trolls de bile|Bile Trolls|F|3|A|hold armor|#18|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
bloodbeasts-of-khorne|Bêtes Sanglantes de Khorne|Bloodbeasts of Khorne|S|3|B|infantry|#0|oodSku|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
bloodletters-of-khorne|Sanguinaires de Khorne|Bloodletters of Khorne|S|2|A|infantry armor|Dégâts perforants, évite les tirs prolongés.||archaon belakor valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
bloodthirster|Buveur de Sang|Bloodthirster|X|5|S|large armor fast artillery|Monstre volant destructeur mais coûteux.||valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
centigors-of-tzeentch|Centigors de Tzeentch|Centigors of Tzeentch|M|2|B|armor fast artillery infantry|#9|socChg|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
champions-of-slaanesh|Champions de Slaanesh|Champions Of Slaanesh|S|4|S|infantry armor|#1|totDec|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
changebringers|Pyrophores|Changebringers|M|4|A|armor fast artillery|#3|socChg|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-chariots|Chars du Chaos|Chaos Chariots|M|3|B|infantry fast artillery|#10|||Unholy Furnace · 1
chaos-chariots-of-khorne|Chars du Chaos de Khorne|Chaos Chariots of Khorne|M|2|B|infantry fast artillery|#10|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-chariots-of-nurgle|Chars du Chaos de Nurgle|Chaos Chariots of Nurgle|M|2|B|infantry fast artillery|#10|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-chariots-of-slaanesh|Chars du Chaos de Slaanesh|Chaos Chariots of Slaanesh|M|2|B|infantry fast artillery|#10|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-chariots-of-tzeentch|Chars du Chaos de Tzeentch|Chaos Chariots of Tzeentch|M|2|B|infantry fast artillery|#10|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-feral-manticore|Manticore sauvage du Chaos|Chaos Feral Manticore|X|3|B|infantry fast artillery|#34|||Chaos Rift · 2
chaos-furies|Gargouilles|Chaos Furies|M|2|C|fast artillery|#12||azazel festus glottkin sigvald valkia vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-giant|Géant du Chaos|Chaos Giant|X|4|B|armor infantry large|#35|||Giants' Camp · 1
chaos-knights-lances|Chevaliers du Chaos (Lances)|Chaos Knights (Lances)|M|3|S|fast infantry|#17|||Pillar of Skulls · 2
chaos-knights-of-khorne|Chevaliers du Chaos de Khorne|Chaos Knights of Khorne|M|3|A|fast infantry|#9|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-khorne-lances|Chevaliers du Chaos de Khorne (Lances)|Chaos Knights of Khorne (Lances)|M|4|S|fast infantry|#17|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-nurgle|Chevaliers du Chaos de Nurgle|Chaos Knights of Nurgle|M|3|A|fast infantry|#9|champions letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-nurgle-lances|Chevaliers du Chaos de Nurgle (Lances)|Chaos Knights of Nurgle (Lances)|M|4|S|fast infantry|#17|champions letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-slaanesh|Chevaliers du Chaos de Slaanesh|Chaos Knights of Slaanesh|M|3|A|fast artillery infantry|#9|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-slaanesh-lances|Chevaliers du Chaos de Slaanesh (Lances)|Chaos Knights of Slaanesh (Lances)|M|4|S|fast artillery infantry|#17|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-tzeentch|Chevaliers du Chaos de Tzeentch|Chaos Knights of Tzeentch|M|3|A|fast infantry|#9||archaon kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-knights-of-tzeentch-lances|Chevaliers du Chaos de Tzeentch (Lances)|Chaos Knights of Tzeentch (Lances)|M|4|S|fast infantry|#17|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-siege-giant|Géant de siège du Chaos|Chaos Siege Giant|X|5|A|armor infantry large|#4|letGlo||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-spawn|Rejeton du Chaos|Chaos Spawn|X|4|A|infantry|Retiens une aile pendant le contournement des Gors.|||Chaos Rift · 2
chaos-trolls-armoured|Trolls du Chaos (En armure)|Chaos Trolls (Armoured)|F|3|A|hold armor|#18|||Bountiful Chaos Troll Lair · 2
chaos-warhounds-poison|Chiens de Guerre du Chaos (Poison)|Chaos Warhounds (Poison)|M|1|A|fast artillery|#5|||Trial Pit · 2
chaos-warriors-of-khorne|Guerriers du Chaos de Khorne|Chaos Warriors of Khorne|F|2|A|hold shield|Bloc mortel fiable pour avancer.||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-khorne-dual-weapons|Guerriers du Chaos de Khorne (Armes jumelles)|Chaos Warriors of Khorne (Dual Weapons)|S|2|A|infantry|#0||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-khorne-halberds|Guerriers du Chaos de Khorne (Hallebardes)|Chaos Warriors of Khorne (Halberds)|F|2|A|hold large armor|#19||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-nurgle|Guerriers du Chaos de Nurgle|Chaos Warriors of Nurgle|F|2|A|hold shield|#7|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-nurgle-great-weapons|Guerriers du Chaos de Nurgle (Armes lourdes)|Chaos Warriors of Nurgle (Great Weapons)|S|2|A|armor infantry|#11||archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-slaanesh|Guerriers du Chaos de Slaanesh|Chaos Warriors of Slaanesh|F|2|A|hold shield|#7|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-slaanesh-hellscourges|Guerriers du Chaos de Slaanesh (Knouts)|Chaos Warriors of Slaanesh (Hellscourges)|F|2|A|hold shield|#7||archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-tzeentch|Guerriers du Chaos de Tzeentch|Chaos Warriors of Tzeentch|F|2|A|hold shield|#7|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warriors-of-tzeentch-halberds|Guerriers du Chaos de Tzeentch (Hallebardes)|Chaos Warriors of Tzeentch (Halberds)|F|2|A|hold large armor|#19||archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warshrine|Autel de Guerre du Chaos|Chaos Warshrine|X|3|B|infantry|#23|champions|archaon belakor kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warshrine-of-khorne|Autel de Guerre du Chaos de Khorne|Chaos Warshrine of Khorne|X|3|B|infantry|#23|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warshrine-of-nurgle|Autel de Guerre du Chaos de Nurgle|Chaos Warshrine of Nurgle|X|3|B|infantry|#23|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warshrine-of-slaanesh|Autel de Guerre du Chaos de Slaanesh|Chaos Warshrine of Slaanesh|X|3|B|infantry|#23|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chaos-warshrine-of-tzeentch|Autel de Guerre du Chaos de Tzeentch|Chaos Warshrine of Tzeentch|X|3|B|infantry|#23|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chimera|Chimère|Chimera|X|4|A|infantry fast artillery|#38|totSay||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-khorne|Élus de Khorne|Chosen of Khorne|F|4|S|hold shield|#7|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-khorne-dual-weapons|Élus de Khorne (Armes jumelles)|Chosen of Khorne (Dual Weapons)|S|4|S|infantry|#0|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-nurgle|Élus de Nurgle|Chosen of Nurgle|F|4|S|hold shield|#7|champions letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-nurgle-great-weapons|Élus de Nurgle (Armes lourdes)|Chosen of Nurgle (Great Weapons)|S|4|S|armor infantry|#11|champions letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-slaanesh|Élus de Slaanesh|Chosen of Slaanesh|F|4|S|hold shield|#7|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-slaanesh-hellscourges|Élus de Slaanesh (Knouts)|Chosen of Slaanesh (Hellscourges)|F|4|S|hold shield|#7|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-tzeentch|Élus de Tzeentch|Chosen of Tzeentch|F|4|S|hold shield|#7|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
chosen-of-tzeentch-halberds|Élus de Tzeentch (Hallebardes)|Chosen of Tzeentch (Halberds)|F|4|S|hold large armor|#19|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
cockatrice|Coquatrice|Cockatrice|X|3|A|armor infantry fast artillery|#36|socChg|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
daemonettes-of-slaanesh|Démonettes de Slaanesh|Daemonettes of Slaanesh|S|2|A|armor infantry|Très bons dégâts perforants, fragiles si seules face au tir.||archaon azazel belakor sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
doom-knights-of-tzeentch|Chevaliers de la Ruine de Tzeentch|Doom Knights of Tzeentch|M|4|S|large fast artillery|#12||archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
dragon-ogre-shaggoth|Dragon-Ogre Shaggoth|Dragon Ogre Shaggoth|X|5|S|large armor fast|#4||archaon belakor kholek|Lightning Grounds · 2
dread-maw|Gueule de l’Effroi|Dread Maw|X|3|A|armor infantry|Surgit de sous terre au milieu de l’ennemi. Idéale contre l’artillerie et les tireurs.|totSay||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
exalted-bloodletters-of-khorne|Sanguinaires de Khorne Exaltés|Exalted Bloodletters of Khorne|S|3|S|infantry armor|Très performants au corps à corps contre l’infanterie.||archaon belakor valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
exalted-daemonettes-of-slaanesh|Démonettes de Slaanesh Exaltées|Exalted Daemonettes of Slaanesh|S|3|S|armor infantry|#39||archaon azazel belakor sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
exalted-pink-horrors-of-tzeentch|Horreurs roses Exaltées de Tzeentch|Exalted Pink Horrors of Tzeentch|A|3|S|infantry|#6||archaon belakor vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
exalted-plaguebearers-of-nurgle|Portepestes de Nurgle Exaltés|Exalted Plaguebearers of Nurgle|F|3|S|hold|#28||archaon belakor festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
fiends-of-slaanesh|Bêtes de Slaanesh|Fiends of Slaanesh|X|3|S|armor infantry fast artillery|Menace rapide et forte contre les troupes prises de côté.||azazel sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
flamers-of-tzeentch|Incendiaires de Tzeentch|Flamers of Tzeentch|G|2|A|armor|#21||vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
flayerkin|Écorcheur|Flayerkin|S|2|B|infantry|#0|letGlo||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
flesh-hounds-of-khorne|Chiens de Khorne|Flesh Hounds of Khorne|M|2|A|fast artillery infantry|Attrapent les tireurs et l’artillerie.||valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
forsaken|Déchus|Forsaken|S|3|B|infantry|#0|||Arcane Vortex · 1
forsaken-of-khorne|Déchus de Khorne|Forsaken of Khorne|S|2|B|infantry|#0|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
forsaken-of-nurgle|Déchus de Nurgle|Forsaken of Nurgle|S|2|A|infantry|#0||archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
forsaken-of-slaanesh|Déchus de Slaanesh|Forsaken of Slaanesh|S|2|B|infantry|#0|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
forsaken-of-tzeentch|Déchu de Tzeentch|Forsaken of Tzeentch|F|2|A|hold|#29||archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
giant-spined-chaos-beast|Bête du chaos géante à épines|Giant Spined Chaos Beast|X|3|B|armor infantry fast|#2|letGlo||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
gorebeast-chariots|Chars Éventreurs|Gorebeast Chariots|M|4|A|infantry armor|#10|||Daemonic Forge · 2
gorebeast-chariots-of-khorne|Chars Éventreurs de Khorne|Gorebeast Chariots of Khorne|M|3|A|infantry armor|#10||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
great-unclean-one|Grand Immonde|Great Unclean One|X|4|S|armor infantry large|#4||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
hellcannon|Canon Apocalypse|Hellcannon|R|4|A|armor infantry range|#14||archaon belakor kholek|Daemonic Forge · 2
hellstriders-of-slaanesh|Rabatteurs de Slaanesh|Hellstriders of Slaanesh|M|2|A|large fast artillery|Pression précoce sur les flancs et tireurs.||archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
hellstriders-of-slaanesh-hellscourges|Rabatteurs de Slaanesh (Knouts)|Hellstriders of Slaanesh (Hellscourges)|M|2|B|fast artillery infantry|#5||archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
keeper-of-secrets|Gardien des Secrets|Keeper of Secrets|X|4|S|armor infantry fast artillery large|Monstre de mêlée mobile et puissant ; éviter l’anti-large concentré.||azazel sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
khorngors|Khorngors|Khorngors|F|2|B|hold large armor|#13|oodSku|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
lord-of-change|Duc du Changement|Lord of Change|X|4|S|armor infantry fast artillery|#15||vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-bearmen|Hommes-Ours Maraudeurs|Marauder Bearmen|F|2|B|hold shield|#8|totSay||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-bearmen-great-weapons|Hommes-Ours Maraudeurs (Armes lourdes)|Marauder Bearmen (Great Weapons)|S|2|B|armor infantry|#1|totSay||Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-horsemasters|Maîtres équestres Maraudeurs|Marauder Horsemasters|M|3|A|fast artillery|#3|||Proving Grounds · 3
marauder-horsemen|Chevaliers Maraudeurs|Marauder Horsemen|M|2|B|fast artillery|#3|||Tribal Relic · 1
marauder-horsemen-throwing-axes|Chevaliers Maraudeurs (Haches de jet)|Marauder Horsemen (Throwing Axes)|M|2|B|fast artillery|#5|||Trial Pit · 2
marauder-horsemen-of-khorne-throwing-axes|Chevaliers Maraudeurs de Khorne (Haches de jet)|Marauder Horsemen of Khorne (Throwing Axes)|M|2|B|fast artillery|#5|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-horsemen-of-nurgle-throwing-axes|Chevaliers Maraudeurs de Nurgle (Haches de jet)|Marauder Horsemen of Nurgle (Throwing Axes)|M|2|B|fast artillery|#5|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-horsemen-of-slaanesh|Chevaliers Maraudeurs de Slaanesh|Marauder Horsemen of Slaanesh|M|2|B|fast artillery|#3|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauder-horsemen-of-tzeentch|Chevaliers Maraudeurs de Tzeentch|Marauder Horsemen of Tzeentch|M|2|B|fast artillery|#3|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-khorne|Maraudeurs de Khorne|Marauders of Khorne|F|1|C|hold shield cheap|#8|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-khorne-dual-weapons|Maraudeurs de Khorne (Armes jumelles)|Marauders of Khorne (Dual Weapons)|S|2|C|infantry|#0|champions|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-nurgle|Maraudeurs de Nurgle|Marauders of Nurgle|F|1|C|hold shield|#8|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-nurgle-great-weapons|Maraudeurs de Nurgle (Armes lourdes)|Marauders of Nurgle (Great Weapons)|S|2|C|armor infantry|#1|champions|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-slaanesh|Maraudeurs de Slaanesh|Marauders of Slaanesh|F|1|C|hold shield|#8|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-slaanesh-hellscourges|Maraudeurs de Slaanesh (Knouts)|Marauders of Slaanesh (Hellscourges)|F|2|B|hold shield|#8|champions|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-tzeentch|Maraudeurs de Tzeentch|Marauders of Tzeentch|F|1|C|hold shield|#8|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
marauders-of-tzeentch-spears|Maraudeurs de Tzeentch (Lances)|Marauders of Tzeentch (Spears)|F|2|C|hold large|#13|champions|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
mutalith-vortex-beast|Mutalithe à Vortex|Mutalith Vortex Beast|X|5|A|infantry armor|#41|socChg|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
nurglings|Nurglings|Nurglings|F|1|B|hold cheap|#26||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
pestigors|Pestigors|Pestigors|S|2|B|armor infantry|#1|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
pink-horrors-of-tzeentch|Horreurs roses de Tzeentch|Pink Horrors of Tzeentch|A|2|A|infantry|#6||archaon belakor vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plague-drones-of-nurgle|Drones de la Peste de Nurgle|Plague Drones of Nurgle|M|3|A|armor fast artillery|#12||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plague-drones-of-nurgle-deaths-heads|Drones de la Peste de Nurgle (Têtes de Mort)|Plague Drones of Nurgle (Death's Heads)|M|4|S|armor fast artillery|#12||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plague-ogres|Ogres de la Peste|Plague Ogres|S|3|A|infantry armor|#1|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plague-ogres-great-weapons|Ogres de la Peste (Armes lourdes)|Plague Ogres (Great Weapons)|S|3|A|large armor|#22|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plague-toads-of-nurgle|Crapauds de la Peste de Nurgle|Plague Toads of Nurgle|X|2|B|infantry|#2||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
plaguebearers-of-nurgle|Portepestes de Nurgle|Plaguebearers of Nurgle|F|2|A|hold|#28||archaon belakor festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
pleasureseekers|Voleuses d’Extase|Pleasureseekers|M|4|S|armor fast artillery infantry|#20|totDec|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
pox-riders-of-nurgle|Chevaucheurs de Vérole de Nurgle|Pox Riders of Nurgle|M|3|B|infantry|#9||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
putrid-blightkings|Pesticrates Putrides|Putrid Blightkings|F|4|S|hold armor shield|#7|letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
putrid-blightkings-dual-axes|Pesticrates Putrides (Haches doubles)|Putrid Blightkings (Dual Axes)|S|4|S|infantry armor|#11|letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
putrid-blightkings-great-weapons|Pesticrates Putrides (Armes lourdes)|Putrid Blightkings (Great Weapons)|S|4|S|large armor|#22|letGlo|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
rot-flies|Mouches à Peste|Rot Flies|M|2|B|armor fast artillery|#12||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
rot-knights|Chevaliers de la Pourriture|Rot Knights|M|4|S|large armor fast artillery|#16|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
seeker-chariots|Chars Traqueurs|Seeker Chariots|M|2|A|infantry armor fast artillery|Charges sur l’infanterie légère ou déjà fixée.||azazel sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
skullcannon|Canon à Crânes|Skullcannon|R|3|B|armor infantry range|Une option de tir pour forcer le contact.||valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
skullcrushers-of-khorne|Massacreurs de Khorne|Skullcrushers of Khorne|M|4|S|large armor fast|#16||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
skullreapers|Faucheurs de crânes|Skullreapers|S|3|A|infantry|#0|oodSku|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
slaangors|Slaangors|Slaangors|S|2|B|infantry|#0|totDec|archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
slaughterbrute|Carnabrute|Slaughterbrute|X|5|A|armor infantry large|#4|oodSku|archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
soul-grinder-of-khorne|Broyeur d’Âmes de Khorne|Soul Grinder of Khorne|X|4|A|armor infantry fast large|#4||valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
soul-grinder-of-nurgle|Broyeur d’Âmes de Nurgle|Soul Grinder of Nurgle|R|4|S|armor infantry range fast|#14||festus glottkin|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
soul-grinder-of-slaanesh|Broyeur d’Âmes de Slaanesh|Soul Grinder of Slaanesh|X|4|A|large armor fast|Pression monstrueuse avec meilleure résistance.||azazel sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
soul-grinder-of-tzeentch|Broyeur d’Âmes de Tzeentch|Soul Grinder of Tzeentch|X|4|A|armor infantry fast|#2||vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
spawn-of-khorne|Enfants de Khorne|Spawn of Khorne|X|3|A|infantry|#44||archaon belakor kholek valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
spawn-of-nurgle|Enfants de Nurgle|Spawn of Nurgle|X|3|A|infantry|#2||archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
spawn-of-slaanesh|Enfants de Slaanesh|Spawn of Slaanesh|S|3|C|infantry|#0||archaon azazel belakor kholek sigvald|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
spawn-of-tzeentch|Enfants de Tzeentch|Spawn of Tzeentch|X|3|A|infantry|#2||archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
toad-dragon|Dragon crapaud|Toad Dragon|X|5|S|infantry armor large|#4|todTam|archaon belakor festus glottkin kholek|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
tzaangors|Tzaangors|Tzaangors|F|2|B|hold shield|#8|socChg|archaon belakor kholek vilitch|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée
wrathmongers|Enrageurs|Wrathmongers|S|4|S|armor infantry|#1|oodSku|archaon valkia|Bandes de guerre : recrutement par paliers, ou amélioration d’une unité expérimentée`,
wood:`bladesingers|Chantelames|Bladesingers|S|3|S|infantry armor|#1|twilight|durthu orion sisters|Forest Lookout · 3
deepwood-scouts|Éclaireurs des profondeurs de la forêt|Deepwood Scouts|A|2|A|infantry range|#6|||Deepwood Camp · 2
deepwood-scouts-swiftshiver-shards|Éclaireurs des Bois Profonds (Pointes frisson vif)|Deepwood Scouts (Swiftshiver Shards)|A|2|A|infantry range|#6|||Deepwood Camp · 2
eternal-guard-shields|Garde éternelle (Boucliers)|Eternal Guard (Shields)|F|2|A|hold large armor shield|#13|||Selathoi Gallery · 1
feral-bears|Ours sauvages|Feral Bears|S|2|B|large fast|#37||drycha|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
giant-spiders|Araignées géantes|Giant Spiders|M|2|B|armor fast artillery|#9||drycha|Accès particulier : aucun bâtiment ordinaire dans les données du jeu, à vérifier en jeu
giant-wolves|Loups Géants|Giant Wolves|M|3|C|fast artillery|#5||drycha|Temple of Kurnous · 1
glade-guard-hagbane-tips|Gardes Sylvains (Pointes empoisonnées)|Glade Guard (Hagbane Tips)|A|2|A|infantry range|Le poison ralentit et affaiblit. Une ou deux unités suffisent.|||Glade Guard Hide · 1
glade-riders-hagbane-tips|Chevaliers Sylvains (Pointes empoisonnées)|Glade Riders (Hagbane Tips)|M|2|A|infantry range fast artillery|#3|||Muster Stone · 1
glade-riders-spears|Chevaliers Sylvains (Lances)|Glade Riders (Spears)|M|2|B|fast artillery infantry|#5|||Muster Stone · 1
great-eagle|Grand Aigle|Great Eagle|X|2|C|infantry fast artillery|#15|||Eyrie · 1
great-hawks|Grands Faucons|Great Hawks|M|3|B|armor fast artillery infantry|#12||drycha|Temple of Kurnous · 1
great-stag-knights|Chevaliers du Grand Cerf|Great Stag Knights|M|4|S|armor fast artillery infantry|#20|twilight|durthu orion sisters|Temple of Kurnous · 1
sisters-of-the-thorn|Sœurs de l’Épine|Sisters of the Thorn|M|4|A|fast artillery|#3||durthu orion sisters|Pastures of Skymark · 3
wardancers-asrai-spears|Danseurs de Guerre (Lances Asrai)|Wardancers (Asrai Spears)|S|2|A|large armor|#22|||Tricksters Gallery · 2
wild-riders-shields|Cavaliers Sauvages (Boucliers)|Wild Riders (Shields)|M|3|S|fast artillery infantry|#17||durthu orion sisters|Temple of Kurnous · 1
wildwood-rangers|Rangers des Bois Sauvages|Wildwood Rangers|S|3|A|infantry armor|#1|||Temple of Ereth Khial · 1
zoats|Zoats|Zoats|S|4|A|large armor|#22|twilight||Moonstone Clearing · 3 / Nimbus-Shrouded Copse · 3`,
};
// Qualities, tips and packs of the units already in the guide, realigned on the same data.
const UNIT_FIX={
"greenskins/spider":["large armor","#4","",""],
"elves/archers":["infantry range","","",""],
"kislev/arm":["hold shield","#7","",""],
"warriors/champ":["hold shield","#7","",""],
"lizards/basti":["infantry range","","",""],
"bretonnia/pil":["hold shield","#8","",""],
"nurgle/beast":["armor infantry hold","#2","",""],
"beastmen/best":["armor infantry","#11","",""],
"darkelves/cors":["infantry","#0","",""],
"darkelves/dragon":["armor infantry fast artillery large","#15","",""],
"darkelves/guard":["hold large armor","#19","",""],
"vampires/black":["infantry fast artillery","","",""],
"greenskins/black":["armor infantry","#11","",""],
"darkelves/bleak":["hold shield","#8","",""],
"vampires/blood":["infantry fast","","",""],
"undead/blood":["infantry fast","#17","",""],
"khorne/crushers":["infantry armor fast","","",""],
"khorne/blood":["infantry armor","","",""],
"daemons/blood":["infantry armor","#1","",""],
"khorne/thirster":["large armor fast artillery","","",""],
"daemons/thirst":["large armor fast artillery","#15","",""],
"daemons/blue":["infantry cheap range","#27","",""],
"tzeentch/blue":["infantry cheap range","#27","",""],
"chorfs/bull":["large armor","#16","",""],
"dwarfs/cannon":["armor large range","","",""],
"coast/carr":["armor large range","#25","",""],
"tomb/casket":["armor infantry range","#14","",""],
"cathay/celestial":["armor large range shield","","",""],
"cathay/guard":["hold large armor shield","","",""],
"beastmen/cent":["armor fast artillery infantry","#9","",""],
"lizards/cham":["infantry range","","",""],
"chorfs/blun":["armor shield","#21","",""],
"chorfs/war":["hold shield","#7","",""],
"khorne/furies":["fast artillery","","",""],
"slaanesh/furies":["armor fast artillery","","",""],
"tzeentch/fury":["fast artillery","#12","",""],
"warriors/knight":["fast infantry","#9","",""],
"beastmen/chaosSpawn":["infantry hold","","",""],
"warriors/troll":["armor infantry","#2","",""],
"beastmen/hounds":["fast artillery cheap","#5","",""],
"warriors/dog":["fast artillery cheap","#5","",""],
"nurgle/dog":["fast artillery","#5","",""],
"khorne/wardog":["fast artillery","","",""],
"warriors/war":["hold shield","#7","",""],
"warriors/gw":["armor infantry","#11","",""],
"warriors/halb":["hold large armor","#19","",""],
"khorne/warrior":["hold shield","","",""],
"warriors/chosen":["hold shield","#7","",""],
"warriors/chgw":["armor infantry","#11","",""],
"warriors/chhal":["hold large armor","#19","",""],
"skaven/spear":["hold large cheap","","",""],
"skaven/clan":["hold cheap","","",""],
"cathay/crane":["armor large range shield","","",""],
"empire/cross":["infantry range","","",""],
"vampires/ghoul":["infantry","","",""],
"vampires/horror":["armor infantry","","",""],
"beastmen/cygor":["armor infantry range","#14","",""],
"slaanesh/daemon":["armor infantry","","",""],
"daemons/daemon":["armor infantry","#1","",""],
"darkelves/rider":["fast artillery infantry","#5","",""],
"darkelves/shard":["armor shield range","#30","",""],
"empire/demi":["large armor fast artillery","","",""],
"coast/depth":["hold","#29","",""],
"slaanesh/marauder":["hold shield cheap","","",""],
"slaanesh/spears":["hold large shield","","",""],
"greenskins/doom":["armor range","#25","",""],
"skaven/doom":["infantry armor","","",""],
"warriors/dragonOgre":["large armor","","","archaon belakor kholek"],
"elves/princes":["fast artillery infantry","","",""],
"chorfs/dread":["armor infantry range","#14","",""],
"darkelves/spear":["hold large shield","#13","",""],
"wood/dry":["hold","#28","",""],
"dwarfs/warriors":["hold shield","","",""],
"elves/bolt":["armor large range","","",""],
"kislev/elem":["armor infantry large hold","#4","",""],
"elves/riders":["fast artillery infantry","","",""],
"empire/knights":["fast artillery infantry","","",""],
"wood/et":["hold large armor","#13","",""],
"khorne/exalted":["infantry armor","","",""],
"daemons/exalt":["infantry armor","#1","",""],
"slaanesh/exalted":["armor infantry","","",""],
"tzeentch/ex":["infantry range","#6","",""],
"nurgle/ex":["hold","#28","",""],
"vampires/bats":["fast artillery cheap","","",""],
"lizards/carno":["large armor fast","","",""],
"lizards/cold":["armor artillery","","",""],
"bretonnia/treb":["armor infantry range","#14","",""],
"slaanesh/fiends":["armor infantry fast artillery","","",""],
"norsca/fimir":["large armor","#22","",""],
"cathay/rocket":["infantry range","","",""],
"empire/flagellants":["infantry","","grim",""],
"daemons/flamer":["armor","#21","",""],
"tzeentch/flam":["armor","#21","",""],
"khorne/hounds":["fast artillery infantry","","",""],
"daemons/hounds":["fast artillery infantry","#17","",""],
"wood/dragon":["armor infantry fast artillery","#15","",""],
"nurgle/for":["infantry","#0","",""],
"tzeentch/for":["hold","#29","",""],
"beastmen/ghorgon":["large armor","#4","silence",""],
"dwarfs/giantSlayer":["large armor","","",""],
"wood/glade":["infantry range","#6","",""],
"wood/star":["armor large range","#31","",""],
"wood/rider":["infantry range fast artillery","#3","",""],
"ogres/scrap":["infantry range","#14","",""],
"ogres/trap":["infantry cheap range","#32","",""],
"ogres/gnob":["hold cheap","#26","",""],
"greenskins/arch":["infantry cheap","#6","",""],
"chorfs/lab":["hold cheap","#26","",""],
"greenskins/rock":["armor infantry range","#14","",""],
"greenskins/wolf":["fast artillery cheap","#5","",""],
"greenskins/gob":["hold shield cheap","#8","",""],
"beastmen/gor":["hold shield","#8","",""],
"ogres/gorger":["infantry armor","","",""],
"bretonnia/guard":["hold armor shield fast artillery","#7","",""],
"bretonnia/grail":["large armor fast artillery","#16","",""],
"cathay/cannon":["armor large range","","",""],
"vampires/grave":["hold infantry shield","","",""],
"undead/grave":["hold infantry shield","#7","",""],
"vampires/gravegw":["infantry armor","","",""],
"empire/cannon":["armor large range","","",""],
"nurgle/unclean":["armor infantry large hold","#4","",""],
"empire/greatswords":["infantry armor","","",""],
"dwarfs/grudge":["armor infantry range","","",""],
"skaven/runners":["infantry range","","",""],
"dwarfs/gyro":["armor fast artillery","","",""],
"empire/halberds":["hold large armor","","",""],
"dwarfs/hammer":["armor infantry","","",""],
"empire/guns":["armor large","","",""],
"darkelves/exec":["infantry armor","#11","",""],
"wood/hawk":["infantry fast artillery","","",""],
"slaanesh/heart":["armor fast artillery infantry","","",""],
"empire/helblaster":["armor large range","","",""],
"slaanesh/hell":["large fast artillery","","",""],
"empire/rocket":["armor infantry range","","",""],
"chorfs/hb":["infantry range","#6","",""],
"chorfs/hob":["hold shield cheap","#8","",""],
"empire/huntsmen":["large infantry range","","hunter",""],
"kislev/ice":["infantry range","#6","",""],
"chorfs/guard":["hold shield","#7","",""],
"chorfs/fire":["armor large","#24","",""],
"cathay/ironhail":["armor","","",""],
"ogres/blast":["armor large range","#25","",""],
"dwarfs/iron":["hold shield","","",""],
"dwarfs/flame":["infantry","","",""],
"dwarfs/troll":["armor large range","","",""],
"ogres/iron":["armor infantry","#11","",""],
"cathay/lancers":["fast artillery infantry","","",""],
"cathay/cross":["infantry range","","",""],
"cathay/jade":["hold shield","","",""],
"cathay/jadehal":["hold large armor","","",""],
"slaanesh/keeper":["armor infantry fast artillery large","","",""],
"undead/titan":["armor infantry large hold","#4","",""],
"bretonnia/err":["fast artillery infantry","#17","",""],
"bretonnia/realm":["large fast artillery","#16","",""],
"kislev/kos":["infantry cheap range","#6","",""],
"kislev/ksp":["infantry range","#6","",""],
"kislev/der":["fast artillery infantry","#5","",""],
"lizards/krox":["infantry armor","","",""],
"ogres/lead":["armor large range","#24","",""],
"kislev/grom":["armor large range","#25","",""],
"dwarfs/longbeards":["hold shield","","",""],
"tzeentch/lord":["armor infantry fast artillery","#15","",""],
"elves/seaguard":["infantry range hold","","",""],
"chorfs/magma":["armor infantry range","#14","",""],
"norsca/bers":["infantry","#0","",""],
"norsca/champ":["hold shield","#7","",""],
"norsca/hunt":["large infantry range","#27","",""],
"norsca/spear":["hold large","#13","",""],
"norsca/mar":["hold shield cheap","#8","",""],
"warriors/mar":["hold shield cheap","#8","",""],
"warriors/great":["armor infantry","#1","",""],
"dwarfs/miners":["hold armor cheap","","",""],
"beastmen/mino":["large armor","#4","",""],
"khorne/minotaur":["large armor","","",""],
"undead/mor":["infantry armor fast artillery","#15","",""],
"empire/mortar":["infantry range","","",""],
"coast/mort":["infantry range","#14","",""],
"bretonnia/yeo":["fast artillery cheap","#5","",""],
"ogres/mourn":["large armor fast artillery","#16","",""],
"coast/necro":["armor large range","#25","",""],
"tomb/necro":["large armor","#4","",""],
"greenskins/night":["infantry","#0","",""],
"skaven/sling":["infantry","","",""],
"norsca/troll":["armor infantry","#2","",""],
"norsca/dog":["fast artillery cheap","#5","",""],
"daemons/nurg":["hold cheap","#26","",""],
"nurgle/nurg":["hold cheap","#26","",""],
"ogres/dual":["infantry","#0","",""],
"ogres/bull":["hold shield","#8","",""],
"greenskins/big":["hold large","#13","",""],
"greenskins/boy":["hold shield","#8","",""],
"chorfs/orc":["hold armor cheap","#18","",""],
"dwarfs/organ":["armor large range","","",""],
"cathay/pbow":["infantry cheap range","","",""],
"bretonnia/bow":["infantry range cheap","#6","",""],
"cathay/peasants":["hold large cheap","","",""],
"elves/phoenix":["hold large armor","","",""],
"daemons/pink":["infantry range","#6","",""],
"tzeentch/pink":["infantry range","#6","",""],
"empire/pistol":["fast artillery","","",""],
"skaven/monks":["infantry","","",""],
"nurgle/toad":["infantry","#2","",""],
"daemons/plague":["hold","#28","",""],
"nurgle/plague":["hold","#28","",""],
"skaven/plague":["armor infantry range","","",""],
"dwarfs/q":["infantry range shield","","",""],
"bretonnia/quest":["armor fast artillery infantry","#1","",""],
"skaven/rats":["armor infantry","","",""],
"skaven/ratling":["armor large range","","prophet",""],
"beastmen/razor":["armor infantry fast","#2","",""],
"darkelves/bolt":["armor large range","#25","",""],
"empire/reik":["fast artillery infantry","","",""],
"nurgle/fly":["armor fast artillery","#12","",""],
"coast/lev":["infantry armor large hold","#4","",""],
"coast/prom":["armor infantry hold","#2","",""],
"bretonnia/hippo":["armor infantry fast artillery","#15","",""],
"ogres/cat":["fast artillery","#5","",""],
"coast/free":["infantry","","","aranessa"],
"lizards/spears":["hold large shield","","",""],
"lizards/saurus":["hold shield","","",""],
"greenskins/savageBig":["large","","",""],
"greenskins/savage":["infantry","","",""],
"tzeentch/scream":["large armor fast artillery","#12","",""],
"coast/dogs":["fast artillery","#5","",""],
"slaanesh/chariot":["infantry armor fast artillery","","",""],
"darkelves/shade":["armor","#30","",""],
"elves/shadow":["infantry range","","queen",""],
"elves/sisters":["armor large range","","queen",""],
"skaven/slave":["hold cheap","","",""],
"tomb/bow":["infantry range","#6","",""],
"undead/bow":["infantry range","#6","",""],
"tomb/chariot":["infantry fast","#10","",""],
"vampires/spear":["hold large shield cheap","","",""],
"tomb/spear":["hold large shield cheap","#13","",""],
"undead/spear":["hold large shield cheap","#13","",""],
"vampires/skel":["hold shield cheap","","",""],
"tomb/skel":["hold shield cheap","#8","",""],
"undead/skel":["hold shield cheap","#8","",""],
"norsca/skin":["large fast artillery","#16","",""],
"lizards/skink":["hold shield cheap","","",""],
"lizards/skirm":["infantry range","","",""],
"khorne/skull":["armor infantry range","","",""],
"dwarfs/slayer":["large","","",""],
"nurgle/soul":["armor infantry range fast","#14","",""],
"slaanesh/soul":["large armor fast","","",""],
"tzeentch/soul":["armor infantry fast","#2","",""],
"khorne/spawn":["infantry hold","","",""],
"nurgle/spawn":["infantry hold","#2","",""],
"tzeentch/spawn":["infantry hold","#2","",""],
"elves/spears":["hold large shield","","",""],
"empire/spears":["hold large shield cheap","","",""],
"bretonnia/spears":["hold large shield cheap","#13","",""],
"greenskins/squig":["infantry armor cheap","#1","",""],
"elves/dragon":["armor infantry fast artillery large","","",""],
"empire/tank":["hold infantry armor shield","","",""],
"lizards/steg":["infantry armor range","","",""],
"ogres/stone":["infantry armor","#2","",""],
"skaven/storm":["hold large armor","","",""],
"kislev/strel":["armor large","#24","",""],
"elves/swordmaster":["infantry armor","","",""],
"empire/swords":["hold shield cheap","","",""],
"coast/syreen":["armor infantry","","",""],
"lizards/guard":["hold large armor shield","","",""],
"cathay/sentinel":["armor infantry large hold","","",""],
"lizards/terra":["fast artillery","","",""],
"vampires/terror":["large armor fast artillery","","",""],
"dwarfs/thunder":["armor large shield","","",""],
"tomb/guard":["hold shield","#8","",""],
"tomb/halb":["hold large armor shield","#13","",""],
"tomb/scorp":["infantry armor","#2","",""],
"wood/kin":["hold","#29","",""],
"wood/treeman":["armor infantry large hold","#4","",""],
"greenskins/troll":["armor infantry","#2","",""],
"kislev/tzar":["hold shield","#7","",""],
"beastmen/raiders":["infantry cheap range","#6","",""],
"beastmen/ungor":["hold large shield cheap","#13","",""],
"tomb/ush":["infantry armor","#11","",""],
"undead/ush":["infantry armor","#11","",""],
"tomb/great":["armor large range","#31","",""],
"vampires/vargh":["armor fast artillery","","",""],
"kislev/bear":["large armor fast artillery","#16","",""],
"darkelves/hydra":["armor infantry hold","#2","",""],
"norsca/mam":["infantry armor large","#4","",""],
"wood/ward":["infantry","#0","",""],
"skaven/cannon":["armor large range","","",""],
"skaven/warp":["infantry","","",""],
"skaven/jezzail":["armor large range shield","","prophet",""],
"wood/way":["armor large range","#31","","durthu orion sisters"],
"wood/wild":["fast artillery infantry","#17","","durthu orion sisters"],
"kislev/wing":["fast artillery infantry","#17","",""],
"darkelves/witch":["infantry","","",""],
"coast/deck":["hold cheap","#26","",""],
"coast/pole":["hold large armor cheap","#13","",""],
"coast/gun":["infantry cheap range","#27","",""],
"coast/hand":["armor large range","#24","",""],
"vampires/zombie":["hold cheap","","",""],
"undead/zom":["hold cheap","#26","",""],
};
// Armour, attack, defence, damage, armour-piercing part, bonus vs large, bonus vs infantry, charge, speed, then range, shot damage, piercing part.
const UNIT_STATS={
"Akshina Ambushers":[30,26,26,35,10,0,0,10,36,150,28,10],
"Amethyst Helstorm Rocket Battery":[20,10,6,24,3,0,0,5,30,480,86,35],
"Amethyst Ironsides":[90,32,32,28,7,0,0,14,33,145,22,17],
"Amethyst Land Ship":[90,24,18,210,160,0,10,80,50,340,405,330],
"Amethyst Outriders":[110,26,30,24,3,0,0,32,84,100,61,2],
"Ancient Salamander":[95,32,29,365,250,0,0,30,75,160,454,265],
"Ancient Stegadon":[130,26,32,480,340,0,18,70,50,115,55,14],
"Ancient Stegadon (Engine of the Gods)":[130,26,32,480,340,0,18,70,50],
"Animated Hulks":[30,28,24,90,62,0,0,12,42],
"Arachnarok Spider":[120,58,30,500,360,20,0,40,57],
"Arachnarok Spider (Flinger)":[120,58,30,500,360,20,0,40,57,400,510,325],
"Arcane Phoenix":[50,46,40,460,320,0,0,58,120],
"Archers":[20,14,17,24,3,0,0,4,33,130,19,2],
"Archers (Light Armour)":[40,16,18,24,5,0,0,4,36,180,19,3],
"Armoured Kossars":[80,32,40,32,9,0,0,12,30,90,20,5],
"Armoured Kossars (Great Weapons)":[80,34,34,36,26,0,0,22,30,90,20,5],
"Aspiring Champions":[120,40,45,96,28,0,0,26,32],
"Athel Tamarha Faithbearers":[80,34,30,32,12,0,0,15,33],
"Bale Taurus":[60,56,40,540,400,0,0,80,90],
"Basilisk":[70,42,44,480,320,0,0,38,82],
"Bastiladon (Ark of Sotek)":[140,22,28,250,160,0,15,34,40],
"Bastiladon (Revivification Crystal)":[140,22,28,250,160,0,15,34,40],
"Bastiladon (Solar Engine)":[140,22,28,250,160,0,15,34,40,240,580,108],
"Battle Pilgrims":[30,32,33,31,6,0,0,18,30],
"Beast of Nurgle":[50,42,34,320,215,0,0,22,45],
"Bestigor Herd":[95,35,30,44,32,0,0,36,38],
"Bile Trolls":[60,29,45,115,70,0,0,24,54],
"Black Ark Corsairs":[80,36,28,35,10,0,8,20,40],
"Black Ark Corsairs (Handbows)":[80,32,28,32,7,0,0,16,40,70,12,3],
"Black Coach":[60,29,25,280,200,0,20,80,78],
"Black Dragon":[90,50,46,520,380,0,0,50,95],
"Black Guard of Naggarond":[100,36,48,44,30,24,0,18,31],
"Black Knights":[80,30,36,42,12,0,12,34,78],
"Black Knights (Lances & Barding)":[110,30,28,42,12,0,0,75,72],
"Black Orcs":[110,34,42,48,14,0,0,30,29],
"Black Orcs (Great Weapons)":[110,38,32,50,36,0,0,36,29],
"Bladesingers":[15,48,42,36,26,0,12,34,46],
"Bleakswords":[40,36,32,32,7,0,0,16,33],
"Blessed Field Trebuchets":[15,10,6,30,8,0,0,5,30,440,416,270],
"Bloated Corpse":[0,75,40,450,300,0,0,34,38],
"Blood Knights":[110,36,54,54,19,0,16,48,70],
"Blood Knights (Lances)":[110,32,42,49,17,22,0,72,70],
"Blood Shrine of Khorne":[110,34,18,325,225,0,25,45,68],
"Blood Vultures":[10,34,28,42,12,0,0,24,100],
"Bloodbeasts of Khorne":[40,38,28,140,75,0,0,50,65],
"Bloodcrushers of Khorne":[100,40,34,60,42,0,18,55,74],
"Bloodletters of Khorne":[35,34,26,34,23,0,9,30,38],
"Bloodthirster":[70,60,44,540,400,35,0,55,95],
"Bloodwrack Medusa":[30,45,40,390,260,30,0,52,58,125,90,30],
"Bloodwrack Shrine":[80,22,26,200,80,0,20,39,58,125,90,30],
"Blue Horrors of Tzeentch":[5,20,22,24,3,0,0,10,38,90,15,2],
"Bolt Throwers":[40,16,20,28,7,0,0,2,28,340,110,90],
"Bone Giant":[80,30,28,400,300,0,0,20,32,350,618,360],
"Bugman's Rangers":[40,24,38,32,9,0,0,10,33,160,24,6],
"Bull Centaur Renders":[50,32,48,114,80,0,0,40,62],
"Bull Centaur Renders (Dual Axes)":[50,36,42,114,80,0,18,52,62],
"Bull Centaur Renders (Great Weapons)":[50,34,36,114,80,25,0,46,62],
"Burning Chariot of Tzeentch":[20,35,28,400,275,0,20,35,85,90,90,55],
"Cairn Wraiths":[0,34,30,44,44,0,0,30,48],
"Cannons":[40,16,20,28,7,0,0,2,28,440,420,336],
"Carrion":[20,26,46,47,12,0,0,12,100],
"Carronades":[20,10,6,18,2,0,0,5,23,450,440,352],
"Casket of Souls":[80,20,14,26,6,0,0,8,28,440,222,90],
"Cauldron of a Thousand Poxes":[60,25,35,200,50,0,0,10,33],
"Cave Bats":[0,19,44,26,6,0,0,6,110],
"Celestial Dragon Crossbows":[95,26,32,33,9,0,0,8,28,160,17,12],
"Celestial Dragon Guard":[95,34,43,36,25,20,0,10,28],
"Celestial Hurricanum":[55,30,25,210,70,0,0,22,50],
"Celestial Lion":[80,42,36,450,270,0,0,65,85],
"Centigors":[35,24,28,32,7,0,0,42,84],
"Centigors (Great Weapons)":[35,22,22,34,27,0,0,42,84],
"Centigors (Throwing Axes)":[35,22,20,32,7,0,0,30,84,70,28,22],
"Centigors of Tzeentch":[35,22,22,34,27,0,0,42,84],
"Chameleon Skinks":[30,20,22,25,5,0,0,10,48,80,12,3],
"Chameleon Stalkers":[40,26,36,25,5,0,0,25,48,50,40,3],
"Champions Of Slaanesh":[60,52,55,100,58,0,25,40,65],
"Changebringers":[10,28,12,46,34,0,0,25,95,90,27,13],
"Chaos Chariots":[110,22,28,40,11,0,18,76,78],
"Chaos Chariots of Khorne":[120,22,23,40,11,0,18,76,78],
"Chaos Chariots of Nurgle":[110,17,33,40,11,0,18,76,78],
"Chaos Chariots of Slaanesh":[110,22,28,40,11,0,18,76,83],
"Chaos Chariots of Tzeentch":[110,22,28,40,11,0,18,76,78],
"Chaos Dwarf Blunderbusses":[85,28,32,34,9,0,0,6,28,90,18,13],
"Chaos Dwarf Warriors":[85,32,44,34,9,0,0,12,28],
"Chaos Dwarf Warriors (Great Weapons)":[85,32,34,38,28,0,0,18,28],
"Chaos Feral Manticore":[45,40,34,445,155,0,0,50,85],
"Chaos Frost Dragon":[70,45,41,495,340,0,0,57,90],
"Chaos Furies":[25,36,18,44,12,0,0,24,110],
"Chaos Furies (Khorne)":[25,36,18,44,12,0,0,24,110],
"Chaos Furies (Nurgle)":[25,36,18,44,12,0,0,24,110],
"Chaos Furies (Slaanesh)":[25,36,18,32,24,0,0,20,110],
"Chaos Furies (Tzeentch)":[25,36,18,44,12,0,0,24,110],
"Chaos Giant":[50,65,30,700,500,0,0,40,39],
"Chaos Knights":[120,42,50,53,16,0,0,44,70],
"Chaos Knights (Lances)":[120,42,38,53,17,0,0,80,70],
"Chaos Knights of Khorne":[130,42,45,53,16,0,0,44,70],
"Chaos Knights of Khorne (Lances)":[130,42,33,53,17,0,0,80,70],
"Chaos Knights of Nurgle":[120,37,55,53,16,0,0,44,70],
"Chaos Knights of Nurgle (Lances)":[120,37,43,53,17,0,0,80,70],
"Chaos Knights of Slaanesh":[120,42,50,53,16,0,0,44,75],
"Chaos Knights of Slaanesh (Lances)":[120,42,38,53,17,0,0,80,75],
"Chaos Knights of Tzeentch":[120,42,50,53,16,0,0,44,70],
"Chaos Knights of Tzeentch (Lances)":[120,42,38,53,17,0,0,80,70],
"Chaos Siege Giant":[110,70,34,700,500,0,0,45,35],
"Chaos Spawn":[10,36,28,150,48,0,0,35,42],
"Chaos Trolls":[40,34,32,100,70,0,0,24,54],
"Chaos Trolls (Armoured)":[110,34,32,100,70,0,0,24,54],
"Chaos Warhounds":[15,26,17,22,3,0,0,20,95],
"Chaos Warhounds (Poison)":[15,26,17,22,3,0,0,20,95],
"Chaos Warhounds of Khorne":[25,26,12,22,3,0,0,20,95],
"Chaos Warriors":[100,36,44,36,10,0,0,20,28],
"Chaos Warriors (Great Weapons)":[100,38,32,38,28,0,0,30,28],
"Chaos Warriors (Halberds)":[100,30,42,34,24,19,0,10,28],
"Chaos Warriors of Khorne":[110,36,39,36,10,0,0,20,28],
"Chaos Warriors of Khorne (Dual Weapons)":[110,36,33,52,13,0,5,32,28],
"Chaos Warriors of Khorne (Halberds)":[110,30,37,34,24,19,0,10,28],
"Chaos Warriors of Nurgle":[100,31,49,36,10,0,0,20,28],
"Chaos Warriors of Nurgle (Great Weapons)":[100,33,37,38,28,0,0,30,28],
"Chaos Warriors of Slaanesh":[100,36,44,36,10,0,0,20,33],
"Chaos Warriors of Slaanesh (Hellscourges)":[100,32,54,32,6,0,0,20,33],
"Chaos Warriors of Tzeentch":[100,36,44,36,10,0,0,20,28],
"Chaos Warriors of Tzeentch (Halberds)":[100,30,42,34,24,19,0,10,28],
"Chaos Warshrine":[60,35,30,375,125,0,0,25,38],
"Chaos Warshrine of Khorne":[70,35,25,375,125,0,0,25,38],
"Chaos Warshrine of Nurgle":[60,30,35,375,125,0,0,25,38],
"Chaos Warshrine of Slaanesh":[60,35,30,375,125,0,0,25,43],
"Chaos Warshrine of Tzeentch":[60,35,30,375,125,0,0,25,38],
"Chimera":[80,52,38,520,280,0,0,45,85],
"Chosen":[120,46,60,48,14,0,0,26,28],
"Chosen (Great Weapons)":[120,48,46,50,38,0,0,32,28],
"Chosen (Halberds)":[120,36,56,46,31,26,0,16,28],
"Chosen of Khorne":[130,46,55,48,14,0,0,26,28],
"Chosen of Khorne (Dual Weapons)":[130,46,49,69,18,0,10,38,28],
"Chosen of Nurgle":[120,41,65,48,14,0,0,26,28],
"Chosen of Nurgle (Great Weapons)":[120,43,51,50,38,0,0,32,28],
"Chosen of Slaanesh":[120,46,60,48,14,0,0,26,33],
"Chosen of Slaanesh (Hellscourges)":[120,42,70,42,8,0,0,26,33],
"Chosen of Tzeentch":[120,46,60,48,14,0,0,26,28],
"Chosen of Tzeentch (Halberds)":[120,36,56,46,31,26,0,16,28],
"Clanrat Spears":[25,18,24,23,5,9,0,6,42],
"Clanrat Spears (Shields)":[25,18,28,23,5,9,0,6,42],
"Clanrats":[25,24,18,26,6,0,0,10,42],
"Clanrats (Shields)":[25,24,22,26,6,0,0,10,42],
"Coatl":[70,40,48,430,310,0,0,40,80],
"Cockatrice":[35,46,38,420,295,0,0,40,90],
"Cold One Chariots":[110,30,26,65,46,0,22,65,66,125,32,24],
"Cold One Dread Knights":[120,40,44,48,34,0,0,40,66],
"Cold One Knights":[90,28,30,42,30,14,0,44,66],
"Cold One Riders":[90,31,28,50,35,0,0,32,66],
"Cold One Spear-Riders":[90,26,28,48,34,14,0,32,66],
"Colossal Squig":[60,52,28,460,340,0,20,75,90],
"Corpse Cart":[45,10,22,26,6,0,0,8,23],
"Corpse Cart (Balefire)":[45,10,22,26,6,0,0,8,23],
"Corpse Cart (Unholy Lodestone)":[45,10,22,26,6,0,0,8,23],
"Coven Throne":[40,38,38,280,200,0,20,35,30],
"Crane Gunners":[30,12,18,24,3,0,0,2,30,275,41,35],
"Crossbowmen":[20,14,17,24,3,0,0,4,33,160,24,6],
"Crushers (Great Weapons)":[120,44,30,144,100,30,0,80,75],
"Crushers (Ironfists)":[130,44,38,144,100,0,0,80,75],
"Crypt Ghouls":[30,32,25,40,8,0,0,16,38],
"Crypt Horrors":[30,39,28,70,52,0,0,30,50],
"Curs'd Ettin":[35,65,40,650,350,0,0,45,39],
"Curs'd Ettin (Runecaller)":[35,60,35,550,250,0,0,35,39],
"Cygor":[50,44,25,470,335,0,0,28,39,400,610,360],
"Daemonettes of Slaanesh":[10,40,36,36,24,0,0,30,54],
"Dark Riders":[30,24,24,28,7,0,0,40,92],
"Dark Riders (Repeater Crossbows)":[30,18,16,24,5,0,0,20,92,115,14,11],
"Dark Riders (Shields)":[30,24,30,28,7,0,0,40,92],
"Darkshards":[30,18,16,24,5,0,0,6,33,125,14,11],
"Darkshards (Shields)":[30,18,24,24,5,0,0,6,33,125,14,11],
"Death Globe Bombardiers":[100,18,16,26,6,0,0,6,38,85,64,16],
"Death Runners":[20,32,28,30,22,0,10,22,54],
"Death Shriek Terrorgheist":[80,41,47,530,385,25,0,40,90],
"Deathshrieker Rocket Launcher":[70,20,10,170,40,0,0,5,15,420,222,96],
"Deck Droppers":[15,26,22,26,6,0,0,16,80,80,30,6],
"Deck Droppers (Bombers)":[15,26,22,26,6,0,0,16,80,60,38,0],
"Deck Droppers (Handgunners)":[15,26,22,26,6,0,0,16,80,130,44,31],
"Deck Gunners":[15,5,10,18,2,0,0,1,23,245,47,39],
"Deepwood Scouts":[15,18,22,24,5,0,0,7,38,180,24,4],
"Deepwood Scouts (Swiftshiver Shards)":[15,18,22,24,5,0,0,7,38,155,18,4],
"Demigryph Knights":[125,40,38,60,40,0,0,60,75],
"Demigryph Knights (Halberds)":[125,34,36,56,38,25,0,48,75],
"Depth Guard":[90,50,36,64,18,0,5,30,36],
"Depth Guard (Polearms)":[90,42,44,44,30,28,0,20,36],
"Devoted Marauders of Slaanesh":[15,34,28,28,7,0,0,18,40],
"Devoted Marauders of Slaanesh (Hellscourges)":[15,30,38,30,4,0,0,18,40],
"Devoted Marauders of Slaanesh (Spears)":[15,28,32,25,5,15,0,6,40],
"Devotees of Slaanesh":[30,42,46,40,15,0,10,30,44],
"Devotees of Slaanesh (Crossbows)":[30,38,44,40,15,0,10,30,44,130,24,9],
"Dire Wolves":[0,26,14,22,3,0,0,28,95],
"Doom Diver Catapults":[15,10,6,24,3,0,0,5,33,400,295,170],
"Doom Knights of Tzeentch":[120,44,36,80,24,8,0,52,95],
"Doom-Flayers":[90,25,26,60,45,0,35,40,42],
"Doomfire Warlocks":[15,32,28,45,13,0,0,40,92],
"Doomseekers":[0,54,48,55,38,0,15,40,40],
"Doomwheel":[100,26,37,400,250,0,30,50,42],
"Dragon Ogre Shaggoth":[70,58,44,560,400,30,0,52,76],
"Dragon Ogres":[60,32,40,110,77,26,0,42,64],
"Dragon Princes":[120,36,32,44,13,0,0,80,84],
"Drakenhof Templars":[110,38,48,56,26,10,0,58,70],
"Dread Maw":[80,65,33,400,280,0,0,0,0,200,150,60],
"Dread Saurian":[120,52,32,750,530,0,0,30,60],
"Dreadquake Mortar":[70,20,10,170,40,0,0,5,20,450,424,262],
"Dreadspears":[40,26,42,25,6,14,0,8,33],
"Dryads":[60,35,25,40,5,0,0,18,43],
"Dwarf Warriors":[85,22,40,28,7,0,0,12,28],
"Dwarf Warriors (Great Weapons)":[85,24,30,32,24,0,0,18,28],
"Eagle Claw Bolt Throwers":[40,10,15,24,5,0,0,2,33,380,150,120],
"Elemental Bear":[90,50,34,600,450,0,0,25,48],
"Ellyrian Reaver Archers":[40,30,22,28,7,0,0,24,92,140,19,3],
"Ellyrian Reavers":[40,30,26,28,7,0,0,40,92],
"Empire Knights":[110,26,30,30,9,0,0,48,78],
"Eshin Triads":[20,30,28,30,22,15,0,10,54],
"Eternal Guard":[40,26,36,24,20,15,0,10,33],
"Eternal Guard (Shields)":[40,26,44,24,20,15,0,6,33],
"Exalted Bloodletters of Khorne":[40,42,34,44,31,0,13,36,38],
"Exalted Daemonettes of Slaanesh":[15,48,44,50,35,0,0,35,54],
"Exalted Flamer of Tzeentch":[10,34,20,365,250,0,0,6,50,150,90,55],
"Exalted Pink Horrors of Tzeentch":[35,30,38,32,10,0,0,14,38,130,25,8],
"Exalted Plaguebearers of Nurgle":[35,38,40,52,18,0,0,8,27,70,30,21],
"Exalted Seeker Chariot":[50,34,32,450,300,0,30,95,100],
"Fell Bats":[0,19,44,26,6,0,0,6,110],
"Feral Bastiladon":[140,22,28,250,160,0,15,34,40],
"Feral Bears":[15,50,40,73,35,30,0,26,75],
"Feral Carnosaur":[95,45,40,480,360,35,0,50,75],
"Feral Cold Ones":[90,25,24,46,34,0,0,28,66],
"Feral Dread Saurian":[120,52,32,750,530,0,0,30,60],
"Feral Ice Bears":[15,57,40,77,35,35,0,32,75],
"Feral Mammoth":[50,30,28,525,370,0,34,68,56],
"Feral Manticore":[45,40,34,445,155,0,0,50,85],
"Feral Stegadon":[110,30,32,420,300,0,18,70,50],
"Feral Troglodon":[95,39,46,450,330,0,0,50,75,120,640,320],
"Field Trebuchets":[15,10,6,30,8,0,0,5,30,440,305,145],
"Fiends of Slaanesh":[30,36,36,80,55,0,0,38,95],
"Fimir Warriors":[110,30,42,100,68,0,15,30,45],
"Fimir Warriors (Great Weapons)":[110,30,32,100,68,25,0,35,45],
"Fire Rain Rocket Battery":[20,10,6,24,3,0,0,5,30,400,160,27],
"Flagellants":[0,32,12,33,8,0,0,28,36],
"Flame Cannons":[40,16,20,28,7,0,0,2,28,280,87,25],
"Flamers of Tzeentch":[10,28,12,46,34,0,0,8,50,90,27,13],
"Flamespyre Phoenix":[30,42,30,380,260,0,0,54,120],
"Flayerkin":[15,35,28,42,14,0,8,35,39],
"Flesh Hounds of Khorne":[30,36,26,58,20,0,0,46,95],
"Foot Squires":[70,28,26,35,26,0,12,18,28],
"Forest Dragon":[60,46,38,440,305,0,0,60,95],
"Forest Goblin Spider Rider Archers":[45,15,22,26,6,0,0,14,78,100,11,2],
"Forest Goblin Spider Riders":[45,22,32,27,6,0,0,22,78],
"Forsaken":[85,32,20,58,14,0,0,36,46],
"Forsaken of Khorne":[100,32,15,58,14,0,0,36,46],
"Forsaken of Nurgle":[85,27,25,58,14,0,0,36,46],
"Forsaken of Slaanesh":[85,32,20,58,14,0,0,36,51],
"Forsaken of Tzeentch":[85,32,20,58,14,0,0,36,46],
"Free Company Militia":[25,28,25,28,7,0,0,14,36,90,14,2],
"Frost Wyrm":[90,48,35,445,310,25,0,50,75],
"Frostheart Phoenix":[80,40,48,420,300,0,0,40,100],
"Gate Guard":[50,28,32,30,9,16,0,4,33,180,19,3],
"Ghorgon":[50,57,34,520,420,30,0,46,64],
"Giant":[50,65,30,700,500,0,0,40,39],
"Giant Slayers":[0,48,34,52,36,30,0,30,40],
"Giant Spiders":[70,32,30,37,25,0,0,30,78],
"Giant Spined Chaos Beast":[60,49,27,440,290,0,0,56,75],
"Giant Wolves":[15,26,21,42,13,0,0,38,95],
"Glade Guard":[15,20,27,24,5,0,0,7,36,170,22,4],
"Glade Guard (Hagbane Tips)":[15,20,27,24,5,0,0,7,36,170,22,7],
"Glade Guard (Starfire Shafts)":[15,20,27,24,5,0,0,7,36,170,18,16],
"Glade Riders":[15,28,24,28,7,0,0,24,94,150,22,4],
"Glade Riders (Hagbane Tips)":[15,28,24,28,7,0,0,24,94,150,22,7],
"Glade Riders (Spears)":[15,28,32,28,7,0,0,40,94],
"Gnoblar Flingers":[15,14,12,21,4,0,0,5,35,120,9,1],
"Gnoblar Scraplauncher":[80,26,16,160,115,0,20,48,66,420,250,50],
"Gnoblar Trappers":[15,18,26,21,4,0,0,6,35,70,12,2],
"Gnoblars":[15,18,26,21,4,0,0,6,35],
"Goblin Archers":[25,10,15,24,3,0,0,5,33,115,11,1],
"Goblin Bolt Throwa":[15,10,6,24,3,0,0,5,33,320,100,70],
"Goblin Hewers":[0,38,32,48,16,24,0,26,40,80,32,26],
"Goblin Labourers":[0,12,16,20,4,0,0,6,33],
"Goblin Rock Lobbers":[15,10,6,24,3,0,0,5,33,400,265,135],
"Goblin Wolf Chariots":[45,16,20,24,6,0,12,38,90,115,30,4],
"Goblin Wolf Rider Archers":[25,15,14,24,3,0,0,12,92,100,11,1],
"Goblin Wolf Riders":[25,22,22,24,5,0,0,20,92],
"Goblins":[25,24,24,26,6,0,0,12,33],
"Goblins (Spears)":[25,18,28,23,6,9,0,8,33],
"Golgfag's Maneaters":[80,48,36,126,84,0,16,50,54],
"Gor Herd":[15,36,25,40,10,0,5,30,38],
"Gor Herd (Shields)":[15,26,35,30,9,0,0,26,38],
"Gorebeast Chariots":[130,30,32,70,44,0,30,80,66],
"Gorebeast Chariots of Khorne":[130,35,27,70,44,0,30,80,66],
"Gorgers":[15,44,28,100,70,0,20,42,54],
"Grail Guardians":[120,42,58,60,36,0,0,50,84],
"Grail Knights":[120,38,34,46,28,18,0,75,84],
"Grail Reliquae":[40,24,28,45,15,0,0,12,40],
"Grand Cannons":[20,10,6,24,3,0,0,5,30,450,440,352],
"Grave Guard":[90,26,36,40,12,0,8,8,27],
"Grave Guard (Great Weapons)":[90,26,26,42,29,0,13,12,27],
"Grave Guard (Halberds)":[90,22,36,36,26,19,0,4,27],
"Great Cannons":[20,10,6,24,3,0,0,5,30,450,440,352],
"Great Eagle":[30,44,30,390,156,0,0,62,110],
"Great Hawks":[15,30,24,45,34,0,0,46,110],
"Great Longma Riders":[110,36,34,65,20,0,0,75,105],
"Great Moon Bird":[40,44,50,560,200,0,0,46,120],
"Great Stag Knights":[60,35,32,63,42,0,0,70,90],
"Great Taurus":[50,46,28,450,320,0,0,80,80],
"Great Unclean One":[50,55,45,530,370,0,0,20,36],
"Greatswords":[95,32,30,35,25,0,14,18,28],
"Grudge Throwers":[40,16,20,28,7,0,0,2,28,440,290,140],
"Gryphon Legion":[110,34,32,40,12,0,0,72,75],
"Gutter Runner Slingers":[20,26,20,28,7,0,0,10,54,140,14,2],
"Gutter Runner Slingers (Poison)":[20,26,20,28,7,0,0,10,54,140,14,2],
"Gutter Runners":[20,26,20,28,7,0,0,14,54,70,14,3],
"Gutter Runners (Poison)":[20,26,20,28,7,0,0,14,54,70,14,3],
"Gyrobombers":[100,40,4,88,20,0,0,30,90,130,38,16],
"Gyrocopters":[100,30,6,50,12,0,0,25,100,100,32,18],
"Gyrocopters (Brimstone Guns)":[100,30,6,50,12,0,0,25,100,60,30,4],
"Halberdiers":[30,26,42,28,20,16,0,8,30],
"Hammerers":[100,46,38,55,41,0,0,24,28],
"Handgunners":[20,16,17,24,3,0,0,4,33,145,22,17],
"Har Ganeth Executioners":[100,46,34,46,32,0,14,32,31],
"Harpies":[15,22,38,44,12,0,0,20,82],
"Hawk Riders":[15,32,28,45,34,0,0,55,110,140,27,8],
"Heartseekers of Slaanesh":[15,44,38,52,38,0,0,50,100],
"Heavy War Sleds":[110,38,26,88,55,0,20,46,66,130,44,34],
"Helblaster Volley Guns":[20,10,6,24,3,0,0,5,30,290,75,57],
"Hell Pit Abomination":[50,42,30,520,400,20,0,25,58],
"Hellcannon":[30,18,14,28,7,0,0,5,28,420,454,262],
"Hellflayers":[50,34,26,70,50,0,30,90,100],
"Hellstriders of Slaanesh":[15,24,26,28,8,10,0,40,100],
"Hellstriders of Slaanesh (Hellscourges)":[15,28,34,40,7,0,0,40,100],
"Helstorm Rocket Battery":[20,10,6,24,3,0,0,5,30,480,173,70],
"Hexwraiths":[0,34,32,42,42,0,0,55,94],
"Hierotitan":[100,56,45,570,430,0,0,20,32],
"Hobgoblin Archers":[25,18,24,28,7,0,0,10,35,140,13,2],
"Hobgoblin Bolt Thrower":[25,10,6,28,7,0,0,5,33,320,100,70],
"Hobgoblin Cutthroats":[25,32,28,28,7,0,0,15,35],
"Hobgoblin Sneaky Gits":[25,32,20,28,7,0,7,22,35,70,15,3],
"Hobgoblin Wolf Raiders (Bows)":[45,18,18,24,3,0,0,20,92,140,17,3],
"Hobgoblin Wolf Raiders (Spears)":[45,26,26,28,7,0,0,40,92],
"Hochland Long Rifles":[20,18,20,24,3,0,0,4,33,260,37,30],
"Horned Ones":[100,45,34,60,41,0,0,43,78],
"Horse Archers":[25,26,24,28,7,0,0,30,92,140,19,3],
"Hunting Hounds":[15,28,20,20,4,0,0,22,95],
"Huntsmen":[25,16,17,24,3,0,0,4,36,160,20,4],
"Ice Guard (Glaives)":[50,32,40,28,20,17,0,10,36,160,24,6],
"Ice Guard (Swords)":[50,42,36,32,10,0,9,16,36,160,24,6],
"Incarnate Elemental of Beasts":[50,62,30,650,400,0,10,64,60],
"Infernal Guard":[100,35,56,42,11,0,0,12,26],
"Infernal Guard (Fireglaives)":[100,30,42,34,25,5,0,8,26,145,30,24],
"Infernal Guard (Great Weapons)":[100,38,46,48,35,0,0,22,26],
"Infernal Ironsworn":[125,42,64,42,10,0,0,12,26,70,39,0],
"Iron Claw Tiger Warriors":[60,40,46,50,38,20,0,35,44],
"Iron Daemon":[120,30,25,250,180,0,20,50,60,120,72,52],
"Iron Daemon – Dreadquake Mortar":[120,30,25,250,180,0,20,50,55,120,72,52],
"Iron Hail Gunners":[30,16,16,24,3,0,0,4,33,90,14,11],
"Ironblaster":[90,26,20,160,115,0,20,48,66,380,375,300],
"Ironbreakers":[125,34,66,32,10,0,0,8,26,60,39,0],
"Irondrakes":[125,20,27,20,3,0,0,6,26,80,33,4],
"Irondrakes (Trollhammer Torpedoes)":[125,20,27,20,3,0,0,6,26,170,109,75],
"Ironguts":[100,36,38,100,70,0,5,46,54],
"Ithilmar Chariots":[110,32,30,54,16,0,24,70,84],
"Jabberslythe":[60,36,42,450,315,0,25,30,65],
"Jade Lancers":[100,26,28,30,9,0,0,55,78],
"Jade Lion":[90,55,40,420,275,0,0,40,75],
"Jade Warrior Crossbows":[70,16,16,24,3,0,0,6,30,160,24,6],
"Jade Warrior Crossbows (Shields)":[70,16,24,24,3,0,0,6,30,160,24,6],
"Jade Warriors":[70,24,34,28,7,0,0,12,28],
"Jade Warriors (Halberds)":[70,22,38,28,20,16,0,8,28],
"Jet Lion":[90,40,60,420,275,0,0,40,75],
"K'daai Destroyer":[120,56,38,680,500,0,0,45,60],
"K'daai Fireborn":[80,32,40,120,84,0,20,40,54],
"Keeper of Secrets":[15,60,54,525,400,0,0,60,80],
"Kharibdyss":[60,60,38,500,350,30,0,45,46],
"Khemrian Warsphinx":[95,38,38,480,340,0,15,64,68],
"Khemric Titan":[120,58,40,600,400,0,0,35,68],
"Khorngors":[60,18,26,28,20,18,0,16,38],
"Kislevite Warriors":[30,23,36,25,17,15,0,8,33],
"Knights Errant":[80,28,28,30,9,0,0,55,84],
"Knights Panther":[110,42,44,40,10,9,0,60,78],
"Knights of Tor Gaval":[80,50,32,300,200,0,0,45,90],
"Knights of the Black Rose":[120,36,50,40,12,0,8,34,78],
"Knights of the Blazing Sun":[100,40,26,42,13,0,0,78,78],
"Knights of the Realm":[100,32,28,40,10,12,0,65,84],
"Knights of the White Wolf":[100,39,40,53,35,0,0,35,78],
"Kossars":[15,28,26,28,7,0,0,12,33,140,19,3],
"Kossars (Spears)":[15,20,30,25,5,15,0,4,33,140,19,3],
"Kossovite Dervishes":[25,28,24,28,7,0,0,40,92],
"Kroxigor":[100,32,32,100,70,0,15,22,46],
"Kurgan Horsemen (Dual Weapons)":[15,29,29,37,11,0,15,40,90],
"Kurgan Horsemen (Great Weapons)":[15,29,24,42,29,0,0,44,90],
"Lahmian Handmaidens (Death)":[50,48,56,75,25,0,0,25,46],
"Lahmian Handmaidens (Shadows)":[50,48,48,75,25,0,15,30,46],
"Lammasu":[45,36,44,450,180,0,0,40,85],
"Land Ship":[90,24,18,210,160,0,10,80,50,340,405,330],
"Leadbelchers":[50,26,26,90,31,0,0,24,42,200,110,77],
"Light War Sleds":[50,34,26,88,55,0,20,38,75,130,44,34],
"Lion Chariots of Chrace":[80,34,28,70,44,0,25,70,82],
"Little Grom":[105,40,28,110,77,0,20,25,35,420,760,600],
"Longbeards":[100,30,48,32,7,0,0,10,26],
"Longbeards (Great Weapons)":[100,30,38,36,26,0,0,18,26],
"Lord of Change":[30,45,45,420,295,0,0,35,90],
"Lothern Sea Guard":[40,22,32,28,8,16,0,4,36,165,19,4],
"Lothern Sea Guard (Shields)":[40,22,40,28,8,16,0,4,33,165,19,4],
"Lothern Skycutters":[80,30,26,54,18,0,0,60,90,140,29,11],
"Lothern Skycutters (Bolt Throwers)":[80,30,26,54,18,0,0,60,90,250,110,90],
"Luminark of Hysh":[60,12,8,26,6,0,0,18,50,320,2250,855],
"Magma Cannon":[70,20,10,170,40,0,0,5,15,380,500,260],
"Malevolent Dryads":[60,35,25,40,5,0,0,18,43],
"Malevolent Tree Kin":[90,28,46,86,26,0,0,12,34],
"Malevolent Treeman":[110,52,56,520,380,0,0,30,35],
"Maneaters":[40,40,42,110,77,0,0,50,54],
"Maneaters (Great Weapons)":[40,40,42,110,77,26,0,54,54],
"Maneaters (Ironfists)":[50,40,50,110,77,0,0,50,54],
"Maneaters (Ogre Pistols)":[40,40,42,110,77,0,0,50,54,140,106,68],
"Mangler Squigs":[40,40,22,140,100,0,20,65,82],
"Marauder Bearmen":[45,32,35,30,8,0,0,18,31],
"Marauder Bearmen (Great Weapons)":[45,32,29,33,25,0,0,24,31],
"Marauder Berserkers":[15,40,24,52,13,0,5,42,40],
"Marauder Champions":[80,35,53,46,14,0,0,20,35],
"Marauder Champions (Great Weapons)":[80,35,40,50,35,0,0,30,35],
"Marauder Horsemasters":[50,26,26,28,7,0,0,30,90,90,26,8],
"Marauder Horsemen":[15,22,20,24,5,0,0,24,90,80,22,7],
"Marauder Horsemen (Throwing Axes)":[15,22,26,24,5,0,0,24,90,70,27,21],
"Marauder Horsemen of Khorne (Throwing Axes)":[35,22,21,40,10,0,5,36,90,70,27,21],
"Marauder Horsemen of Nurgle (Throwing Axes)":[15,17,31,24,5,0,0,24,90,70,27,21],
"Marauder Horsemen of Slaanesh":[15,22,20,24,5,0,0,24,95,80,22,7],
"Marauder Horsemen of Tzeentch":[15,22,20,24,5,0,0,24,90,80,22,7],
"Marauder Hunters":[15,36,20,28,7,0,0,12,35,80,28,22],
"Marauder Hunters (Javelins)":[15,26,22,28,7,0,0,8,35,90,25,7],
"Marauder Ice Wolf Chariots":[90,34,32,75,25,0,18,76,95,70,104,80],
"Marauder Spearmen":[15,25,37,25,5,15,0,6,35],
"Marauders":[15,34,28,28,7,0,0,18,35],
"Marauders (Great Weapons)":[15,34,20,30,23,0,0,22,35],
"Marauders of Khorne":[35,34,23,28,7,0,0,18,35],
"Marauders of Khorne (Dual Weapons)":[35,34,17,40,10,0,5,30,35],
"Marauders of Nurgle":[15,29,33,28,7,0,0,18,35],
"Marauders of Nurgle (Great Weapons)":[15,29,25,30,23,0,0,22,35],
"Marauders of Slaanesh":[15,34,28,28,7,0,0,18,40],
"Marauders of Slaanesh (Hellscourges)":[15,30,38,30,4,0,0,18,40],
"Marauders of Tzeentch":[15,34,28,28,7,0,0,18,35],
"Marauders of Tzeentch (Spears)":[15,25,37,25,5,15,0,6,35],
"Men-at-Arms":[30,27,26,26,6,0,0,10,30],
"Men-at-Arms (Polearms)":[30,22,40,25,18,18,0,6,30],
"Men-at-Arms (Shields)":[30,27,34,26,6,0,0,10,30],
"Merwyrm":[70,59,38,700,425,30,0,42,75],
"Miners":[80,20,18,22,17,0,0,12,28],
"Miners (Blasting Charges)":[80,20,18,22,17,0,0,12,28,55,23,0],
"Minotaurs":[35,34,32,110,77,0,18,34,62],
"Minotaurs (Great Weapons)":[35,34,32,110,77,25,0,40,62],
"Minotaurs (Shields)":[45,34,45,110,77,0,0,32,62],
"Minotaurs of Khorne":[70,34,27,110,77,0,18,34,56],
"Minotaurs of Khorne (Great Weapons)":[70,34,27,110,77,25,0,40,56],
"Moon Dragon":[70,50,46,520,380,0,0,50,95],
"Morghast Archai":[100,40,45,120,84,30,0,40,80],
"Morghast Harbingers":[80,45,35,120,84,0,30,45,80],
"Mortars":[20,10,6,24,3,0,0,5,30,380,206,30],
"Mortis Engine":[40,30,13,120,70,0,15,12,30],
"Mounted Yeomen":[30,26,26,28,7,0,0,36,92],
"Mounted Yeomen Archers":[30,18,16,22,3,0,0,15,92,125,19,3],
"Mournfang Cavalry":[90,36,30,120,84,0,0,68,75],
"Mournfang Cavalry (Great Weapons)":[90,36,30,120,84,30,0,68,75],
"Mournfang Cavalry (Ironfists)":[100,36,38,120,84,0,0,68,75],
"Mournguls":[30,36,26,100,70,0,20,28,54],
"Mutalith Vortex Beast":[70,45,40,460,320,0,20,32,66],
"Mutant Rat Ogre":[30,52,38,420,320,0,0,60,70],
"Nan-Gau Grenadiers":[40,24,24,28,7,0,0,12,33,55,16,0],
"Nasty Skulkers":[15,26,16,24,18,0,0,20,37],
"Necrofex Colossus":[75,42,34,475,350,0,0,20,45,330,180,145],
"Necropolis Knights":[110,40,43,67,42,0,0,52,66],
"Necropolis Knights (Halberds)":[110,32,37,55,36,32,0,40,66],
"Necrosphinx":[100,48,40,640,460,35,0,52,68],
"Nehekharan Horsemen":[50,28,34,38,10,0,0,26,78],
"Nehekharan Warriors":[45,32,22,33,7,0,7,15,28],
"Night Goblin Archers":[15,15,20,27,7,0,0,9,35,115,12,1],
"Night Goblin Archers (Fanatics)":[15,15,20,27,7,0,0,9,35,115,12,1],
"Night Goblin Squig Hoppers":[25,28,20,32,22,0,10,35,82],
"Night Goblins":[15,26,24,27,7,0,0,14,35],
"Night Goblins (Fanatics)":[15,26,24,27,7,0,0,14,35],
"Night Runners":[10,24,14,26,6,0,0,12,54,70,12,2],
"Night Runners (Slings)":[10,24,14,26,6,0,0,10,54,140,11,1],
"Norscan Giant":[50,65,30,700,500,0,0,40,39],
"Norscan Ice Trolls":[60,38,32,120,80,0,0,34,54],
"Norscan Ice Wolves":[15,30,21,48,16,0,0,38,95],
"Norscan Trolls":[40,34,32,100,70,0,0,24,54],
"Norscan Warhounds":[15,26,17,22,3,0,0,20,95],
"Norscan Warhounds (Poison)":[15,26,17,22,3,0,0,20,95],
"Nuln Ironsides":[60,32,26,28,7,0,0,12,33,145,22,17],
"Nurglings":[0,26,24,28,4,0,0,14,34],
"Oceanids":[0,24,55,95,31,0,14,16,54],
"Ogre Bulls":[30,28,26,90,31,0,0,40,54],
"Ogre Bulls (Dual Weapons)":[30,28,26,90,31,0,12,40,54],
"Ogre Bulls (Ironfists)":[40,28,34,90,31,0,0,40,54],
"Onyx Crowmen":[15,30,32,45,15,0,0,20,90],
"Orc Arrer Boyz":[30,23,14,34,8,0,0,10,31,140,20,6],
"Orc Big 'Uns":[50,38,28,42,13,8,0,27,31],
"Orc Boar Boy Big 'Uns":[85,22,26,32,23,12,0,50,70],
"Orc Boar Boyz":[65,22,24,30,20,0,0,48,70],
"Orc Boar Chariots":[80,30,26,42,32,0,18,72,70],
"Orc Boyz":[30,28,25,34,8,0,0,20,31],
"Orc Boyz (Spears)":[30,20,28,29,6,14,0,12,31],
"Orc Labourers":[0,22,12,24,18,0,0,18,31],
"Organ Guns":[40,16,20,28,7,0,0,2,28,300,90,68],
"Outriders":[30,18,14,24,3,0,0,12,84,115,8,6],
"Outriders (Grenade Launchers)":[30,18,14,24,3,0,0,12,84,100,61,2],
"Peasant Archers":[15,10,13,24,3,0,0,3,33,140,15,1],
"Peasant Bowmen":[15,10,14,22,3,0,0,3,33,160,19,3],
"Peasant Bowmen (Fire Arrows)":[15,10,14,22,3,0,0,3,33,160,23,2],
"Peasant Bowmen (Pox Arrows)":[15,10,14,22,3,0,0,3,33,160,19,3],
"Peasant Horsemen":[15,26,26,28,7,0,0,36,90],
"Peasant Long Spearmen":[15,20,24,25,6,17,0,3,30],
"Peasant Mob":[15,18,10,16,4,0,0,8,33],
"Pegasus Knights":[80,36,32,56,14,15,0,75,105],
"Pestigors":[25,24,25,32,20,0,0,28,38],
"Phoenix Guard":[110,38,40,40,28,20,0,10,33],
"Pigback Riders":[15,25,26,23,4,9,0,26,35],
"Pink Horrors of Tzeentch":[25,22,26,28,8,0,0,12,38,130,20,5],
"Pistoliers":[30,20,14,24,3,0,0,20,90,80,15,2],
"Plague Drones of Nurgle":[50,36,36,105,75,0,0,32,90],
"Plague Drones of Nurgle (Death's Heads)":[50,36,36,105,75,0,0,32,90,70,90,60],
"Plague Monk Censer Bearers":[10,34,30,44,31,0,0,34,42],
"Plague Monks":[10,28,25,32,8,0,7,22,42],
"Plague Ogres":[50,35,47,110,70,0,26,50,48],
"Plague Ogres (Great Weapons)":[50,35,47,110,70,26,0,54,48],
"Plague Toads of Nurgle":[50,30,24,50,26,0,7,36,65],
"Plaguebearers of Nurgle":[30,30,32,48,15,0,0,8,27],
"Plagueclaw Catapults":[30,15,17,26,6,0,0,2,42,400,255,105],
"Pleasureseekers":[30,46,51,60,44,0,0,60,100],
"Poisoned Wind Globadiers":[100,18,16,26,6,0,0,6,38,85,44,12],
"Poisoned Wind Mortars":[70,14,16,18,4,0,0,2,38,250,82,46],
"Pox Riders of Nurgle":[50,36,36,64,33,0,12,36,65],
"Preyton":[60,50,28,485,365,20,0,40,90],
"Pusbags":[0,12,5,18,4,0,0,5,42],
"Putrid Blightkings":[120,48,67,75,42,0,0,26,31],
"Putrid Blightkings (Dual Axes)":[120,54,51,80,45,0,15,40,31],
"Putrid Blightkings (Great Weapons)":[120,50,47,80,50,10,0,33,31],
"Quarrellers":[80,18,28,28,7,0,0,4,28,160,24,6],
"Quarrellers (Great Weapons)":[80,24,22,32,24,0,0,16,28,160,24,6],
"Questing Knights":[90,40,39,52,38,0,0,40,84],
"Rangers":[40,18,26,28,7,0,0,4,33,160,24,6],
"Rangers (Great Weapons)":[40,22,20,32,24,0,0,16,33,80,32,26],
"Rat Ogres":[30,26,26,75,55,0,0,46,60],
"Ratling Guns":[70,16,16,26,6,0,0,2,38,145,8,6],
"Razordon Hunting Pack":[90,20,29,46,34,0,0,20,70,100,32,24],
"Razorgor Chariots":[100,34,30,70,44,0,25,80,70],
"Razorgor Herd":[45,24,18,52,36,0,0,46,70],
"Reaper Bolt Throwers":[30,10,15,24,5,0,0,2,33,350,150,120],
"Red Crested Skinks":[30,26,20,27,21,0,0,25,46],
"Reiksguard":[120,34,31,40,12,0,0,62,78],
"Ripperdactyl Riders":[45,44,25,126,94,0,15,52,90],
"River Trolls":[40,34,40,105,70,0,0,30,54],
"Rogue Idol":[150,60,24,600,450,0,25,30,31],
"Rot Flies":[50,34,24,85,60,0,0,32,90],
"Rot Knights":[100,42,48,60,38,10,0,60,75],
"Rotting Leviathan":[150,52,42,480,360,0,15,24,50],
"Rotting Prometheans":[120,38,48,90,65,0,0,22,45],
"Rotting Prometheans (Gunnery Mob)":[120,38,48,90,65,0,0,22,45],
"Royal Hippogryph Knights":[90,46,36,135,100,0,0,50,90],
"Royal Pegasus Knights":[80,42,36,61,19,15,0,75,105],
"Sabretusk Pack":[30,38,28,70,25,0,0,36,95],
"Sacred Kroxigor":[100,40,32,120,84,0,0,26,46],
"Salamander Hunting Pack":[80,25,22,46,34,0,0,28,70,140,114,17],
"Sartosa Free Company":[25,32,26,26,6,0,6,18,36],
"Sartosa Militia":[25,28,25,28,7,0,0,14,36,90,14,2],
"Saurus Spears":[60,24,34,45,14,16,0,10,31],
"Saurus Spears (Shields)":[60,24,40,45,14,16,0,10,31],
"Saurus Warriors":[60,32,30,52,18,0,0,22,31],
"Saurus Warriors (Shields)":[60,32,36,52,18,0,0,22,31],
"Savage Orc Arrer Boyz":[0,24,10,35,9,0,0,12,37,140,20,6],
"Savage Orc Big 'Uns":[0,40,25,42,13,8,0,34,37],
"Savage Orc Boar Boy Big 'Uns":[35,28,22,36,24,5,0,58,70],
"Savage Orc Boar Boyz":[35,26,20,30,20,0,0,56,70],
"Savage Orcs":[0,30,20,35,9,0,0,26,37],
"Scourgerunner Chariots":[80,24,23,40,15,0,18,40,84,150,52,40],
"Screamers of Tzeentch":[30,26,22,60,40,25,0,26,85],
"Screaming Skull Catapults":[20,10,6,20,3,0,0,5,28,380,245,120],
"Scurvy Dogs":[0,26,14,22,3,0,0,28,95],
"Sea Elemental":[0,45,70,475,300,0,20,32,65],
"Seeker Chariots":[50,28,26,48,34,0,22,80,100],
"Seekers of Slaanesh":[5,38,34,40,26,0,0,40,100],
"Sentinels of Astaril":[80,22,40,28,8,16,0,4,33,215,40,22],
"Sepulchral Stalkers":[80,22,30,75,52,18,0,10,50,80,130,104],
"Shades":[30,40,32,30,9,0,0,16,42,130,15,12],
"Shades (Dual Weapons)":[30,44,30,35,10,0,8,20,42,130,15,12],
"Shades (Greatswords)":[30,40,34,36,26,0,14,20,42,130,15,12],
"Shadow Warriors":[30,36,22,32,10,0,0,10,40,180,22,4],
"Shadow-walkers":[30,40,32,34,10,0,12,12,40,180,27,5],
"Ship's Company":[30,28,24,30,7,0,0,14,33],
"Silver Helms":[100,34,24,32,9,0,0,64,84],
"Silver Helms (Shields)":[100,34,32,32,9,0,0,64,84],
"Silverin Guard":[75,28,42,32,8,20,0,4,33],
"Sisters of Avelorn":[40,36,38,32,10,0,0,7,36,180,22,18],
"Sisters of Slaughter":[5,40,58,38,11,0,0,20,44],
"Sisters of the Thorn":[15,34,33,28,9,0,0,30,90,90,30,10],
"Skavenslave Slingers":[0,6,7,18,4,0,0,4,42,120,8,1],
"Skavenslave Spears":[0,9,16,16,4,6,0,3,42],
"Skavenslaves":[0,12,10,18,4,0,0,5,42],
"Skeleton Archer Chariots":[80,22,24,34,10,0,12,58,74,140,45,16],
"Skeleton Archers":[20,10,14,20,3,0,0,3,31,140,11,1],
"Skeleton Chariots":[80,22,24,34,10,0,12,58,74],
"Skeleton Horse Archers":[30,20,22,20,3,0,0,25,76,140,17,3],
"Skeleton Horsemen":[30,24,26,28,7,0,0,34,76],
"Skeleton Spearmen":[20,14,30,24,6,14,0,4,31],
"Skeleton Warriors":[20,18,22,26,6,0,0,6,31],
"Skin Wolves":[15,32,28,60,20,30,0,32,75],
"Skin Wolves (Armoured)":[70,32,28,60,20,30,0,32,65],
"Skink Cohort":[30,20,24,25,5,0,0,10,46],
"Skink Cohort (Javelins)":[30,20,24,25,5,0,0,10,46,80,16,4],
"Skink Skirmishers":[30,16,14,25,5,0,0,8,48,70,8,2],
"Skullcannon":[110,30,18,325,225,0,25,45,68,380,460,352],
"Skullcracker":[120,40,25,350,240,0,20,50,60],
"Skullcracker – Dreadquake Mortar":[120,40,25,350,240,0,20,50,55,450,424,262],
"Skullcrushers of Khorne":[130,44,42,64,45,10,0,70,74],
"Skullreapers":[60,54,42,64,20,0,10,40,35],
"Sky Lantern":[30,8,8,26,6,0,0,1,60,275,130,108],
"Sky-junk":[80,8,8,26,6,0,0,1,30,360,160,27],
"Slaangors":[30,34,26,36,8,0,8,26,50],
"Slaughterbrute":[70,65,45,600,360,0,0,60,66],
"Slayer Pirates":[0,38,32,32,9,0,0,26,40,90,22,12],
"Slayers":[0,38,32,48,16,24,0,26,40],
"Snotling Pump Wagons":[50,20,22,25,15,0,15,30,60],
"Snotling Pump Wagons (Flappas)":[50,26,24,25,15,0,15,45,70],
"Snotling Pump Wagons (Spiky Rollers)":[60,30,22,35,23,0,15,35,60],
"Snow Leopard":[20,50,38,290,205,20,0,55,100],
"Soul Grinder of Khorne":[90,55,35,550,385,0,0,50,75,120,120,90],
"Soul Grinder of Nurgle":[90,42,35,450,315,0,0,30,75,360,190,70],
"Soul Grinder of Slaanesh":[90,55,35,520,365,35,0,40,75],
"Soul Grinder of Tzeentch":[90,42,35,450,315,0,0,30,75,250,120,96],
"Spawn of Khorne":[30,36,23,170,50,0,0,35,42],
"Spawn of Nurgle":[10,31,33,170,50,0,0,35,42],
"Spawn of Slaanesh":[10,36,28,170,50,0,0,35,47],
"Spawn of Tzeentch":[10,36,28,170,50,0,0,35,42],
"Spearmen":[30,20,34,25,6,15,0,4,30],
"Spearmen (Shields)":[30,20,42,25,6,15,0,4,30],
"Spearmen-at-Arms":[30,18,30,22,5,15,0,4,30],
"Spearmen-at-Arms (Shields)":[30,20,38,22,5,15,0,4,30],
"Spider Hatchlings":[45,22,20,23,5,0,0,19,76],
"Spire Guard of Tor Yvresse":[80,28,32,30,9,16,0,2,33,180,22,8],
"Spirit Host":[0,20,8,18,18,0,0,10,48],
"Squig Herd":[50,26,20,33,24,0,11,40,58],
"Star Dragon":[90,64,50,580,435,0,0,45,85],
"Steam Tank":[160,36,20,250,180,0,15,80,40,380,465,370],
"Steam Tank (Volley Gun)":[160,36,20,250,180,0,15,80,40,250,188,143],
"Stegadon":[110,30,32,420,300,0,18,70,50,360,475,350],
"Stone Trolls":[70,36,32,120,80,0,0,34,54],
"Stonehorn":[110,44,32,480,340,0,20,70,66],
"Stonehorn (Harpoon Launcher)":[110,44,32,480,340,0,20,70,66,250,450,340],
"Stormfiends (Doom-flayer Gauntlets)":[90,45,31,140,90,0,15,35,50],
"Stormfiends (Grinderfists)":[90,38,31,105,80,0,0,45,50],
"Stormfiends (Ratling Cannons)":[70,26,26,100,70,0,0,30,50,145,8,6],
"Stormfiends (Shock Gauntlets)":[90,48,31,125,95,0,0,35,50],
"Stormfiends (Warpfire Projectors)":[70,26,26,100,70,0,0,30,50,90,65,3],
"Stormfiends (Windlaunchers)":[70,26,26,100,70,0,0,30,50,200,77,46],
"Stormvermin (Halberds)":[90,32,34,32,23,17,0,10,38],
"Stormvermin (Swords & Shields)":[90,38,36,34,9,0,0,18,38],
"Streltsi":[70,32,26,34,25,0,0,16,30,145,22,17],
"Sun Dragon":[70,46,44,460,325,0,0,65,100],
"Swordmasters of Hoeth":[100,46,36,40,28,0,14,28,33],
"Swordsmen":[30,32,32,28,7,0,0,14,30],
"Sylvanian Crossbowmen":[20,14,17,24,3,0,0,4,33,160,24,6],
"Sylvanian Handgunners":[20,16,17,24,3,0,0,4,33,145,22,17],
"Syreens":[0,26,34,32,32,0,0,20,48],
"Temple Guard":[85,34,38,46,32,16,0,14,31],
"Terracotta Sentinel":[100,65,30,630,470,0,0,40,48],
"Terradon Riders":[15,26,22,65,13,0,0,16,90,90,40,13],
"Terradon Riders (Fireleech Bolas)":[15,26,22,65,13,0,0,16,90,80,53,4],
"Terrorgheist":[80,41,47,530,385,25,0,40,90],
"Teutogen Guard":[95,43,46,47,32,0,0,16,28],
"The Skyhawks":[80,42,22,43,3,0,7,24,40,100,17,3],
"The Things in the Woods":[35,38,32,62,47,0,16,46,70],
"Thunderbarge":[80,20,4,500,350,0,0,15,30],
"Thunderers":[80,20,28,28,7,0,0,4,28,145,22,17],
"Thunderers (Grudge-Rakers)":[80,20,28,28,7,0,0,4,28,90,8,6],
"Thundertusk":[100,44,30,480,340,0,20,50,60,200,380,250],
"Tiger Warrior Stalkers":[15,42,40,40,25,0,0,35,52,70,26,14],
"Tiger Warriors":[30,42,34,54,14,0,5,35,44],
"Tiranoc Chariots":[80,22,22,40,11,0,18,55,84,165,29,11],
"Toad Dragon":[60,51,36,600,400,0,25,42,60],
"Tomb Guard":[55,32,41,42,9,0,0,8,28],
"Tomb Guard (Halberds)":[55,25,47,29,20,19,0,5,28],
"Tomb Scorpion":[90,35,33,420,300,0,15,45,50],
"Tree Kin":[90,26,46,86,26,0,0,12,34],
"Treeman":[110,52,56,520,380,0,0,30,35],
"Trolls":[40,34,32,100,70,0,0,24,54],
"Tuskgor Chariots":[80,28,24,42,32,0,18,64,70],
"Tzaangors":[50,26,38,30,9,0,0,26,38],
"Tzar Guard":[90,36,50,42,12,0,0,18,30],
"Tzar Guard (Great Weapons)":[90,40,36,42,27,0,14,22,30],
"Ungor Herd":[15,22,24,27,7,0,0,15,36],
"Ungor Raiders":[15,20,18,26,6,0,0,6,36,115,13,1],
"Ungor Spearmen Herd":[15,20,22,22,5,12,0,6,36],
"Ungor Spearmen Herd (Shields)":[15,20,30,22,5,12,0,6,36],
"Ushabti":[90,23,35,79,57,0,12,18,54],
"Ushabti (Great Bows)":[90,23,35,65,47,0,0,18,54,255,122,104],
"Vargheists":[10,40,25,100,70,0,0,26,92],
"Varghulf":[40,50,42,310,205,0,0,50,80],
"War Bear Riders":[100,46,34,110,77,23,0,44,75],
"War Hydra":[60,52,32,440,300,0,0,45,46],
"War Lions of Chrace":[35,34,30,50,34,0,12,40,82],
"War Mammoth":[80,34,30,525,370,0,34,68,56],
"War Mammoth (Warshrine)":[80,34,30,525,370,0,34,68,56],
"War Wagons":[80,18,12,26,6,0,0,29,60,130,30,25],
"War Wagons (Mortars)":[80,18,12,26,6,0,0,29,60,380,206,30],
"Wardancers":[15,40,38,36,10,0,12,24,46],
"Wardancers (Asrai Spears)":[15,30,49,32,20,23,0,12,46],
"Warp Lightning Cannons":[30,16,16,18,4,0,0,2,42,430,365,260],
"Warp-Doom Magma-Cannon":[30,16,16,18,4,0,0,2,42,450,1404,960],
"Warp-Grinders":[70,20,18,96,78,0,0,8,38],
"Warpfire Throwers":[70,16,16,18,4,0,0,2,38,80,38,3],
"Warplock Jezzails":[70,16,16,26,6,0,0,2,42,275,36,30],
"Warriors of Ulric":[30,34,21,30,7,0,6,18,36],
"Waywatchers":[15,28,28,32,7,0,0,12,40,190,30,20],
"White Lions of Chrace":[90,36,28,34,25,0,0,18,33],
"Wild Riders":[40,34,25,40,13,0,0,62,90],
"Wild Riders (Shields)":[40,34,31,40,13,0,0,62,90],
"Wildwood Rangers":[40,40,36,36,26,0,10,22,38],
"Winged Lancers":[80,26,26,30,9,0,0,70,84],
"Witch Elves":[5,38,26,40,10,0,8,24,44],
"Wolf Rats":[15,28,19,16,10,0,0,30,95],
"Wolf Rats (Poison)":[15,28,19,26,2,0,0,30,95],
"Wolf-kin":[30,39,28,39,27,0,0,28,36],
"Wrathmongers":[70,60,46,80,54,0,0,44,40],
"Wu Xing War Compass":[80,30,20,160,50,0,0,20,30],
"Yhetees":[40,40,34,120,80,0,0,40,62],
"Zhangu War Drum":[80,30,20,160,50,0,0,20,30],
"Zoats":[60,30,40,100,70,26,0,28,64],
"Zombie Dragon":[90,46,50,540,405,0,0,40,90],
"Zombie Pirate Deckhand Mob":[15,17,15,29,7,0,0,10,23],
"Zombie Pirate Deckhand Mob (Polearms)":[15,14,20,27,19,13,0,3,23],
"Zombie Pirate Gunnery Mob":[15,14,6,15,2,0,0,7,23,90,14,2],
"Zombie Pirate Gunnery Mob (Bombers)":[15,14,6,15,2,0,0,7,23,55,16,0],
"Zombie Pirate Gunnery Mob (Hand Cannons)":[15,8,6,15,2,0,0,2,23,90,16,12],
"Zombie Pirate Gunnery Mob (Handgunners)":[15,8,6,15,2,0,0,2,23,145,28,20],
"Zombies":[0,5,6,18,2,0,0,3,23],
"coast/Mortars":[20,10,6,18,2,0,0,5,23,380,206,30],
"elves/Archers":[15,16,14,24,5,0,0,4,36,180,19,3],
"elves/Rangers":[30,30,24,31,8,0,8,20,40],
"elves/Spearmen":[40,20,38,25,6,15,0,4,33],
"norsca/Chaos Spawn":[10,36,28,170,50,0,0,35,42],
"tomb/Cairn Wraiths":[0,42,34,44,44,0,0,40,48],
"tomb/Crypt Ghouls":[30,40,38,50,10,0,0,16,40],
"tomb/Dire Wolves":[0,31,14,26,4,0,0,40,116],
"tomb/Fell Bats":[20,19,49,27,7,0,0,30,123],
"tomb/Hexwraiths":[0,36,34,53,53,0,0,61,94],
"tomb/Skeleton Spearmen":[20,14,30,24,6,14,0,3,28],
"tomb/Skeleton Warriors":[20,18,22,26,6,0,0,5,28],
"tomb/Spirit Host":[0,20,10,18,18,0,0,12,48],
"undead/Mortars":[20,10,6,18,2,0,0,5,23,380,206,30],
"undead/Skeleton Spearmen":[20,14,30,24,6,14,0,3,28],
"undead/Skeleton Warriors":[20,18,22,26,6,0,0,5,28],
"warriors/Chaos Spawn":[10,36,28,170,50,0,0,35,42],
};
// Starting upkeep reductions given by the lord or the faction: { lord: { unit: percent } }.
const LORD_FAVOURS={"tyrion":{"rangers":-50,"archers":-50,"spears":-50,"silverin-guard":-50,"silver-helms":-50,"silver-helms-shields":-50,"archers-light-armour":-50,"ships-company":-50},
"miao":{"tiger-warrior-stalkers":-50,"crane":-50,"celestial":-50,"nan-gau-grenadiers":-50,"ironhail":-50,"cross":-50,"jade-warrior-crossbows-shields":-50,"pbow":-50},
"ikit":{"ratling":-50,"jezzail":-50,"warp":-50},
"skarbrand":{"thirster":-20,"soul-grinder-of-khorne":-20},
"katarin":{"ice":-25,"ice-guard-swords":-25},
"boris":{"bear":-25},
"yuan":{"onyx-crowmen":-30,"celestial-lion":-30,"great-moon-bird":-30,"jade-lion":-30,"jet-lion":-30},
"bhashiva":{"iron-claw-tiger-warriors":-15,"tiger-warrior-stalkers":-15,"tiger-warriors":-15},
"skulltaker":{"blood":-15,"exalted":-15},
"dechala":{"marauder":-15,"spears":-15,"devoted-marauders-of-slaanesh-hellscourges":-15},
"masque":{"exalted":-25,"daemon":-25},
"belakor":{"pleasureseekers":-25,"exalted-daemonettes-of-slaanesh":-25,"daemonettes-of-slaanesh":-25,"bloodletters-of-khorne":-25,"exalted-bloodletters-of-khorne":-25,"changebringers":-25,"mutalith-vortex-beast":-25,"plaguebearers-of-nurgle":-25,"exalted-plaguebearers-of-nurgle":-25,"pink-horrors-of-tzeentch":-25,"exalted-pink-horrors-of-tzeentch":-25},
"skrag":{"blood-vultures":-20,"thundertusk":-20,"yhetees":-20,"gorger":-20,"cat":-20,"stone":-20,"stonehorn-harpoon-launcher":-20},
"golgfag":{"golgfags-maneaters":-20,"maneaters":-20,"maneaters-ironfists":-20,"maneaters-great-weapons":-20,"maneaters-ogre-pistols":-20},
"drazhoath":{"kdaai-destroyer":-25,"kdaai-fireborn":-25},
"kholek":{"dragon-ogre-shaggoth":-25,"dragonOgre":-25},
"wulfhart":{"archers":-50,"huntsmen":-50},
"elspeth":{"war-wagons":-15,"war-wagons-mortars":-15,"hochland-long-rifles":-15,"nuln-ironsides":-15,"land-ship":-15,"steam-tank-volley-gun":-15,"free-company-militia":-15,"cannon":-15,"helblaster":-15,"rocket":-15,"mortar":-15,"outriders":-15,"outriders-grenade-launchers":-15,"pistol":-15,"guns":-15,"tank":-15,"amethyst-helstorm-rocket-battery":-15,"amethyst-outriders":-15,"amethyst-ironsides":-15,"amethyst-land-ship":-15},
"todbringer":{"knights-of-the-white-wolf":-15,"hunting-hounds":-15,"teutogen-guard":-15,"warriors-of-ulric":-15,"wolf-kin":-15},
"thorgrim":{"hammer":-15,"longbeards-great-weapons":-15,"longbeards":-15},
"ungrim":{"giantSlayer":-25,"goblin-hewers":-25,"doomseekers":-25,"slayer-pirates":-25,"slayer":-25},
"malakai":{"goblin-hewers":-15,"thunderbarge":-15,"bolt-throwers":-15,"cannon":-15,"flame-cannons":-15,"grudge":-15,"organ":-15,"gyrobombers":-15,"gyro":-15,"gyrocopters-brimstone-guns":-15},
"mannfred":{"grave-guard-halberds":-25,"black":-25,"black-knights-lances-barding":-25,"grave":-25,"gravegw":-25},
"neferata":{"lahmian-handmaidens-death":-10,"lahmian-handmaidens-shadows":-10},
"grimgor":{"black-orcs":-15,"orc-boar-boy-big-uns":-15,"black":-15,"big":-15},
"wurrzag":{"savage-orc-boar-boy-big-uns":-15,"savage-orc-boar-boyz":-15,"savage-orc-arrer-boyz":-15,"savageBig":-15,"savage":-15},
"skarsnik":{"goblin-bolt-throwa":-20,"mangler-squigs":-20,"colossal-squig":-20,"gob":-20,"night-goblin-squig-hoppers":-20,"nasty-skulkers":-20,"squig":-20,"doom":-20,"rock":-20,"forest-goblin-spider-riders":-20,"forest-goblin-spider-rider-archers":-20,"goblin-wolf-chariots":-20,"wolf":-20,"goblin-wolf-rider-archers":-20,"arch":-20,"goblins-spears":-20,"night-goblin-archers":-20,"night-goblin-archers-fanatics":-20,"night":-20,"night-goblins":-20},
"grom":{"snotling-pump-wagons":-20,"snotling-pump-wagons-flappas":-20,"snotling-pump-wagons-spiky-rollers":-20,"goblin-wolf-chariots":-20,"orc-boar-chariots":-20},
"durthu":{"dry":-30,"kin":-30,"treeman":-30,"dragon":-30},
"drycha":{"dry":-10,"kin":-10,"treeman":-10},
"sisters":{"rider":-15,"glade-riders-hagbane-tips":-15,"hawk":-15,"sisters-of-the-thorn":-15,"deepwood-scouts":-15,"deepwood-scouts-swiftshiver-shards":-15,"glade":-15,"star":-15,"glade-guard-hagbane-tips":-15,"way":-15},
"wulfrik":{"kurgan-horsemen-dual-weapons":-15,"kurgan-horsemen-great-weapons":-15,"marauder-bearmen-great-weapons":-15,"marauder-bearmen":-15,"flayerkin":-15,"marauder-horsemasters":-15,"bers":-15,"champ":-15,"marauder-champions-great-weapons":-15,"marauder-hunters":-15,"hunt":-15,"spear":-15,"marauder-ice-wolf-chariots":-15,"marauder-horsemen":-15,"marauder-horsemen-throwing-axes":-15,"mar":-15,"marauders-great-weapons":-15},
"throgg":{"bile-trolls":-20,"river-trolls":-20,"stone-trolls":-20,"chaos-trolls":-20,"chaos-trolls-armoured":-20,"norscan-ice-trolls":-20,"troll":-20},
"alith":{"shadow-walkers":-50,"shadow":-50},
"imrik":{"princes":-25,"moon-dragon":-25,"dragon":-25,"sun-dragon":-25},
"aislinn":{"ships-company":-10,"merwyrm":-10},
"malekith":{"guard":-25,"bleak":-25,"darkshards":-25,"shard":-25,"spear":-25},
"hellebron":{"sisters-of-slaughter":-50,"exec":-50,"witch":-50},
"malus":{"cold-one-chariots":-50,"cold-one-knights":-50,"cold-one-dread-knights":-50},
"lokhir":{"cors":-50,"black-ark-corsairs-handbows":-50},
"rakarth":{"feral-manticore":-10,"harpies":-10,"kharibdyss":-10,"bloodwrack-medusa":-10,"bloodwrack-shrine":-10,"dragon":-10,"hydra":-10},
"mazda":{"guard":-30},
"tiktaqto":{"ripperdactyl-riders":-50,"coatl":-50,"terra":-50,"terradon-riders-fireleech-bolas":-50},
"oxyotl":{"red-crested-skinks":-25,"chameleon-stalkers":-25,"cham":-25,"skink":-25,"skink-cohort-javelins":-25,"skirm":-25},
"queek":{"spear":-25,"clanrat-spears-shields":-25,"clan":-25,"clanrats-shields":-25,"storm":-25,"stormvermin-swords-shields":-25},
"skrolk":{"plague":-50,"plague-monk-censer-bearers":-50,"monks":-50,"pusbags":-50,"cauldron-of-a-thousand-poxes":-50},
"throt":{"mutant-rat-ogre":-20,"wolf-rats":-20,"wolf-rats-poison":-20,"hell-pit-abomination":-20,"rats":-20,"stormfiends-doom-flayer-gauntlets":-20,"stormfiends-grinderfists":-20,"stormfiends-ratling-cannons":-20,"stormfiends-shock-gauntlets":-20,"stormfiends-warpfire-projectors":-20,"stormfiends-windlaunchers":-20},
"noctilus":{"necro":-20},
"cylostra":{"mournguls":-20,"syreen":-20}};
// Armies rewritten around each lord’s own strengths. Keys: 0 start, 1 middle, 2 end.
const LORD_ARMIES={"tyrion":{"1":{"silverin-guard":3,"lothern-sea-guard-shields":3,"archers-light-armour":5,"silver-helms-shields":4,"bolt":2,"noble":1,"mage":1},"2":{"phoenix":4,"silverin-guard":3,"sisters":4,"swordmaster":2,"princes":2,"frostheart-phoenix":1,"dragon":1,"noble":1,"mage":1}},
"teclis":{"1":{"spears":4,"lothern-sea-guard-shields":4,"sisters":3,"swordmaster":3,"bolt":2,"flamespyre-phoenix":1,"noble":1,"mage":1},"2":{"phoenix":3,"sisters":5,"swordmaster":5,"arcane-phoenix":1,"frostheart-phoenix":2,"princes":1,"noble":1,"mage":1}},
"alith":{"1":{"spears":4,"lothern-sea-guard-shields":3,"shadow":5,"shadow-walkers":3,"bolt":2,"noble":1,"mage":1},"2":{"phoenix":4,"shadow":4,"shadow-walkers":6,"princes":1,"frostheart-phoenix":1,"dragon":1,"noble":1,"mage":1}},
"eltharion":{"1":{"spire-guard-of-tor-yvresse":4,"silverin-guard":2,"archers-light-armour":4,"sentinels-of-astaril":3,"bolt":2,"silver-helms-shields":2,"noble":1,"mage":1},"2":{"silverin-guard":3,"athel-tamarha-faithbearers":3,"sentinels-of-astaril":5,"sisters":2,"knights-of-tor-gaval":1,"princes":2,"dragon":1,"noble":1,"mage":1}},
"imrik":{"1":{"spears":4,"lothern-sea-guard-shields":3,"archers-light-armour":5,"silver-helms-shields":3,"bolt":2,"noble":1,"mage":1},"2":{"phoenix":4,"sisters":4,"princes":4,"dragon":2,"moon-dragon":2,"sun-dragon":1,"noble":1,"mage":1}},
"aislinn":{"0":{"ships-company":6,"archers":7,"seaguard":4,"riders":2},"1":{"ships-company":4,"lothern-sea-guard-shields":6,"oceanids":3,"lothern-skycutters-bolt-throwers":2,"bolt":2,"noble":1,"mage":1},"2":{"phoenix":3,"lothern-sea-guard-shields":6,"oceanids":2,"sea-elemental":2,"merwyrm":1,"lothern-skycutters-bolt-throwers":2,"dragon":1,"noble":1,"mage":1}},
"alarielle":{"2":{"phoenix":4,"silverin-guard":2,"sisters":8,"treeman":1,"frostheart-phoenix":1,"dragon":1,"noble":1,"mage":1}},
"miao":{"1":{"jade":4,"jadehal":2,"jade-warrior-crossbows-shields":7,"cannon":2,"lancers":1,"zhangu-war-drum":1,"alchemist":1,"astromancer":1},"2":{"guard":5,"celestial":6,"crane":3,"rocket":2,"great-longma-riders":2,"alchemist":1}},
"zhao":{"2":{"guard":6,"celestial":3,"crane":2,"rocket":2,"sentinel":3,"great-longma-riders":2,"alchemist":1}},
"yuan":{"1":{"jade":5,"jadehal":2,"jade-warrior-crossbows-shields":4,"cannon":2,"celestial-lion":1,"jade-lion":1,"onyx-crowmen":2,"alchemist":1,"astromancer":1},"2":{"guard":6,"celestial":4,"crane":1,"rocket":2,"celestial-lion":3,"great-moon-bird":2,"alchemist":1}},
"bhashiva":{"0":{"peasants":5,"pbow":5,"tiger-warriors":6,"cannon":1,"lancers":2},"1":{"jadehal":4,"tiger-warriors":6,"tiger-warrior-stalkers":4,"cannon":2,"lancers":1,"alchemist":1,"astromancer":1},"2":{"guard":3,"iron-claw-tiger-warriors":6,"tiger-warriors":2,"tiger-warrior-stalkers":4,"rocket":1,"great-longma-riders":2,"alchemist":1}},
"nkari":{"2":{"chosen-of-slaanesh-hellscourges":3,"champions-of-slaanesh":4,"exalted":4,"pleasureseekers":3,"fiends":2,"keeper":2,"alluress":1}},
"dechala":{"1":{"devoted-marauders-of-slaanesh-hellscourges":5,"spears":4,"devotees-of-slaanesh-crossbows":3,"hell":4,"chariot":2,"alluress":1},"2":{"devoted-marauders-of-slaanesh-hellscourges":4,"chosen-of-slaanesh-hellscourges":3,"devotees-of-slaanesh-crossbows":3,"champions-of-slaanesh":2,"pleasureseekers":4,"chaos-knights-of-slaanesh-lances":2,"alluress":1}},
"masque":{"2":{"chosen-of-slaanesh-hellscourges":2,"exalted":10,"heart":2,"exalted-seeker-chariot":2,"keeper":2,"alluress":1}},
"skarbrand":{"1":{"warrior":4,"chaos-warriors-of-khorne-halberds":2,"exalted":6,"spawn":3,"hounds":2,"skull":1,"gore":1},"2":{"chosen-of-khorne":3,"exalted":4,"wrathmongers":3,"skullcrushers-of-khorne":2,"thirster":4,"soul-grinder-of-khorne":1,"skull":1,"gore":1}},
"skulltaker":{"2":{"chosen-of-khorne":4,"exalted":6,"crushers":4,"thirster":3,"skull":1,"gore":1}},
"arbaal":{"0":{"warrior":7,"marauders-of-khorne":3,"blood":3,"chaos-warriors-of-khorne-halberds":3,"hounds":3},"1":{"warrior":6,"chaos-warriors-of-khorne-halberds":3,"chaos-warriors-of-khorne-dual-weapons":2,"skullreapers":2,"chaos-knights-of-khorne":4,"skull":1,"gore":1},"2":{"chosen-of-khorne":5,"chosen-of-khorne-dual-weapons":3,"wrathmongers":3,"skullcrushers-of-khorne":5,"slaughterbrute":1,"skull":1,"gore":1}},
"ostankya":{"1":{"arm":4,"tzar":2,"strel":3,"akshina-ambushers":3,"feral-ice-bears":4,"the-things-in-the-woods":3},"2":{"tzar":5,"strel":3,"akshina-ambushers":3,"feral-ice-bears":3,"grom":1,"elem":2,"incarnate-elemental-of-beasts":2}},
"katarin":{"2":{"tzar":4,"ice-guard-swords":5,"ice":4,"strel":2,"gryphon-legion":2,"grom":1,"elem":1}},
"kostaltyn":{"1":{"arm":4,"tzar":3,"armoured-kossars-great-weapons":3,"strel":4,"wing":3,"der":2}},
"boris":{"1":{"tzar":4,"arm":3,"strel":5,"wing":5,"light-war-sleds":2}},
"kugath":{"2":{"ex":5,"chosen-of-nurgle":3,"plague-drones-of-nurgle-deaths-heads":3,"beast":2,"soul":3,"toad-dragon":1,"unclean":2}},
"tamurkhan":{"1":{"chaos-warriors-of-nurgle":4,"bile-trolls":3,"plague-ogres-great-weapons":4,"plague-ogres":3,"fimir-warriors-great-weapons":3,"plague-drones-of-nurgle":2},"2":{"chosen-of-nurgle":5,"chosen-of-nurgle-great-weapons":2,"plague-ogres-great-weapons":4,"rot-knights":4,"soul":1,"toad-dragon":2,"ghorgon":1}},
"epidemius":{"2":{"ex":8,"plague-drones-of-nurgle-deaths-heads":3,"rot-knights":3,"soul":2,"toad-dragon":1,"unclean":2}},
"glottkin":{"1":{"chaos-warriors-of-nurgle":7,"chaos-warriors-of-nurgle-great-weapons":5,"plague-ogres-great-weapons":3,"chaos-knights-of-nurgle":4},"2":{"chosen-of-nurgle":4,"putrid-blightkings":3,"putrid-blightkings-great-weapons":4,"rot-knights":4,"toad-dragon":2,"soul-grinder-of-nurgle":1,"great-unclean-one":1}},
"festus":{"1":{"chaos-warriors-of-nurgle":6,"chaos-warriors-of-nurgle-great-weapons":3,"plague-ogres-great-weapons":3,"plague-ogres":3,"chaos-knights-of-nurgle":3,"chaos-warshrine-of-nurgle":1},"2":{"chosen-of-nurgle":5,"chosen-of-nurgle-great-weapons":3,"putrid-blightkings":3,"rot-knights":4,"soul-grinder-of-nurgle":1,"toad-dragon":2,"great-unclean-one":1}},
"kairos":{"2":{"chosen-of-tzeentch-halberds":3,"ex":5,"flam":2,"exalted-flamer-of-tzeentch":2,"doom-knights-of-tzeentch":3,"soul":1,"lord":3}},
"changeling":{"2":{"chosen-of-tzeentch-halberds":4,"ex":4,"changebringers":2,"exalted-flamer-of-tzeentch":2,"doom-knights-of-tzeentch":4,"mutalith-vortex-beast":1,"soul":1,"lord":1}},
"belakor":{"1":{"war":4,"exalted-plaguebearers-of-nurgle":3,"exalted-bloodletters-of-khorne":4,"exalted-pink-horrors-of-tzeentch":3,"knight":4,"chaos-warshrine":1},"2":{"chosen":3,"chhal":2,"exalted-plaguebearers-of-nurgle":3,"exalted-bloodletters-of-khorne":3,"exalted-pink-horrors-of-tzeentch":2,"pleasureseekers":3,"hellcannon":1,"mutalith-vortex-beast":1,"dragon-ogre-shaggoth":1}},
"archaon":{"1":{"war":6,"halb":3,"gw":5,"chaos-knights-lances":5},"2":{"chosen":6,"chhal":3,"chgw":3,"chaos-knights-lances":3,"champ":1,"hellcannon":2,"dragon-ogre-shaggoth":1}},
"kholek":{"1":{"war":5,"halb":3,"chaos-trolls-armoured":3,"chaos-knights-lances":2,"dragonOgre":4,"chaos-chariots":2},"2":{"chosen":3,"chhal":3,"chgw":2,"chaos-knights-lances":1,"dragonOgre":5,"dragon-ogre-shaggoth":3,"hellcannon":2}},
"sigvald":{"0":{"marauders-of-slaanesh":8,"chaos-warriors-of-slaanesh":3,"marauders-of-slaanesh-hellscourges":4,"hellstriders-of-slaanesh":4},"1":{"chaos-warriors-of-slaanesh":6,"chaos-warriors-of-slaanesh-hellscourges":4,"halb":2,"chaos-knights-of-slaanesh":4,"hellstriders-of-slaanesh":2,"chaos-warshrine-of-slaanesh":1},"2":{"chosen-of-slaanesh":5,"chosen-of-slaanesh-hellscourges":3,"chhal":2,"champions-of-slaanesh":3,"pleasureseekers":3,"chaos-knights-of-slaanesh-lances":2,"keeper-of-secrets":1}},
"azazel":{"0":{"marauders-of-slaanesh":7,"chaos-warriors-of-slaanesh":2,"daemonettes-of-slaanesh":5,"hellstriders-of-slaanesh":5},"1":{"chaos-warriors-of-slaanesh":4,"chaos-warriors-of-slaanesh-hellscourges":3,"exalted-daemonettes-of-slaanesh":4,"chaos-knights-of-slaanesh":4,"hellstriders-of-slaanesh":3,"chaos-warshrine-of-slaanesh":1},"2":{"chosen-of-slaanesh":3,"chosen-of-slaanesh-hellscourges":3,"champions-of-slaanesh":3,"exalted-daemonettes-of-slaanesh":3,"pleasureseekers":4,"chaos-knights-of-slaanesh-lances":2,"keeper-of-secrets":1}},
"valkia":{"0":{"marauders-of-khorne":7,"marauders-of-khorne-dual-weapons":4,"chaos-warriors-of-khorne":4,"marauder-horsemen-of-khorne-throwing-axes":4},"1":{"chaos-warriors-of-khorne":5,"chaos-warriors-of-khorne-halberds":2,"chaos-warriors-of-khorne-dual-weapons":3,"skullreapers":3,"chaos-knights-of-khorne":4,"skullcannon":1,"chaos-warshrine-of-khorne":1},"2":{"chosen-of-khorne":4,"chosen-of-khorne-dual-weapons":3,"wrathmongers":3,"skullcrushers-of-khorne":5,"skullcannon":1,"slaughterbrute":1,"bloodthirster":2}},
"vilitch":{"0":{"marauders-of-tzeentch":8,"marauders-of-tzeentch-spears":4,"chaos-warriors-of-tzeentch":3,"marauder-horsemen-of-tzeentch":4},"1":{"chaos-warriors-of-tzeentch":5,"chaos-warriors-of-tzeentch-halberds":3,"exalted-pink-horrors-of-tzeentch":2,"tzaangors":3,"flamers-of-tzeentch":2,"chaos-knights-of-tzeentch":3,"chaos-warshrine-of-tzeentch":1},"2":{"chosen-of-tzeentch":4,"chosen-of-tzeentch-halberds":4,"exalted-pink-horrors-of-tzeentch":3,"changebringers":2,"doom-knights-of-tzeentch":4,"mutalith-vortex-beast":1,"lord-of-change":1}},
"greasus":{"2":{"maneaters-ironfists":3,"iron":6,"lead":3,"maneaters-ogre-pistols":1,"crushers-great-weapons":3,"stone":2,"blast":1}},
"skrag":{"1":{"bull":3,"iron":4,"lead":3,"gorger":4,"yhetees":3,"scrap":2},"2":{"maneaters-ironfists":2,"iron":3,"lead":3,"gorger":3,"yhetees":3,"stone":2,"thundertusk":2,"blast":1}},
"golgfag":{"0":{"gnob":4,"bull":6,"dual":4,"trap":4,"scrap":1},"1":{"bull":3,"maneaters-ironfists":4,"maneaters":4,"maneaters-great-weapons":3,"lead":3,"scrap":2},"2":{"maneaters-ironfists":4,"golgfags-maneaters":3,"maneaters-great-weapons":3,"maneaters-ogre-pistols":5,"stone":1,"blast":3}},
"astragoth":{"1":{"war":7,"blun":5,"hobgoblin-wolf-raiders-spears":3,"magma":2,"iron-daemon":1,"deathshrieker-rocket-launcher":1},"2":{"guard":4,"infernal-ironsworn":2,"fire":3,"blun":2,"bull":4,"dread":2,"deathshrieker-rocket-launcher":1,"bale-taurus":1}},
"drazhoath":{"2":{"guard":3,"infernal-ironsworn":2,"fire":5,"kdaai-fireborn":4,"kdaai-destroyer":1,"dread":2,"deathshrieker-rocket-launcher":1,"bale-taurus":1}},
"zhatan":{"1":{"war":5,"blun":5,"hb":3,"skullcracker":1,"iron-daemon":2,"deathshrieker-rocket-launcher":2,"magma":1},"2":{"guard":5,"infernal-ironsworn":2,"fire":4,"bull":2,"skullcracker":1,"iron-daemon":2,"deathshrieker-rocket-launcher":2,"dread":1}},
"franz":{"2":{"halberds":4,"greatswords":3,"guns":4,"demi":3,"rocket":2,"tank":1,"life":1,"priest":1}},
"volkmar":{"2":{"halberds":4,"flagellants":5,"guns":3,"demi":2,"rocket":2,"luminark-of-hysh":1,"life":1,"captain":1}},
"wulfhart":{"0":{"spears":5,"swords":3,"archers":8,"pistol":1,"mortar":1,"captain":1},"1":{"halberds":5,"huntsmen":6,"guns":1,"war-wagons":2,"reik":1,"cannon":2,"captain":1,"life":1}},
"elspeth":{"1":{"halberds":5,"nuln-ironsides":5,"hochland-long-rifles":1,"outriders-grenade-launchers":3,"cannon":3,"priest":1,"life":1},"2":{"halberds":4,"amethyst-ironsides":5,"hochland-long-rifles":1,"amethyst-outriders":3,"land-ship":1,"steam-tank-volley-gun":1,"amethyst-helstorm-rocket-battery":1,"helblaster":1,"priest":1,"life":1}},
"todbringer":{"0":{"spears":4,"warriors-of-ulric":6,"cross":5,"knights":2,"mortar":1,"captain":1},"1":{"halberds":4,"greatswords":3,"wolf-kin":3,"guns":3,"knights-of-the-white-wolf":2,"cannon":2,"captain":1,"life":1},"2":{"halberds":3,"teutogen-guard":6,"guns":2,"knights-of-the-white-wolf":2,"demi":2,"rocket":2,"captain":1,"life":1}},
"thorgrim":{"2":{"iron":5,"hammer":4,"thunder":4,"organ":2,"cannon":1,"thane":1,"rune":1,"eng":1}},
"ungrim":{"1":{"longbeards":4,"slayer":7,"slayer-pirates":3,"goblin-hewers":2,"grudge":1,"thane":1,"rune":1},"2":{"iron":4,"giantSlayer":5,"doomseekers":2,"slayer-pirates":3,"goblin-hewers":2,"organ":1,"thane":1,"rune":1}},
"malakai":{"1":{"longbeards":5,"thunderers-grudge-rakers":4,"gyrocopters-brimstone-guns":2,"gyro":2,"cannon":3,"grudge":1,"eng":1,"rune":1},"2":{"iron":5,"thunderers-grudge-rakers":3,"troll":1,"gyrobombers":2,"thunderbarge":1,"organ":2,"flame-cannons":2,"cannon":1,"rune":1,"eng":1}},
"vlad":{"1":{"grave":5,"gravegw":2,"sylvanian-handgunners":4,"vargh":2,"black":2,"corpse-cart-unholy-lodestone":1,"necro":1,"wight":1,"isabella":1}},
"mannfred":{"2":{"grave":3,"grave-guard-halberds":3,"gravegw":3,"black-knights-lances-barding":3,"blood":2,"terror":1,"mortis-engine":1,"necro":2,"wight":1}},
"kemmler":{"1":{"grave":5,"grave-guard-halberds":3,"cairn-wraiths":4,"black-knights-lances-barding":2,"corpse-cart-unholy-lodestone":2,"necro":2,"wight":1},"2":{"grave":4,"grave-guard-halberds":3,"gravegw":3,"cairn-wraiths":3,"hexwraiths":2,"mortis-engine":1,"necro":2,"wight":1}},
"ghorst":{"1":{"zombie":10,"ghoul":3,"corpse-cart-unholy-lodestone":2,"horror":2,"necro":2},"2":{"zombie":7,"ghoul":3,"horror":4,"terror":1,"mortis-engine":2,"necro":2}},
"neferata":{"1":{"grave":4,"grave-guard-halberds":2,"lahmian-handmaidens-shadows":4,"lahmian-handmaidens-death":2,"black-knights-lances-barding":3,"vargh":1,"necro":2,"wight":1},"2":{"grave":3,"grave-guard-halberds":3,"lahmian-handmaidens-shadows":4,"lahmian-handmaidens-death":2,"blood":3,"terror":1,"necro":2,"wight":1}},
"grimgor":{"1":{"black-orcs":5,"big":4,"orc-arrer-boyz":3,"orc-boar-boy-big-uns":3,"troll":2,"rock":2},"2":{"black-orcs":5,"black":5,"orc-boar-boy-big-uns":3,"arachnarok-spider-flinger":1,"rogue-idol":1,"troll":2,"doom":2}},
"wurrzag":{"1":{"savage":4,"savageBig":5,"savage-orc-arrer-boyz":3,"savage-orc-boar-boy-big-uns":3,"troll":2,"rock":2},"2":{"black-orcs":3,"savageBig":6,"savage-orc-arrer-boyz":2,"savage-orc-boar-boy-big-uns":4,"spider":1,"rogue-idol":1,"doom":2}},
"skarsnik":{"1":{"gob":4,"night":4,"night-goblin-archers-fanatics":4,"night-goblin-squig-hoppers":2,"mangler-squigs":2,"nasty-skulkers":1,"rock":2},"2":{"gob":3,"night":5,"night-goblin-archers-fanatics":3,"night-goblin-squig-hoppers":2,"colossal-squig":2,"arachnarok-spider-flinger":1,"doom":3}},
"grom":{"1":{"night":4,"big":3,"snotling-pump-wagons-spiky-rollers":3,"snotling-pump-wagons-flappas":2,"orc-boar-chariots":3,"stone-trolls":2,"rock":2},"2":{"black-orcs":4,"night":3,"snotling-pump-wagons-spiky-rollers":3,"orc-boar-chariots":3,"stone-trolls":2,"arachnarok-spider-flinger":2,"doom":2}},
"gorbad":{"1":{"black-orcs":3,"big":4,"orc-boar-boy-big-uns":4,"troll":3,"orc-arrer-boyz":3,"rock":2},"2":{"black-orcs":6,"black":3,"orc-boar-boy-big-uns":4,"arachnarok-spider-flinger":1,"rogue-idol":1,"colossal-squig":1,"doom":3}},
"azhag":{"2":{"black-orcs":6,"big":4,"stone-trolls":3,"orc-boar-boy-big-uns":2,"spider":1,"rogue-idol":1,"doom":2}},
"louen":{"1":{"men-at-arms-shields":3,"pil":2,"bow":4,"realm":8,"treb":2},"2":{"guard":4,"grail":6,"royal-pegasus-knights":2,"hippo":3,"pil":2,"treb":2}},
"alberic":{"1":{"men-at-arms-shields":3,"men-at-arms-polearms":2,"peasant-bowmen-pox-arrows":3,"realm":9,"treb":2}},
"repanse":{"1":{"men-at-arms-shields":4,"men-at-arms-polearms":2,"foot-squires":2,"peasant-bowmen-pox-arrows":4,"grail-reliquae":1,"quest":4,"treb":2}},
"khazrak":{"2":{"best":4,"gor":3,"mino":4,"razorgor-chariots":3,"chimera":1,"jabberslythe":1,"cygor":2,"ghorgon":1}},
"malagor":{"2":{"best":4,"gor":2,"mino":5,"razorgor-chariots":2,"chimera":1,"jabberslythe":1,"cygor":3,"ghorgon":1}},
"taurox":{"1":{"gor":3,"best":3,"mino":5,"minotaurs-shields":4,"razorgor-chariots":2,"razor":2},"2":{"best":4,"mino":6,"minotaurs-shields":4,"cygor":2,"ghorgon":2,"jabberslythe":1}},
"orion":{"2":{"eternal-guard-shields":2,"wildwood-rangers":2,"way":5,"wild-riders-shields":4,"great-stag-knights":3,"treeman":1,"dragon":2}},
"drycha":{"0":{"dry":19},"1":{"dry":7,"kin":7,"great-hawks":2,"feral-bears":3},"2":{"dry":4,"kin":7,"treeman":5,"zoats":2,"dragon":1}},
"sisters":{"2":{"eternal-guard-shields":3,"wildwood-rangers":2,"way":7,"hawk":3,"sisters-of-the-thorn":1,"treeman":1,"dragon":2}},
"wulfrik":{"1":{"champ":3,"marauder-champions-great-weapons":3,"bers":3,"hunt":3,"marauder-ice-wolf-chariots":3,"marauder-horsemasters":2,"norscan-ice-trolls":2},"2":{"champ":4,"marauder-champions-great-weapons":4,"marauder-ice-wolf-chariots":3,"marauder-horsemasters":2,"mam":3,"chaos-frost-dragon":1,"hunt":2}},
"throgg":{"1":{"mar":4,"norscan-ice-trolls":6,"chaos-trolls-armoured":3,"stone-trolls":2,"hunt":2,"skin":2},"2":{"chaos-trolls-armoured":5,"norscan-ice-trolls":5,"stone-trolls":2,"mam":3,"chaos-frost-dragon":1,"cursd-ettin":1,"hunt":2}},
"sayl":{"1":{"mar":4,"chaos-warriors-halberds":3,"kurgan-horsemen-great-weapons":4,"kurgan-horsemen-dual-weapons":3,"hunt":3,"norscan-ice-trolls":2},"2":{"champ":4,"fimir":3,"kurgan-horsemen-great-weapons":4,"kurgan-horsemen-dual-weapons":3,"mam":2,"chimera":1,"cursd-ettin":2}},
"malekith":{"2":{"guard":5,"shard":3,"shades-greatswords":4,"exec":2,"bolt":2,"hydra":1,"dragon":1,"cold-one-dread-knights":1}},
"morathi":{"2":{"guard":4,"shard":3,"shades-greatswords":3,"exalted-daemonettes-of-slaanesh":3,"bloodwrack-shrine":1,"bolt":2,"hydra":2,"dragon":1}},
"hellebron":{"2":{"guard":3,"exec":5,"sisters-of-slaughter":4,"shades-greatswords":4,"bloodwrack-shrine":1,"hydra":2}},
"malus":{"1":{"spear":4,"guard":2,"shard":5,"cold-one-knights":6,"bolt":2},"2":{"guard":4,"exec":2,"shades-greatswords":3,"cold-one-dread-knights":5,"cold-one-chariots":1,"bolt":2,"hydra":1,"dragon":1}},
"rakarth":{"1":{"spear":5,"shard":5,"shade":3,"bolt":2,"feral-manticore":2,"harpies":1,"bloodwrack-medusa":1},"2":{"guard":4,"shades-greatswords":6,"hydra":3,"kharibdyss":3,"bloodwrack-shrine":1,"dragon":2}},
"kroq":{"2":{"guard":4,"saurus":3,"horned-ones":3,"carno":3,"ancient-stegadon":2,"ancient-stegadon-engine-of-the-gods":1,"basti":1,"scar":2}},
"mazda":{"2":{"guard":6,"sacred-kroxigor":2,"steg":2,"ancient-stegadon":2,"ancient-stegadon-engine-of-the-gods":1,"dread-saurian":1,"carno":2,"basti":1,"scar":2}},
"tehenhauin":{"1":{"skink":4,"red-crested-skinks":4,"skirm":3,"salamander-hunting-pack":2,"krox":2,"bastiladon-ark-of-sotek":1,"basti":1,"scar":2},"2":{"guard":2,"red-crested-skinks":3,"cham":4,"salamander-hunting-pack":2,"ripperdactyl-riders":2,"ancient-stegadon":2,"ancient-stegadon-engine-of-the-gods":1,"basti":1,"scar":2}},
"nakai":{"2":{"guard":2,"sacred-kroxigor":5,"krox":4,"ancient-stegadon":2,"ancient-stegadon-engine-of-the-gods":1,"dread-saurian":1,"carno":1,"bastiladon-revivification-crystal":1,"scar":2}},
"tiktaqto":{"1":{"saurus":3,"spears":4,"cham":2,"terra":3,"terradon-riders-fireleech-bolas":2,"ripperdactyl-riders":2,"basti":1,"scar":2},"2":{"guard":4,"sacred-kroxigor":1,"ripperdactyl-riders":4,"terradon-riders-fireleech-bolas":4,"coatl":2,"ancient-stegadon-engine-of-the-gods":1,"basti":1,"scar":2}},
"oxyotl":{"1":{"spears":3,"red-crested-skinks":2,"cham":5,"chameleon-stalkers":3,"krox":2,"salamander-hunting-pack":1,"basti":1,"scar":2},"2":{"guard":3,"cham":5,"chameleon-stalkers":3,"sacred-kroxigor":2,"coatl":1,"ancient-stegadon":1,"ancient-stegadon-engine-of-the-gods":1,"basti":1,"scar":2}},
"gorrok":{"2":{"guard":6,"saurus":3,"sacred-kroxigor":2,"steg":2,"ancient-stegadon-engine-of-the-gods":1,"dread-saurian":1,"carno":1,"basti":1,"scar":1,"kroak":1}},
"ikit":{"2":{"storm":3,"ratling":4,"jezzail":3,"stormfiends-ratling-cannons":2,"plague":2,"cannon":1,"poisoned-wind-mortars":1,"doom":1,"engi":1,"priest":1}},
"queek":{"2":{"storm":6,"stormvermin-swords-shields":4,"ratling":3,"jezzail":1,"plague":1,"cannon":1,"hell-pit-abomination":1,"engi":1,"priest":1}},
"skrolk":{"1":{"clanrats-shields":5,"monks":9,"plague":3,"engi":1,"priest":1},"2":{"stormvermin-swords-shields":3,"monks":5,"plague-monk-censer-bearers":4,"cauldron-of-a-thousand-poxes":1,"plague":3,"hell-pit-abomination":1,"engi":1,"priest":1}},
"snikch":{"0":{"clan":5,"spear":2,"sling":7,"night-runners-slings":5},"1":{"clanrats-shields":3,"eshin-triads":3,"death-runners":3,"gutter-runners-poison":4,"gutter-runner-slingers-poison":4,"engi":1,"priest":1},"2":{"stormvermin-swords-shields":3,"eshin-triads":4,"death-runners":5,"gutter-runners-poison":2,"gutter-runner-slingers-poison":3,"engi":1,"priest":1}},
"throt":{"1":{"clanrats-shields":5,"rats":6,"wolf-rats":4,"plague":1,"cannon":1,"engi":1,"priest":1},"2":{"stormvermin-swords-shields":4,"rats":4,"hell-pit-abomination":3,"mutant-rat-ogre":1,"stormfiends-shock-gauntlets":2,"stormfiends-ratling-cannons":2,"plague":1,"engi":1,"priest":1}},
"thanquol":{"2":{"storm":4,"ratling":2,"warp":2,"stormfiends-ratling-cannons":2,"stormfiends-shock-gauntlets":2,"jezzail":1,"plague":1,"poisoned-wind-mortars":1,"hell-pit-abomination":1,"doom":1,"engi":1,"priest":1}},
"tretch":{"2":{"storm":7,"stormvermin-swords-shields":2,"ratling":3,"jezzail":1,"plague":2,"cannon":1,"hell-pit-abomination":1,"engi":1,"priest":1}},
"settra":{"2":{"halb":5,"guard":2,"great":3,"necropolis-knights-halberds":2,"khemrian-warsphinx":2,"hierotitan":1,"casket":1,"necro":1,"skeleton-archer-chariots":2}},
"khalida":{"2":{"halb":4,"guard":2,"great":4,"bow":4,"necropolis-knights-halberds":1,"hierotitan":1,"bone-giant":1,"casket":1,"necro":1}},
"khatep":{"2":{"halb":4,"guard":2,"great":5,"ush":2,"necropolis-knights-halberds":2,"hierotitan":1,"casket":2,"necro":1}},
"arkhan":{"1":{"guard":5,"halb":3,"cairn-wraiths":3,"crypt-horrors":2,"hexwraiths":2,"great":3,"screaming-skull-catapults":1},"2":{"halb":4,"guard":2,"great":3,"morghast-archai":3,"hexwraiths":2,"cairn-wraiths":2,"hierotitan":1,"casket":1,"necro":1}},
"harkon":{"1":{"pole":4,"hand":5,"deck-gunners":3,"animated-hulks":1,"mort":1,"carr":2,"mournguls":3},"2":{"depth-guard-polearms":4,"depth":2,"hand":3,"deck-gunners":3,"necro":3,"carr":1,"rotting-prometheans-gunnery-mob":2,"lev":1}},
"noctilus":{"2":{"depth-guard-polearms":3,"depth":2,"hand":2,"deck-gunners":2,"necro":6,"carr":1,"rotting-prometheans-gunnery-mob":2,"lev":1}},
"aranessa":{"1":{"free":4,"sartosa-militia":3,"hand":4,"deck-gunners":2,"maneaters":2,"mort":1,"carr":2,"mournguls":1},"2":{"depth-guard-polearms":3,"free":3,"hand":4,"maneaters-ogre-pistols":3,"necro":2,"carr":1,"rotting-prometheans-gunnery-mob":2,"lev":1}},
"cylostra":{"1":{"pole":5,"hand":4,"syreen":3,"mournguls":4,"mort":1,"carr":2},"2":{"depth-guard-polearms":4,"hand":3,"syreen":3,"mournguls":4,"necro":2,"carr":1,"death-shriek-terrorgheist":1,"lev":1}},
"nagash":{"1":{"grave":5,"tomb-guard-halberds":3,"zombie-pirate-gunnery-mob-handgunners":5,"ush":3,"black-knights-lances-barding":2,"corpse-cart-unholy-lodestone":1},"2":{"tomb-guard-halberds":3,"depth-guard-polearms":2,"morghast-archai":4,"mor":2,"ushabti-great-bows":3,"blood":2,"casket-of-souls":1,"titan":2}},
"daemon-prince":{"2":{"exalted-plaguebearers-of-nurgle":3,"exalt":3,"exalted-pink-horrors-of-tzeentch":3,"pleasureseekers":3,"exalted-flamer-of-tzeentch":2,"skullcrushers-of-khorne":2,"great-unclean-one":1,"thirst":1,"keeper-of-secrets":1}}};
const LORD_RED={"tyrion":["Combined Elites",["silverin-guard","archers-light-armour","spears","archers"]],
"teclis":["Militia Master",["spears","archers","lothern-sea-guard-shields"]],
"alarielle":["Bow Master",["sisters","archers","seaguard","bolt"]],
"alith":["Bow Master",["shadow","shadow-walkers","archers","lothern-sea-guard-shields"]],
"eltharion":["Militia Master",["silverin-guard","archers-light-armour","spears","archers"]],
"imrik":["Militia Master",["spears","archers-light-armour","archers","lothern-sea-guard-shields"]],
"aislinn":["Bow Master",["lothern-sea-guard-shields","lothern-skycutters-bolt-throwers","archers","bolt"]],
"miao":["Sure Aim",["jade-warrior-crossbows-shields","celestial","pbow"]],
"zhao":["Unyielding",["jade","guard","jadehal","peasants"]],
"yuan":["Unyielding",["jade","guard","peasants","jadehal"]],
"bhashiva":["Unyielding",["tiger-warriors","tiger-warrior-stalkers","iron-claw-tiger-warriors","jadehal"]],
"gorrok":["Proud Warrior",["saurus","spears"]],
"mazda":["Proud Warrior",["saurus","spears"]],
"kroq":["Proud Warrior",["saurus","spears"]],
"tehenhauin":["Skirmisher",["skink","red-crested-skinks","skirm","salamander-hunting-pack"]],
"nakai":["Sacred Guardian",["krox","sacred-kroxigor","guard"]],
"tiktaqto":["Swift Rider",["terradon-riders-fireleech-bolas","ripperdactyl-riders","terra","coatl"]],
"oxyotl":["Skirmisher",["cham","chameleon-stalkers","skink","red-crested-skinks"]],
"queek":["Respected & Feared",["storm","stormvermin-swords-shields"]],
"skrolk":["Respected & Feared",["monks","plague-monk-censer-bearers","stormvermin-swords-shields","cauldron-of-a-thousand-poxes"]],
"snikch":["Infiltrator",["gutter-runner-slingers-poison","gutter-runners-poison","sling","night-runners-slings"]],
"throt":["Moulder Knowledge",["rats","wolf-rats","hell-pit-abomination","stormfiends-shock-gauntlets"]],
"tretch":["Respected & Feared",["storm","stormvermin-swords-shields"]],
"thanquol":["Blastmaster",["ratling","warp","jezzail","stormfiends-ratling-cannons"]],
"vlad":["The Unliving Host",["grave","gravegw","zombie","spear"]],
"mannfred":["The Unliving Host",["grave","gravegw","spear","zombie"]],
"kemmler":["The Unliving Host",["grave","grave-guard-halberds","skel","gravegw"]],
"isabella":["Creatures of the Night",["vargh","horror","terror"]],
"ghorst":["The Unliving Host",["zombie","ghoul","skel"]],
"neferata":["The Unliving Host",["lahmian-handmaidens-shadows","grave","grave-guard-halberds","lahmian-handmaidens-death"]],
"skarbrand":["Skulltakers",["exalted","blood"]],
"skulltaker":["Skulltakers",["exalted","crushers","blood"]],
"arbaal":["Bloodsoaked Champions",["warrior","chosen-of-khorne","skullcrushers-of-khorne","chaos-warriors-of-khorne-halberds"]],
"katarin":["Firing Drills",["strel","arm","kos","ksp"]],
"kostaltyn":["Firing Drills",["arm","strel","kos","armoured-kossars-great-weapons"]],
"boris":["Firing Drills",["strel","arm","kos","ksp"]],
"ostankya":["Firing Drills",["strel","akshina-ambushers","arm","kos"]],
"kugath":["Armour of Malady",["ex","plague","nurg","chosen-of-nurgle"]],
"tamurkhan":["Armour of Malady",["chosen-of-nurgle","chaos-warriors-of-nurgle","nurg","plague"]],
"epidemius":["Armour of Malady",["ex","plague","nurg","for"]],
"kairos":["Accursed Horrors",["pink","ex","blue"]],
"changeling":["Accursed Horrors",["pink","blue","ex"]],
"archaon":["Chaos Vanguard",["chosen","war","mar","gw"]],
"kholek":["Chaos Vanguard",["war","great","mar","halb"]],
"sigvald":["Chaos Vanguard",["chaos-warriors-of-slaanesh","chosen-of-slaanesh","chaos-warriors-of-slaanesh-hellscourges","marauders-of-slaanesh"]],
"azazel":["Chaos Vanguard",["chaos-warriors-of-slaanesh","marauders-of-slaanesh","chaos-warriors-of-slaanesh-hellscourges","chosen-of-slaanesh-hellscourges"]],
"festus":["Chaos Vanguard",["mar","chaos-warriors-of-nurgle","chosen-of-nurgle","chaos-warriors-of-nurgle-great-weapons"]],
"valkia":["Chaos Vanguard",["chaos-warriors-of-khorne","chosen-of-khorne","marauders-of-khorne","chosen-of-khorne-dual-weapons"]],
"vilitch":["Chaos Vanguard",["chaos-warriors-of-tzeentch","chosen-of-tzeentch-halberds","chosen-of-tzeentch","marauders-of-tzeentch"]],
"greasus":["Best Eaterz",["iron","maneaters-ironfists","maneaters-ogre-pistols"]],
"skrag":["Beasts of the Mountains",["gorger","yhetees","stone","thundertusk"]],
"golgfag":["Best Eaterz",["maneaters-ironfists","maneaters-great-weapons","maneaters-ogre-pistols","maneaters"]],
"astragoth":["Firing Drills",["blun","fire","hb"]],
"drazhoath":["Firing Drills",["blun","hb","fire"]],
"zhatan":["Firing Drills",["hb","blun","fire"]],
"louen":["Glorfinial's Progeny",["realm","grail","guard","err"]],
"alberic":["Glorfinial's Progeny",["realm","grail","guard","quest"]],
"fay":["Glorfinial's Progeny",["guard","grail","realm","quest"]],
"repanse":["Glorfinial's Progeny",["quest","guard","grail","yeo"]],
"khazrak":["Fury of the Herd",["gor","best","ungor"]],
"malagor":["Fury of the Herd",["gor","best","ungor"]],
"morghur":["Fury of the Herd",["gor","best","ungor"]],
"taurox":["Hoofed Heavyweights",["mino","minotaurs-shields"]],
"orion":["Striking Branches",["wild","wild-riders-shields","great-stag-knights","rider"]],
"durthu":["Ancient Bark",["kin","treeman"]],
"sisters":["Bolts of the Forest",["way","glade","star"]],
"wulfrik":["Fearsome Warriors",["marauder-champions-great-weapons","champ","bers","mar"]],
"throgg":["Frostbitten",["norscan-ice-trolls","chaos-trolls-armoured","stone-trolls","troll"]],
"sayl":["Fearsome Warriors",["mar","champ","spear"]],
"settra":["Sun-Scorched Bones",["spear","guard","halb","skel"]],
"khalida":["Arrows of Asaph",["bow","bone-giant","casket"]],
"khatep":["Revered Stonemasonry",["great","ush","hierotitan"]],
"arkhan":["Sun-Scorched Bones",["guard","halb","skel","spear"]],
"harkon":["Reanimated Marksman",["hand","deck-gunners","gun","rotting-prometheans-gunnery-mob"]],
"noctilus":["Rotten Death",["necro","rotting-prometheans-gunnery-mob","lev"]],
"aranessa":["Reanimated Marksman",["hand","gun","rotting-prometheans-gunnery-mob","deck-gunners"]],
"cylostra":["Reanimated Marksman",["hand","gun"]],
"nagash":["Carriers of Souls",["tomb-guard-halberds","grave","zom","spear"]]};
const UNIT_PLACES={};
{
 const roles={F:'front',S:'shock',A:'archer',G:'gun',R:'artillery',M:'mobile',X:'monster'},tip=t=>t[0]==='#'?UNIT_WHY[+t.slice(1)]:t,list=t=>t?t.split(' '):[];
 for(const [key,[tags,why,packs,only]] of Object.entries(UNIT_FIX)){
  const [race,id]=key.split('/'),u=DB[race].units.find(x=>x.id===id);
  u.tags=tags.split(' ');u.packs=list(packs);u.dlc=u.packs.length>0;
  if(why)u.why=tip(why);
  if(only)u.only=only.split(' ');
 }
 for(const [race,text] of Object.entries(UNIT_ROWS))for(const row of text.split('\n')){
  const [id,name,en,role,tier,grade,tags,why,packs,only,where]=row.split('|'),u=U(id,name,en,roles[role],+tier,grade,tags,tip(why),packs!=='');
  u.packs=list(packs);if(only)u.only=only.split(' ');
  DB[race].units.push(u);
  (UNIT_PLACES[race]??={})[id]=where.split(' / ');
 }
 // Red skill line: the one that touches the most regiments of the lord’s own armies.
 for(const [id,[skill,units]] of Object.entries(LORD_RED)){const red=INDIVIDUAL_PLANS[id][5];red[1]=skill;red[2]=units}
 for(const [id,plans] of Object.entries(LORD_ARMIES)){
  const l=LORDS.find(x=>x.id===id);
  for(const [i,plan] of Object.entries(plans))l.builds[i]=plan;
 }
}
const unitStats=(l,u)=>UNIT_STATS[l.race+'/'+u.en]||UNIT_STATS[u.en];

