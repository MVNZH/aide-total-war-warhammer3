/* Campaign index: individual campaign pages checked 2026-12-22.
   Base plans are editorial race-level examples, not tested optimal builds. */
const verifiedSlugs=["tzarina-katarin","miao-ying","zhao-ming","skarbrand","kugath-plaguefather","kairos-fateweaver","nkari","daemon-prince","kostaltyn","boris-ursus","mother-ostankya","yuan-bo","bhashiva","skulltaker","arbaal-the-undefeated","tamurkhan","epidemius","glottkin","the-changeling","dechala","the-masque","belakor","greasus-goldtooth","skrag-the-slaughterer","golgfag-maneater","astragoth-ironhand","drazhoath-the-ashen","zhatan-the-black","archaon-the-everchosen","kholek-suneater","sigvald-the-magnificent","azazel","festus-the-leechlord","valkia-the-bloody","vilitch-the-curseling","karl-franz","balthasar-gelt","volkmar-the-grim","markus-wulfhart","elspeth-von-draken","boris-todbringer","thorgrim-grudgebearer","ungrim-ironfist","belegar-ironhammer","grombrindal","thorek-ironbrow","malakai-makaisson","mannfred-von-carstein","heinrich-kemmler","vlad-von-carstein","isabella-von-carstein","helman-ghorst","neferata","grimgor-ironhide","azhag-the-slaughterer","wurrzag","skarsnik","grom-the-paunch","gorbad-ironclaw","louen-leoncoeur","alberic-de-bordeleaux","fay-enchantress","repanse-de-lyonesse","khazrak-the-one-eye","malagor-the-dark-omen","morghur-the-shadowgave","taurox","orion","durthu","drycha","sisters-of-twilight","wulfrik-the-wanderer","throgg","sayl-the-faithless","tyrion","teclis","alarielle-the-radiant","alith-anar","eltharion","imrik","aislinn","malekith","morathi","crone-hellebron","malus-darkblade","lokhir-fellheart","rakarth","lord-mazdamundi","kroq-gar","tehenhauin","nakai-the-wanderer","gor-rok","tiktaqto","oxyotl","queek-headtaker","lord-skrolk","ikit-claw","deathmaster-snikch","throt-the-unclean","tretch-craventail","thanquol","settra-the-imperishable","high-queen-khalida","grand-hierophant-khatep","arkhan-the-black","luthor-harkon","count-noctilus","aranessa-saltspite","cylostra-direfin","nagash"];
const priorIds=new Set(LORDS.map(l=>l.id));
const campaignRows=`
katarin|Tsarine Katarina|kislev|La Cour de Givre|2|5|Magie de glace et troupes hybrides : ralentis pour prolonger les tirs.
miao|Miao Ying|cathay|Provinces du Nord|1|4|Grand Bastion et défense par le tir.
zhao|Zhao Ming|cathay|Provinces de l’Ouest|1|4|Commerce et alchimie ; combine sa mêlée de dragon avec le soutien des tireurs.
skarbrand|Skarbrand|khorne|Exilés de Khorne|3|5|Enchaîne les batailles.
kugath|Ku’gath Père des Épidémies|nurgle|Véroleurs de Nurgle|3|4|Pestes et attrition ; regroupe les troupes pour exploiter son soutien.
kairos|Kairos le Tisseur de Destins|tzeentch|Oracles de Tzeentch|3|5|Contrôle magique et manipulation ; garde tes barrières en vie entre les engagements.
nkari|N’Kari|slaanesh|Séducteurs de Slaanesh|3|5|Charges latérales et mobilité.
daemon-prince|Prince Démon|daemons|Légion du Chaos|3|4|Personnalise le seigneur et choisis les bénédictions en fonction de ton rôle d’armée.
kostaltyn|Kostaltyn|kislev|La Grande Orthodoxie|2|4|Le soutien religieux favorise une ligne qui dure ; privilégie les Patriarches.
boris|Boris Ursus|kislev|Revivalistes d’Ursun|3|4|Le seigneur de mêlée accompagne les ours ; prépare une réponse aux grandes cibles.
ostankya|Mère Ostankya|kislev|Filles de la Forêt|3|5|Sorcellerie et malédictions ; le recrutement n’est pas celui d’une cour de glace classique.
yuan|Yuan Bo|cathay|La Cour de Jade|2|5|Affaires d’État et dragon polyvalent ; exploite les bonus qui servent la composition choisie.
bhashiva|Bhashiva|cathay|Griffes du Tigre Blanc|3|4|Serments mercenaires et guerriers tigres ; privilégie la mobilité, vérifie les déblocages.
skulltaker|Preneur de Crânes|khorne|Vagabonds rouges|2|5|Chasse les seigneurs ennemis pour renforcer la cape de crânes ; concentre la mêlée sur les cibles de grande valeur.
arbaal|Arbaal l’Invincible|khorne|Prétendants de Khorne|2|5|Défis lointains : choisis les batailles que ton armée peut enchaîner.
tamurkhan|Tamurkhan|nurgle|L’Ost des Vers|2|5|Rallie les chefs et leurs troupes ; appuie la ligne avec les grosses cibles.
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
archaon|Archaon|warriors|Ost de guerre de l’Apocalypse|2|5|Unifie les champions et fais progresser tes guerriers vétérans.
kholek|Kholek Dévore-le-Soleil|warriors|Hérauts des Tempêtes|2|5|Les vassaux renforcent son potentiel ; appuie sa mêlée avec une ligne durable.
sigvald|Sigvald le Magnifique|warriors|L’Ost Décadent|2|4|Duelliste : laisse-le fixer les personnages pendant les charges latérales.
azazel|Azazel|warriors|Les Légions Extatiques|2|5|Séduction et mobilité aérienne ; associe les mortels à du soutien rapide.
festus|Festus la Sangsue|warriors|Les Fécondés|2|5|Pestes et soins prolongent les engagements ; une ligne résistante est rentable.
valkia|Valkia la Sanglante|warriors|Légion de la Reine du Carnage|2|5|Enchaîne les victoires et évite les périodes sans recrutement ; pas de sorcier conventionnel.
vilitch|Vilitch le Maudit|warriors|Marionnettes de l’Anarchie|2|4|Téléportation et magie de Tzeentch ; attaque une menace isolée.
franz|Karl Franz|empire|Reikland|3|5|Politique impériale et armes combinées.
gelt|Balthasar Gelt|empire|L’Ordre Doré|2|5|Collèges de magie et magie du Métal.
volkmar|Volkmar le Sévère|empire|Culte de Sigmar|2|4|Prêtre combattant et Livres de Nagash : fais soutenir la ligne par ses pouvoirs.
wulfhart|Markus Wulfhart|empire|L’Expédition du jagdsmarshall|3|4|Chasseur de monstres ; adapte l’armée au soutien impérial et à l’hostilité locale.
elspeth|Elspeth von Draken|empire|Wissenland et Nuln|2|5|École impériale d’artillerie : priorise les tirs et les améliorations améthyste accessibles.
todbringer|Boris Todbringer|empire|Middenland|3|4|Temple d’Ulric et guerriers du Nord : soutiens sa ligne de mêlée.
thorgrim|Thorgrim le Rancunier|dwarfs|Karaz-a-Karak|2|4|Rancunes et forteresses ; privilégie la tenue de ligne et les tirs protégés.
ungrim|Ungrim Poing de Fer|dwarfs|Karak Kadrin|2|5|Tueur de monstres : privilégie les Tueurs accessibles en complément des tirs.
belegar|Belegar Marteau-de-fer|dwarfs|Clan Angrund|3|4|Reprendre Karak aux Huit Pics ; fais attention aux coûts avant de recruter l’élite.
grombrindal|Grombrindal|dwarfs|Le Throng ancestral|2|4|Les dieux ancestraux offrent des bonus variables ; choisis ceux qui servent ta guerre.
thorek|Thorek Tête en Fer|dwarfs|Expédition de Tête-en-fer|2|5|Runes et artefacts.
malakai|Malakai Makaisson|dwarfs|Maîtres de l’Innovation|2|5|Aventures et machines de guerre : protège les unités à distance et l’Esprit de Grungni.
mannfred|Mannfred von Carstein|vampires|Le Conclave de Drakenhof|3|4|Magie et Livres de Nagash ; ne dépense pas toute la magie sur une cible médiocre.
kemmler|Heinrich Kemmler|vampires|La Légion du Tertre|2|4|Nécromancie et Krell : fixe les menaces avec la masse pendant que les personnages frappent.
vlad|Vlad von Carstein|vampires|Sylvanie|2|5|Seigneur et personnages puissants.
isabella|Isabella von Carstein|vampires|Sylvanie|2|5|Soutien des vampires ; Vlad est son partenaire héros, pas Isabella elle-même.
ghorst|Helman Ghorst|vampires|Caravane des Roses bleues|2|4|Zombies et soins : favorise leur endurance avant d’investir dans l’élite.
neferata|Neferata|vampires|Les sœurs de Lahmia|3|5|Covens et réseau de pouvoir : exploite les actions de héros et la magie.
grimgor|Grimgor Boît’en Fer|greenskins|Les Durs à Kuir’ de Grimgor|2|5|Puissant au contact ; fais fixer les troupes par les Orques pendant ses duels.
azhag|Azhag le Massacreur|greenskins|Zagiteurs d’Os|2|4|Mêlée et magie de la Mort ; concentre les dégâts sur les ennemis prioritaires.
wurrzag|Wurrzag|greenskins|Les Mains sanglantes|2|5|Favorise les Orques sauvages disponibles et la magie du Grand Waaagh!
skarsnik|Skarsnik|greenskins|La Lune Crochue|3|5|Gobelins d’abord ; les Orques se débloquent après Karak aux Huit Pics.
grom|Grom la Panse|greenskins|Haches brisées|2|5|La cuisine renforce les Gobelins ; construis autour des ingrédients et bonus actifs.
gorbad|Gorbad Griff’ Eud’ Fer|greenskins|Orques de Griff’ Eud’ Fer|2|5|L’Plan récompense les combos d’unités : ajuste la composition à la tactique choisie.
louen|Louen Cœur de Lion|bretonnia|Couronne|2|5|Mène les charges chevaleresques ; utilise les paysans pour fixer.
alberic|Albéric de Bordeleaux|bretonnia|Errants de Bordeleaux|3|4|Expédition en Lustrie : prépare tes chevaliers à combattre les monstres.
fay|Fée Enchanteresse|bretonnia|Gasconnie|2|5|Magie de la Vie : préserve tes chevaliers et relance les charges.
repanse|Jeanne de Lyonesse|bretonnia|Chevaliers de Lyonesse|2|4|Croisade désertique : sécurise l’eau et combat les morts-vivants par concentration.
khazrak|Khazrak le Borgne|beastmen|Harde de Khazrak le Borgne|2|4|Embuscades : isole l’armée ennemie et détruis ses tireurs.
malagor|Malagor Mauvais-Présage|beastmen|Émissaire du Désastre|2|5|Sorcier volant : déclenche les sorts sur les groupes fixés.
morghur|Morghur l’Enfant de l’Ombre|beastmen|Harde guerrière de l’Enfant de l’Ombre|2|4|Corruption et mutation : les Rejetons du Chaos peuvent soutenir la ligne.
taurox|Taurox|beastmen|Tribu de Cornegouge|2|5|Enchaîne les victoires par le saccage ; utilise les Minotaures contre les grosses cibles.
orion|Orion|wood|Talsyn|2|5|Chasse sauvage et tir mobile ; évite d’exposer les archers.
durthu|Durthu|wood|Argwylon|2|4|Les esprits forestiers fixent les menaces pour les tirs ; privilégie leur endurance.
drycha|Drycha|wood|Bosquet de guerre du Malheur|3|4|Esprits forestiers et recrutement elfique limité : ne suis pas un build elfique ordinaire.
sisters|Sœurs du Crépuscule|wood|Hérauts d’Ariel|2|5|Tirs aériens et Forge de Daith ; harcèle en maintenant une distance sûre.
wulfrik|Wulfrik le Vagabond|norsca|Marche-mondes|3|4|Champion et invasions : combats rapprochés avec une menace de flanc.
throgg|Throgg|norsca|Croc de l’Hiver|2|4|Trolls et monstres : protège-les des tirs et de l’anti-large.
sayl|Sayl le Perfide|norsca|Dolgans|3|5|Manipulations et rituel noir ; exploite magie et monstres ensemble.
tyrion|Tyrion|elves|Eataine|1|4|Apprentissage des archers et de la ligne.
teclis|Teclis|elves|Ordre des maîtres du savoir|3|5|Sorcellerie : fixe les cibles puis exploite les sorts sans gaspiller les Vents.
alarielle|Alarielle la Radieuse|elves|Avelorn|2|5|Soutien naturel et esprits ; soigne les unités précieuses et défends Ulthuan.
alith|Alith Anar|elves|Nagarythe|2|5|Embuscades et tir de harcèlement : utilise les Guerriers de l’ombre si disponibles.
eltharion|Eltharion le Sinistre|elves|Yvresse|3|5|Captures et Athel Tamarha ; ses Mistwalkers méritent une vérification spécifique.
imrik|Imrik|elves|Chevaliers de Caledor|3|5|Les dragons sont très forts en concentration ; n’en oublie pas la ligne et l’économie.
aislinn|Aislinn|elves|Patrouille Maritime des Hauts Elfes|2|5|Navires-dragon et conquêtes côtières ; exploite la mobilité navale.
malekith|Malékith|darkelves|Naggarond|2|5|Combattant et sorcier : ses forces de tir profitent d’un front stable.
morathi|Morathi|darkelves|Culte du Plaisir|3|5|Magie et corruption de Slaanesh ; privilégie les sorts qui ouvrent la ligne.
hellebron|Hellebron|darkelves|Har Ganeth|3|4|Nuits de Mort : appuie les troupes offensives par des tirs perforants.
malus|Malus Darkblade|darkelves|Hag Graef|3|5|Possession de Tz’arkan : choisis son engagement en fonction de sa transformation.
lokhir|Lokhir Cœur de Pierre|darkelves|L’Effroi Béni|2|5|Arches Noires et corsaires : profite du recrutement embarqué.
rakarth|Rakarth|darkelves|Les Mille Gueules|2|5|Collection de monstres : combine-les avec des tireurs protégés.
mazda|Mazdamundi|lizards|Hexoatl|2|5|Magie Slann : accompagne une ligne de Saurus résistants.
kroq|Kroq-Gar|lizards|Ultimes Défenseurs|2|5|Saurus et chasse aux grosses cibles ; exploite la puissance du seigneur.
tehenhauin|Tehenhauin|lizards|Culte de Sotek|3|4|Skinks et sacrifices : profite des avantages des troupes légères.
nakai|Nakai le Vagabond|lizards|Esprit de la jungle|3|4|Horde et vassal : renforce les Kroxigors selon les bonus et capacités.
gorrok|Gor-Rok|lizards|Itza|1|5|Saurus et Kroak.
tiktaqto|Tiktaq’to|lizards|Tlaqua|3|4|Forces aériennes : contrôle l’espace et attaque les tireurs par plusieurs axes.
oxyotl|Oxyotl|lizards|Fantômes de Pahuax|2|5|Chasse au Chaos par missions ; favorise la mobilité et le harcèlement des Skinks.
queek|Queek Coupe-Têtes|skaven|Clan Mors|2|4|Mêlée et guerriers des clans ; protège les armes spéciales si tu en utilises.
skrolk|Seigneur Skrolk|skaven|Clan Pestilens|3|4|Pestes et prêtres ; fixe l’ennemi pour les sorts et invocations.
ikit|Ikit la Griffe|skaven|Clan Skryre|2|5|Atelier et équipes d’armes.
snikch|Snikch|skaven|Clan Eshin|3|5|Assassinats et unités furtives ; privilégie le flanc et les unités Eshin disponibles.
throt|Throt le Galeux|skaven|Clan Moulder|2|5|Mutations et monstres ; choisis leurs améliorations selon la cible.
tretch|Tretch la-Queue-qui-Frétille|skaven|Clan Rictus|2|4|Troupes et embuscades ; choisis tes combats plutôt que le duel frontal.
thanquol|Thanquol|skaven|Clan Skruten|3|5|Magie et Boneripper : utilise les troupes pour immobiliser les cibles.
settra|Settra l’Impérissable|tomb|Khemri|2|5|Constructions et dynasties : les capacités importent plus que l’entretien.
khalida|Haute Reine Khalida|tomb|Cour de Lybaras|3|4|Archers et poison : écarte les menaces mobiles avant le tir.
khatep|Khatep le Haut Hiérophante|tomb|Exilés de Nehek|3|4|Sorcellerie et position isolée : sécurise les bâtiments qui augmentent tes capacités.
arkhan|Arkhan le Noir|tomb|Fidèles de Nagash|2|5|Troupes mortes-vivantes spécifiques : équilibre la ligne, les soins et les constructions.
harkon|Luthor Harkon|coast|L’Éveillé|2|4|Poudre et pirate : joue avec les couloirs de tir et les possibilités de son navire.
noctilus|Comte Noctilus|coast|La Flotte de Terreur|2|5|Colosses nécrofex et guerre maritime : sécurise la ligne de vue.
aranessa|Aranessa Saumâtre|coast|Pirates de Sartosa|3|4|Recrues de Sartosa et mercenaires : vérifie les troupes spécifiques avant d’investir.
cylostra|Cylostra Mauvaileron|coast|Les Noyés|2|4|Magie des Profondeurs et forces spectrales : concentre les tirs pendant la fixation.
nagash|Nagash|undead|Ost de Nagash|3|5|Rassemble les morts-vivants ; déverrouille d’abord les troupes compatibles avec sa progression.
`.trim().split('\n').map(s=>s.split('|'));
const baseIds={dwarfs:'thorek',empire:'franz',elves:'tyrion',cathay:'miao',skaven:'ikit',lizards:'gorrok',vampires:'vlad',slaanesh:'nkari',khorne:'skarbrand'};
const officialMissing=new Set(['bhashiva','arbaal','epidemius','glottkin','masque','todbringer','neferata','thanquol','nagash']);
const specialLimits={
 ostankya:'L’accès aux unités kislevites classiques est particulier ; vérifie les troupes sylvestres et malédictions.',
 skarsnik:'Avant Karak aux Huit Pics, les Orques sont verrouillés. Ce modèle favorise seulement les Gobelins.', 
 changeling:'Cultes et complots : le plan province classique ne s’applique pas.',
 nakai:'Horde : construis dans la horde, pas dans les provinces du vassal.',
 valkia:'Khorne : pas de sorcier conventionnel. Les marques et promotions de guerre sont spécifiques.',
 elspeth:'Les unités améthyste s’obtiennent avec le mécanisme de sa faction, pas dans un bâtiment ordinaire : vois l’onglet Faction.',
 wurrzag:'Si ta province ne propose pas la chaîne sauvage, exclus les deux variantes sauvages du recrutement.',
 ungrim:'Les Tueurs demandent le sanctuaire adapté. Avant le niveau III, protège tes arbalétriers avec des Guerriers.',
 snikch:'Les coûts et unités Eshin nécessitent un plan de recrutement particulier.',
 throt:'Les mutations de Moulder et les unités du laboratoire ne sont pas simulées.',
 tehenhauin:'Les restrictions et récompenses des sacrifices ne sont pas simulées.',
 'daemon-prince':'Le choix des dieux et les paliers de gloire conditionnent chaque recrutement.',
 nagash:'Ses troupes se débloquent au fil de sa campagne : l’ordre du guide reste indicatif.',
 ghorst:'Les bonus aux zombies sont particulièrement importants : ne remplace pas automatiquement ta masse par des élites.',
 isabella:'Vlad est son héros partenaire ; le modèle commun ne l’inclut pas.',
 glottkin:'Les Jardins de Corruption ne sont pas modélisés.',
 gorbad:'Le moteur ne vérifie pas les combinaisons de L’Plan.',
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
 rakarth:['bleak:2 hydra:+2 spear:2 rider:+2','cors:2 hydra:+2','exec:2 hydra:+2'],
 imrik:['','','sisters:2 dragon:+2']
};
function applyArmyShifts(shifts){
for(const [id,phases] of Object.entries(shifts)){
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
}
applyArmyShifts(signatureShifts);

// TW Database 9.0.4. Grades and quantities are editorial. Local availability
// still depends on the active campaign and building variant.
DB.dwarfs.units.push(
 U('slayer','Tueurs','Slayers','shock',3,'A','large fast','Intercepte les monstres sur une aile. Garde les Tueurs hors du feu pendant l’approche.'),
 U('giantSlayer','Tueurs de Géants','Giant Slayers','shock',4,'A','large armor','Contre les grandes cibles blindées, attaque après que ta ligne les a immobilisées.'));
DB.darkelves.units.push(U('witch','Furies','Witch Elves','shock',2,'A','infantry fast','Attaque le côté déjà engagé. Les exposer en premier laisse aux tireurs le temps de les viser.'));
DB.greenskins.units.push(
 U('savage','Orques sauvages','Savage Orcs','shock',1,'A','infantry','Si Musta Fieldz propose la variante sauvage, garde les charges pour les unités déjà occupées.'),
 U('savageBig','Orques sauvages Kosto',"Savage Orc Big 'Uns",'shock',3,'A','large infantry','Avec la chaîne sauvage accessible, charge en deuxième vague sur les grandes cibles.'));
const focusedArmies={
 dechala:['marauder:8 spears:4 hell:4 daemon:3','marauder:5 spears:4 hell:4 chariot:2 exalted:3 alluress:1','spears:4 hell:4 chariot:2 exalted:5 keeper:2 fiends:1 alluress:1'],
 masque:['marauder:4 spears:4 daemon:7 hell:2 furies:2','spears:5 daemon:4 exalted:5 heart:2 fiends:2 alluress:1','spears:4 exalted:8 heart:3 fiends:2 keeper:1 alluress:1'],
 thorgrim:['warriors:9 q:5 grudge:2 thunder:2 thane:1','longbeards:6 hammer:2 q:4 thunder:3 cannon:2 eng:1 rune:1','iron:6 hammer:3 thunder:4 organ:2 cannon:1 thane:1 rune:1 eng:1'],
 ungrim:['warriors:10 q:4 thunder:2 grudge:2 thane:1','longbeards:5 slayer:5 q:4 grudge:2 cannon:1 thane:1 rune:1','iron:5 slayer:3 giantSlayer:4 thunder:3 cannon:2 rune:1 thane:1'],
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

 // Priorités éditoriales et repères TW Database 9.0.4. Les identifiants de sauvegarde restent stables.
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
// [compétence, rang, justification, tactique, trois armées, branche de soutien]
const INDIVIDUAL_PLANS={
 tyrion:["Majesty of Ulthuan",12,"Le commandement de proximité aide tes lanciers à tenir. Ce choix exclut Bloodline of Aenarion.","Garde Tyrion près du point de rupture et laisse les archers tirer sur le flanc découvert.",["spears:9 archers:8 riders:2","spears:2 seaguard:7 archers:5 bolt:2 riders:1 noble:1 mage:1","phoenix:7 sisters:4 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1"],["Inspiring Presence","Combined Elites",["spears","archers","riders","seaguard"]]],
 teclis:["Sublime Focus",7,"Augmente la réserve pour les longues batailles et limite le risque de fiasco.","Ralentis la progression ennemie devant les archers. Évite de doubler les dépenses de magie avec un second lanceur.",["spears:7 archers:10 riders:2","spears:5 seaguard:4 archers:2 bolt:2 riders:1 noble:1 mage:1 sisters:3","phoenix:3 sisters:8 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1"],["Inspiring Presence","Militia Master",["spears","archers","seaguard"]]],
 alarielle:["Touch of the Everqueen",12,"Le bonus de mêlée contre les morts-vivants reste situationnel. Diffère ce point si tu combats surtout des vivants.","Concentre les tirs des Sœurs sur une cible à la fois et garde les lanciers à portée de soutien.",["spears:10 archers:7 riders:2","spears:5 seaguard:4 archers:1 bolt:2 riders:1 noble:1 mage:1 sisters:4","phoenix:5 sisters:8 bolt:2 princes:1 dragon:1 noble:1 mage:1"],["Inspiring Presence","Bow Master",["sisters","archers"]]],
 alith:["Infiltration",8,"La dissimulation permet à Alith de changer de position sans révéler immédiatement son angle de tir.","Décale les Guerriers des Ombres sur un seul flanc. Replie-les dès que des cavaliers se détachent.",["spears:6 archers:9 riders:4","spears:5 seaguard:4 bolt:2 riders:1 noble:1 mage:1 shadow:5","phoenix:5 sisters:2 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1 shadow:4"],["Inspiring Presence","Bow Master",["shadow","archers"]]],
 eltharion:["Storm of Blades",12,"La vitesse et les dégâts perforants aident Eltharion à intercepter une cible blindée.","La Garde maritime peut arrêter une charge. Garde une seconde ligne libre pour tirer.",["spears:8 archers:6 riders:2 seaguard:3","spears:1 seaguard:8 archers:5 bolt:2 riders:1 noble:1 mage:1","phoenix:5 sisters:3 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1 seaguard:3"],["Inspiring Presence","Bow Master",["seaguard"]]],
 imrik:["Dragonpact",16,"Le sort lié donne une option contre un groupe immobilisé. Il ne rend pas les dragons moins chers.","Engage les Princes avant les dragons pour éviter de poser tous tes monstres sur des lances.",["spears:8 archers:7 riders:4","spears:5 seaguard:4 archers:3 bolt:2 riders:3 noble:1 mage:1","phoenix:5 sisters:2 swordmaster:2 bolt:2 princes:3 dragon:3 noble:1 mage:1"],["Dragonhorn","Militia Master",["spears","archers","seaguard"]]],
 aislinn:["Naval Discipline",10,"La mêlée de l’armée profite du bonus en attaque. Ne le compte pas dans une bataille défensive.","Avance par demi-lignes avec la Garde maritime pour couvrir les unités qui se déplacent.",["spears:5 archers:9 riders:2 seaguard:3","spears:5 seaguard:8 archers:1 bolt:2 riders:1 noble:1 mage:1","phoenix:2 sisters:6 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1 seaguard:3"],["Inspiring Presence","Bow Master",["seaguard"]]],
 miao:["Ranged Discipline",7,"La résistance aux projectiles protège Miao lorsqu’elle attire les tirs. Elle ne protège pas les arbalétriers.","Échelonne tes tireurs pour éviter qu’une percée bloque toute la ligne.",["peasants:5 pbow:10 jade:2 cannon:1 lancers:1","jade:3 jadehal:2 cross:9 cannon:2 lancers:1 alchemist:1 astromancer:1","guard:5 celestial:7 crane:2 rocket:2 cannon:1 alchemist:1 lancers:1"],["Inspiring Presence","Sure Aim",["pbow","cross","celestial"]]],
 zhao:["Master of Alchemy",9,"Master of Alchemy demande la forme humaine. Prévois son utilisation avant la transformation.","Fixe le centre avec les Jades et garde une Sentinelle pour repousser la percée.",["peasants:7 pbow:5 jade:5 cannon:1 lancers:1","jade:5 jadehal:4 cross:5 cannon:2 lancers:1 alchemist:1 astromancer:1","guard:5 celestial:4 crane:2 rocket:2 cannon:1 sentinel:3 alchemist:1 lancers:1"],["Inspiring Presence","Unyielding",["peasants","jade","jadehal","guard"]]],
 yuan:["Celestial Administration",12,"Le délai réduit entre les sorts sert si tu disposes encore de Vents. Garde une réserve pour le second engagement.","Les canons forcent l’approche. La garde doit laisser des couloirs de tir.",["peasants:7 pbow:6 jade:4 cannon:1 lancers:1","jade:5 jadehal:2 cross:5 cannon:4 lancers:1 alchemist:1 astromancer:1","guard:7 celestial:4 crane:2 rocket:2 cannon:1 sentinel:1 alchemist:1 lancers:1"],["Inspiring Presence","Unyielding",["peasants","jade","jadehal","guard"]]],
 bhashiva:["Desert Tigress",12,"La victoire rend du mouvement. Vérifie la distance de retour avant de poursuivre une seconde armée.","Garde les lanciers montés hors de vue si possible et charge quand les tireurs ennemis se découvrent.",["peasants:5 pbow:8 jade:2 cannon:1 lancers:3","jade:5 jadehal:2 cross:4 cannon:2 lancers:4 alchemist:1 astromancer:1","guard:5 celestial:3 crane:2 rocket:2 cannon:1 sentinel:1 alchemist:1 lancers:4"],["Inspiring Presence","Unyielding",["peasants","jade","jadehal","guard"]]],
 gorrok:["Blessing of Quetzl",10,"La baisse d’entretien des Saurus et Gardes du Temple justifie Quetzl pour ce noyau. Les autres bénédictions deviennent indisponibles.","Laisse Gor-Rok retenir un point de la ligne pour que Kroak puisse viser les regroupements.",["skink:3 saurus:9 spears:3 skirm:2 cold:1 kroak:1","saurus:9 spears:4 cham:1 krox:2 basti:1 scar:1 kroak:1","guard:6 saurus:4 steg:3 carno:1 krox:2 basti:1 scar:1 kroak:1"],["Inspiring Presence","Proud Warrior",["saurus"]]],
 mazda:["Reserves of Eldritch Energy",4,"Le minimum de réserve magique augmente. C’est utile quand les vents sont faibles.","Laisse les Bastiladons ralentir le centre et conserve les sorts de zone pour la deuxième vague.",["skink:3 saurus:7 spears:5 skirm:2 cold:1 scar:1","saurus:5 spears:4 cham:3 krox:2 basti:3 scar:2","guard:5 saurus:2 steg:5 carno:2 krox:2 basti:1 scar:2"],["Inspiring Presence","Sacred Guardian",["guard","krox"]]],
 kroq:["Honoured Elder",20,"La baisse d’entretien récompense une armée qui conserve ses Saurus sur plusieurs provinces.","Les Saurus retiennent la ligne pendant que les Carnosaures isolent les grandes cibles.",["skink:2 saurus:10 spears:3 skirm:2 cold:1 scar:1","saurus:7 spears:6 cham:1 krox:2 basti:1 scar:2","guard:5 saurus:4 steg:3 carno:4 basti:1 scar:2"],["Inspiring Presence","Proud Warrior",["saurus"]]],
 tehenhauin:["Fanatic",12,"Fanatic renforce le seigneur au contact mais ferme Promises of Reconstruction. Privilégie cette autre option si tu reconstruis.","Tire avec les Skinks puis recule derrière les unités solides avant le contact.",["skink:8 saurus:1 spears:3 skirm:5 cold:1 scar:1","saurus:2 spears:2 cham:3 krox:2 basti:1 scar:2 skink:5 skirm:2","guard:2 steg:3 carno:2 krox:2 basti:1 scar:2 skink:2 cham:5"],["Inspiring Presence","Sacred Guardian",["guard","krox"]]],
 nakai:["First Spawning",10,"Après Legendary Warrior, First Spawning apporte la frénésie aux Kroxigors. Protège leur moral pour la conserver.","Fais frapper les Kroxigors à travers ton écran d’infanterie au lieu de les exposer seuls.",["skink:3 saurus:5 spears:4 skirm:3 cold:1 scar:1 krox:2","saurus:3 spears:4 cham:1 krox:8 basti:1 scar:2","guard:3 saurus:1 steg:3 carno:2 krox:7 basti:1 scar:2"],["Inspiring Presence","Sacred Guardian",["guard","krox"]]],
 tiktaqto:["Precision Strike",12,"Avec Drop Sphere of Tepok, Precision Strike favorise les batailles que tu engages.","Envoie les Téradons sur les tireurs occupés. Renonce au survol si plusieurs régiments peuvent les viser.",["skink:3 saurus:7 spears:3 skirm:2 cold:1 scar:1 terra:2","saurus:3 spears:4 cham:3 krox:2 basti:1 scar:2 terra:4","guard:5 steg:3 carno:2 krox:2 basti:1 scar:2 terra:4"],["Inspiring Presence","Swift Rider",["terra"]]],
 oxyotl:["Ancient Knowledge",12,"Les gemmes de sanctuaire et l’expérience gagnées chaque tour rendent cette priorité intéressante tôt.","Sépare les Caméléons en deux groupes dont un seul attire la poursuite.",["skink:5 saurus:1 spears:3 skirm:2 cold:1 scar:1 cham:6","saurus:3 spears:2 cham:9 krox:2 basti:1 scar:2","guard:3 steg:2 carno:2 krox:2 basti:1 scar:2 cham:7"],["Inspiring Presence","Sacred Guardian",["guard","krox"]]],
 queek:["Warpstone Weapon",13,"Les attaques magiques et perforantes renforcent Queek contre une cible résistante. Ce bonus est personnel.","Engage tes Vermines de Choc sur un front court et garde une ouverture pour les armes à feu.",["clan:12 spear:3 sling:2 warp:2","clan:5 jezzail:2 plague:2 cannon:1 storm:7 engi:1 priest:1","storm:9 ratling:3 jezzail:2 plague:1 cannon:1 doom:1 engi:1 priest:1"],["Inspiring Presence","Respected & Feared",["storm"]]],
 skrolk:["Plaguelord",6,"Le premier point ouvre de la capacité pour les Prêtres de la peste. Vérifie si tu peux déjà en recruter.","Laisse les Moines passer par les côtés une fois les tirs adverses absorbés.",["clan:10 spear:3 sling:2 warp:2 slave:2","clan:5 ratling:1 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1 monks:4","storm:4 ratling:1 jezzail:3 plague:3 cannon:1 doom:1 engi:1 priest:1 monks:4"],["Inspiring Presence","Respected & Feared",["monks"]]],
 snikch:["From the Shadows",16,"From the Shadows ajoute une capacité à surveiller lorsque tu engages Snikch loin de sa ligne.","Les Coureurs attirent les gardes du corps. Snikch ne doit s’engager qu’une fois sa cible isolée.",["clan:5 spear:3 sling:7 warp:2 slave:2","clan:5 ratling:1 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1 runners:4","storm:4 ratling:5 jezzail:3 cannon:1 doom:1 engi:1 priest:1 runners:3"],["Inspiring Presence","Infiltrator",["sling","runners"]]],
 throt:["Remouldered",12,"Le gain de points de vie profite à Throt lui-même. Ne le compte pas sur les Rats-Ogres.","Fais charger les Rats-Ogres derrière les Guerriers des Clans et retire les blessés.",["clan:11 spear:3 sling:1 warp:2 slave:2","clan:5 ratling:1 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1 rats:4","storm:4 ratling:5 jezzail:3 cannon:1 doom:1 engi:1 priest:1 rats:3"],["Inspiring Presence","Moulder Knowledge",["rats"]]],
 tretch:["Tretch's Raiders",10,"Le bonus de charge des Vermines de Choc récompense une contre-charge préparée.","Garde les Vermines en retrait puis attaque une aile déjà engagée.",["clan:8 spear:5 sling:2 warp:2 slave:2","clan:5 ratling:1 jezzail:3 plague:2 cannon:1 storm:5 engi:1 priest:1","storm:6 ratling:5 jezzail:1 plague:3 cannon:1 doom:1 engi:1 priest:1"],["Inspiring Presence","Respected & Feared",["storm"]]],
 thanquol:["Blessings of the Horned Rat",12,"Les utilisations supplémentaires de Warpstone Addiction sont à répartir sur les engagements longs.","Place les lance-feu en biais. Coupe leur tir quand tes propres troupes ferment l’angle.",["clan:6 spear:3 sling:6 warp:2 slave:2","clan:5 ratling:3 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1 warp:2","storm:4 ratling:3 jezzail:3 plague:3 cannon:1 doom:1 engi:1 priest:1 warp:2"],["Inspiring Presence","Pack Leader",["clan"]]],
 vlad:["Loremaster, Lore of Vampires",9,"Le coût réduit de Curse of Years sert si tu affaiblis les ennemis au contact de Vlad.","Maintiens une ligne serrée autour du couple puis lance les chevaliers sur l’arrière.",["zombie:8 skel:3 spear:4 bats:2 necro:1 isabella:1","grave:7 gravegw:2 horror:3 spear:2 black:2 necro:1 wight:1 isabella:1","grave:4 gravegw:3 horror:3 blood:4 terror:1 vargh:1 necro:1 wight:1 isabella:1"],["Aura of Supremacy","The Unliving Host",["zombie","grave"]]],
 mannfred:["Loremaster, Lore of Vampires",9,"La réduction de coût du domaine des Vampires laisse davantage de magie pour soutenir la ligne.","Attends que les hallebardes soient engagées avant de faire plonger les monstres volants.",["zombie:6 skel:3 spear:4 bats:4 necro:2","grave:5 gravegw:2 horror:5 spear:2 black:2 necro:2 wight:1","grave:4 gravegw:3 horror:3 blood:2 terror:3 vargh:1 necro:2 wight:1"],["Aura of Supremacy","The Unliving Host",["zombie","grave"]]],
 kemmler:["Barrow Kings",10,"Barrow Kings aide les actions des Rois Revenants sur la carte. Diffère le point si tous restent intégrés.","Les Gardes des Cryptes donnent le temps de lancer les sorts. Protège Kemmler avec une réserve.",["zombie:2 skel:9 spear:4 bats:2 necro:2","grave:8 gravegw:4 spear:2 black:2 necro:2 wight:1","grave:6 gravegw:5 horror:3 terror:1 vargh:1 necro:2 wight:1"],["Aura of Supremacy","The Unliving Host",["zombie","grave"]]],
 isabella:["Midnight's Children",12,"Le commandement supplémentaire limite les risques pour les Chauves-souris et les Vargheists engagés loin du centre.","Groupe les volants pour éliminer une batterie avant de passer à la suivante.",["zombie:3 skel:5 spear:4 bats:5 necro:2","grave:5 gravegw:1 horror:3 spear:2 black:2 necro:2 wight:1 vargh:3","grave:4 gravegw:1 horror:3 blood:2 terror:1 vargh:5 necro:2 wight:1"],["Aura of Supremacy","Creatures of the Night",["horror","vargh","terror"]]],
 ghorst:["Morbid Reunion",4,"Les cadavres supplémentaires après bataille facilitent la reconstitution de tes écrans locaux.","Échelonne les Zombies pour éviter qu’un sort de zone touche toutes les réserves.",["zombie:14 skel:1 bats:2 necro:2","zombie:14 grave:1 horror:2 necro:2","zombie:12 gravegw:2 horror:3 necro:2"],["Aura of Supremacy","The Unliving Host",["zombie","grave"]]],
 neferata:["Court of the Veiled Queen",12,"Le rang initial des Vampires lahmianes est plus intéressant avant une vague de recrutement.","Les chevaliers coupent la retraite. Laisse une escorte près des personnages fragiles.",["zombie:4 skel:5 spear:6 bats:2 necro:2","grave:5 gravegw:2 horror:3 spear:2 black:4 necro:2 wight:1","grave:4 gravegw:2 horror:3 blood:5 terror:1 vargh:1 necro:2 wight:1"],["Aura of Supremacy","The Unliving Host",["zombie","grave"]]],
 skarbrand:["Rage Incarnate",13,"Rage Incarnate remplace Rage Embodied. Relis la capacité avant ta première charge pour anticiper le changement.","Fais ouvrir une brèche par Skarbrand puis dirige les démons vers les fantassins exposés.",["warrior:6 blood:9 hounds:3 furies:1","warrior:5 exalted:9 hounds:3 skull:1 gore:1","warrior:3 exalted:5 crushers:3 minotaur:4 thirster:2 skull:1 gore:1"],["Inspiring Presence","Skulltakers",["blood","exalted","crushers"]]],
 skulltaker:["Bloody Onslaught",12,"Les points de vie et la récupération bénéficient au seigneur. Ne prolonge pas un duel si son escorte cède.","Les chiens coupent la route des renforts pendant la chasse au personnage.",["warrior:8 blood:5 hounds:5 furies:1","warrior:3 exalted:7 spawn:2 hounds:5 skull:1 gore:1","warrior:3 exalted:5 crushers:5 minotaur:2 thirster:2 skull:1 gore:1"],["Dominating Presence","Skulltakers",["blood","exalted","crushers"]]],
 arbaal:["Eye of Khorne",12,"Pouvoir récupérer en territoire étranger facilite les offensives loin de tes bases.","Avance avec un centre solide et garde les cavaliers pour une deuxième charge.",["warrior:11 blood:4 hounds:3 furies:1","warrior:8 exalted:4 spawn:2 hounds:3 skull:1 gore:1","warrior:5 exalted:2 crushers:6 minotaur:2 thirster:2 skull:1 gore:1"],["Dominating Presence","Skulltakers",["blood","exalted","crushers"]]],
 katarin:["Ice Mistress",12,"La baisse du coût des sorts et des délais du domaine de la Glace favorise les contrôles répétés.","Ralentis les menaces rapides à portée de tes archers au lieu de lancer tes sorts dès le départ.",["kos:11 ksp:4 arm:2 der:2","arm:5 strel:4 ice:7 wing:1 ksp:2","tzar:5 ice:8 strel:3 bear:1 grom:1 elem:1"],["Inspiring Presence","Firing Drills",["kos","arm","strel"]]],
 kostaltyn:["Orthodoxy in Action",20,"La réduction de coût des bâtiments de l’Orthodoxie rapporte surtout si plusieurs constructions sont prévues.","Ancre les tireurs derrière deux groupes solides. Garde des espaces pour les Streltsi.",["kos:6 ksp:4 arm:7 der:2","arm:8 strel:4 ice:2 wing:3 ksp:2","tzar:8 ice:3 strel:3 bear:3 grom:1 elem:1"],["Inspiring Presence","Firing Drills",["kos","arm","strel"]]],
 boris:["Khan-King",20,"La hausse des points d’allégeance dépend des alliances avec Kislev. Diffère ce choix en campagne solitaire.","Les ours servent de réserve contre les grandes unités avant de poursuivre les tireurs.",["kos:7 ksp:4 arm:4 der:4","arm:5 strel:4 ice:3 wing:5 ksp:2","tzar:5 ice:3 strel:3 bear:6 grom:1 elem:1"],["Inspiring Presence","Firing Drills",["kos","arm","strel"]]],
 ostankya:["Boszorka's Wrath",12,"Les maléfices prolongés permettent de maintenir un groupe affaibli pendant le tir.","Utilise les Derviches pour entraîner un poursuivant devant les Kossars. Garde les ours pour percer un côté.",["kos:6 ksp:4 arm:4 der:5","arm:3 strel:4 ice:7 wing:3 ksp:2","tzar:3 ice:6 strel:3 bear:3 grom:1 elem:3"],["Inspiring Presence","Firing Drills",["kos","arm","strel"]]],
 kugath:["Nurgling Tide",12,"Le recrutement et le remplacement des pertes démoniaques deviennent plus faciles. Vérifie la réserve du cycle.","Les Nurglings achètent du temps pour les tirs. Évite de les poursuivre hors de portée des soutiens.",["nurg:10 plague:5 dog:1 toad:3","plague:6 ex:4 for:1 beast:4 spawn:2 fly:2","ex:6 for:3 spawn:1 soul:5 unclean:2 fly:2"],["Inspiring Presence","Armour of Malady",["nurg","plague","for"]]],
 tamurkhan:["Relentless Pursuer",10,"La vitesse accrue et la fatigue réduite facilitent une approche sous le feu.","Garde une aile de Crapauds pour exploiter la brèche ouverte par le seigneur.",["nurg:6 plague:5 dog:3 toad:5","plague:4 ex:4 for:5 beast:2 spawn:2 fly:2","ex:4 for:3 spawn:5 soul:3 unclean:2 fly:2"],["Inspiring Presence","Armour of Malady",["nurg","plague","for"]]],
 epidemius:["Tally of Pestilence",12,"Le passif Tally of Pestilence mérite un point avant les longues batailles. Consulte son compteur en combat.","Les Portepestes retiennent le centre. Évite de disperser ton soutien sur deux combats éloignés.",["nurg:8 plague:7 dog:3 toad:1","plague:6 ex:6 for:1 beast:2 spawn:2 fly:2","ex:8 for:3 spawn:1 soul:3 unclean:2 fly:2"],["Inspiring Presence","Armour of Malady",["nurg","plague","for"]]],
 kairos:["Oracle of Eternity",14,"Le renforcement de la barrière offre une marge pour décrocher entre deux interventions.","Éloigne Kairos des tirs pendant que les Horreurs provoquent un regroupement.",["blue:8 pink:7 fury:4","for:4 pink:6 flam:5 scream:2 spawn:2","for:3 ex:6 flam:4 scream:2 soul:1 lord:3"],["Inspiring Presence","Accursed Horrors",["blue","pink","ex"]]],
 changeling:["Adherents of the Trickster",12,"Guardian prend de la valeur quand plusieurs personnages restent proches. À différer sans héros intégrés.","Les unités mobiles occupent les tireurs pendant que le groupe de personnages approche.",["blue:9 pink:4 fury:6","for:6 pink:4 flam:3 scream:4 spawn:2","for:5 ex:6 flam:2 scream:4 soul:1 lord:1"],["Inspiring Presence","Accursed Horrors",["blue","pink","ex"]]],
 belakor:["The Dark Master",5,"The Dark Master donne une option active tôt. Vérifie la cible autorisée avant d’exposer le seigneur.","Les chevaliers rejoignent la cible de Be’lakor seulement après l’engagement des lances.",["mar:7 great:6 dog:6","war:6 halb:4 gw:2 knight:5 troll:2","chosen:5 chhal:4 chgw:2 knight:6 champ:2"],[]],
 archaon:["The Grand Marshal of Chaos",12,"L’expérience accrue profite aux vétérans que tu gardes en vue des promotions.","Préserve les bandes expérimentées en les retirant avant la déroute.",["mar:11 great:6 dog:2","war:8 halb:4 gw:4 knight:3","chosen:7 chhal:4 chgw:4 knight:2 champ:2"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 kholek:["A Moving Mountain",12,"La masse augmente et les dégâts d’arme progressent en siège. Distingue les deux effets en bataille ouverte.","Fais entrer les Dragons-Ogres par une brèche dégagée et retiens les hallebardiers ailleurs.",["mar:7 great:8 dog:4","war:6 halb:4 gw:2 knight:3 troll:2 dragonOgre:2","chosen:2 chhal:4 chgw:4 knight:4 champ:2 dragonOgre:3"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 sigvald:["Egomaniacal",12,"Le commandement bénéficie à la ligne et les tributs aux campagnes avec vassaux.","Laisse Sigvald absorber le contact puis enveloppe sa cible avec les Élus.",["mar:12 great:3 dog:4","war:9 halb:4 gw:1 knight:3 troll:2","chosen:8 chhal:4 chgw:1 knight:4 champ:2"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 azazel:["Unmatched Beauty",12,"La réduction du coût de Phantasmagoria prend de la valeur si tu utilises déjà ce sort.","Synchronise l’arrivée d’Azazel avec la cavalerie. Voler seul au-dessus des tireurs le met en danger.",["mar:9 great:4 dog:6","war:6 halb:2 gw:4 knight:5 troll:2","chosen:3 chhal:4 chgw:4 knight:6 champ:2"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 festus:["Sage of Contagion",12,"Le rabais sur les infections est local. Prépare la peste dans la province du seigneur.","Garde les Ogres de la Peste près des soutiens et retire-les avant la chute du moral.",["mar:12 great:6 dog:1","war:6 halb:4 gw:4 knight:1 troll:4","chosen:5 chhal:4 chgw:4 knight:2 champ:4"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 valkia:["Bringer of Glory",12,"Le bonus de rang des Maraudeurs aide à renouveler les bandes sans attendre des unités d’élite.","Fixe les boucliers ennemis avant de lancer les armes lourdes sur leur côté.",["mar:6 great:9 dog:4","war:6 halb:1 gw:7 knight:3 troll:2","chosen:5 chhal:1 chgw:7 knight:4 champ:2"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 vilitch:["Sword & Sorcery",12,"La barrière supplémentaire protège Vilitch. Laisse-la remonter entre deux engagements.","Garde les hallebardiers en réserve pour empêcher la cavalerie d’atteindre le sorcier.",["mar:11 great:4 dog:4","war:6 halb:6 gw:4 knight:1 troll:2","chosen:5 chhal:6 chgw:4 knight:2 champ:2"],["Dominating Presence","Chaos Vanguard",["war","chosen"]]],
 greasus:["Impressive Wealth",10,"Le recrutement moins cher et le rang initial supérieur sont rentables juste avant une levée importante.","Laisse les Gnoblars fixer les lances avant de faire charger les Ventres-durs.",["gnob:7 bull:7 dual:2 trap:2 cat:1","bull:3 iron:8 lead:4 mourn:2 scrap:2","bull:1 iron:8 lead:4 mourn:3 stone:2 blast:1"],["Inspiring Presence","Best Eaterz",["iron"]]],
 skrag:["Renowned Feastmaster",10,"La régénération du seigneur et la récupération de l’armée aident à enchaîner les batailles.","Envoie les Cannibales sur les tireurs isolés. Conserve des Ogres entre Skrag et les grandes cibles.",["gnob:5 bull:5 dual:4 trap:2 cat:1 gorger:2","bull:3 iron:5 lead:4 mourn:2 scrap:2 gorger:3","bull:1 iron:5 lead:4 mourn:3 stone:2 blast:1 gorger:3"],["Inspiring Presence","Beasts of the Mountains",["cat","stone","gorger"]]],
 golgfag:["Keep Walkin'",10,"Le mouvement et la fatigue réduite aident à rejoindre un contrat puis à combattre après la marche.","Décale les tireurs sur un côté pour qu’ils gardent un angle derrière les Ogres.",["gnob:5 bull:5 dual:4 trap:4 cat:1","bull:4 iron:5 lead:6 mourn:2 scrap:2","bull:4 iron:3 lead:4 mourn:3 stone:2 blast:3"],["Inspiring Presence","Tools of Destruction",["scrap","lead"]]],
 astragoth:["Basalt Body",12,"Le gain de réserve magique par tour prépare les combats successifs. Surveille les Vents avant de repartir.","Le centre résiste pendant que les Centaures-Taureaux menacent les ailes.",["lab:2 orc:6 hob:4 hb:5 blun:2","war:8 hob:1 blun:5 magma:3 hb:2","guard:6 fire:3 blun:3 bull:4 dread:2 magma:1"],["Inspiring Presence","Firing Drills",["hb","blun","fire"]]],
 drazhoath:["Towering Heights",12,"La réduction locale du temps de construction sert avant de lancer plusieurs chantiers longs.","Laisse aux glaives de feu une ligne de tir sur les unités qui évitent les projectiles de magma.",["lab:2 orc:4 hob:4 hb:5 blun:4","war:6 hob:1 blun:5 magma:5 hb:2","guard:4 fire:7 blun:3 bull:2 dread:2 magma:1"],["Inspiring Presence","Firing Drills",["hb","blun","fire"]]],
 zhatan:["Brutality of Zharr",12,"Le bonus personnel contre les grandes cibles justifie de garder Zhatan près des machines menacées.","Réserve les tromblons aux cibles proches. Décale les machines si le relief coupe leur tir.",["lab:4 orc:2 hob:4 hb:7 blun:2","war:4 hob:3 blun:7 magma:3 hb:2","guard:6 fire:3 blun:3 bull:2 dread:4 magma:1"],["Inspiring Presence","Firing Drills",["hb","blun","fire"]]],
 louen:["The Army of the King",10,"La récupération des chevaliers réduit le temps entre deux offensives. Vérifie leurs vœux avant d’augmenter leur nombre.","Charge en deux vagues pour qu’une unité fraîche couvre le retrait de l’autre.",["spears:8 bow:4 yeo:2 err:5","pil:2 bow:4 realm:8 quest:3 treb:2","guard:5 grail:8 quest:1 hippo:3 treb:2"],["Inspiring Presence","Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]]],
 alberic:["Lead from the Front",10,"L’aura de commandement aide les paysans si Alberic reste au contact du centre.","Garde une aile montée pour intercepter les renforts et laisse les archers couvrir le centre.",["spears:6 bow:6 yeo:4 err:3","pil:5 bow:2 realm:5 quest:5 treb:2","guard:3 grail:6 quest:3 hippo:5 treb:2"],["Inspiring Presence","Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]]],
 fay:["Loremaster, Lore of Life",10,"Le rabais sur la version améliorée du sort « Dwellers Below » devient utile une fois le sort disponible.","Retiens les ennemis devant la ligne et soigne les chevaliers de valeur avant de perdre des figurines.",["spears:8 bow:8 yeo:2 err:1","pil:5 bow:6 realm:5 quest:1 treb:2","guard:7 grail:6 quest:1 hippo:3 treb:2"],["Inspiring Presence","Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]]],
 repanse:["The People's Hero",9,"Les dégâts perforants supplémentaires profitent aux fantassins. Investis tôt si les paysans combattent encore en nombre.","Envoie les pèlerins au soutien de Repanse et garde la cavalerie pour l’enveloppement.",["spears:10 bow:6 yeo:2 err:1","pil:7 bow:4 realm:5 quest:1 treb:2","guard:5 grail:3 quest:3 hippo:3 treb:2 pil:3"],["Inspiring Presence","Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]]],
 khazrak:["Bestial Cunning",12,"Les bonus de mêlée dépendent de l’embuscade. Ne les compte pas dans un assaut normal.","Bloque les deux extrémités de la colonne puis concentre les Centigors sur les tireurs.",["ungor:7 raiders:7 hounds:5","gor:6 best:4 cent:5 razor:2 mino:2","gor:5 best:4 mino:3 cent:4 cygor:2 ghorgon:1"],["Presence of Morrslieb","Leader of the Raucous Host",["cent"]]],
 malagor:["Something Wicked This Way Comes",12,"Le premier point réduit le commandement ennemi dans la région. Combine cet effet avec une attaque arrière.","Les chiens poursuivent les unités en fuite pour éviter leur retour.",["ungor:7 raiders:5 hounds:7","gor:8 best:2 cent:5 razor:2 mino:2","gor:3 best:4 mino:5 cent:2 cygor:4 ghorgon:1"],["Presence of Morrslieb","Beastlord’s Spite",["raiders","cygor"]]],
 morghur:["Ardour of Fury",12,"Ardour of Fury apporte Primal Fury à l’armée. Surveille son activation sur les fiches pendant la mêlée.","Les Rejetons du Chaos retiennent les ennemis pendant que les Gors débordent.",["ungor:11 raiders:5 hounds:3","gor:5 best:4 cent:3 razor:2 mino:2 chaosSpawn:3","gor:5 best:4 mino:2 cent:2 cygor:2 ghorgon:1 chaosSpawn:3"],["Presence of Morrslieb","Freakish Mutations",["chaosSpawn"]]],
 taurox:["Bullish Mettle",5,"Bullish Mettle protège Taurox au contact et exclut Orgy of Slaughter. Prends la défense pour apprendre les charges.","Fractionne les Minotaures en deux groupes pour éviter un seul amas de cibles.",["ungor:11 raiders:3 hounds:5","gor:4 best:4 cent:3 razor:2 mino:6","gor:2 best:4 mino:8 cent:2 cygor:2 ghorgon:1"],["Presence of Morrslieb","Hoofed Heavyweights",["mino"]]],
 orion:["Speed of the Hunter",10,"La vitesse profite aux unités elfiques. Ne compte pas sur elle pour accélérer les esprits forestiers.","Menace les tireurs avec les Cavaliers Sauvages puis reviens protéger tes archers.",["et:6 dry:1 glade:8 rider:4","kin:2 et:4 star:6 ward:2 wild:5","kin:2 way:7 wild:6 treeman:2 dragon:2"],["Inspiring Presence","Striking Branches",["rider","wild"]]],
 durthu:["Skin of the Woods",8,"La sauvegarde supplémentaire concerne les Lémures. Attends d’en avoir avant de prendre le point.","Les Lémures retiennent l’adversaire pendant que Durthu s’occupe de la plus grosse menace.",["et:6 dry:6 glade:5 rider:2","kin:7 et:4 star:3 ward:2 wild:3","kin:5 way:4 wild:3 treeman:5 dragon:2"],["Inspiring Presence","Ancient Bark",["kin","treeman"]]],
 sisters:["Inseverable",12,"La protection et la récupération après blessure réduisent le risque des interventions aériennes.","Les Faucons changent d’aile rapidement. Ne les laisse pas stationner dans une zone de tir.",["et:6 dry:2 glade:8 rider:3","kin:4 et:4 star:3 ward:2 wild:3 hawk:3","kin:5 way:7 treeman:2 dragon:2 hawk:3"],["Inspiring Presence","Bolts of the Forest",["glade","way"]]],
 wulfrik:["Hunter of Champions",12,"Le mouvement récupéré après victoire aide à rejoindre un abri. Vérifie ton itinéraire avant de combattre.","Les Mammouths traversent une ligne déjà engagée. Évite les unités anti-larges fraîches.",["mar:8 spear:3 dog:3 hunt:3 bers:2","mar:3 spear:3 bers:6 troll:3 hunt:2 skin:2","champ:4 fimir:4 skin:4 mam:5 hunt:2"],["Dominating Presence","Fearsome Warriors",["mar","spear","bers","champ"]]],
 throgg:["Lord of Beasts",12,"Le commandement et la réduction d’entretien concernent notamment les Trolls, les Fimirs et les Loups écorcheurs.","Conserve Throgg près des Trolls et retire les régiments affaiblis avant la fuite.",["mar:5 spear:4 dog:2 hunt:3 troll:5","mar:4 spear:3 troll:8 hunt:2 skin:2","champ:1 fimir:4 skin:3 mam:3 hunt:2 troll:6"],["Dominating Presence","Frostbitten",["troll","skin"]]],
 sayl:["Backstabbing Sorcery",12,"La baisse de résistance aux sorts des armées ennemies dans la province prépare tes attaques magiques.","Les chasseurs concentrent les javelots sur une grande cible pendant que les Fimirs l’arrêtent.",["mar:5 spear:5 dog:3 hunt:6","mar:5 spear:3 bers:2 troll:3 hunt:4 skin:2","champ:4 fimir:6 skin:4 mam:3 hunt:2"],["Dominating Presence","Fearsome Warriors",["mar","spear","bers","champ"]]],
 settra:["Unyielding Will",10,"Unyielding Will remplace My Will Be Done. Contrôle les unités à portée de l’aura avant de partir en charge.","Fais ressortir les chars après la traversée. Une mêlée prolongée les immobilise.",["skel:7 spear:5 bow:4 chariot:3","guard:4 spear:4 bow:2 ush:3 chariot:4 great:2","halb:5 guard:3 great:4 ush:1 scorp:2 casket:1 necro:1 chariot:2"],["Passage to the Soul Realm","Sun-Scorched Bones",["skel","guard"]]],
 khalida:["True Blessing of Asaph",10,"True Blessing of Asaph remplace la bénédiction initiale. Vérifie sa portée sur les unités de tir.","Conserve des archers derrière les hallebardiers même après le recrutement des grands arcs.",["skel:3 spear:7 bow:8 chariot:1","guard:4 spear:2 bow:8 ush:2 chariot:1 great:2","halb:5 guard:1 great:4 ush:1 scorp:2 casket:1 necro:1 bow:4"],["Passage to the Soul Realm","Arrows of Asaph",["bow","casket"]]],
 khatep:["Witness to the Golden Age",12,"La recherche accélérée et les économies de construction rapportent davantage si tu prends ce point tôt.","Les grands arcs obligent les monstres à avancer. Conserve une escorte dans les angles morts.",["skel:5 spear:7 bow:6 chariot:1","guard:4 spear:4 bow:4 ush:3 great:4","halb:3 guard:3 great:6 ush:3 scorp:2 casket:1 necro:1"],["Passage to the Soul Realm","Revered Stonemasonry",["ush","great"]]],
 arkhan:["The Curse of Undeath",10,"Après Vengeful, le bonus de récupération aide à enchaîner les batailles malgré les pertes.","Laisse les Gardes retenir le centre et envoie les Scorpions contre les lignes de tir.",["skel:9 spear:7 bow:2 chariot:1","guard:6 spear:4 bow:4 ush:3 great:2","halb:5 guard:3 great:2 ush:3 scorp:4 casket:1 necro:1"],["Passage to the Soul Realm","Sun-Scorched Bones",["skel","guard"]]],
 harkon:["Fractured Mind",12,"La frénésie et le commandement renforcent Harkon en mêlée. Surveille son moral avant de le détacher.","La ligne de feu doit pouvoir viser de chaque côté de son combat.",["deck:4 pole:5 gun:8 dogs:2","pole:5 hand:9 mort:1 carr:2 dogs:2","depth:4 pole:2 hand:8 necro:2 carr:1 prom:1 lev:1"],["Inspiring Presence","Reanimated Marksman",["gun","hand"]]],
 noctilus:["Master of the Dreadfleet",12,"Après The Hunger, le bonus de rang des nouveaux seigneurs est rentable avant de lever d’autres flottes.","Échelonne les Colosses pour éviter qu’un seul assaut ne bloque toutes les pièces.",["deck:3 pole:5 gun:9 dogs:2","pole:5 hand:5 mort:3 carr:4 dogs:2","depth:4 pole:2 hand:3 necro:7 carr:1 prom:1 lev:1"],["Inspiring Presence","Rotten Death",["necro"]]],
 aranessa:["Mutant",12,"La vigueur parfaite et la vie supplémentaire profitent à Aranessa seule. Son escorte doit encore se reposer.","Les combattants de Sartosa soutiennent un abordage de flanc. Garde des réserves pour protéger les canons.",["deck:3 pole:5 gun:6 dogs:2 free:3","pole:2 hand:7 mort:3 carr:2 dogs:2 free:3","depth:4 pole:2 hand:6 necro:2 carr:1 prom:1 lev:1 free:2"],["Inspiring Presence","Reanimated Marksman",["gun","hand"]]],
 cylostra:["Slaughter in the Deep",3,"Après Ghosts of the Past, améliore la mêlée des chevaliers invoqués pour prolonger leur intervention.","Les Sirènes attaquent une aile occupée. Éloigne-les des adversaires infligeant des dégâts magiques.",["deck:4 pole:7 gun:6 dogs:2","pole:5 hand:4 mort:3 carr:2 dogs:2 syreen:3","depth:4 pole:2 hand:6 necro:2 carr:1 prom:1 lev:1 syreen:2"],["Inspiring Presence","Reanimated Marksman",["gun","hand"]]],
 nagash:["Loremaster, Lore of Undeath",9,"La réduction de coût et de délai concerne le domaine de la Non-vie. Réserve les Vents pour les sorts déjà appris.","Les archers punissent l’approche et les unités lourdes protègent Nagash au contact.",["zom:5 skel:4 spear:5 bow:5","grave:6 spear:1 bow:4 ush:4 mor:4","grave:5 ush:4 mor:4 blood:3 titan:3"],["Aura of Supremacy","Carriers of Souls",["skel","grave"]]],
};
for(const l of LORDS){
 const profile=INDIVIDUAL_PLANS[l.id];
 if(!profile)continue;
 l.builds=profile[4].map(build);
 l.armyTip=profile[3];
}

applyArmyShifts({
 yuan:['','cannon:2 jadehal:+1 crane:+1',''],
 drazhoath:['','magma:2 war:+1 hb:+1',''],
 zhatan:['','','dread:2 bull:+1 guard:+1'],
 noctilus:['','carr:2 mort:1 pole:+1 hand:+2','necro:2 depth:+1 prom:+1'],
 aranessa:['','mort:1 pole:+1',''],
 cylostra:['','mort:1 pole:+1',''],
 kugath:['','','soul:2 beast:+1 fly:+1'],
 malagor:['','','cygor:1 cent:+1'],
 thorek:['grudge:1 q:+1','grudge:1 thunder:+1',''],
 ikit:['','','plague:1 cannon:+1'],
 skrolk:['','','plague:1 monks:+1'],
 tretch:['','','plague:1 storm:+1'],
 thanquol:['','','plague:1 warp:+1'],
 elspeth:['mortar:1 spears:+1','','rocket:1 helblaster:+1'],
});
