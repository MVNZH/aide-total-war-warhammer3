/* Campaign index: individual campaign pages checked 2026-12-22.
   Base plans are editorial race-level examples, not tested optimal builds. */
const verifiedSlugs=["tzarina-katarin","miao-ying","zhao-ming","skarbrand","kugath-plaguefather","kairos-fateweaver","nkari","daemon-prince","kostaltyn","boris-ursus","mother-ostankya","yuan-bo","bhashiva","skulltaker","arbaal-the-undefeated","tamurkhan","epidemius","glottkin","the-changeling","dechala","the-masque","belakor","greasus-goldtooth","skrag-the-slaughterer","golgfag-maneater","astragoth-ironhand","drazhoath-the-ashen","zhatan-the-black","archaon-the-everchosen","kholek-suneater","sigvald-the-magnificent","azazel","festus-the-leechlord","valkia-the-bloody","vilitch-the-curseling","karl-franz","balthasar-gelt","volkmar-the-grim","markus-wulfhart","elspeth-von-draken","boris-todbringer","thorgrim-grudgebearer","ungrim-ironfist","belegar-ironhammer","grombrindal","thorek-ironbrow","malakai-makaisson","mannfred-von-carstein","heinrich-kemmler","vlad-von-carstein","isabella-von-carstein","helman-ghorst","neferata","grimgor-ironhide","azhag-the-slaughterer","wurrzag","skarsnik","grom-the-paunch","gorbad-ironclaw","louen-leoncoeur","alberic-de-bordeleaux","fay-enchantress","repanse-de-lyonesse","khazrak-the-one-eye","malagor-the-dark-omen","morghur-the-shadowgave","taurox","orion","durthu","drycha","sisters-of-twilight","wulfrik-the-wanderer","throgg","sayl-the-faithless","tyrion","teclis","alarielle-the-radiant","alith-anar","eltharion","imrik","aislinn","malekith","morathi","crone-hellebron","malus-darkblade","lokhir-fellheart","rakarth","lord-mazdamundi","kroq-gar","tehenhauin","nakai-the-wanderer","gor-rok","tiktaqto","oxyotl","queek-headtaker","lord-skrolk","ikit-claw","deathmaster-snikch","throt-the-unclean","tretch-craventail","thanquol","settra-the-imperishable","high-queen-khalida","grand-hierophant-khatep","arkhan-the-black","luthor-harkon","count-noctilus","aranessa-saltspite","cylostra-direfin","nagash"];
const priorIds=new Set(LORDS.map(l=>l.id));
const campaignRows=`
katarin|Tzarina Katarin|kislev|Cour de Glace|2|5|Magie de glace et troupes hybrides : ralentis pour prolonger les tirs.
miao|Miao Ying|cathay|Provinces du Nord|1|4|Grand Bastion et défense par le tir.
zhao|Zhao Ming|cathay|Provinces de l’Ouest|1|4|Commerce et alchimie ; combine sa mêlée de dragon avec le soutien des tireurs.
skarbrand|Skarbrand|khorne|Exilés de Khorne|3|5|Enchaîne les batailles.
kugath|Ku’gath Plaguefather|nurgle|Poxmakers of Nurgle|3|4|Pestes et attrition ; regroupe les troupes pour exploiter son soutien.
kairos|Kairos Fateweaver|tzeentch|Oracles de Tzeentch|3|5|Contrôle magique et manipulation ; garde tes barrières en vie entre les engagements.
nkari|N’Kari|slaanesh|Séducteurs de Slaanesh|3|5|Charges latérales et mobilité.
daemon-prince|Prince Démon|daemons|Légion du Chaos|3|4|Personnalise le seigneur et choisis les bénédictions en fonction de ton rôle d’armée.
kostaltyn|Kostaltyn|kislev|Grande Orthodoxie|2|4|Le soutien religieux favorise une ligne qui dure ; privilégie les Patriarches.
boris|Boris Ursus|kislev|Ursun Revivalists|3|4|Le seigneur de mêlée accompagne les ours ; prépare une réponse aux grandes cibles.
ostankya|Mère Ostankya|kislev|Filles de la Forêt|3|5|Sorcellerie et malédictions ; le recrutement n’est pas celui d’une cour de glace classique.
yuan|Yuan Bo|cathay|Cour de Jade|2|5|Affaires d’État et dragon polyvalent ; exploite les bonus qui servent la composition choisie.
bhashiva|Bhashiva|cathay|Claws of the White Tiger|3|4|Serments mercenaires et guerriers tigres ; privilégie la mobilité, vérifie les déblocages.
skulltaker|Skulltaker|khorne|Blooded Wanderers|2|5|Chasse les seigneurs ennemis pour renforcer la cape de crânes ; concentre la mêlée sur les cibles de grande valeur.
arbaal|Arbaal l’Invaincu|khorne|Challengers of Khorne|2|5|Défis lointains : choisis les batailles que ton armée peut enchaîner.
tamurkhan|Tamurkhan|nurgle|Maggot Host|2|5|Rallie les chefs et leurs troupes ; appuie la ligne avec les grosses cibles.
epidemius|Epidemius|nurgle|Tallymen of Pestilence|3|4|Propage les pestes et concentre tes combats sur les ennemis affaiblis.
glottkin|Les Glottkin|warriors|Host of the Triplets|3|5|Garde une ligne mortelle solide et utilise les démons disponibles dans tes jardins.
changeling|Le Changelin|tzeentch|Deceivers|2|5|Cultes et stratagèmes remplacent une expansion ordinaire ; choisis tes batailles.
dechala|Dechala|slaanesh|Tormentors|3|5|Développe la conquête et les palais ; les charges rapides bénéficient d’une bonne fixation.
masque|Le Masque de Slaanesh|slaanesh|Accursed Troupe|3|4|Exploite la Danse éternelle et garde les unités mobiles actives.
belakor|Be’lakor|warriors|Shadow Legion|2|5|Failles et forces démoniaques : déplace les armées pour exploiter les ouvertures.
greasus|Greasus Goldtooth|ogres|Goldtooth|2|4|Richesse et pression sur les rivaux ; concentre les charges sur un secteur.
skrag|Skrag le Massacreur|ogres|Disciples of the Maw|2|4|Magie et offrandes ; associe le soutien du seigneur à la charge des Ogres.
golgfag|Golgfag Maneater|ogres|The Maneaters|2|5|Contrats mercenaires : recrute une armée polyvalente pour des ennemis changeants.
astragoth|Astragoth Ironhand|chorfs|Disciples de Hashut|3|5|Sorcellerie de Hashut en première ligne ; protège les tromblons et industrialise.
drazhoath|Drazhoath le Cendreux|chorfs|Légion d’Azgorh|3|5|Magie et monstres ; laisse l’artillerie affaiblir les grandes formations.
zhatan|Zhatan le Noir|chorfs|Warhost of Zharr|2|4|Seigneur de mêlée : fixe la ligne pour la poudre et développe les capacités.
archaon|Archaon l’Élu des Dieux|warriors|Warhost of the Apocalypse|2|5|Unifie les champions et fais progresser tes guerriers vétérans.
kholek|Kholek Suneater|warriors|Heralds of the Tempest|2|5|Les vassaux renforcent son potentiel ; appuie sa mêlée avec une ligne durable.
sigvald|Sigvald le Magnifique|warriors|Decadent Host|2|4|Duelliste : laisse-le fixer les personnages pendant les charges latérales.
azazel|Azazel|warriors|Ecstatic Legions|2|5|Séduction et mobilité aérienne ; associe les mortels à du soutien rapide.
festus|Festus|warriors|Fecundites|2|5|Pestes et soins prolongent les engagements ; une ligne résistante est rentable.
valkia|Valkia|warriors|Legion of the Gorequeen|2|5|Enchaîne les victoires et évite les périodes sans recrutement ; pas de sorcier conventionnel.
vilitch|Vilitch|warriors|Puppets of Misrule|2|4|Téléportation et magie de Tzeentch ; attaque une menace isolée.
franz|Karl Franz|empire|Reikland|3|5|Politique impériale et armes combinées.
gelt|Balthasar Gelt|empire|Ordre doré|2|5|Collèges de magie et magie du Métal.
volkmar|Volkmar le Sévère|empire|Culte de Sigmar|2|4|Prêtre combattant et Livres de Nagash : fais soutenir la ligne par ses pouvoirs.
wulfhart|Markus Wulfhart|empire|Expédition du maître-chasseur|3|4|Chasseur de monstres ; adapte l’armée au soutien impérial et à l’hostilité locale.
elspeth|Elspeth von Draken|empire|Wissenland et Nuln|2|5|École impériale d’artillerie : priorise les tirs et les améliorations améthyste accessibles.
todbringer|Boris Todbringer|empire|Middenland|3|4|Temple d’Ulric et guerriers du Nord : soutiens sa ligne de mêlée.
thorgrim|Thorgrim Grudgebearer|dwarfs|Karaz-a-Karak|2|4|Rancunes et forteresses ; privilégie la tenue de ligne et les tirs protégés.
ungrim|Ungrim Ironfist|dwarfs|Karak Kadrin|2|5|Tueur de monstres : privilégie les Tueurs accessibles en complément des tirs.
belegar|Belegar Ironhammer|dwarfs|Clan Angrund|3|4|Reprendre Karak aux Huit Pics ; fais attention aux coûts avant de recruter l’élite.
grombrindal|Grombrindal|dwarfs|Ancestral Throng|2|4|Les dieux ancestraux offrent des bonus variables ; choisis ceux qui servent ta guerre.
thorek|Thorek Ironbrow|dwarfs|Expédition d’Ironbrow|2|5|Runes et artefacts.
malakai|Malakai Makaisson|dwarfs|Masters of Innovation|2|5|Aventures et machines de guerre : protège les unités à distance et le Spirit of Grungni.
mannfred|Mannfred von Carstein|vampires|Drakenhof Conclave|3|4|Magie et Livres de Nagash ; ne dépense pas toute la magie sur une cible médiocre.
kemmler|Heinrich Kemmler|vampires|Barrow Legion|2|4|Nécromancie et Krell : fixe les menaces avec la masse pendant que les personnages frappent.
vlad|Vlad von Carstein|vampires|Sylvanie|2|5|Seigneur et personnages puissants.
isabella|Isabella von Carstein|vampires|Sylvanie|2|5|Soutien des vampires ; Vlad est son partenaire héros, pas Isabella elle-même.
ghorst|Helman Ghorst|vampires|Caravane des Roses bleues|2|4|Zombies et soins : favorise leur endurance avant d’investir dans l’élite.
neferata|Neferata|vampires|Lahmian Sisterhood|3|5|Covens et réseau de pouvoir : exploite les actions de héros et la magie.
grimgor|Grimgor Boît’En Fer|greenskins|Ardboyz|2|5|Puissant au contact ; fais fixer les troupes par les Orques pendant ses duels.
azhag|Azhag le Massacreur|greenskins|Bonerattlaz|2|4|Mêlée et magie de la Mort ; concentre les dégâts sur les ennemis prioritaires.
wurrzag|Wurrzag|greenskins|Bloody Handz|2|5|Favorise les Orques sauvages disponibles et la magie du Grand Waaagh!
skarsnik|Skarsnik|greenskins|Crooked Moon|3|5|Gobelins d’abord ; les Orques se débloquent après Karak aux Huit Pics.
grom|Grom la Panse|greenskins|Broken Axe|2|5|La cuisine renforce les Gobelins ; construis autour des ingrédients et bonus actifs.
gorbad|Gorbad Ironclaw|greenskins|Ironclaw Orcs|2|5|Da Plan récompense les combos d’unités : ajuste la composition à la tactique choisie.
louen|Louen Cœur de Lion|bretonnia|Couronne|2|5|Mène les charges chevaleresques ; utilise les paysans pour fixer.
alberic|Alberic de Bordeleaux|bretonnia|Bordeleaux Errant|3|4|Expédition en Lustrie : prépare tes chevaliers à combattre les monstres.
fay|Fée Enchanteresse|bretonnia|Carcassonne|2|5|Magie de la Vie : préserve tes chevaliers et relance les charges.
repanse|Repanse de Lyonesse|bretonnia|Chevaliers de Lyonesse|2|4|Croisade désertique : sécurise l’eau et combat les morts-vivants par concentration.
khazrak|Khazrak le Borgne|beastmen|Warherd of the One-Eye|2|4|Embuscades : isole l’armée ennemie et détruis ses tireurs.
malagor|Malagor|beastmen|Harbinger of Disaster|2|5|Sorcier volant : déclenche les sorts sur les groupes fixés.
morghur|Morghur|beastmen|Warherd of the Shadowgave|2|4|Corruption et mutation : les Enfants du Chaos peuvent soutenir la ligne.
taurox|Taurox|beastmen|Slaughterhorn Tribe|2|5|Enchaîne les victoires par le saccage ; utilise les Minotaures contre les grosses cibles.
orion|Orion|wood|Talsyn|2|5|Chasse sauvage et tir mobile ; évite d’exposer les archers.
durthu|Durthu|wood|Argwylon|2|4|Les esprits forestiers fixent les menaces pour les tirs ; privilégie leur endurance.
drycha|Drycha|wood|Wargrove of Woe|3|4|Esprits forestiers et recrutement elfique limité : ne suis pas un build elfique ordinaire.
sisters|Sœurs du Crépuscule|wood|Heralds of Ariel|2|5|Tirs aériens et Forge de Daith ; harcèle en maintenant une distance sûre.
wulfrik|Wulfrik le Vagabond|norsca|World Walkers|3|4|Champion et invasions : combats rapprochés avec une menace de flanc.
throgg|Throgg|norsca|Wintertooth|2|4|Trolls et monstres : protège-les des tirs et de l’anti-large.
sayl|Sayl le Sans-Foi|norsca|Dolgan|3|5|Manipulations et rituel noir ; exploite magie et monstres ensemble.
tyrion|Tyrion|elves|Eataine|1|4|Apprentissage des archers et de la ligne.
teclis|Teclis|elves|Ordre des maîtres du savoir|3|5|Sorcellerie : fixe les cibles puis exploite les sorts sans gaspiller les Vents.
alarielle|Alarielle la Radieuse|elves|Avelorn|2|5|Soutien naturel et esprits ; soigne les unités précieuses et défends Ulthuan.
alith|Alith Anar|elves|Nagarythe|2|5|Embuscades et tir de harcèlement : utilise les Guerriers de l’ombre si disponibles.
eltharion|Eltharion|elves|Yvresse|3|5|Captures et Athel Tamarha ; ses Mistwalkers méritent une vérification spécifique.
imrik|Imrik|elves|Chevaliers de Caledor|3|5|Les dragons sont très forts en concentration ; n’en oublie pas la ligne et l’économie.
aislinn|Aislinn|elves|High Elf Sea Patrol|2|5|Navires-dragon et conquêtes côtières ; exploite la mobilité navale.
malekith|Malekith|darkelves|Naggarond|2|5|Combattant et sorcier : ses forces de tir profitent d’un front stable.
morathi|Morathi|darkelves|Culte du Plaisir|3|5|Magie et corruption de Slaanesh ; privilégie les sorts qui ouvrent la ligne.
hellebron|Hellebron|darkelves|Har Ganeth|3|4|Nuits de Mort : appuie les troupes offensives par des tirs perforants.
malus|Malus Darkblade|darkelves|Hag Graef|3|5|Possession de Tz’arkan : choisis son engagement en fonction de sa transformation.
lokhir|Lokhir Fellheart|darkelves|Blessed Dread|2|5|Arches noires et corsaires : profite du recrutement embarqué.
rakarth|Rakarth|darkelves|Thousand Maws|2|5|Collection de monstres : combine-les avec des tireurs protégés.
mazda|Mazdamundi|lizards|Hexoatl|2|5|Magie Slann : accompagne une ligne de Saurus résistants.
kroq|Kroq-Gar|lizards|Last Defenders|2|5|Saurus et chasse aux grosses cibles ; exploite la puissance du seigneur.
tehenhauin|Tehenhauin|lizards|Culte de Sotek|3|4|Skinks et sacrifices : profite des avantages des troupes légères.
nakai|Nakai le Vagabond|lizards|Spirit of the Jungle|3|4|Horde et vassal : renforce les Kroxigors selon les bonus et capacités.
gorrok|Gor-Rok|lizards|Itza|1|5|Saurus et Kroak.
tiktaqto|Tiktaq’to|lizards|Tlaqua|3|4|Forces aériennes : contrôle l’espace et attaque les tireurs par plusieurs axes.
oxyotl|Oxyotl|lizards|Ghosts of Pahuax|2|5|Chasse au Chaos par missions ; favorise la mobilité et le harcèlement des Skinks.
queek|Queek Headtaker|skaven|Clan Mors|2|4|Mêlée et guerriers des clans ; protège les armes spéciales si tu en utilises.
skrolk|Lord Skrolk|skaven|Clan Pestilens|3|4|Pestes et prêtres ; fixe l’ennemi pour les sorts et invocations.
ikit|Ikit Claw|skaven|Clan Skryre|2|5|Atelier et équipes d’armes.
snikch|Snikch|skaven|Clan Eshin|3|5|Assassinats et unités furtives ; privilégie le flanc et les unités Eshin disponibles.
throt|Throt le Galeux|skaven|Clan Moulder|2|5|Mutations et monstres ; choisis leurs améliorations selon la cible.
tretch|Tretch Craventail|skaven|Clan Rictus|2|4|Troupes et embuscades ; choisis tes combats plutôt que le duel frontal.
thanquol|Thanquol|skaven|Clan Scruten|3|5|Magie et Boneripper : utilise les troupes pour immobiliser les cibles.
settra|Settra l’Impérissable|tomb|Khemri|2|5|Constructions et dynasties : les capacités importent plus que l’entretien.
khalida|Reine Khalida|tomb|Cour de Lybaras|3|4|Archers et poison : écarte les menaces mobiles avant le tir.
khatep|Grand Hiérophante Khatep|tomb|Exilés de Nehek|3|4|Sorcellerie et position isolée : sécurise les bâtiments qui augmentent tes capacités.
arkhan|Arkhan le Noir|tomb|Disciples de Nagash|2|5|Troupes mortes-vivantes spécifiques : équilibre la ligne, les soins et les constructions.
harkon|Luthor Harkon|coast|Awakened|2|4|Poudre et pirate : joue avec les couloirs de tir et les possibilités de son navire.
noctilus|Comte Noctilus|coast|Dreadfleet|2|5|Colosses nécrofex et guerre maritime : sécurise la ligne de vue.
aranessa|Aranessa Saltspite|coast|Pirates de Sartosa|3|4|Recrues sartosan et mercenaires : vérifie les troupes spécifiques avant d’investir.
cylostra|Cylostra Direfin|coast|The Drowned|2|4|Magie des Profondeurs et forces spectrales : concentre les tirs pendant la fixation.
nagash|Nagash|undead|Host of Nagash|3|5|Rassemble les morts-vivants ; déverrouille d’abord les troupes compatibles avec sa progression.
`.trim().split('\n').map(s=>s.split('|'));
const baseIds={dwarfs:'thorek',empire:'franz',elves:'tyrion',cathay:'miao',skaven:'ikit',lizards:'gorrok',vampires:'vlad',slaanesh:'nkari',khorne:'skarbrand'};
const officialMissing=new Set(['bhashiva','arbaal','epidemius','glottkin','masque','todbringer','neferata','thanquol','nagash']);
const specialLimits={
 ostankya:'L’accès aux unités kislevites classiques est particulier ; vérifie les troupes sylvestres et malédictions.',
 bhashiva:'Les guerriers tigres et serments ne sont pas modélisés.',
 skarsnik:'Avant Karak aux Huit Pics, les Orques sont verrouillés. Ce modèle favorise seulement les Gobelins.', 
 drycha:'Armée d’esprits prioritaire ; troupes elfiques restreintes. Les animaux supplémentaires ne sont pas catalogués.',
 changeling:'Cultes et stratagèmes : le plan province classique ne s’applique pas.',
 nakai:'Horde : construis dans la horde, pas dans les provinces du vassal.',
 valkia:'Khorne : pas de sorcier conventionnel. Les marques et promotions de guerre sont spécifiques.',
 elspeth:'Les unités améthyste et l’école d’artillerie ne sont pas modélisées.',
 wurrzag:'Si ta province ne propose pas la chaîne sauvage, exclus les deux variantes sauvages du recrutement.',
 ungrim:'Les Tueurs demandent le sanctuaire adapté. Avant le niveau III, protège tes arbalétriers avec des Guerriers.',
 snikch:'Les coûts et unités Eshin nécessitent un plan de recrutement particulier.',
 throt:'Les mutations de Moulder et les unités du laboratoire ne sont pas simulées.',
 tehenhauin:'Les restrictions et récompenses des sacrifices ne sont pas simulées.',
 'daemon-prince':'Le choix des dieux et les paliers de gloire conditionnent chaque recrutement.',
 nagash:'Guide très indicatif : les déblocages propres à Nagash ne sont pas modélisés.',
 ghorst:'Les bonus aux zombies sont particulièrement importants : ne remplace pas automatiquement ta masse par des élites.',
 tiktaqto:'Les unités aériennes propres à la stratégie ne sont pas toutes cataloguées.',
 imrik:'Les dragons uniques ne sont pas catalogués.',
 isabella:'Vlad est son héros partenaire ; le modèle commun ne l’inclut pas.',
 glottkin:'Les Jardins de Corruption ne sont pas modélisés.',
 gorbad:'Le moteur ne vérifie pas les combinaisons de Da Plan.',
 harken:'Les pouvoirs spéciaux ne sont pas modélisés.'
};
for(let i=0;i<campaignRows.length;i++){
 const [id,name,race,faction,diff,fun,focus]=campaignRows[i],slug=verifiedSlugs[i];
 const campaignUrl='https://guideannex.com/game/total-war-warhammer-3/lords/'+slug+'/';
 const existing=LORDS.find(l=>l.id===id);
 if(existing){existing.campaignUrl=campaignUrl;existing.template=false;existing.sega=!officialMissing.has(id);continue}
 const base=LORDS.find(l=>l.id===baseIds[race]),rp=racePlans[race];
 const builds=(rp?.builds||base?.builds).map(x=>({...x}));
 // Unique character must not appear in an unrelated army.
 for(const b of builds){if(b.kroak){b.scar=(b.scar||0)+b.kroak;delete b.kroak}if(b.isabella){b.necro=(b.necro||0)+b.isabella;delete b.isabella}}
 if(id==='skarsnik'){builds.splice(0,3,build('gob:10 arch:5 wolf:2 squig:2'),build('gob:8 night:4 arch:3 wolf:2 rock:2'),build('gob:6 night:5 arch:3 wolf:2 doom:3'))}
 if(id==='drycha'){builds.splice(0,3,build('dry:19'),build('dry:8 kin:11'),build('dry:5 kin:10 treeman:4'))}
 if(id==='ghorst'){builds.splice(0,3,build('zombie:12 skel:3 bats:2 necro:2'),build('zombie:12 grave:3 horror:2 necro:2'),build('zombie:10 gravegw:4 horror:3 necro:2'))}
 LORDS.push({id,name,race,faction,difficulty:+diff,fun:+fun,desc:focus,neighbors:'À sélectionner d’après ta carte de campagne',source:campaignUrl,campaignUrl,template:true,sega:!officialMissing.has(id),builds,skills:['Mouvement de campagne et capacités utiles à ton rôle (mêlée, magie ou commandement). '+focus,'Ligne rouge des unités que tu emploies réellement ; compétences uniques de campagne accessibles.','Résistance et spécialisation du personnage ; bonus liés aux unités élites conservées.'],tip:focus+' Le modèle de race ci-dessous est un point de départ à ajuster.',limit:[rp?.limit,specialLimits[id]].filter(Boolean).join(' ')});
}

