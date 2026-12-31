/* Campaign index: individual campaign pages checked 2026-12-22.
   Base plans are editorial race-level examples, not tested optimal builds. */
const verifiedSlugs=["tzarina-katarin","miao-ying","zhao-ming","skarbrand","kugath-plaguefather","kairos-fateweaver","nkari","daemon-prince","kostaltyn","boris-ursus","mother-ostankya","yuan-bo","bhashiva","skulltaker","arbaal-the-undefeated","tamurkhan","epidemius","glottkin","the-changeling","dechala","the-masque","belakor","greasus-goldtooth","skrag-the-slaughterer","golgfag-maneater","astragoth-ironhand","drazhoath-the-ashen","zhatan-the-black","archaon-the-everchosen","kholek-suneater","sigvald-the-magnificent","azazel","festus-the-leechlord","valkia-the-bloody","vilitch-the-curseling","karl-franz","balthasar-gelt","volkmar-the-grim","markus-wulfhart","elspeth-von-draken","boris-todbringer","thorgrim-grudgebearer","ungrim-ironfist","belegar-ironhammer","grombrindal","thorek-ironbrow","malakai-makaisson","mannfred-von-carstein","heinrich-kemmler","vlad-von-carstein","isabella-von-carstein","helman-ghorst","neferata","grimgor-ironhide","azhag-the-slaughterer","wurrzag","skarsnik","grom-the-paunch","gorbad-ironclaw","louen-leoncoeur","alberic-de-bordeleaux","fay-enchantress","repanse-de-lyonesse","khazrak-the-one-eye","malagor-the-dark-omen","morghur-the-shadowgave","taurox","orion","durthu","drycha","sisters-of-twilight","wulfrik-the-wanderer","throgg","sayl-the-faithless","tyrion","teclis","alarielle-the-radiant","alith-anar","eltharion","imrik","aislinn","malekith","morathi","crone-hellebron","malus-darkblade","lokhir-fellheart","rakarth","lord-mazdamundi","kroq-gar","tehenhauin","nakai-the-wanderer","gor-rok","tiktaqto","oxyotl","queek-headtaker","lord-skrolk","ikit-claw","deathmaster-snikch","throt-the-unclean","tretch-craventail","thanquol","settra-the-imperishable","high-queen-khalida","grand-hierophant-khatep","arkhan-the-black","luthor-harkon","count-noctilus","aranessa-saltspite","cylostra-direfin","nagash"];
const campaignRows=`
katarin|Tsarine Katarina|kislev|La Cour de Givre|2|5|Magie de glace et troupes hybrides : ralentis pour prolonger les tirs.
miao|Miao Ying, le Dragon de Tempête|cathay|Provinces du Nord|1|4|Grand Bastion et défense par le tir.
zhao|Zhao Ming, le Dragon de Fer|cathay|Provinces de l’Ouest|1|4|Commerce et alchimie ; combine sa mêlée de dragon avec le soutien des tireurs.
skarbrand|Skarbrand l’Exilé|khorne|Exilés de Khorne|3|5|Enchaîne les batailles.
kugath|Ku’gath, Père des Épidémies|nurgle|Véroleurs de Nurgle|3|4|Pestes et attrition ; regroupe les troupes pour exploiter son soutien.
kairos|Kairos le Tisseur de Destins|tzeentch|Oracles de Tzeentch|3|5|Contrôle magique et manipulation ; garde tes barrières en vie entre les engagements.
nkari|N’Kari|slaanesh|Séducteurs de Slaanesh|3|5|Charges latérales et mobilité.
daemon-prince|Prince Démon|daemons|Légion du Chaos|3|4|Personnalise le seigneur et choisis les bénédictions en fonction de ton rôle d’armée.
kostaltyn|Kostaltyn|kislev|La Grande Orthodoxie|2|4|Le soutien religieux favorise une ligne qui dure ; privilégie les Patriarches.
boris|Boris Ursus|kislev|Revivalistes d’Ursun|3|4|Le seigneur de mêlée accompagne les ours ; prépare une réponse aux grandes cibles.
ostankya|Mère Ostankya|kislev|Filles de la Forêt|3|5|Sorcellerie, malédictions et bêtes de la forêt : une Kislev à part.
yuan|Yuan Bo, le Dragon de Jade|cathay|La Cour de Jade|2|5|Affaires d’État et dragon polyvalent ; exploite les bonus qui servent la composition choisie.
bhashiva|Bhashiva le Tigre Blanc|cathay|Griffes du Tigre Blanc|3|4|Guerriers tigres et serments : une armée mobile qui grandit avec ses reliques.
skulltaker|Preneur de Crânes|khorne|Vagabonds rouges|2|5|Chasse les seigneurs ennemis pour renforcer la cape de crânes ; concentre la mêlée sur les cibles de grande valeur.
arbaal|Arbaal l’Invincible|khorne|Prétendants de Khorne|2|5|Défis lointains : choisis les batailles que ton armée peut enchaîner.
tamurkhan|Tamurkhan le Seigneur des Vers|nurgle|L’Ost des Vers|2|5|Rallie les chefs et leurs troupes ; appuie la ligne avec les grosses cibles.
epidemius|Epidemius|nurgle|Intendants de la Pestilence|3|4|Propage les pestes et concentre tes combats sur les ennemis affaiblis.
glottkin|Les Glottkin|warriors|Ost des Triplés|3|5|Garde une ligne mortelle solide et utilise les démons disponibles dans tes jardins.
changeling|Le Changelin|tzeentch|Les Trompeurs|2|5|Cultes et complots remplacent une expansion ordinaire ; choisis tes batailles.
dechala|Dechala la Répudiée|slaanesh|Les Tourmenteurs|3|5|Développe la conquête et les palais ; les charges rapides bénéficient d’une bonne fixation.
masque|Le Masque de Slaanesh|slaanesh|La Troupe Maudite|3|4|Exploite la Danse éternelle et garde les unités mobiles actives.
belakor|Be’lakor|warriors|Légion des Ombres|2|5|Failles et forces démoniaques : déplace les armées pour exploiter les ouvertures.
greasus|Graissus Dent d’Or|ogres|Dent d’Or|2|4|Richesse et pression sur les rivaux ; concentre les charges sur un secteur.
skrag|Skrag le Désosseur|ogres|Disciples de La Gueule|2|4|Magie et offrandes ; associe le soutien du seigneur à la charge des Ogres.
golgfag|Golgfag Mangeur d’Hommes|ogres|Les Mangeurs d’Hommes|2|5|Contrats mercenaires : recrute une armée polyvalente pour des ennemis changeants.
astragoth|Astragoth Main-de-Fer|chorfs|Disciples d’Hashut|3|5|Sorcellerie de Hashut en première ligne ; protège les tromblons et industrialise.
drazhoath|Drazhoath le Cendreux|chorfs|La Légion d’Azgorh|3|5|Magie et monstres ; laisse l’artillerie affaiblir les grandes formations.
zhatan|Zhatan le Noir|chorfs|L’Ost de guerre de Zharr|2|4|Seigneur de mêlée : fixe la ligne pour la poudre et développe les capacités.
archaon|Archaon, Seigneur de la Fin des Temps|warriors|Ost de guerre de l’Apocalypse|2|5|Unifie les champions et fais progresser tes guerriers vétérans.
kholek|Kholek Dévore-le-Soleil|warriors|Hérauts des Tempêtes|2|5|Les vassaux renforcent son potentiel ; appuie sa mêlée avec une ligne durable.
sigvald|Prince Sigvald le Magnifique|warriors|L’Ost Décadent|2|4|Duelliste : laisse-le fixer les personnages pendant les charges latérales.
azazel|Azazel|warriors|Les Légions Extatiques|2|5|Séduction et mobilité aérienne ; associe les mortels à du soutien rapide.
festus|Festus la Sangsue|warriors|Les Fécondés|2|5|Pestes et soins prolongent les engagements ; une ligne résistante est rentable.
valkia|Valkia la Sanglante|warriors|Légion de la Reine du Carnage|2|5|Enchaîne les victoires et évite les périodes sans recrutement ; pas de sorcier conventionnel.
vilitch|Vilitch le Maudit|warriors|Marionnettes de l’Anarchie|2|4|Téléportation et magie de Tzeentch ; attaque une menace isolée.
franz|Empereur Karl Franz|empire|Reikland|3|5|Politique impériale et armes combinées.
gelt|Balthasar Gelt|empire|L’Ordre Doré|2|5|Collèges de magie et magie du Métal.
volkmar|Volkmar le Sévère|empire|Culte de Sigmar|2|4|Prêtre combattant et Livres de Nagash : fais soutenir la ligne par ses pouvoirs.
wulfhart|Markus Wulfhart|empire|L’Expédition du jagdsmarshall|3|4|Chasseur de monstres ; adapte l’armée au soutien impérial et à l’hostilité locale.
elspeth|Elspeth von Draken|empire|Wissenland et Nuln|2|5|École impériale d’artillerie : priorise les tirs et les améliorations améthyste accessibles.
todbringer|Boris Todbringer|empire|Middenland|3|4|Temple d’Ulric et guerriers du Nord : soutiens sa ligne de mêlée.
thorgrim|Thorgrim le Rancunier|dwarfs|Karaz-a-Karak|2|4|Rancunes et forteresses ; privilégie la tenue de ligne et les tirs protégés.
ungrim|Ungrim Poing de Fer|dwarfs|Karak Kadrin|2|5|Tueur de monstres : privilégie les Tueurs accessibles en complément des tirs.
belegar|Belegar Marteau-de-fer|dwarfs|Clan Angrund|3|4|Reprendre Karak aux Huit Pics ; fais attention aux coûts avant de recruter l’élite.
grombrindal|Grombrindal – Le Nain Blanc|dwarfs|Le Throng ancestral|2|4|Les dieux ancêtres offrent des bonus au choix ; prends ceux qui servent ta guerre.
thorek|Thorek Tête en Fer|dwarfs|Expédition de Tête-en-fer|2|5|Runes et artefacts.
malakai|Malakai Makaisson|dwarfs|Maîtres de l’Innovation|2|5|Aventures et machines de guerre : protège les unités à distance et l’Esprit de Grungni.
mannfred|Mannfred von Carstein|vampires|Le Conclave de Drakenhof|3|4|Magie et Livres de Nagash ; ne dépense pas toute la magie sur une cible médiocre.
kemmler|Heinrich Kemmler|vampires|La Légion du Tertre|2|4|Nécromancie et Krell : fixe les menaces avec la masse pendant que les personnages frappent.
vlad|Vlad von Carstein|vampires|Sylvanie|2|5|Seigneur et personnages puissants.
isabella|Isabella von Carstein|vampires|Sylvanie|2|5|Vampires et monstres volants ; Vlad se bat à ses côtés comme héros.
ghorst|Helman Ghorst|vampires|Caravane des Roses bleues|2|4|Zombies et soins : favorise leur endurance avant d’investir dans l’élite.
neferata|Neferata|vampires|Les sœurs de Lahmia|3|5|Cercles et réseau de pouvoir : exploite les actions de héros et la magie.
grimgor|Grimgor Boît’en Fer|greenskins|Les Durs à Kuir’ de Grimgor|2|5|Puissant au contact ; fais fixer les troupes par les Orques pendant ses duels.
azhag|Azhag le Massacreur|greenskins|Zagiteurs d’Os|2|4|Mêlée et magie de la Mort ; concentre les dégâts sur les ennemis prioritaires.
wurrzag|Wurrzag|greenskins|Les Mains sanglantes|2|5|Orques sauvages et magie de la Grande Waaagh! : une armée peu chère qui charge fort.
skarsnik|Skarsnik|greenskins|La Lune Crochue|3|5|Gobelins d’abord ; les Orques se débloquent après Karak aux Huit Pics.
grom|Grom la Panse|greenskins|Haches brisées|2|5|La cuisine renforce les Gobelins ; construis autour des ingrédients et bonus actifs.
gorbad|Gorbad Griff’ Eud’ Fer|greenskins|Orques de Griff’ Eud’ Fer|2|5|L’Plan récompense les bonnes combinaisons d’unités : ajuste ton armée à la tactique choisie.
louen|Roy Louen Cœur de Lion|bretonnia|Couronne|2|5|Mène les charges chevaleresques ; utilise les paysans pour fixer.
alberic|Albéric de Bordeleaux|bretonnia|Errants de Bordeleaux|3|4|Expédition en Lustrie : prépare tes chevaliers à combattre les monstres.
fay|Fée Enchanteresse|bretonnia|Gasconnie|2|5|Magie de la Vie : préserve tes chevaliers et relance les charges.
repanse|Jeanne de Lyonesse|bretonnia|Chevaliers de Lyonesse|2|4|Croisade désertique : sécurise l’eau et combat les morts-vivants par concentration.
khazrak|Khazrak le Borgne|beastmen|Harde de Khazrak le Borgne|2|4|Embuscades : isole l’armée ennemie et détruis ses tireurs.
malagor|Malagor Mauvais-Présage|beastmen|Émissaire du Désastre|2|5|Sorcier volant : déclenche les sorts sur les groupes fixés.
morghur|Morghur l’Enfant de l’Ombre|beastmen|Harde guerrière de l’Enfant de l’Ombre|2|4|Corruption et mutation : les Rejetons du Chaos peuvent soutenir la ligne.
taurox|Taurox le Taureau d’Airain|beastmen|Tribu de Cornegouge|2|5|Enchaîne les victoires par le saccage ; utilise les Minotaures contre les grosses cibles.
orion|Orion|wood|Talsyn|2|5|Chasse sauvage et tir mobile ; évite d’exposer les archers.
durthu|Durthu|wood|Argwylon|2|4|Les esprits forestiers fixent les menaces pour les tirs ; privilégie leur endurance.
drycha|Drycha|wood|Bosquet de guerre du Malheur|3|4|Esprits de la forêt appelés sur place ; peu d’Elfes dans ses rangs.
sisters|Sœurs du Crépuscule|wood|Hérauts d’Ariel|2|5|Tirs aériens et Forge de Daith ; harcèle en maintenant une distance sûre.
wulfrik|Wulfrik le Vagabond|norsca|Marche-mondes|3|4|Champion et invasions : combats rapprochés avec une menace de flanc.
throgg|Throgg|norsca|Croc de l’Hiver|2|4|Trolls et monstres : protège-les des tirs et de l’anti-large.
sayl|Sayl le Perfide|norsca|Dolgans|3|5|Manipulations et rituel noir ; exploite magie et monstres ensemble.
tyrion|Tyrion|elves|Eataine|1|4|Apprentissage des archers et de la ligne.
teclis|Teclis|elves|Ordre des maîtres du savoir|3|5|Sorcellerie : fixe les cibles puis exploite les sorts sans gaspiller les Vents.
alarielle|Alarielle la Radieuse|elves|Avelorn|2|5|Soutien naturel et esprits ; soigne les unités précieuses et défends Ulthuan.
alith|Alith Anar|elves|Nagarythe|2|5|Embuscades et tir de harcèlement avec les Guerriers des Ombres.
eltharion|Eltharion le Sinistre|elves|Yvresse|3|5|Capture des seigneurs pour réparer Athel Tamarha et gagner ses Arpenteurs de brume.
imrik|Imrik|elves|Chevaliers de Caledor|3|5|Les dragons sont très forts en concentration ; n’en oublie pas la ligne et l’économie.
aislinn|Seigneur des Mers Aislinn|elves|Patrouille Maritime des Hauts Elfes|2|5|Vaisseaux-dragons et conquêtes côtières ; exploite la mobilité navale.
malekith|Malékith|darkelves|Naggarond|2|5|Combattant et sorcier : ses forces de tir profitent d’un front stable.
morathi|Morathi|darkelves|Culte du Plaisir|3|5|Magie et corruption de Slaanesh ; privilégie les sorts qui ouvrent la ligne.
hellebron|Hellebron l’Ancienne|darkelves|Har Ganeth|3|4|Nuits de Mort : appuie les troupes offensives par des tirs perforants.
malus|Malus Darkblade|darkelves|Hag Graef|3|5|Possession de Tz’arkan : choisis son engagement en fonction de sa transformation.
lokhir|Lokhir Cœur de Pierre|darkelves|L’Effroi Béni|2|5|Arches Noires et corsaires : profite du recrutement embarqué.
rakarth|Rakarth|darkelves|Les Mille Gueules|2|5|Collection de monstres : combine-les avec des tireurs protégés.
mazda|Seigneur Mazdamundi|lizards|Hexoatl|2|5|Magie Slann : accompagne une ligne de Saurus résistants.
kroq|Kroq-Gar|lizards|Ultimes Défenseurs|2|5|Saurus et chasse aux grosses cibles ; exploite la puissance du seigneur.
tehenhauin|Tehenhauin|lizards|Culte de Sotek|3|4|Skinks et sacrifices : profite des avantages des troupes légères.
nakai|Nakai le Vagabond|lizards|Esprit de la jungle|3|4|Horde et vassal : renforce les Kroxigors selon les bonus et capacités.
gorrok|Gor-Rok|lizards|Itza|1|5|Saurus et Kroak.
tiktaqto|Tiktaq’to|lizards|Tlaqua|3|4|Forces aériennes : contrôle l’espace et attaque les tireurs par plusieurs axes.
oxyotl|Oxyotl|lizards|Fantômes de Pahuax|2|5|Chasse au Chaos par missions ; favorise la mobilité et le harcèlement des Skinks.
queek|Queek Coupe-Têtes|skaven|Clan Mors|2|4|Mêlée et guerriers des clans ; protège les armes spéciales si tu en utilises.
skrolk|Seigneur Skrolk|skaven|Clan Pestilens|3|4|Pestes et prêtres ; fixe l’ennemi pour les sorts et invocations.
ikit|Ikit la Griffe|skaven|Clan Skryre|2|5|Atelier et équipes d’armes.
snikch|Maître Assassin Snikch|skaven|Clan Eshin|3|5|Assassinats et unités furtives ; privilégie le flanc et les unités Eshin disponibles.
throt|Throt le Galeux|skaven|Clan Moulder|2|5|Mutations et monstres ; choisis leurs améliorations selon la cible.
tretch|Tretch la-Queue-qui-Frétille|skaven|Clan Rictus|2|4|Troupes et embuscades ; choisis tes combats plutôt que le duel frontal.
thanquol|Thanquol|skaven|Clan Skruten|3|5|Magie et Vorhax : utilise les troupes pour immobiliser les cibles.
settra|Settra l’Impérissable|tomb|Khemri|2|5|Constructions et dynasties : les capacités importent plus que l’entretien.
khalida|Haute Reine Khalida|tomb|Cour de Lybaras|3|4|Archers et poison : écarte les menaces mobiles avant le tir.
khatep|Khatep le Haut Hiérophante|tomb|Exilés de Nehek|3|4|Sorcellerie et position isolée : sécurise les bâtiments qui augmentent tes capacités.
arkhan|Arkhan le Noir|tomb|Fidèles de Nagash|2|5|Troupes mortes-vivantes spécifiques : équilibre la ligne, les soins et les constructions.
harkon|Luthor Harkon|coast|L’Éveillé|2|4|Poudre et pirate : joue avec les couloirs de tir et les possibilités de son navire.
noctilus|Comte Noctilus|coast|La Flotte de Terreur|2|5|Colosses nécrofex et guerre maritime : sécurise la ligne de vue.
aranessa|Aranessa Saumâtre|coast|Pirates de Sartosa|3|4|Pirates vivants de Sartosa, Ogres et morts-vivants : une armée mixte qui tire de loin.
cylostra|Cylostra Mauvaileron|coast|Les Noyés|2|4|Magie des Profondeurs et forces spectrales : concentre les tirs pendant la fixation.
nagash|Nagash|undead|Ost de Nagash|3|5|Rassemble les morts-vivants ; déverrouille d’abord les troupes compatibles avec sa progression.
`.trim().split('\n').map(s=>s.split('|'));
const officialMissing=new Set(['bhashiva','arbaal','epidemius','glottkin','masque','todbringer','neferata','thanquol','nagash']);
for(let i=0;i<campaignRows.length;i++){
 const [id,name,race,faction,diff,fun,focus]=campaignRows[i],slug=verifiedSlugs[i];
 const campaignUrl='https://guideannex.com/game/total-war-warhammer-3/lords/'+slug+'/';
 const existing=LORDS.find(l=>l.id===id);
 if(existing){existing.campaignUrl=campaignUrl;existing.sega=!officialMissing.has(id);continue}
 LORDS.push({id,name,race,faction,difficulty:+diff,fun:+fun,desc:focus,source:campaignUrl,campaignUrl,sega:!officialMissing.has(id)});
}

