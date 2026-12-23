/* Named skills verified in TW Database 9.0.4. The order and target spending are editorial.
   Numeric ranks in milestone records are actual unlock ranks, not promises of available points. */
const P=(name,slug,mounts,steps,alerts=[])=>({name,url:'https://twdatabase.com/skill-planner/'+slug,mounts,steps,alerts});
const PROGRESSION={
 gelt:P('Balthasar Gelt','balthasar-gelt',[[7,'Barded Warhorse','Utile pour repositionner le lanceur de sorts et fuir les mêlées.'],[16,'Quicksilver','Pégase impérial : recommandé pour lancer des sorts en mouvement ; évite les tirs concentrés.']],[
 [1,8,'Searing Doom ×2','Metalshifting ×1 → Plague of Rust ×2 → Glittering Robe ×1','Dégâts de zone et réduction d’armure pour tes tirs. Les quatre points de la branche intermédiaire ouvrent Evasion.'],
 [9,15,'Evasion → Final Transmutation ×2','Magical Reserves ×1 + Earthing ×1 → Arcane Conduit','Débloque une réponse aux grandes cibles et économise la magie.'],
 [16,25,'Inspiring Presence → Pistolkorps ×3','Imperial Gunnery ×3 si artillerie ; Emperor’s Finest ×3 si ligne fragile','Investis d’abord sur les unités majoritaires dans ton armée.'],
 [26,50,'Mighty Forge ×3 (si tanks)','Complète la ligne rouge et les compétences de campagne réellement utiles.','Renforce les véhicules plutôt que des unités absentes.']
 ],[[0,'Hardened Shot OU Hardened Blades','Choisis Hardened Shot pour un build d’arquebusiers ; choix exclusif, lis les effets avant validation.']]),
 thorek:P('Thorek Ironbrow','thorek-ironbrow',[[9,'Anvil of Doom','Monture recommandée pour le soutien runique ; contrôle ensuite la mobilité et l’exposition aux tirs.']],[
 [1,8,'Rune of Speed → Rune of Wrath & Ruin ×2','Rune of Slowness ×2 → Forgefire','Ralentis les menaces et punis les regroupements ; quatre points intermédiaires ouvrent Forgefire.'],
 [9,16,'Runemaster → Fiery Temper (rang 12)','Proven Tools dès Fiery Temper','Priorité aux arbalétriers et à la réduction des délais des runes.'],
 [17,25,'Inspiring Presence → Thunderer ×3','Tactician ×3 si nombreuses pièces d’artillerie ; Axe Lord si guerriers/longues-barbes','Améliore les troupes effectivement présentes.'],
 [26,50,'Rune of Negation ×2','Rune of Breaking et Strike the Runes si leurs prérequis sont atteints ; Ornery Overseer pour construire dans sa province','Optimise les runes et l’économie locale.']
 ],[[8,'Invoke Runes of Valaya','Utile pour récupérer les pertes entre les combats.'],[12,'Fiery Temper','Débloque notamment Proven Tools, recommandé avec les arbalétriers.']]),
 malekith:P('Malekith','malekith',[[7,'Cold One','Mobilité terrestre ; attention aux grandes cibles anti-large.'],[10,'Cold One Chariot','Situationnel contre infanterie ; exige des charges répétées.'],[18,'Seraphon','Dragon noir recommandé pour la mobilité, la terreur et la pression ; ne reste pas sous les tirs.']],[
 [1,9,'Chillwind ×2 → Word of Pain ×2','Bladewind ×2 → Evasion','Magie offensive et contrôle : quatre points intermédiaires nécessaires pour Evasion.'],
 [10,17,'Warleader (rang 12) OU Tyrant','Sea Dragon Cloak → Hard to Hit ×2','Warleader si expansion militaire, Tyrant si économie. Ne prends pas les deux.'],
 [18,28,'Blade Master ×2 → Deadly Onslaught','Full Plate Armour ×2, Blade Shield ×2 si combat rapproché','Renforce la survie sur dragon et la capacité à sortir des mêlées.'],
 [29,50,'Bonus rouges de tes tireurs','Priorise les Ombres et Sombres-traits si tu les utilises ; approfondis la magie si nécessaire.','Évite les points dépensés dans les troupes absentes.']
 ],[[12,'Warleader / Tyrant','Choix exclusif : entretien des armées ou revenus et contrôle.']]),
 azhag:P('Azhag','azhag-the-slaughterer',[[14,'Skullmuncha','Vouivre recommandée pour rejoindre rapidement les combats et lancer la magie ; attention aux armes anti-grandes cibles.']],[
 [1,11,'Blade Master → Scarred Veteran ×2','Deadly Blade ×2 → Foe-Seeker','Renforce le combattant et ouvre la suite de mêlée ; Spirit Leech si tu utilises la magie.'],
 [12,18,'Imbued by Madness → Earthshaking Orders','Spirit Leech ×2 → Soulblight ×2 si la magie est accessible','Les deux compétences uniques renforcent une armée d’Orques ; adapte les points si tu joues surtout Gobelins.'],
 [19,28,'Hard to Hit ×2 → Thick-Skinned ×2','Deadly Onslaught si prérequis remplis ; Insane Visions si tu veux des chamans','Survie sur vouivre et recrutement de héros.'],
 [29,50,'Bonus rouges pour les Orques utilisés','Complète la magie et les compétences de campagne.','Choisis selon ta composition plutôt que de maximiser toutes les branches.']
 ],[[12,'Imbued by Madness','Prioritaire si ton armée contient surtout des Orques et Kostos.']]),
 ikit:P('Ikit Claw','ikit-claw',[[7,'Doom-Flayer','Option mobile pour harceler et quitter les mêlées.'],[15,'Doomwheel','Bonne mobilité et masse ; évite de gêner les couloirs de tir skavens.']],[
 [1,9,'Warp Lightning ×2 → Howling Warpgale ×2','Scorch ×2 → Evasion','Sort économique et contrôle des volants ; la ligne intermédiaire ouvre les sorts suivants.'],
 [10,16,'Power Overload → Improved Warpstone Detector','Warptech Academy si tu recrutes des ingénieurs','Réduit les délais de sorts et soutient les ressources de campagne.'],
 [17,28,'Magical Reserves et Earthing','Flensing Ruin ×2 → Unlimited Power! si les quatre points intermédiaires sont investis','Réserve et sort anti-cible forte ; adapte à tes Vents.'],
 [29,50,'Ligne rouge des équipes d’armes','Complète les bonus de tir et de soutien à ton armée réelle.','Ne surinvestis pas les guerriers des clans destinés à être remplacés.']
 ],[[10,'Power Overload','Ouvre les compétences exclusives d’Ikit.']]),
 franz:P('Karl Franz','emperor-karl-franz',[[4,'Barded Warhorse','Mobilité terrestre ; pratique au début.'],[12,'Imperial Pegasus','Option volante avant Griffe Mortelle.'],[16,'Deathclaw','Griffon recommandé pour les charges et l’interception ; protège-le des tirs.']],[
 [1,11,'Inspiring Presence → Emperor’s Finest ×3','Hard to Hit → Scarred Veteran ×2','Renforce l’infanterie de départ avant la spécialisation.'],
 [12,17,'Best of the Empire → Imperial Special Forces','Majestic Enforcer si tu consolides une province ; An Emperor’s Journey après deux points admissibles','Soutient la Reiksguard et les joueurs d’épée, puis la mobilité du seigneur.'],
 [18,28,'Deadly Blade ×2 → Foe-Seeker','Blade Shield ×2 et Tenacity ×2 si disponible','Améliore sa résistance lorsqu’il se bat sur son griffon.'],
 [29,50,'Pistolkorps ×3 ou Imperial Gunnery ×3','Complète les bonus de l’armée et le soutien de campagne.','Adapte selon la quantité de tirs et d’artillerie.']
 ],[[12,'Best of the Empire','Ouvre les bonus uniques.'],[17,'Leader of Men','Intéressant pour les troupes des comtes électeurs et l’aura.']]),
};
const HERO_PROGRESSION={
 'Général de l’Empire':P('Général de l’Empire','general-of-the-empire',[[4,'Barded Warhorse','Mobilité.'],[12,'Imperial Pegasus','Mobilité aérienne.'],[16,'Imperial Griffon','Bon combattant mobile ; évite les tirs.']],[[1,11,'Inspiring Presence → Emperor’s Finest ×3','Pistolkorps ×3 si nombreux tireurs','Renforce tes premières troupes.'],[12,19,'Imperial Training → Survival Instincts → War Hero','Heroic Killing Blow si tu privilégies le combat','Spécialisation personnelle de mêlée ; incompatible avec Drill Instructor.'],[20,50,'Immortality (rang 20)','Complète ligne rouge et soutien de campagne','Préserve un seigneur expérimenté.']],[[12,'Imperial Training / Drill Instructor','Choix exclusif : combattant ou instructeur de troupes.'],[20,'Immortality','Vérifie si acquis ; protège ton investissement.']]),
 'Prêtre-guerrier':P('Prêtre-guerrier','warrior-priest',[[4,'Barded Warhorse','Facultatif : à pied, il protège mieux une ligne fixe ; à cheval, accompagne la cavalerie.']],[[1,9,'Safeguard → Impassioned ×3','Shield of Faith au rang 5 (Hammer of Sigmar est déjà acquis)','Priorité à la survie et aux prières.'],[10,19,'Soulfire (rang 10) → Devoted to Sigmar (rang 15)','Ceremonial Vestments au rang 10 → War Oaths au rang 12','Renforce les prières et le héros.'],[20,50,'Immortality → Sigmar’s Presence','Complète la résistance et l’aura selon ton usage','Évite les actions de carte inutiles si tu l’intègres à l’armée.']],[[5,'Shield of Faith','Prière de protection ; à vérifier au déblocage.'],[10,'Soulfire','Dégâts de zone autour du prêtre.'],[15,'Devoted to Sigmar','Diminue le délai des prières.'],[20,'Immortality','Vérifie si acquis.']]),
 'Sorcier de jade':P('Sorcier de jade','jade-wizard',[[7,'Barded Warhorse','Repositionnement.'],[16,'Imperial Pegasus','Très utile pour atteindre les alliés à soigner ; attention aux tireurs.']],[[1,9,'Awakening of the Wood → Earth Blood ×3','Life Bloom → Evasion après quatre points intermédiaires','Priorité aux soins et au passif.'],[10,19,'Regrowth ×3 → Magical Reserves','Star Student (rang 12) → Jade Scholar','Soins individuels sur unités coûteuses, réduction des coûts.'],[20,50,'Immortality → Arcane Conduit','Complète The Dwellers Below si tu as besoin de dégâts de zone ; prérequis de branche obligatoires','Soutien durable, ne concurrence pas inutilement Gelt pour les Vents.']],[[12,'Star Student','Ouvre Jade Scholar.'],[20,'Immortality','Vérifie si acquis.']]),
 'Sorcier flamboyant':P('Sorcier flamboyant','bright-wizard',[[7,'Barded Warhorse','Garde tes distances.'],[16,'Imperial Pegasus','Meilleure mobilité ; positionne tes sorts le long des lignes ennemies.']],[[1,9,'Fireball → The Burning Head ×3','Kindleflame → Evasion après quatre points intermédiaires','Dégâts sur les formations serrées.'],[10,19,'Piercing Bolts of Burning ×3','Star Student (rang 12) → Bright Scholar','Dégâts de zone et réduction des coûts.'],[20,50,'Immortality → Magical Reserves','Arcane Conduit après ses prérequis ; Flame Storm selon usage','Optimise les Vents de magie.']],[[12,'Star Student','Ouvre Bright Scholar.'],[20,'Immortality','Vérifie si acquis.']]),
 'Capitaine impérial':P('Capitaine impérial','empire-captain',[[4,'Barded Warhorse','À pied pour tenir un couloir, à cheval pour soutenir la cavalerie.'],[12,'Imperial Pegasus','Chasse les unités isolées ; ne laisse pas la ligne sans ancre.']],[[1,9,'Blade Master → Full Plate Armour ×3','Hold the Line! au rang 6','Héros de protection.'],[10,19,'Sparring Practice → Guardian','Admired Infantryman au rang 16 pour une armée d’infanterie, ou Admired Man-at-Arms pour cavalerie','Deux choix mutuellement exclusifs.'],[20,50,'Immortality → Killing Blow','Complète la défense selon ton usage','Conserve le héros en vie.']],[[16,'Admired Infantryman / Admired Man-at-Arms','Choisis selon les unités réellement recrutées.'],[20,'Immortality','Vérifie si acquis.']]),
 'Ingénieur technomage':P('Ingénieur technomage','warlock-engineer',[],[[1,10,'Standardised Firing Drill → Arms Dealer ×3','Complète le soutien aux tireurs','Cadence et munitions profitent aux nombreuses équipes d’armes.'],[11,25,'Warp Lightning / Howling Warpgale si présents','Économise les Vents pour les sorts réellement nécessaires','Contrôle des menaces et soutien au tir.'],[26,50,'Complète le soutien au tir','Vérifie les options de campagne et de défense','Évite les compétences redondantes.']])
};
function skillPlanFor(l,char){return char?HERO_PROGRESSION[char.name]||null:PROGRESSION[l.id]||null}
function drawPreciseSkills(l,c,lv){
 const plan=skillPlanFor(l,c);if(!plan)return '<div class="lesson spaced"><strong>Arbre détaillé à documenter</strong><p>Le conseil ci-dessous décrit les effets à rechercher, pas des noms ou des niveaux de déblocage vérifiés. Montures : vérifie la première ligne de l’arbre et équipe-les dans la fiche du personnage selon son rôle.</p></div>';
 const chosen=plan.steps.find(s=>lv>=s[0]&&lv<=s[1])||plan.steps[plan.steps.length-1];
 const eligible=plan.mounts.filter(m=>m[0]<=lv),next=plan.mounts.find(m=>m[0]>lv),last=eligible[eligible.length-1];
 const alert=plan.alerts.filter(a=>a[0]===0||(a[0]<=lv&&lv-a[0]<=3));
 const row=(s)=>'<div class="skill-row '+(s===chosen?'current-priority':'')+'"><span class="level">Niv. '+s[0]+'–'+s[1]+'</span><div><h3>'+esc(s[2])+'</h3><p><strong>Puis : </strong>'+esc(s[3])+'</p><p>'+esc(s[4])+'</p></div></div>';
 return '<div class="lesson spaced"><strong>Priorité au niveau '+lv+'</strong><p>'+esc(chosen[2])+' — '+esc(chosen[4])+'</p></div>'+
 (last?'<div class="priority-alert"><strong>Monture disponible à partir du rang '+last[0]+' : '+esc(last[1])+'</strong><p>'+esc(last[2])+' Vérifie si elle est déjà obtenue et équipée ; ne dépense pas de point si le jeu la donne automatiquement.</p></div>':'')+
 (next?'<div class="priority-alert"><strong>Prochaine monture · rang '+next[0]+' : '+esc(next[1])+'</strong><p>'+esc(next[2])+'</p></div>':'')+
 alert.map(a=>'<div class="priority-alert"><strong>'+(a[0]?'Rang '+a[0]:'Choix à vérifier')+' · '+esc(a[1])+'</strong><p>'+esc(a[2])+'</p></div>').join('')+
 '<div class="section-title"><h2>Ordre conseillé des compétences</h2></div>'+plan.steps.map(row).join('')+
 '<details class="evidence-detail"><summary>Déblocages et source</summary><div class="evidence-body">'+(plan.mounts.length?plan.mounts.map(m=>'<p><strong>Rang '+m[0]+' — '+esc(m[1])+'</strong> : '+esc(m[2])+'</p>').join(''):'<p>Monture non documentée dans ce guide.</p>')+plan.alerts.map(a=>'<p><strong>'+(a[0]?'Rang '+a[0]:'Choix à vérifier')+' — '+esc(a[1])+'</strong> : '+esc(a[2])+'</p>').join('')+'<p class="note">Intitulés anglais et déblocages documentés sur la base de jeu 9.0.4 ; les plages de progression, l’ordre et les points cibles sont des recommandations, non un build vérifié point par point. Les points déjà investis, traits, DLC et prérequis peuvent modifier l’ordre réel.</p><a class="highlight" href="'+safeHref(plan.url)+'" target="_blank" rel="noopener noreferrer">Ouvrir l’arbre source du personnage</a></div></details>';
}
/* Settlement-level requirements below are from WHIII Honga pages. Chain names use English
   to avoid fabricated French localisation. The recommended order is a design judgement. */