// Editorial alternatives. Names / recruitment gates: TW Database 9.0.4, Empire.
DB.empire.units.push(
 U('huntsmen','Chasseurs','Huntsmen','archer',3,'A','large range','Garde un angle sur les grandes cibles et décroche avant le contact.',true),
 U('flagellants','Flagellants','Flagellants','shock',2,'A','infantry','Engage-les après la ligne pour limiter les pertes sous les tirs.',true)
);
const personalBuilds={
 elspeth:['spears:6 swords:2 guns:4 cross:2 mortar:3 knights:1 priest:1','halberds:6 guns:6 cannon:3 mortar:1 reik:1 priest:1 life:1','halberds:5 guns:6 rocket:3 cannon:2 tank:1 demi:1 priest:1'],
 wulfhart:['spears:6 swords:2 cross:7 knights:2 captain:1 mortar:1','halberds:5 huntsmen:6 cross:2 reik:2 cannon:2 captain:1 life:1','halberds:5 huntsmen:6 guns:2 demi:2 cannon:2 life:1 priest:1'],
 volkmar:['spears:5 swords:4 flagellants:3 cross:4 knights:2 mortar:1','halberds:5 flagellants:4 guns:4 cannon:2 reik:2 life:1 captain:1','halberds:5 flagellants:4 guns:3 rocket:2 demi:2 tank:1 life:1 captain:1'],
 todbringer:['spears:6 swords:4 cross:5 knights:2 mortar:1 captain:1','halberds:5 greatswords:4 guns:4 reik:2 cannon:2 captain:1 life:1','halberds:5 greatswords:4 guns:3 demi:3 rocket:2 life:1 captain:1']
};
for(const [id,plans] of Object.entries(personalBuilds))LORDS.find(l=>l.id===id).builds=plans.map(build);