// Editorial alternatives, Empire.
DB.empire.units.push(
 U('huntsmen','Chasseurs','Huntsmen','archer',3,'A','large range','Garde un angle sur les grandes cibles et décroche avant le contact.',true),
 U('flagellants','Flagellants','Flagellants','shock',2,'A','infantry','Engage-les après la ligne pour limiter les pertes sous les tirs.',true)
);

DB.dwarfs.units.push(
 U('slayer','Tueurs','Slayers','shock',3,'A','large fast','Intercepte les monstres sur une aile. Garde les Tueurs hors du feu pendant l’approche.'),
 U('giantSlayer','Tueurs de Géants','Giant Slayers','shock',4,'A','large armor','Contre les grandes cibles blindées, attaque après que ta ligne les a immobilisées.'));
DB.darkelves.units.push(U('witch','Furies','Witch Elves','shock',2,'A','infantry fast','Attaque le côté déjà engagé. Les exposer en premier laisse aux tireurs le temps de les viser.'));
DB.greenskins.units.push(
 U('savage','Orques sauvages','Savage Orcs','shock',1,'A','infantry','Si Musta Fieldz propose la variante sauvage, garde les charges pour les unités déjà occupées.'),
 U('savageBig','Orques sauvages Kosto',"Savage Orc Big 'Uns",'shock',3,'A','large infantry','Avec la chaîne sauvage accessible, charge en deuxième vague sur les grandes cibles.'));

 // Priorités éditoriales. Les identifiants de sauvegarde restent stables.