const HB='https://www.honga.net/totalwar/en/warhammer3/factions/';
const B=(id,name,rank,role,where,why,url)=>({id,name,rank,role,where,why,url});
const E=HB+'wh_main_emp_empire_qb5/buildings/', D=HB+'wh2_dlc17_dwf_thorek_ironbrow/buildings/', N=HB+'wh2_main_def_naggarond/buildings/';
const BUILDING_PLANS={
 empire:[
 B('growth','Fields → Farm → Landed Estate',1,'growth','both','Accélère la croissance et la récupération : préfère la ville secondaire pour libérer les emplacements militaires de la capitale.',E+'wh_main_emp_farm_basic_2'),
 B('income','Weaving House → Clothier → Tailors’ Guild',1,'income','both','Soutient les coûts des armées ; excellent dans une province sûre.',E+'wh_main_emp_industry_basic_1'),
 B('barracks','Barracks',3,'military','both','Chaîne pour l’infanterie d’État ; monte-la seulement si tes recrues en dépendent.',HB+'wh_main_emp_empire_qb_intro/buildings/wh_main_emp_barracks_3'),
 B('guns','Gunsmith → Foundry → Engineer’s Workshop → Engineer’s Guildhall',2,'military','capital','Concentre la chaîne de poudre dans la capitale militaire et vérifie le palier des artilleries recherchées.',HB+'wh_main_emp_middenland/buildings/wh_main_emp_forges_1'),
 B('wizard','Wizard’s Conclave → Wizard’s Campus → Wizard’s Tower',2,'hero','capital','Recrutement magique et soutien en Vents : réserve un emplacement si le besoin est réel.',HB+'wh_main_emp_empire_qb2/buildings/wh_main_emp_wizards_1')
 ],
 dwarfs:[
 B('growth','Barley Field',1,'growth','both','Croissance de la province : un emplacement secondaire efficace tant que la capitale se développe.',D+'wh_main_dwf_farm_1'),
 B('barracks','Sparring Chamber → Clan Barracks → Mustering Hall',null,'military','both','Développe la ligne de guerriers et longues-barbes ; vérifie les niveaux requis dans l’arbre.', 'https://www.honga.net/totalwar/en/warhammer3/units/wh_main_dwf_inf_dwarf_warrior_1'),
 B('workshop','Siege Workshop → Gunsmith’s Forge → Foundry → Hangar',2,'military','capital','Concentre les ateliers d’artillerie et de machines dans la capitale.',D+'wh_main_dwf_workshop_1'),
 ],
 darkelves:[
 B('growth','Dark Elf Manors',1,'growth','both','Favorise le développement de la capitale ; vérifie les effets affichés dans ta version.',N+'wh2_main_def_farm_1'),
 B('barracks','Conscription Halls → Halls of Mustering → Halls of Ravaging',null,'military','both','Chaîne de recrutement des Sombres-traits ; compare avec le recrutement de ton Arche noire.',N+'wh2_main_def_barracks_1'),
 B('control','Torture Posts → Fighting Pits → Arena',2,'control','both','Stabilise la province si le contrôle devient problématique ; Arena exige le niveau IV.',N+'wh2_main_def_order_1'),
 B('slave','Slave Market',4,'income','capital','Réduit la consommation d’esclaves mais pénalise le contrôle : à construire si l’économie d’esclaves en a besoin.',N+'wh2_main_def_slaves_2'),
 B('walls','Watchtowers → Dark Palisade',2,'defense','minor','Garnison de ville secondaire : amélioration au niveau III ; à privilégier sur une frontière.',N+'wh2_main_def_defence_minor_1'),
 B('capitalwalls','Slave Gate → Blackstone Walls → Dread Bulwark',null,'defense','capital','Renforce une capitale menacée ; Blackstone Walls au niveau IV, Dread Bulwark au V.',N+'wh2_main_def_defence_major_2')
 ],
 greenskins:[
 B('orc','Musta Fieldz → Fightin’ Pit → Black Orc Barracks',null,'military','both','La dernière étape exige le niveau III et ouvre notamment le Chef orque noir. À privilégier pour Azhag, pas pour un build gobelin.',HB+'wh_main_grn_greenskins_qb4/buildings/wh_main_grn_military_3'),
 B('boss','Boss’ Tent → Boss’ Shack → Boss’ Camp',2,'control','both','À envisager si tu as besoin de contrôle et de soutien de héros ; confirme les effets selon la faction.',HB+'wh_main_grn_greenskins_qb1/buildings/wh_main_grn_boss_1')
 ]
};
const LANDMARKS={
 'karak izor':{race:'dwarfs',name:'Copper Mountain',rank:2,why:'Mine unique de cuivre : revenus, croissance et capacités de recrutement. Prioritaire si la ville est sûre.',url:D+'wh2_main_special_copper_mountain'},
 'mount gunbad':{race:'dwarfs',name:'Brightstone Mine',rank:null,why:'Mine unique : intérêt économique et bonus liés à l’artillerie. Vérifie le palier.',url:D+'wh_main_special_brightstone_mine'},
 'mont gunbad':{race:'dwarfs',name:'Brightstone Mine',rank:null,why:'Mine unique : intérêt économique et bonus liés à l’artillerie. Vérifie le palier.',url:D+'wh_main_special_brightstone_mine'}
};
const CITY_TYPES=[['capital','Capitale de province'],['minor','Ville secondaire']];
const CITY_ROLES=[['recruit','Recrutement'],['economy','Économie'],['frontier','Frontière']];
const CITY_RANKS=[['1','I'],['2','II'],['3','III'],['4','IV'],['5','V']];
const DEFAULT_CITY=l=>({lordId:l.id,province:'',name:'',type:'capital',purpose:'recruit',rank:1,slots:2,resource:false,control:false,done:[]});
function cleanCities(raw){
 if(!Array.isArray(raw))return [];
 const safeName=x=>typeof x==='string'?x.trim().slice(0,60):'';
 return raw.slice(0,80).filter(x=>isRecord(x)&&LORDS.some(l=>l.id===own(x,'lordId'))&&safeName(own(x,'name'))).map(x=>{
 const type=x.type==='minor'?'minor':'capital';
 return {lordId:x.lordId,province:safeName(own(x,'province')),name:safeName(x.name),type,purpose:['recruit','economy','frontier'].includes(x.purpose)?x.purpose:'economy',rank:int(own(x,'rank'),1,type==='minor'?3:5,1),slots:int(own(x,'slots'),0,7,2),resource:x.resource===true,control:x.control===true,done:Array.isArray(x.done)?[...new Set(x.done.slice(0,30).filter(y=>typeof y==='string'&&/^[a-z-]{1,24}$/.test(y)))]:[]};
 });
}
function activeCity(l){const list=state.cityPlans||[],idx=state.cityIndex;return Number.isInteger(idx)&&list[idx]?.lordId===l.id?list[idx]:DEFAULT_CITY(l)}
function selectedCityIndex(l){const idx=state.cityIndex;return state.cityPlans?.[idx]?.lordId===l.id?idx:-1}
function cityScore(b,c){
 const early=c.rank<=2, table=c.purpose==='recruit'?{military:90,hero:65,growth:early?100:38,income:60,defense:20,control:15}:c.purpose==='frontier'?{defense:100,income:55,growth:early?60:25,military:40,hero:10,control:20}:{income:100,growth:early?90:40,control:20,defense:15,military:10,hero:5};
 return b.role==='control'&&c.control?115:table[b.role]||0;
}
function cityRecommendations(l,c){
 const special=l.id==='changeling'||l.id==='nakai'||l.race==='beastmen'||['chorfs','wood','ogres','coast','warriors','undead'].includes(l.race);
 if(special)return [];
 const generic=[
 B('income-generic','Bâtiment de revenu (nom à vérifier)',null,'income','both','Choisis le bâtiment qui fournit un revenu récurrent ; évite une nouvelle chaîne militaire inutile.',''),
 B('growth-generic','Bâtiment de croissance (si disponible)',null,'growth','both','Permet de développer la capitale plus vite ; à déplacer ou remplacer une fois la province mature.',''),
 B('defense-generic','Garnison / défense de colonie',null,'defense','both','Prioritaire si une armée ennemie peut atteindre la ville avant tes renforts.',''),
 B('control-generic','Bâtiment de contrôle',null,'control','both','Prends-le si le contrôle est durablement négatif, sinon économise l’emplacement.',''),
 B('military-generic','Chaîne de recrutement des unités conseillées',null,'military','capital','Ouvre les chaînes qui débloquent les unités de ta prochaine composition. Vérifie leurs prérequis.','')];
 const exact=(BUILDING_PLANS[l.race]||[]).filter(b=>(b.where==='both'||b.where===c.type)&&!(l.id==='skarsnik'&&b.id==='orc'));
 const items=[...exact,...generic.filter(b=>!exact.some(x=>x.role===b.role))].filter(b=>b.where==='both'||b.where===c.type);
 const landmark=LANDMARKS[c.name.trim().toLowerCase()];
 if(landmark?.race===l.race)items.push(B('landmark',landmark.name,landmark.rank,'landmark',c.type,landmark.why,landmark.url));
 if(c.resource)items.push(B('resource','Bâtiment de ressource locale',null,'resource','both','Examine le bonus de ressource : privilégie revenu, recrutement ou bonus de faction selon la ville.',''));
 return items.map(b=>({...b,score:b.role==='landmark'?130:b.role==='resource'?85:cityScore(b,c),available:b.rank===null?null:b.rank<=c.rank})).sort((a,b)=>b.score-a.score);
}
function drawCityPlanner(l){
 const c=plannerCity(l),idx=selectedCityIndex(l),items=cityRecommendations(l,c);
 if(l.id==='nagash')return '<div class="box spaced"><h2>Développement des colonies de Nagash</h2><p><strong>Capitales :</strong> les nécropoles fournissent de l’énergie nécromantique et ouvrent le recrutement avancé. Surveille leur limite.</p><p><strong>Villes secondaires :</strong> selon le lieu, criques pirates sur la côte, chambres funéraires ou mausolées à l’intérieur des terres. Sélectionne selon le roster à débloquer.</p><p><strong>Priorité :</strong> compare les coûts en énergie des constructions, du recrutement instantané et des rituels avant de dépenser. Les autres bâtiments et leurs paliers restent à documenter.</p><a href="'+safeHref(NAGASH_OFFICIAL)+'" target="_blank" rel="noopener noreferrer">Source officielle Creative Assembly</a></div>';
 const choices=[['-1','Plan sans enregistrement'],...(state.cityPlans||[]).flatMap((p,i)=>p.lordId===l.id?[[String(i),p.name+(p.province?' · '+p.province:'')]]:[])];
 const rows=items.filter(b=>!c.done.includes(b.id)),now=rows.filter(b=>b.available!==false),later=rows.filter(b=>b.available===false);
 const shown=now.slice(0,Math.max(1,c.slots));
 const row=(b)=>'<div class="skill-row"><span class="level">'+(b.available===false?'Niv. '+b.rank:b.available===null?'À vérifier':'Dès niv. '+b.rank)+'</span><div><h3>'+esc(b.name)+'</h3><p>'+esc(b.why)+'</p>'+(b.url?'<a class="highlight" href="'+safeHref(b.url)+'" target="_blank" rel="noopener noreferrer">Fiche bâtiment</a>':'<small class="note">Conseil générique · intitulé non documenté</small>')+(idx>=0?'<label class="toggle"><input type="checkbox" data-city-check="'+esc(b.id)+'" '+(c.done.includes(b.id)?'checked':'')+'> Déjà construit / prévu</label>':'')+'</div></div>';
 return '<div class="box spaced"><h2>Planificateur de province</h2><p class="note">Renseigne chaque ville séparément : le jeu n’est pas connecté au guide. Le niveau de la ville est distinct du tour et du niveau de recrutement de l’armée.</p><div class="form-grid">'+field('cityIndex','Ville suivie',select('cityIndex',choices,String(idx)))+field('cityName','Nouvelle ville','<input id="cityName" maxlength="60" placeholder="Ex. Karak Zorn">')+field('provinceName','Province (facultatif)','<input id="provinceName" maxlength="60" placeholder="Nom de la province">')+'<div class="field"><label>Suivi</label><button class="secondary" data-action="city-add">Ajouter la ville</button></div></div>'+(idx>=0?'<p class="note">Plan de '+esc(c.name)+(c.province?' · '+esc(c.province):'')+' <button class="plain" data-action="city-remove">Retirer</button></p>':'<p class="note">Ajoute une ville pour sauvegarder son plan et cocher les constructions.</p>')+
 '<div class="form-grid spaced">'+field('cityType','Type de colonie',select('cityType',CITY_TYPES,c.type))+field('cityPurpose','Spécialisation',select('cityPurpose',CITY_ROLES,c.purpose))+field('cityRank','Niveau actuel',select('cityRank',CITY_RANKS.slice(0,c.type==='minor'?3:5),String(c.rank)))+field('citySlots','Emplacements libres',select('citySlots',Array.from({length:8},(_,n)=>[String(n),String(n)]),String(c.slots)))+'</div><label class="toggle"><input type="checkbox" data-control="cityResource" '+(c.resource?'checked':'')+'> Ressource spéciale / port disponible</label><label class="toggle"><input type="checkbox" data-control="cityControl" '+(c.control?'checked':'')+'> Problème de contrôle</label>'+
 (!items.length?'<div class="lesson spaced"><strong>Mécaniques de colonie spécifiques</strong><p>Cette faction n’utilise pas toujours un modèle standard de capitale et ville secondaire. Suis les conseils spécifiques du guide ci-dessous, sans forcer une chaîne générique.</p></div>':
 '<div class="lesson spaced"><strong>'+ (c.purpose==='recruit'?'Province militaire : concentre les chaînes d’élite dans la capitale.':c.purpose==='frontier'?'Frontière : priorité à la défense et au contrôle.':'Province économique : maximise les revenus sans multiplier les casernes.')+'</strong><p>'+ (c.type==='minor'?'Une ville secondaire accueille en priorité revenu, croissance et défense.':'Une capitale doit monter de niveau pour débloquer les chaînes longues. Préserve ses emplacements.')+'</p></div>'+
 '<h3 class="spaced">'+(c.slots===0?'À préparer après libération d’un emplacement':'À construire en priorité')+'</h3>'+(c.slots===0?'<p class="warning">Aucun emplacement libre : améliore la ville ou remplace un bâtiment devenu inutile ; ne détruis pas une chaîne indispensable.</p>':'')+(shown.length?shown.map(row).join(''):'<p class="note">Toutes les priorités sont déjà cochées.</p>')+
 (now.length>shown.length?'<details class="evidence-detail"><summary>Autres options</summary>'+now.slice(shown.length).map(row).join('')+'</details>':'')+
 (later.length?'<h3 class="spaced">À préparer pour les niveaux suivants</h3>'+later.map(row).join(''):'')+
 (items.some(b=>c.done.includes(b.id))?'<details class="evidence-detail"><summary>Déjà construit / prévu</summary>'+items.filter(b=>c.done.includes(b.id)).map(row).join('')+'</details>':'')+
 '<p class="note">Intitulés anglais tirés des références WHIII lorsqu’ils sont disponibles ; niveau minimum de la chaîne ou du bâtiment affiché, pas validation de chaque amélioration. Les propositions restent conditionnelles : DLC, occupation, ressources, faction, règles de version et emplacements réels font foi.</p>')+'</div>';
}
let draftCity=null;
function plannerCity(l){return selectedCityIndex(l)>=0?activeCity(l):(draftCity?.lordId===l.id?draftCity:(draftCity=DEFAULT_CITY(l)))}
function updateCity(l,key,value){
 const idx=selectedCityIndex(l),c=plannerCity(l);
 if(key==='cityType'){c.type=value==='minor'?'minor':'capital';c.rank=Math.min(c.rank,c.type==='minor'?3:5)}
 if(key==='cityPurpose'&&['recruit','economy','frontier'].includes(value))c.purpose=value;
 if(key==='cityRank')c.rank=int(Number(value),1,c.type==='minor'?3:5,c.rank);
 if(key==='citySlots')c.slots=int(Number(value),0,7,c.slots);
 if(key==='cityResource')c.resource=value===true;
 if(key==='cityControl')c.control=value===true;
 if(idx>=0){state.cityPlans[idx]=c;persist()}
}
function changeCity(el){
 const key=el.dataset.control,l=lord();
 if(key==='cityIndex'){const i=Number(el.value);state.cityIndex=state.cityPlans[i]?.lordId===l.id?i:-1;render();return true}
 if(['cityType','cityPurpose','cityRank','citySlots','cityResource','cityControl'].includes(key)){updateCity(l,key,key==='cityResource'||key==='cityControl'?el.checked:el.value);render();return true}
 if(el.dataset.cityCheck){const idx=selectedCityIndex(l),c=activeCity(l);if(idx>=0&&cityRecommendations(l,c).some(b=>b.id===el.dataset.cityCheck)){const set=new Set(c.done);el.checked?set.add(el.dataset.cityCheck):set.delete(el.dataset.cityCheck);c.done=[...set];persist();render()}return true}
 return false;
}
function cityAction(act){
 const l=lord(),idx=selectedCityIndex(l);if(act==='city-add'){
 const name=$('#cityName').value.trim().slice(0,60),province=$('#provinceName').value.trim().slice(0,60);
 if(!name||state.cityPlans.length>=80){window.alert('Saisis un nom de ville (80 villes maximum).');return true}
 const c={...plannerCity(l),lordId:l.id,name,province,done:[]};
 state.cityPlans.push(c);state.cityIndex=state.cityPlans.length-1;persist();render();return true
 }
 if(act==='city-remove'){if(idx>=0&&window.confirm('Retirer ce plan de ville ?')){state.cityPlans.splice(idx,1);state.cityIndex=-1;persist();render()}return true}
 return false;
}