// Shifts preserve the other roles and total slots. Recruitment is filtered by recommend().
const signatureShifts={
 throgg:['mar:2 dog:1 spear:1 troll:+4','bers:2 mar:1 troll:+3','champ:2 skin:1 troll:+3'],
 khalida:['skel:2 bow:+2','ush:1 chariot:1 bow:+2','ush:2 bow:+2'],
 grom:['boy:5 gob:+5','big:4 boy:2 night:+3 gob:+3','black:4 big:3 night:+5 gob:+2'],
 queek:['slave:2 clan:+2','ratling:3 jezzail:1 storm:+4','ratling:2 jezzail:1 storm:+3'],
 oxyotl:['saurus:4 cham:+4','saurus:4 cham:+4','saurus:4 steg:1 cham:+5'],
 tehenhauin:['saurus:4 skink:+3 skirm:+1','saurus:5 skink:+5','saurus:4 skink:+2 cham:+2'],
 nakai:['saurus:2 krox:+2','saurus:4 krox:+4','saurus:3 krox:+3'],
 rakarth:['bleak:2 hydra:+2','cors:2 hydra:+2','exec:2 hydra:+2'],
 imrik:['','','sisters:2 dragon:+2']
};
for(const [id,phases] of Object.entries(signatureShifts)){
 const l=LORDS.find(x=>x.id===id);
 phases.forEach((s,i)=>{
  if(!s)return;
  const plan=l.builds[i];
  for(const entry of s.split(' ')){
   const [key,delta]=entry.split(':');
   plan[key]=(plan[key]||0)+(delta.startsWith('+')?Number(delta):-Number(delta));
   if(!plan[key])delete plan[key];
  }
 });
}