const REINFORCEMENTS=[
 ["elves","shadow","Guerriers des Ombres","Shadow Warriors","archer","3","fast range","Attire une aile puis tire depuis un angle dégagé.","War Hall III","shadow-warriors"],
 ["skaven","rats","Rats-Ogres","Rat Ogres","monster","3","fast infantry","Charge au travers des Guerriers des Clans pour protéger tes grandes figurines.","Pits of the Packmasters II","rat-ogres"],
 ["skaven","monks","Moines de la Peste","Plague Monks","shock","3","infantry","Engage le flanc des fantassins occupés et évite les tirs directs.","Pox Cauldron I","plague-monks"],
 ["skaven","runners","Coureurs d’Égouts","Gutter Runners","archer","3","range fast","Attire les poursuivants vers une seconde ligne de tir.","Assassin’s Hideout II","gutter-runners"],
 ["lizards","terra","Monteurs de Téradon","Terradon Riders","mobile","2","fast artillery","Passe derrière les unités engagées et évite les archers libres.","Terradon Hatchery I ou Terrarium I selon la faction","buildings/lizardmen"],
 ["wood","hawk","Guerriers Faucons","Hawk Riders","mobile","3","fast artillery","Mobilise les tireurs adverses avant d’attaquer une batterie.","Warhawk Crags II ou Sacred Grounds of Anath Raema I","hawk-riders"],
 ["beastmen","chaosSpawn","Rejetons du Chaos","Chaos Spawn","monster","2","hold infantry","Retiens une aile pendant le contournement des Gors.","Pits of Horror II (horde)","chaos-spawn"],
 ["ogres","gorger","Cannibales","Gorgers","shock","2","fast infantry","Attaque les tireurs isolés après avoir occupé leurs gardes.","Exotic Pet Store II (ressource locale à vérifier)","gorgers"],
 ["coast","free","Franche-Compagnie de Sartosa","Sartosa Free Company","shock","1","infantry","Appuie les pirates zombies au contact sans masquer les arquebuses.","Smugglers’ Landing I (port de Sartosa, Aranessa)","sartosa-free-company"],
 ["coast","syreen","Sirènes","Syreens","shock","3","infantry","Attaque les flancs et évite les dégâts magiques.","Cargo Hold II (navire) ou Mangrove of Monsters II","syreens"],
 ["warriors","dragonOgre","Dragons-Ogres","Dragon Ogres","monster","3","large armor","Intercepte les grandes menaces loin des hallebardes.","Giant’s Hollow III augmente la capacité locale. Stock à vérifier.","buildings/warriors-of-chaos"],
];
for(const [race,id,name,en,role,tier,tags,why] of REINFORCEMENTS){
 DB[race].units.push(U(id,name,en,role,Number(tier),'A',tags,why,['shadow','runners'].includes(id)));
}