// TW Database 9.0.4. Grades and quantities are editorial. Local availability
// still depends on the active campaign and building variant.
DB.dwarfs.units.push(
 U('slayer','Tueurs','Slayers','shock',3,'A','large fast','Intercepte les monstres sur une aile. Garde les Tueurs hors du feu pendant l’approche.'),
 U('giantSlayer','Tueurs de géants','Giant Slayers','shock',4,'A','large armor','Contre les grandes cibles blindées, attaque après que ta ligne les a immobilisées.'));
DB.darkelves.units.push(U('witch','Furies','Witch Elves','shock',2,'A','infantry fast','Attaque le côté déjà engagé. Les exposer en premier laisse aux tireurs le temps de les viser.'));
DB.greenskins.units.push(
 U('savage','Orques sauvages','Savage Orcs','shock',1,'A','infantry','Si Musta Fieldz propose la variante sauvage, garde les charges pour les unités déjà occupées.'),
 U('savageBig','Kostos orques sauvages',"Savage Orc Big 'Uns",'shock',3,'A','large infantry','Avec la chaîne sauvage accessible, charge en deuxième vague sur les grandes cibles.'));
const focusedArmies={
 dechala:['marauder:8 spears:4 hell:4 daemon:3','marauder:5 spears:4 hell:4 chariot:2 exalted:3 alluress:1','spears:4 hell:4 chariot:2 exalted:5 keeper:2 fiends:1 alluress:1'],
 masque:['marauder:4 spears:4 daemon:7 hell:2 furies:2','spears:5 daemon:4 exalted:5 heart:2 fiends:2 alluress:1','spears:4 exalted:8 heart:3 fiends:2 keeper:1 alluress:1'],
 thorgrim:['warriors:9 q:5 grudge:2 thunder:2 thane:1','longbeards:6 hammer:2 q:4 thunder:3 cannon:2 eng:1 rune:1','iron:6 hammer:3 thunder:4 organ:2 cannon:1 thane:1 rune:1 eng:1'],
 ungrim:['warriors:9 q:5 thunder:2 grudge:2 thane:1','longbeards:5 slayer:5 q:4 grudge:2 cannon:1 thane:1 rune:1','iron:5 slayer:3 giantSlayer:4 thunder:3 cannon:2 rune:1 thane:1'],
 belegar:['warriors:9 q:7 grudge:2 thane:1','warriors:5 longbeards:2 q:7 grudge:2 thane:1 eng:1 rune:1','iron:4 longbeards:2 q:6 thunder:2 cannon:2 organ:1 eng:1 thane:1'],
 grombrindal:['warriors:8 q:4 thunder:2 flame:2 grudge:2 thane:1','longbeards:6 thunder:4 flame:3 troll:2 cannon:2 eng:1 rune:1','iron:6 hammer:2 flame:3 troll:2 thunder:2 organ:2 eng:1 rune:1'],
 malakai:['warriors:7 q:4 grudge:3 gyro:2 thunder:2 eng:1','longbeards:6 thunder:3 cannon:3 gyro:3 grudge:2 eng:1 rune:1','iron:5 thunder:3 cannon:3 organ:2 gyro:3 troll:1 rune:1 eng:1'],
 morathi:['spear:8 bleak:2 shard:7 rider:2','spear:6 shard:6 shade:3 rider:2 bolt:2','guard:6 shade:5 shard:3 bolt:2 hydra:2 dragon:1'],
 hellebron:['spear:6 bleak:2 witch:4 shard:5 rider:2','guard:5 witch:5 shard:5 bolt:2 rider:2','guard:5 witch:4 exec:4 shade:4 hydra:2'],
 malus:['spear:7 bleak:5 shard:5 rider:2','guard:5 spear:2 cors:4 shard:5 rider:1 bolt:2','guard:6 exec:4 shade:4 hydra:2 dragon:1 bolt:2'],
 lokhir:['spear:6 bleak:3 shard:7 rider:3','spear:5 cors:6 shard:5 bolt:2 rider:1','guard:5 cors:5 shard:4 shade:2 bolt:2 dragon:1'],
 grimgor:['boy:9 gob:3 arch:4 wolf:2 rock:1','black:5 big:5 boy:2 arch:3 troll:2 rock:2','black:8 big:4 troll:3 doom:2 wolf:2'],
 wurrzag:['boy:5 savage:7 arch:4 wolf:2 rock:1','boy:4 savage:4 savageBig:5 arch:3 troll:2 wolf:1','black:4 savage:3 savageBig:6 troll:3 doom:2 spider:1'],
 gorbad:['boy:6 gob:3 arch:4 wolf:3 squig:2 rock:1','big:5 boy:3 wolf:3 troll:3 arch:3 rock:2','black:5 big:4 wolf:3 troll:3 doom:3 spider:1']
};
for(const [id,plans] of Object.entries(focusedArmies))LORDS.find(l=>l.id===id).builds=plans.map(build);
