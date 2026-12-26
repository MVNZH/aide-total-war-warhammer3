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
 const plan=skillPlanFor(l,c);if(!plan&&!c&&RANK_FACTS[l.id])return rankAdvice(l,lv)+lineAdvice(l);if(!plan)return '<div class="lesson spaced"><strong>Arbre détaillé à documenter</strong><p>Le conseil ci-dessous décrit les effets à rechercher, pas des noms ou des niveaux de déblocage vérifiés. Montures : vérifie la première ligne de l’arbre et équipe-les dans la fiche du personnage selon son rôle.</p></div>';
 const chosen=plan.steps.find(s=>lv>=s[0]&&lv<=s[1])||plan.steps[plan.steps.length-1];
 const eligible=plan.mounts.filter(m=>m[0]<=lv),next=plan.mounts.find(m=>m[0]>lv),last=eligible[eligible.length-1];
 const alert=plan.alerts.filter(a=>a[0]===0||(a[0]<=lv&&lv-a[0]<=3));
 const row=(s)=>'<div class="skill-row '+(s===chosen?'current-priority':'')+'"><span class="level">Niv. '+s[0]+'–'+s[1]+'</span><div><h3>'+esc(s[2])+'</h3><p><strong>Puis : </strong>'+esc(s[3])+'</p><p>'+esc(s[4])+'</p></div></div>';
 const facts=!c&&RANK_FACTS[l.id];
 const extra=facts?rankAdvice(l,lv)+lineAdvice(l):'';
 return (plan.scope?'<p class="note">'+esc(plan.scope)+' · points cibles, déduis les points déjà acquis.</p>':'')+'<div class="lesson spaced"><strong>Priorité au niveau '+lv+'</strong><p>'+esc(chosen[2])+' — '+esc(chosen[4])+'</p><p><strong>Puis </strong>'+esc(chosen[3])+'</p></div>'+
 (last?'<div class="priority-alert"><strong>Monture disponible à partir du rang '+last[0]+' : '+esc(last[1])+'</strong><p>'+esc(last[2])+' Vérifie si elle est déjà obtenue et équipée ; ne dépense pas de point si le jeu la donne automatiquement.</p></div>':'')+
 (next?'<div class="priority-alert"><strong>Prochaine monture · rang '+next[0]+' : '+esc(next[1])+'</strong><p>'+esc(next[2])+'</p></div>':'')+
 alert.map(a=>'<div class="priority-alert"><strong>'+(a[0]?'Rang '+a[0]:'Choix à vérifier')+' · '+esc(a[1])+'</strong><p>'+esc(a[2])+'</p></div>').join('')+
 '<details class="fold"><summary>Ordre conseillé des compétences</summary>'+plan.steps.map(row).join('')+'</details>'+extra+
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
// Compatibility with the v0.6 city planner: keep existing exported data without using it in the new guide.
function cleanCities(raw){
 if(!Array.isArray(raw))return [];
 const safeName=x=>typeof x==='string'?x.trim().slice(0,60):'';
 return raw.slice(0,80).filter(x=>isRecord(x)&&LORDS.some(l=>l.id===own(x,'lordId'))&&safeName(own(x,'name'))).map(x=>{
 const type=x.type==='minor'?'minor':'capital';
 return {lordId:x.lordId,province:safeName(own(x,'province')),name:safeName(x.name),type,purpose:['recruit','economy','frontier'].includes(x.purpose)?x.purpose:'economy',rank:int(own(x,'rank'),1,type==='minor'?3:5,1),slots:int(own(x,'slots'),0,7,2),resource:x.resource===true,control:x.control===true,done:Array.isArray(x.done)?[...new Set(x.done.slice(0,30).filter(y=>typeof y==='string'&&/^[a-z-]{1,24}$/.test(y)))]:[]};
 });
}
const PROVINCE_ROLES=[['capital','Capitale de province'],['minor1','1ʳᵉ ville secondaire'],['minor2','2ᵉ ville secondaire'],['minor3','3ᵉ ville secondaire']];
const ROMAN=['','I','II','III','IV','V'];
const PROVINCE_TITLES={capital:'Recrutement et développement',minor1:'Croissance et revenus',minor2:'Économie',minor3:'Défense ou ressource locale'};
const PROVINCE_FOCUS={
 empire:['infanterie d’État et tireurs','arquebusiers et artillerie','artillerie avancée et cavalerie d’élite'],
 dwarfs:['guerriers et arbalétriers','tireurs spécialisés et ateliers d’artillerie','Brise-fer, artillerie et machines avancées'],
 elves:['lanciers et archers','infanterie et tireurs spécialisés','Garde Phénix, tireurs d’élite et dragons selon le build'],
 cathay:['infanterie et tireurs de base','unités de Jade et soutien','troupes célestes et artillerie'],
 skaven:['troupes bon marché','équipes d’armes et artillerie','artillerie avancée et unités spécialisées selon les DLC'],
 lizards:['Skinks et Saurus','infanterie Saurus et premiers monstres','monstres et infanterie d’élite'],
 vampires:['troupes bon marché et héros','Gardes des cryptes et soutien','monstres et cavalerie d’élite selon le build'],
 slaanesh:['maraudeurs et démonettes','unités rapides et soutien','cavalerie de choc et créatures d’élite'],
 khorne:['infanterie de mêlée','infanterie lourde et unités rapides','monstres et troupes d’élite'],
 bretonnia:['lanciers et archers paysans','écuries et chevaliers','chevaliers du Graal et cavalerie d’élite selon les vœux'],
 daemons:['troupes du dieu choisi','unités spécialisées selon la gloire','recrutement d’élite des dieux privilégiés'],
 darkelves:['Sombres-traits et infanterie de ligne','Ombres et soutien','Garde noire, monstres ou recrutement via les Arches noires'],
 greenskins:['gobelins ou orques selon le seigneur','infanterie et machines de guerre','monstres et troupes spécialisées'],
 kislev:['Kossars','Streltsi et Garde du Tsar','unités d’ours, héros et troupes d’élite'],
 norsca:['maraudeurs','chasseurs et infanterie spécialisée','monstres et troupes lourdes'],
 tomb:['infanterie de base','bâtiments augmentant les capacités des unités utilisées','constructions d’élite et capacité des armées'],
 tzeentch:['Horreurs','Déchus et Incendiaires','troupes de tir avancées et soutien magique'],
 nurgle:['recrues accessibles','unités et héros utiles selon les stocks','monstres et unités d’élite selon les cycles']
};
const PROVINCE_CAVEATS={
 skaven:'Nourriture : vérifie la réserve avant d’augmenter le niveau d’une colonie ; ne néglige pas le contrôle.',
 darkelves:'Arches noires : évite de doubler inutilement leurs chaînes de recrutement à terre. Adapte les revenus à ton stock d’esclaves.',
 bretonnia:'Fermes ou industrie selon les synergies ; évite d’affaiblir une chaîne par une combinaison incompatible. Surveille la limite paysanne et les vœux.',
 tomb:'Les capacités de recrutement sont essentielles : duplique seulement les bâtiments qui augmentent la capacité des unités réellement utilisées.',
 khorne:'Adapte la construction au rythme de conquête et de combats ; ne compte pas uniquement sur les revenus passifs.',
 daemons:'Vérifie la dédicace de la colonie et les déblocages de gloire avant d’investir.',
 nurgle:'Vérifie les chaînes, leur cycle et le stock de recrutement. Les paliers ci-dessous sont une logique d’investissement, pas un calendrier de maturation.',
 cathay:'Vérifie les bonus provinciaux et sécurise les passages menacés vers le Grand Bastion.',
 dwarfs:'Les colonies minières et monuments uniques peuvent primer sur la spécialisation proposée.',
 kislev:'Les grandes villes et leurs chaînes propres peuvent modifier l’ordre proposé.',
 vampires:'Adapte la stabilité et la corruption de la province ; garde des ressources pour les recrutements de morts.',
};
const ProvinceRow=(min,max,title,why,roles=[])=>({min,max,title,why,roles});
function cleanProvinceRole(value){return PROVINCE_ROLES.some(([id])=>id===value)?value:'capital'}
function cleanProvinceRank(value,role){const max=role==='capital'?5:3;return value==='auto'?'auto':Number.isInteger(value)&&value>=1&&value<=max?value:'auto'}
function provinceRank(role,choice,turn){
 const p=stageOf(turn);
 return choice==='auto'?(role==='capital'?[2,3,5][p]:[1,2,3][p]):cleanProvinceRank(choice,role)==='auto'?(role==='capital'?[2,3,5][p]:[1,2,3][p]):choice;
}
function provinceFocus(l){
 if(l.id==='thorek')return ['guerriers et arbalétriers','arbalétriers renforcés et soutien runique','artillerie et ligne d’élite sans sacrifier les arbalétriers utiles'];
 if(l.id==='gelt')return ['infanterie et tireurs','arquebusiers, artillerie et sorciers','artillerie avancée, véhicules et soutien des sorciers'];
 if(l.id==='ikit')return ['rats des clans et équipes d’armes de palier II','équipes d’armes et ingénieurs, artillerie selon les besoins','artillerie et équipes d’armes avancées'];
 if(l.id==='bhashiva')return ['guerriers tigres de base et arbalétriers de jade débloqués','guerriers tigres spécialisés et unités cathayennes autorisées','unités tigres d’élite et soutien cathayen compatible'];
 if(l.id==='franz')return ['infanterie d’État et archers','infanterie, artillerie et Reiksguard','cavalerie d’élite et artillerie'];
 if(l.id==='skarsnik'||l.id==='grom')return ['gobelins','gobelins spécialisés et machines','monstres et soutien des gobelins selon les déblocages'];
 if(l.id==='azhag')return ['orques de ligne','Kostos et soutien','Orques noirs et monstres si utiles'];
 return PROVINCE_FOCUS[l.race]||['troupes de base','unités de milieu de partie utiles','unités d’élite réellement employées'];
}
function provinceTimeline(l,role){
 const [basic,mid,late]=provinceFocus(l);
 if(role==='capital')return [
 ProvinceRow(1,1,'Poser les bases','Monter le bâtiment principal dès que possible ; croissance si disponible, puis une chaîne de recrutement pour le groupe suivant — '+basic+'.',['growth','military']),
 ProvinceRow(2,2,'Débloquer l’armée du début','Améliorer la capitale et développer la chaîne adaptée au groupe suivant — '+basic+'. Ajouter un revenu si un emplacement reste libre.',['military','income']),
 ProvinceRow(3,3,'Spécialiser la capitale','Viser '+mid+' ; ajouter une chaîne de héros si elle apporte un bénéfice à ta composition.',['military','hero']),
 ProvinceRow(4,4,'Accéder aux unités avancées','Monter uniquement les chaînes nécessaires à ta prochaine composition : '+late+'.',['military','hero']),
 ProvinceRow(5,5,'Finaliser le centre militaire','Achever les chaînes d’élite et de héros utiles. Remplacer la croissance excédentaire par des revenus ou une chaîne manquante si la province est entièrement développée.',['military','hero','income'])
 ];
 if(role==='minor1')return [
 ProvinceRow(1,1,'Croissance','Construire la croissance si disponible ; elle aide à faire monter plus vite la capitale et les autres colonies. Si absente, privilégier les revenus.',['growth','income']),
 ProvinceRow(2,2,'Croissance puis revenus','Améliorer la croissance et ajouter une chaîne économique si la place le permet. Prioriser un monument ou une ressource rentable réelle.',['growth','income']),
 ProvinceRow(3,3,'Rentabiliser la ville','Terminer la chaîne de revenus. Quand toute la province a atteint ses niveaux utiles, remplacer la croissance devenue inutile par revenus, ressource ou défense.',['income','defense'])
 ];
 if(role==='minor2')return [
 ProvinceRow(1,1,'Revenus','Construire le bâtiment de revenu le plus rentable disponible pour financer l’armée.',['income']),
 ProvinceRow(2,2,'Développer l’économie','Améliorer la chaîne de revenu ; ajouter un port ou une ressource utile si disponible, sinon croissance si la capitale tarde à monter.',['income','growth']),
 ProvinceRow(3,3,'Optimiser les revenus','Maximiser les chaînes économiques ; ne duplique pas les bâtiments militaires à moins d’un besoin réel ou d’une capacité d’unités.',['income'])
 ];
 return [
 ProvinceRow(1,1,'Revenus ou ressource locale','Commencer par le revenu ou un bâtiment de ressource ; si cette ville est exposée, donner la priorité à sa protection.',['income']),
 ProvinceRow(2,2,'Défendre les frontières','Construire une garnison si une menace peut atteindre la ville avant les renforts ; sinon développer les revenus. Contrôle si nécessaire.',['defense','control']),
 ProvinceRow(3,3,'Sécuriser ou rentabiliser','Améliorer la défense sur les frontières actives ; dans une province sûre, remplacer les défenses inutiles par revenu ou ressource.',['defense','income'])
 ];
}
function provinceExamples(l,role,row){
 const type=role==='capital'?'capital':'minor';
 const items=(BUILDING_PLANS[l.race]||[]).filter(b=>(b.where==='both'||b.where===type)&&row.roles.includes(b.role)&&(b.rank===null||b.rank<=row.max)&&!(['skarsnik','grom'].includes(l.id)&&b.id==='orc'));
 // Chains are named from the retained data; their individual tiers are not all established.
 return row.roles.flatMap(role=>items.filter(b=>b.role===role).slice(0,role==='military'&&row.max>=3?2:1)).slice(0,2);
}
const SPECIAL_PROVINCES={
 glottkin:{title:'Forteresses et Jardins de Corruption',intro:'Les jardins sont limités et leur recrutement suit un cycle. Le modèle d’armée couvre seulement les bandes du Chaos.',steps:[
 ['Consolider la Norsca','Privilégie une forteresse pour établir une base. Ne dépense pas un jardin sur une route que tu vas abandonner.'],
 ['Préparer un relais','Choisis une conquête proche du prochain front pour recruter des démons de Nurgle au fil des cycles.'],
 ['Renouveler les pertes','Compare le prochain cycle à la distance de marche. Un renfort des bandes peut arriver plus vite qu’un démon.']
 ]},
 dechala:{title:'Camps, forteresses et palais',intro:'La population des camps est limitée. Les trois types de colonies ne suivent pas la même progression.',steps:[
 ['Alimenter la conquête','Installe un Thrall Camp à l’arrière pour fournir des captifs. Sur une frontière menacée, préfère un Tormentors Hold pour défendre et recruter.'],
 ['Préparer la relève','Investis dans un Pleasure Palace avant que tes premiers camps ne perdent leur productivité.'],
 ['Soutenir les démons','Appuie le recrutement des Gardiens des Secrets sur tes palais. Vérifie le coût d’entretien avant de les multiplier.']
 ]},
 changeling:{title:'Cultes et stratagèmes',intro:'Le Mystificateur ne développe pas ses provinces comme une faction classique.',steps:[['Implanter les premiers cultes','Développer les chaînes utiles à tes objectifs immédiats.'],['Étendre le réseau','Prioriser les cultes qui servent tes stratagèmes et ton économie.'],['Consolider la progression','Préparer les objectifs restants et les armées nécessaires.']]},
 nakai:{title:'Horde et territoires vassaux',intro:'Nakai développe sa horde plutôt qu’une capitale classique.',steps:[['Développer la horde','Investir dans les chaînes de recrutement de base.'],['Spécialiser la horde','Débloquer les unités employées dans tes armées.'],['Consolider les territoires','Soutenir et protéger les possessions des vassaux.']]},
 beastmen:{title:'Hordes et pierres de harde',intro:'Les Hommes-bêtes suivent une progression de horde et de capacités.',steps:[['Débloquer les troupes de base','Investir dans le recrutement de la horde.'],['Développer les pierres de harde','Sécuriser les objectifs de destruction et de rituel ; augmenter les capacités utiles.'],['Élargir les capacités','Débloquer les meilleures unités de ton build et les monstres.']]},
 chorfs:{title:'Tours, avant-postes et usines',intro:'Une province des Nains du Chaos fonctionne avec une économie de production, pas quatre colonies identiques.',steps:[['Tours et matières premières','Tour : recrutement. Avant-poste : matières premières. Préserve la main-d’œuvre et les revenus.'],['Usines et capacités','Transformer les matières premières en armements ; équilibrer production et consommation.'],['Recrutement avancé','Monter les tours stratégiques et la manufacture pour les capacités d’unités réellement utilisées.']]},
 wood:{title:'Forêts magiques et avant-postes',intro:'Les Elfes sylvains concentrent leur développement dans les forêts magiques.',steps:[['Forêt principale','Prioriser les revenus et les chaînes de recrutement des troupes utiles.'],['Développement de la forêt','Renforcer les tireurs et esprits ; gérer la santé de la forêt.'],['Optimisation','Compléter les chaînes élites dans les forêts ; utiliser les avant-postes selon leur intérêt réel.']]},
 ogres:{title:'Camps et colonies',intro:'Le recrutement ogre dépend fortement des camps.',steps:[['Camps militaires','Développer le recrutement accessible ; sécuriser nourriture et revenus.'],['Spécialiser les camps','Monter les chaînes utiles aux unités utilisées, conserver une économie viable.'],['Colonies et camps avancés','Financer les armées coûteuses ; ne pas dupliquer inutilement les chaînes.']]},
 coast:{title:'Colonies, ports et navires',intro:'La Côte Vampire utilise le recrutement embarqué et les criques en plus de ses terres.',steps:[['Revenus et poudre','Développer les navires et les chaînes initiales de tireurs ; exploiter les ports disponibles.'],['Artillerie et criques','Monter les chaînes de recrutement embarqué ; investir dans les criques rentables.'],['Recrutement d’élite','Compléter les chaînes de machines et d’unités avancées, protéger les bases de revenus.']]},
 warriors:{title:'Forteresses sombres et vassaux',intro:'Les Guerriers du Chaos concentrent leurs investissements dans les forteresses sombres.',steps:[['Forteresse principale','Développer la base économique et les bâtiments utiles aux bandes de guerre.'],['Forteresses stratégiques','Renforcer l’économie, les capacités et les promotions des unités.'],['Réseau de forteresses','Optimiser les places fortes utiles et sécuriser les frontières avec les vassaux.']]},
 nagash:{title:'Nécropoles et colonies secondaires',intro:'Nagash organise son territoire autour de ses nécropoles et des ressources de recrutement.',steps:[['Sécuriser les ressources','Capitales : développer les premières nécropoles. Villes secondaires : choisir les criques, chambres funéraires ou mausolées selon le recrutement voulu.'],['Débloquer les lignées utiles','Développer les nécropoles militaires ; surveiller leur limite. Économiser l’énergie nécromantique pour les constructions, le recrutement et les rituels.'],['Optimiser le réseau','Concentrer les améliorations élevées dans les nécropoles importantes et financer les chaînes des lignées utilisées.']]},
 undead:{title:'Colonies et lignées de morts-vivants',intro:'Les chaînes et ressources peuvent varier avec le seigneur de ces légions.',steps:[['Sécuriser les ressources','Investir dans les colonies et ressources adaptées au seigneur.'],['Débloquer les lignées utiles','Développer le recrutement des unités compatibles avec la faction ; vérifier les capacités et déblocages.'],['Optimiser le réseau','Développer les bâtiments d’élite et les économies adaptés à tes armées.']]}
};
function specialProvince(l){return SPECIAL_PROVINCES[l.id]||SPECIAL_PROVINCES[l.race]||null}
function drawSpecialProvince(l,plan){
 const phase=stageOf(state.turn);
 return '<div class="section-title"><h2>Bâtiments à privilégier</h2></div><div class="box"><h3>'+esc(plan.title)+'</h3><p class="note">'+esc(plan.intro)+'</p><div class="lesson spaced"><strong>'+phaseName[phase]+' · Tour '+state.turn+'</strong><p>'+esc(plan.steps[phase][0])+'. '+esc(plan.steps[phase][1])+'</p></div><div class="section-title"><h2>Ordre conseillé</h2></div>'+plan.steps.map(([title,why],i)=>'<div class="skill-row '+(i===phase?'current-priority':'')+'"><span class="level">'+['Début','Milieu','Fin'][i]+'</span><div><h3>'+esc(title)+'</h3><p>'+esc(why)+'</p></div></div>').join('')+'<p class="note spaced">Guide indicatif adapté aux mécaniques de cette faction. Les déblocages exacts et la version du jeu font foi.'+(l.id==='nagash'?' <a class="highlight" href="'+safeHref(NAGASH_OFFICIAL)+'" target="_blank" rel="noopener noreferrer">Source officielle</a>':'')+'</p></div>';
}
function drawProvinceProgression(l){
 const special=specialProvince(l);if(special)return drawSpecialProvince(l,special);
 const role=cleanProvinceRole(state.provinceRole),choice=cleanProvinceRank(state.provinceRank,role),rank=provinceRank(role,choice,state.turn),max=role==='capital'?5:3;
 const timeline=provinceTimeline(l,role),current=timeline.find(s=>rank>=s.min&&rank<=s.max);
 const exampleLinks=row=>{const ex=provinceExamples(l,role,row);return ex.length?'<p class="note">Chaînes à repérer : '+ex.map(b=>'<a class="highlight" href="'+safeHref(b.url)+'" target="_blank" rel="noopener noreferrer">'+esc(b.name)+'</a>').join(' · ')+'</p>':''};
 const rows=timeline.map(row=>'<div class="skill-row '+(row===current?'current-priority':'')+'"><span class="level">Niv. '+ROMAN[row.min]+(row.max>row.min?'–'+ROMAN[row.max]:'')+'</span><div><h3>'+esc(row.title)+'</h3><p>'+esc(row.why)+'</p>'+exampleLinks(row)+'</div></div>').join('');
 const cav=l.id==='bhashiva'?'Les structures militaires de base recrutent les guerriers tigres ; les unités cathayennes passent par des structures militaires avancées modifiées. Développe le Tiger Court (reliques) et les limites de recrutement via les faveurs de Shang-Yang. Les chaînes de villages tigres ont leurs propres bonus. Les paliers exacts restent à vérifier en jeu.':PROVINCE_CAVEATS[l.race]||'';
 const landmarks=l.race==='dwarfs'?'<p class="note">Exemples de monuments : '+[LANDMARKS['karak izor'],LANDMARKS['mount gunbad']].map(b=>'<a class="highlight" href="'+safeHref(b.url)+'" target="_blank" rel="noopener noreferrer">'+esc(b.name)+'</a>').join(' · ')+'</p>':'';
 return '<div class="section-title"><h2>Bâtiments à privilégier</h2></div><div class="box"><div class="form-grid">'+field('provinceRole','Colonie',select('provinceRole',PROVINCE_ROLES,role))+field('provinceRank','Niveau actuel de la colonie',select('provinceRank',[['auto','Auto · estimation selon le tour'],...ROMAN.slice(1,max+1).map((r,i)=>[String(i+1),'Niveau '+r])],String(choice)))+'</div><p class="note spaced">'+esc(PROVINCE_TITLES[role])+' · '+phaseName[stageOf(state.turn)]+' · Tour '+state.turn+'. '+(choice==='auto'?'Le niveau '+ROMAN[rank]+' est estimé ; sélectionne ton niveau réel.':'Niveau '+ROMAN[rank]+' renseigné.')+'</p><div class="lesson spaced"><strong>Au niveau '+ROMAN[rank]+', priorité</strong><p>'+esc(current.title)+' — '+esc(current.why)+'</p>'+exampleLinks(current)+(role!=='capital'?'':l.race==='empire'?empireStep(l,rank):recruitmentPriority(l,rank))+'</div>'+cityChoice(l,role,rank)+'<details class="fold"><summary>Ordre conseillé des constructions</summary>'+rows+'</details>'+
 (cav?'<div class="lesson spaced"><strong>À retenir pour '+esc(getRace(l).name)+'</strong><p>'+esc(cav)+'</p>'+landmarks+(l.id==='bhashiva'?' <a class="highlight" href="'+safeHref(BHASHIVA_OFFICIAL)+'" target="_blank" rel="noopener noreferrer">Source officielle</a>':'')+'</div>':'')+
 '<p class="note spaced">Les trois villes secondaires correspondent à des rôles à répartir, pas à un ordre imposé. Si tu n’en as qu’une, combine croissance et revenu ; privilégie un monument ou une ressource locale lorsque c’est plus utile. Les noms anglais documentés indiquent des chaînes à repérer, pas la disponibilité de tous leurs paliers. Vérifie les emplacements et les niveaux en jeu.</p></div>'+
 '<div class="lesson spaced"><strong>Comment raisonner</strong><p>Une seule province militaire bien développée suffit souvent au début. Dans les autres provinces sûres, préfère les revenus et les ressources aux casernes répétées. Ne sacrifie la croissance qu’une fois le développement utile terminé.</p></div>';
}

// TW Database 9.0.4. Partial rank gates only. Never infer a full build from a rank.
const RANK_FACTS={"tyrion":{"slug":"tyrion","mounts":[["Malhandir",7]],"skills":[["Dedicated to Asuryan",10,["Dedicated to Addaioth"]],["Dedicated to Hoeth",10,["Dedicated to Addaioth"]],["Dedicated to Vaul",10,["Dedicated to Addaioth"]],["Dedicated to Kurnous",10,["Dedicated to Addaioth"]],["Dedicated to Isha",10,["Dedicated to Addaioth"]],["Majesty of Ulthuan",12,["Bloodline of Aenarion"]],["Bloodline of Aenarion",12,["Majesty of Ulthuan"]]]},
"miao":{"slug":"miao-ying-the-storm-dragon","mounts":[],"skills":[["Wind Harmony",7,[]],["Ranged Discipline",7,[]],["Aura of Majesty",12,[]]]},
"gorrok":{"slug":"gor-rok","mounts":[],"skills":[["Obedience Brings Victory!",4,[]],["Blessing of Chotec",10,["Blessing of Huanchi"]],["Blessing of Quetzl",10,["Blessing of Chotec"]],["Blessing of Tepok",10,["Blessing of Chotec"]],["Blessing of Huanchi",10,["Blessing of Chotec"]],["Blessing of Tlazcotl",10,["Blessing of Chotec"]],["Blessing of Itzl",10,["Blessing of Chotec"]]]},
"vlad":{"slug":"vlad-von-carstein","mounts":[],"skills":[["Grave Ward",8,[]],["Loremaster, Lore of Vampires",9,[]],["Cloud of Horror",12,[]]]},
"nkari":{"slug":"nkari","mounts":[],"skills":[["Hates Khorne",7,[]],["Supple & Spry",7,[]],["Willing Prey",10,[]],["Exceptional Fiends",16,[]]]},
"skarbrand":{"slug":"skarbrand-the-exiled","mounts":[],"skills":[["Hates Slaanesh",7,[]],["Thick Skin",7,[]],["Brass Collar",7,[]],["Rage Incarnate",13,[]]]},
"katarin":{"slug":"tzarina-katarin","mounts":[["Warhorse",8],["War Bear",14],["Frost Wyrm",18],["Ice Court Sled",23]],"skills":[["Ursun's Protection",7,[]],["Snow Leopard Stalk",8,[]],["Ice Mistress",12,[]]]},
"zhao":{"slug":"zhao-ming-the-iron-dragon","mounts":[],"skills":[["Wind Harmony",7,[]],["Ranged Discipline",7,[]],["Master of Metal",9,[]],["Master of Alchemy",9,[]]]},
"kugath":{"slug":"kugath-plaguefather","mounts":[],"skills":[["Hates Tzeentch",4,[]],["Hates Dwarfs",5,[]],["Bloated Carcass",7,[]],["Plaguefather's Oration",10,[]],["Nurgling Tide",12,[]]]},
"kairos":{"slug":"kairos-fateweaver","mounts":[],"skills":[["Hates Nurgle",4,[]],["Is…",5,[]],["Gaze of Fate",7,[]],["Invulnerable Through Change",7,[]],["Hidden in Time",10,[]],["Mine…",10,[]],["Oracle of Eternity",14,[]]]},
"kostaltyn":{"slug":"kostaltyn","mounts":[["Warhorse",5],["War Bear",11]],"skills":[["Ursun's Roar",2,[]],["Ursun's Protection",7,[]],["A Strong Man",12,[]],["Arcane Vassal",18,[]],["Orthodoxy in Action",20,[]]]},
"boris":{"slug":"boris-ursus","mounts":[["Warhorse",5],["Urskin",11]],"skills":[["Brass-Lunged",4,[]],["Resettler",6,[]],["Elemental Regeneration",10,[]],["Stout-Hearted",12,[]],["Grand Builder",18,[]],["Khan-King",20,[]]]},
"ostankya":{"slug":"mother-ostankya","mounts":[],"skills":[["Embodiment of the Forest",4,[]],["Forest Purity",6,[]],["Wildlings",7,[]],["Boszorka's Wrath",12,[]]]},
"yuan":{"slug":"yuan-bo-the-jade-dragon","mounts":[],"skills":[["Wind Harmony",7,[]],["Ranged Discipline",7,[]],["Lord of Wei-Jin",8,[]],["Armies of the Celestial Court",9,[]],["Celestial Administration",12,[]]]},
"bhashiva":{"slug":"bhashiva-the-white-tiger","mounts":[],"skills":[["Wind Harmony",7,[]],["Ranged Discipline",7,[]],["Desert Tigress",12,[]]]},
"skulltaker":{"slug":"skulltaker","mounts":[["Blood Throne",6],["Kuhl'tyran",9]],"skills":[["Hates Slaanesh",7,[]],["Khorne's Favour",7,[]],["Thick Skin",7,[]],["Brass Collar",7,[]],["Bloody Onslaught",12,[]]]},
"arbaal":{"slug":"arbaal-the-undefeated","mounts":[["Flesh Hound of Khorne",10]],"skills":[["Hates Slaanesh",7,[]],["Thick Skin",7,[]],["Brass Collar",7,[]],["Eye of Khorne",12,[]]]},
"tamurkhan":{"slug":"tamurkhan-the-maggot-lord","mounts":[["Bubebolos",15]],"skills":[["Hates Tzeentch",4,[]],["Bloated Carcass",7,[]],["Relentless Pursuer",10,[]],["Reputed Son of the Kurgan",12,[]]]},
"epidemius":{"slug":"epidemius","mounts":[],"skills":[["Hates Tzeentch",4,[]],["Slime Trail",5,[]],["Bloated Carcass",7,[]],["Locus of Virulence",8,[]],["Tally of Pestilence",12,[]]]},
"changeling":{"slug":"the-changeling","mounts":[],"skills":[["Master Schemer",5,[]],["Void Wrangler",7,[]],["Invulnerable Through Change",7,[]],["Perplexing Meddler",9,[]],["Adherents of the Trickster",12,[]]]},
"dechala":{"slug":"dechala-the-denied-one","mounts":[],"skills":[["Hates Khorne",7,[]],["Supple & Spry",7,[]],["The Praise of Slaanesh",12,[]],["Otherworldly Reflexes",14,[]],["Devoted Monstrosities",16,[]]]},
"masque":{"slug":"the-masque-of-slaanesh","mounts":[],"skills":[["Hates Khorne",7,[]],["Supple & Spry",7,[]],["Chanson of Caging",12,[]],["Irresistible Eagerness",13,[]]]},
"belakor":{"slug":"belakor","mounts":[],"skills":[["The Dark Master",5,[]],["Aura of Chaos",8,[]]]},
"greasus":{"slug":"greasus-goldtooth","mounts":[],"skills":[["Sword Gnoblars",7,[]],["Lucky Gnoblars",7,[]],["Lookout Gnoblars",7,[]],["Blessed by the Great Maw",7,[]],["Greater Girth",10,[]],["Impressive Wealth",10,[]],["Tribestealer",12,[]]]},
"skrag":{"slug":"skrag-the-slaughterer","mounts":[],"skills":[["Lucky Gnoblars",7,[]],["Lookout Gnoblars",7,[]],["Blessed by the Great Maw",7,[]],["Tolerance to Toxins",10,[]],["Renowned Feastmaster",10,[]],["Walking Larder",10,[]]]},
"golgfag":{"slug":"golgfag-maneater","mounts":[],"skills":[["Sword Gnoblars",7,[]],["Lucky Gnoblars",7,[]],["Lookout Gnoblars",7,[]],["Blessed by the Great Maw",7,[]],["Greater Girth",10,[]],["Impressive Wealth",10,[]],["Experienced Killer",12,[]]]},
"astragoth":{"slug":"astragoth-ironhand","mounts":[],"skills":[["Unyielding Command",8,[]],["Hashut's Scales",8,[]],["Headdress of Zharr",8,[]],["Basalt Body",12,[]]]},
"drazhoath":{"slug":"drazhoath-the-ashen","mounts":[["Cinderbreath",11]],"skills":[["Unyielding Command",8,[]],["Hashut's Scales",8,[]],["Headdress of Zharr",8,[]],["Towering Heights",12,[]]]},
"zhatan":{"slug":"zhatan-the-black","mounts":[["Great Taurus",7],["Lammasu",11]],"skills":[["Unyielding Command",8,[]],["Hashut's Scales",8,[]],["Headdress of Zharr",8,[]],["Brutality of Zharr",12,[]]]},
"archaon":{"slug":"archaon-the-everchosen","mounts":[["Dorghar",10]],"skills":[["Aura of Chaos",8,[]],["Lord of the End Times",12,[]],["The Grand Marshal of Chaos",12,[]],["Chosen of the Gods",18,[]]]},
"kholek":{"slug":"kholek-suneater","mounts":[],"skills":[["Aura of Chaos",8,[]],["Lord of the Storm",9,[]],["A Moving Mountain",12,[]],["Storm Rage",14,[]]]},
"sigvald":{"slug":"prince-sigvald-the-magnificent","mounts":[],"skills":[["Supple & Spry",7,[]],["Favoured Son",8,[]],["Marked by Slaanesh",12,[]],["Egomaniacal",12,[]]]},
"azazel":{"slug":"azazel","mounts":[],"skills":[["Supple & Spry",7,[]],["Unmatched Beauty",12,[]]]},
"festus":{"slug":"festus-the-leechlord","mounts":[],"skills":[["Aura of Chaos",8,[]],["Sage of Contagion",12,[]]]},
"valkia":{"slug":"valkia-the-bloody","mounts":[],"skills":[["Aura of Chaos",8,[]],["Bringer of Glory",12,[]]]},
"vilitch":{"slug":"vilitch-the-curseling","mounts":[],"skills":[["Invulnerable Through Change",7,[]],["Sword & Sorcery",12,[]]]},
"thorgrim":{"slug":"thorgrim-grudgebearer","mounts":[],"skills":[["Brass-Lunged",4,[]],["Obdurate",6,[]],["Lord of the Deeps",8,[]],["Rune of Grimnir",8,[]],["High King",8,[]],["Obstinacy",10,[]],["Ancient Bloodline",12,[]]]},
"ungrim":{"slug":"ungrim-ironfist","mounts":[],"skills":[["Brass-Lunged",4,[]],["Determined Deathblow",5,[]],["Oath of Forging",6,[]],["Lord of the Deeps",8,[]],["Rune of Grimnir",8,[]],["Extremely Daring Deathblow",10,[]],["Obstinacy",10,[]]]},
"belegar":{"slug":"belegar-ironhammer","mounts":[],"skills":[["Brass-Lunged",4,[]],["Bane of Destruction",7,[]],["Lord of the Deeps",8,[]],["Rune of Grimnir",8,[]],["Rune-Warded Armour",8,[]],["Obstinacy",10,[]],["Rally the Holds",12,[]]]},
"grombrindal":{"slug":"grombrindal-the-white-dwarf","mounts":[],"skills":[["Brass-Lunged",4,[]],["Oath of Forging",6,[]],["Lord of the Deeps",8,[]],["Rune of Grimnir",8,[]],["Time of the Ancestors",10,[]],["Obstinacy",10,[]],["Mountainstrider",12,[]]]},
"malakai":{"slug":"malakai-makaisson","mounts":[],"skills":[["Brass-Lunged",4,[]],["Determined Deathblow",5,[]],["Oath of Forging",6,[]],["Lord of the Deeps",8,[]],["Rune of Grimnir",8,[]],["Extremely Daring Deathblow",10,[]],["Obstinacy",10,[]]]},
"mannfred":{"slug":"mannfred-von-carstein","mounts":[["Barded Nightmare",8],["Hellsteed",10],["Zombie Dragon",18],["Ashigaroth, Gorger Upon the Meek",22]],"skills":[["Grave Ward",8,[]],["Loremaster, Lore of Death",9,[]],["Loremaster, Lore of Vampires",9,[]]]},
"kemmler":{"slug":"heinrich-kemmler","mounts":[["Barded Nightmare",8]],"skills":[["Grave Ward",8,[]],["Loremaster, Lore of Vampires",9,[]],["Barrow Kings",10,[]],["Eternal Vigour",12,[]]]},
"isabella":{"slug":"isabella-von-carstein","mounts":[["Barded Nightmare",8],["Hellsteed",10]],"skills":[["The Countess’ Brood",8,[]],["Grave Ward",8,[]],["Queen Bee",10,[]],["Midnight's Children",12,[]]]},
"ghorst":{"slug":"helman-ghorst","mounts":[],"skills":[["Forbidden Scripture",3,[]],["Morbid Reunion",4,[]],["The Brothers Ghorst Corpse Cart",8,[]],["Grave Ward",8,[]],["Path to Ruin",12,[]]]},
"neferata":{"slug":"neferata","mounts":[["Barded Nightmare",8],["Hellsteed",10],["Zombie Dragon",18],["Coven Throne",20],["Nagadron, the Adevore",22]],"skills":[["Deathly Vigour",6,[]],["Grave Ward",8,[]],["Queen Bee",10,[]],["Court of the Veiled Queen",12,[]]]},
"grimgor":{"slug":"grimgor-ironhide","mounts":[],"skills":[["Tunnel Boss",5,[]],["Bellower",5,[]],["Hatred",6,[]],["Dodgy Geezer",8,[]],["Heroic Killing Blow",12,[]],["Best of Da Best",12,[]]]},
"wurrzag":{"slug":"wurrzag","mounts":[["Spleenrippa",10]],"skills":[["Tunnel Boss",5,[]],["Bellower",5,[]],["Mumbo-Jumbo Chant",8,[]],["Dodgy Geezer",8,[]],["Paint da Boss",10,[]],["Paint da Boyz",10,[]],["Paint da Boarz",10,[]]]},
"skarsnik":{"slug":"skarsnik","mounts":[],"skills":[["Tunnel Boss",5,[]],["Bellower",5,[]],["Drippin' Tips",6,[]],["Ambusher",7,[]],["Dodgy Geezer",8,[]],["Nastier Squigs",10,[]],["Betta Night Sneakin'",10,[]]]},
"grom":{"slug":"grom-the-paunch","mounts":[],"skills":[["Tunnel Boss",5,[]],["Bellower",5,[]],["Down to Size",6,[]],["Dodgy Geezer",8,[]],["Goblintide",10,[]],["Comin' Back!",10,[]],["His Great Immensity",12,[]]]},
"gorbad":{"slug":"gorbad-ironclaw","mounts":[["Gnarla",6]],"skills":[["Tunnel Boss",5,[]],["Bellower",5,[]],["Dodgy Geezer",8,[]],["Big 'Ead Trophies",12,["Small 'Ead Trophies"]],["Small 'Ead Trophies",12,["Big 'Ead Trophies"]],["Ere's da Plan",12,[]],["Da Biggest Waaagh!",20,[]]]},
"louen":{"slug":"king-louen-leoncoeur","mounts":[["Royal Pegasus",8],["Beaquis",14]],"skills":[["Crown of Bretonnia",5,[]],["Lady’s Mantle",8,[]],["The Army of the King",10,[]],["Fount of Honour",10,[]],["Respected by All",10,[]],["Clarion Calls",10,[]],["Exemplary Conduct",10,[]]]},
"alberic":{"slug":"alberic-de-bordeleaux","mounts":[["Royal Pegasus",8],["Tempete",14]],"skills":[["Lance of Bretonnia",6,[]],["Lady’s Mantle",8,[]],["Lead from the Front",10,[]],["The Blessing of the Lady",12,[]]]},
"fay":{"slug":"fay-enchantress","mounts":[["Silvaron",5]],"skills":[["Loremaster, Lore of Life",10,[]],["Beacon of Devotion",10,[]],["Sacred Duty",10,[]],["Lady of the Land",10,[]],["Secrets of the Otherworld",10,[]],["Power Familiar",12,[]],["Girdle of Gold",15,[]]]},
"repanse":{"slug":"repanse-de-lyonesse","mounts":[],"skills":[["Lady’s Mantle",8,[]],["The People's Hero",9,[]],["Fleur de Lys Banner",10,[]]]},
"khazrak":{"slug":"khazrak-the-one-eye","mounts":[["Tuskgor Chariot",8],["Razorgor Chariot",12]],"skills":[["Man-Bane",5,["Rune of the True Beast"]],["Rune of the True Beast",5,["Man-Bane"]],["Fuelled by Blood",5,[]],["Voice of the Dark Gods",5,[]],["Blood Lust",8,[]],["Uncanny Senses",10,[]],["Shadow Hide",10,[]]]},
"malagor":{"slug":"malagor-the-dark-omen","mounts":[],"skills":[["Dreads & Charms",5,["Dual Wielder"]],["Dual Wielder",5,["Dreads & Charms"]],["Fuelled by Blood",5,[]],["Voice of the Dark Gods",5,[]],["Uncanny Senses",10,[]],["Shadow Hide",10,[]],["Something Wicked This Way Comes",12,[]]]},
"morghur":{"slug":"morghur-the-shadowgave","mounts":[],"skills":[["Man-Bane",5,["Rune of the True Beast"]],["Rune of the True Beast",5,["Man-Bane"]],["Fuelled by Blood",5,[]],["Voice of the Dark Gods",5,[]],["Blood Lust",8,[]],["Uncanny Senses",10,[]],["Shadow Hide",10,[]]]},
"taurox":{"slug":"taurox-the-brass-bull","mounts":[],"skills":[["Bullish Mettle",5,["Orgy of Slaughter"]],["Orgy of Slaughter",5,["Bullish Mettle"]],["Fuelled by Blood",5,[]],["Voice of the Dark Gods",5,[]],["Gouge-Tusks",10,[]],["Uncanny Senses",10,[]],["Shadow Hide",10,[]]]},
"orion":{"slug":"orion","mounts":[],"skills":[["Howl of the Forest",6,["Possessed by the Trickster God"]],["Sight Beyond Sight",6,["Howl of the Forest"]],["Possessed by the Trickster God",6,["Howl of the Forest"]],["Rain of Spines",10,[]],["Speed of the Hunter",10,[]]]},
"durthu":{"slug":"durthu","mounts":[],"skills":[["The Skewering Branch",5,[]],["Howl of the Forest",6,["Possessed by the Trickster God"]],["Sight Beyond Sight",6,["Howl of the Forest"]],["Possessed by the Trickster God",6,["Howl of the Forest"]],["Skin of the Woods",8,[]],["Rain of Spines",10,[]],["Speed of the Hunter",10,[]]]},
"drycha":{"slug":"drycha","mounts":[],"skills":[["The Skewering Branch",5,[]],["Skin of the Woods",8,[]],["Scent of Blood",14,[]]]},
"sisters":{"slug":"sisters-of-twilight","mounts":[],"skills":[["Howl of the Forest",6,["Possessed by the Trickster God"]],["Sight Beyond Sight",6,["Howl of the Forest"]],["Possessed by the Trickster God",6,["Howl of the Forest"]],["Challenge to Daith",10,[]],["Rain of Spines",10,[]],["Speed of the Hunter",10,[]],["Inseverable",12,[]]]},
"wulfrik":{"slug":"wulfrik-the-wanderer","mounts":[["Norscan Warhorse",4],["Marauder Chariot",10],["War Mammoth",18]],"skills":[["Eye of the Gods",7,[]],["Aura of Chaos",9,[]],["Contagious Ambition",9,[]],["Fervent Creatures",11,[]],["Hunter of Champions",12,[]],["Voice of the Dark Gods",15,[]],["Hardened Monstrosities",15,[]]]},
"throgg":{"slug":"throgg","mounts":[],"skills":[["Eye of the Gods",7,[]],["Aura of Chaos",9,[]],["Lord of Beasts",12,[]],["Voice of the Dark Gods",15,[]],["Hardened Monstrosities",15,[]],["Weather-Beaten",15,[]],["Battle-Hardened",18,[]]]},
"sayl":{"slug":"sayl-the-faithless","mounts":[["Norscan Warhorse",4],["Marauder Chariot",10],["War Mammoth (Warshrine)",22]],"skills":[["Eye of the Gods",7,[]],["Leader of the Dolgan",8,[]],["Aura of Chaos",9,[]],["Ardent Abominations",10,[]],["Dreadful Master",10,[]],["Voice of the Dark Gods",15,[]],["Hardened Monstrosities",15,[]]]},
"teclis":{"slug":"teclis","mounts":[["Barded Ithilmar Steed",11],["Arcane Phoenix",18]],"skills":[["Sublime Focus",7,[]],["Potion of Charoi",8,[]],["Ward of Hoeth",8,[]],["Greater Ward",8,[]],["Shield of Saphery",10,[]]]},
"alarielle":{"slug":"alarielle-the-radiant","mounts":[["Barded Ithilmar Steed",7],["Great Eagle",16]],"skills":[["Ward of Isha",8,[]],["Isha's Blessing",8,[]],["Tradition Dictates",12,["Blood & Fire"]],["Blood & Fire",12,["Tradition Dictates"]],["Touch of the Everqueen",12,[]],["Chaos Bane",14,[]]]},
"alith":{"slug":"alith-anar","mounts":[],"skills":[["Speed of Asuryan",4,[]],["Ward of Loec",8,[]],["Ward of Hoeth",8,[]],["Infiltration",8,[]],["Revenant",10,[]],["No Rest for the Wicked",12,[]]]},
"eltharion":{"slug":"eltharion-the-grim","mounts":[["Barded Ithilmar Steed",8],["Stormwing",14]],"skills":[["Speed of Asuryan",4,[]],["Ward of Loec",8,[]],["Ward of Hoeth",8,[]],["Dedicated to Ladrielle",10,[]],["Storm of Blades",12,[]]]},
"imrik":{"slug":"imrik","mounts":[["Minaithnir",14]],"skills":[["Speed of Asuryan",4,[]],["Ward of Loec",8,[]],["Ward of Hoeth",8,[]],["Dedicated to Vaul",10,[]],["Caledor Incumbent",12,[]],["Blazing Lance",12,[]],["Dragonpact",16,[]]]},
"aislinn":{"slug":"sea-lord-aislinn","mounts":[["Skycutter Chariot",10],["Star Dragon",18]],"skills":[["Speed of Asuryan",4,[]],["Ward of Loec",8,[]],["Ward of Hoeth",8,[]],["Dedicated to Mathlann",10,[]],["Vicious Fighter",10,[]],["The Pernicious",12,[]],["Herald of Mathlann",14,[]]]},
"morathi":{"slug":"morathi","mounts":[["Sulephet",12]],"skills":[["Hekarti's Blessing",6,[]],["Ward of Khaine",8,[]],["Insidious",12,["Tenacious"]],["Tenacious",12,["Insidious"]],["A Dark Dalliance",20,[]]]},
"hellebron":{"slug":"crone-hellebron","mounts":[["Dark Steed",4],["Cauldron of Blood",10],["Manticore",14]],"skills":[["Greater Ward of Khaine",8,[]],["Witchbrew",8,[]],["Champion of Khaine",10,[]]]},
"malus":{"slug":"malus-darkblade","mounts":[["Spite",7]],"skills":[["Sadistic",4,[]],["Eternal Hatred",6,[]],["Ward of Khaine",8,[]],["Ward of Hekarti",8,[]],["The Waking",8,[]],["The Slumber",8,[]],["Beast Tamer",13,[]]]},
"lokhir":{"slug":"lokhir-fellheart","mounts":[["Maelstrom",18]],"skills":[["Sadistic",4,[]],["Eternal Hatred",6,[]],["Ward of Khaine",8,[]],["Ward of Hekarti",8,[]],["Bonded by Blood",12,[]]]},
"rakarth":{"slug":"rakarth","mounts":[["Scourgerunner Chariot",6],["Manticore",9],["Bracchus",16]],"skills":[["Sadistic",4,[]],["Eternal Hatred",6,[]],["Ward of Khaine",8,[]],["Ward of Hekarti",8,[]],["Carrion Crows",12,[]],["Beast Tamer",13,[]]]},
"mazda":{"slug":"lord-mazdamundi","mounts":[["Zlaaq",18]],"skills":[["Reserves of Eldritch Energy",4,[]],["Telekinesis",8,[]],["Protection of the Old Ones",8,[]],["Becalming Cogitation",8,[]],["Arcane Convergence",12,[]],["Focus of Mysteries",16,[]],["Vehement Zealotry",20,[]]]},
"kroq":{"slug":"kroq-gar","mounts":[["Cold One",7],["Horned One",10],["Grymloq",18]],"skills":[["Obedience Brings Victory!",4,[]],["Blessing of Chotec",10,["Blessing of Huanchi"]],["Blessing of Quetzl",10,["Blessing of Chotec"]],["Blessing of Tepok",10,["Blessing of Chotec"]],["Blessing of Huanchi",10,["Blessing of Chotec"]],["Blessing of Tlazcotl",10,["Blessing of Chotec"]],["Blessing of Itzl",10,["Blessing of Chotec"]]]},
"tehenhauin":{"slug":"tehenhauin","mounts":[["Horned One",7],["Ripperdactyl",10],["Ancient Stegadon (Engine of the Gods)",20]],"skills":[["Agility of the Lizard",8,[]],["Protection of the Old Ones",8,[]],["Fanatic",12,["Promises of Reconstruction"]],["Promises of Reconstruction",12,["Fanatic"]]]},
"nakai":{"slug":"nakai-the-wanderer","mounts":[],"skills":[["Obedience Brings Victory!",4,[]],["Reptilian Resilience",8,[]],["Agility of the Lizard",8,[]],["Protection of the Old Ones",8,[]],["Legendary Warrior",10,[]],["Daemon Crusher",10,[]],["Cold-Blooded Reflexes",10,[]]]},
"tiktaqto":{"slug":"tiktaqto","mounts":[],"skills":[["Agility of the Lizard",8,[]],["Blessing of Chotec",10,["Blessing of Huanchi"]],["Blessing of Quetzl",10,["Blessing of Chotec"]],["Blessing of Tepok",10,["Blessing of Chotec"]],["Blessing of Huanchi",10,["Blessing of Chotec"]],["Blessing of Tlazcotl",10,["Blessing of Chotec"]],["Blessing of Itzl",10,["Blessing of Chotec"]]]},
"oxyotl":{"slug":"oxyotl","mounts":[],"skills":[["The Enemy's Weapons",6,[]],["Agility of the Lizard",8,[]],["Protection of the Old Ones",8,[]],["Poisons of the Warp",9,[]],["Ancient Knowledge",12,[]]]},
"queek":{"slug":"queek-headtaker","mounts":[],"skills":[["Verminous Valour",4,[]],["Extremely Distrustful",6,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Warpstone Weapon",13,[]]]},
"skrolk":{"slug":"lord-skrolk","mounts":[["Cauldron of a Thousand Poxes",10]],"skills":[["Warpstone Tokens",4,[]],["Loathsome Appearance",6,[]],["Plaguelord",6,[]],["Herald of Decay",6,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Voice of the Horned Rat",13,[]]]},
"snikch":{"slug":"deathmaster-snikch","mounts":[],"skills":[["Verminous Valour",4,[]],["Expert Thief",6,[]],["Rat-Fu",8,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Jump-Scare",8,[]],["From the Shadows",16,[]]]},
"throt":{"slug":"throt-the-unclean","mounts":[["Brood Horror",14]],"skills":[["Verminous Valour",4,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Remouldered",12,[]],["Warpstone Weapon",13,[]]]},
"tretch":{"slug":"tretch-craventail","mounts":[],"skills":[["Life is Cheap",5,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Tretch's Raiders",10,[]],["Master of Guile",10,[]],["Vanished!",10,[]],["Warpstone Weapon",13,[]]]},
"thanquol":{"slug":"thanquol","mounts":[["Boneripper (Warpfire Braziers)",10],["Boneripper (Warpfire Projectors)",16]],"skills":[["Warpstone Tokens",4,[]],["Sneaky",8,[]],["Tricksy",8,[]],["Juggernaut",10,[]],["Devastating Weaponry",10,[]],["Savage Instincts",10,[]],["Blessings of the Horned Rat",12,[]]]},
"settra":{"slug":"settra-the-imperishable","mounts":[["Skeletal Steed",4],["Khemrian Warsphinx",14],["Chariot of the Gods",18]],"skills":[["Returned in Madness",4,[]],["Ancient Tyrant",4,[]],["Embalmed in Elixir",8,[]],["Ceremonial Bandages",8,[]],["Ptra the Great Father",10,[]],["Unyielding Will",10,[]],["Restful Internment",20,[]]]},
"khalida":{"slug":"high-queen-khalida","mounts":[["Skeleton Chariot",10],["Necroserpent",14]],"skills":[["Returned in Madness",4,[]],["Ancient Tyrant",4,[]],["Embalmed in Elixir",8,[]],["Ceremonial Bandages",8,[]],["Asaph the Goddess of Magic & Vengeance",10,[]],["True Blessing of Asaph",10,[]],["Restful Internment",20,[]]]},
"khatep":{"slug":"grand-hierophant-khatep","mounts":[["Skeletal Steed",7],["Skeleton Chariot",14],["Casket of Souls",18]],"skills":[["Arcane Knowledge",8,[]],["Ceremonial Bandages",8,[]],["Geheb the God of Earth",10,[]],["Mortuary Cult Scholar",10,[]],["Soul Binding",10,[]],["Witness to the Golden Age",12,[]],["Restful Internment",20,[]]]},
"arkhan":{"slug":"arkhan-the-black","mounts":[["Skeletal Steed",7],["Skeleton Chariot",14],["Razarak, the Doom of Traitors",22]],"skills":[["Returned in Madness",4,[]],["Ancient Tyrant",4,[]],["Embalmed in Elixir",8,[]],["Ceremonial Bandages",8,[]],["Vengeful",10,[]],["The Curse of Undeath",10,[]],["Restful Internment",20,[]]]},
"harkon":{"slug":"luthor-harkon","mounts":[["Death Shriek Terrorgheist",18]],"skills":[["Lucky Charm",5,[]],["Supernatural Horror",5,[]],["Forger",9,[]],["Smuggler",9,[]],["Poacher",9,[]],["Tenacity",10,[]],["Fractured Mind",12,[]]]},
"noctilus":{"slug":"count-noctilus","mounts":[["Necrofex Colossus",18]],"skills":[["Lucky Charm",5,[]],["Tenacity",10,[]],["Master of the Dreadfleet",12,[]],["Regenerative Hull",12,[]],["Vandal",12,[]],["Of the von Carstein Line",12,[]],["Sea-Curse",12,[]]]},
"aranessa":{"slug":"aranessa-saltspite","mounts":[["Rotting Promethean",10]],"skills":[["Lucky Charm",5,[]],["Forger",9,[]],["Smuggler",9,[]],["Poacher",9,[]],["Arsonist",9,[]],["Tenacity",10,[]],["Mutant",12,[]]]},
"cylostra":{"slug":"cylostra-direfin","mounts":[["Rotting Leviathan",18]],"skills":[["Slaughter in the Deep",3,[]],["Lucky Charm",5,[]],["Watery Graves",6,[]],["Beyond the Realm",9,["Sacrilege"]],["Tenacity",10,[]],["Sacrilege",12,["Beyond the Realm"]],["Ghosts of the Past",12,[]]]},
"nagash":{"slug":"nagash","mounts":[],"skills":[["Undeath to All",3,[]],["Death to All",5,[]],["Absolute Supremacy",7,[]],["Grave Ward",8,[]],["Loremaster, Lore of Undeath",9,[]],["Arch-master of Shyish",12,[]]]}};
const RECRUIT_FACTS={"dwarfs":{"slug":"dwarfs","rows":{"grudge":["Compact Forge · 1","Siege Workshop · 1"],"cannon":["Streamlined Smelters · 2","Gunsmith's Forge · 2"],"organ":["Automated Foundry · 3","Foundry · 3"],"warriors":["Bunks · 1","Sparring Chamber · 1"],"q":["Billets · 2","Clan Barracks · 2"],"longbeards":["Barracks · 3","Mustering Hall · 3"],"thane":["Clan Barracks · 2","Mustering Hall · 3"],"eng":["Tinker's Den · 1","Engineer's Workshop · 2","Engineers' Guild Hall · 3","Guild Masters' Council · 4","Engineering Workbench · 1","Engineer's Compartment · 2","Assembly Line · 3"],"gyro":["Tinker's Den · 1","Engineering Workbench · 1"],"thunder":["Arms Store · 1","Arms Forge · 1"],"flame":["Arms Store · 1","Arms Forge · 1"],"troll":["Arms Locker · 2","Arms Foundry · 2"],"rune":["Armoury · 1","Gromril Forge · 2","Runeforge · 3","Runelords’ Hall · 4"],"hammer":["Gromril Forge · 2"],"iron":["Runeforge · 3"]}},
"empire":{"slug":"empire","rows":{"swords":["Training Field · 1"],"spears":["Training Field · 1"],"captain":["Rally Field · 2","Barracks · 3"],"cross":["Rally Field · 2"],"halberds":["Rally Field · 2"],"greatswords":["Barracks · 3"],"mortar":["Gunsmith · 1"],"cannon":["Foundry · 2"],"rocket":["Engineer's Workshop · 3"],"tank":["Engineer's Guildhall · 4"],"pistol":["Shooting Range · 1"],"guns":["Firearms Academy · 2"],"knights":["Stables · 1"],"reik":["Livery · 2"],"demi":["Menagerie · 3"],"priest":["Shrine of Sigmar · 1","Temple of Sigmar · 2"],"fire":["Wizard’s Conclave · 1"],"huntsmen":["Barracks · 3"],"flagellants":["Shrine of Sigmar · 1"]}},
"elves":{"slug":"high-elves","rows":{"bolt":["Bolt Thrower Array · 1","Elven Workshop · 1"],"sisters":["Hall of the Everqueen · 3","Blessed Grove · 3"],"seaguard":["Rally Field · 2","Dragonship Halls · 2","Halls of the Kalendirian · 2"],"dragon":["Dragon Tower · 2","Dragon Keep · 2"],"princes":["Dragon Keep · 2"],"riders":["Grazing Meadows · 1"],"noble":["Soldier Quarters · 2","Specialist Training Hall · 3","Oathsworn Sanctum · 4"],"swordmaster":["Oathsworn Sanctum · 4","Grand Repository · 2"],"phoenix":["Oathsworn Sanctum · 4","Temple of Asuryan · 2"]}},
"cathay":{"slug":"grand-cathay","rows":{"guard":["Celestial Barracks · 1"],"celestial":["Celestial Armoury · 2"],"pbow":["Bastion Gatehouse · 1"],"peasants":["Bastion Gatehouse · 1"],"sentinel":["Bastion Stronghold · 4","Celestial Beacon · 3"],"astromancer":["Celestial Tower · 1","Celestial Observatory · 2","Celestial Beacon · 3"],"ironhail":["Nan-Gau Forge · 1"],"crane":["Powder Magazine · 2"],"cannon":["Powder Magazine · 2"],"rocket":["Fire Rain Silo · 3"],"jade":["Training Camp · 1"],"cross":["Dormitory · 2"],"jadehal":["Jade Barracks · 3"],"alchemist":["Alchemist Tower · 1","Mooring Tower · 2"],"lancers":["Jade Stables · 2"]}},
"skaven":{"slug":"skaven","rows":{"sling":["Hidden Lair · 1"],"clan":["Clan Pit · 1"],"storm":["Clan Armoury · 3"],"engi":["Construction Cavern · 1","Warp-Forge · 2","Warp-Turbine Plant · 3 (capitale V)"],"plague":["Construction Cavern · 1"],"cannon":["Warp-Forge · 2"],"priest":["Pox Cauldron · 1","Pestilent Nave · 2","Plague Abbey · 3"],"warp":["Weapons Dump · 1"],"ratling":["Weapon Burrow · 2"],"jezzail":["Arsenal · 3"]}},
"lizards":{"slug":"lizardmen","rows":{"basti":["Feral Beast Lair · 2","Beast Lair · 2"],"steg":["Stegadon Arena · 3","Corral-Arena · 3"],"cold":["Cold One Hollow · 1","Cold One Nesting Grounds · 1"],"carno":["Giant Beast Pit · 3","Corral-Arena · 3"],"saurus":["Restored Spawning Chamber · 2","Sacred Spawning Caverns · 2"],"spears":["Restored Spawning Chamber · 2","Sacred Spawning Caverns · 2"],"scar":["Grand Natatorium · 3","Building Removed · 4","Temple Guard Barracks · 3"],"skirm":["Spawn-Pools of the Lower Castes · 1","Lower Caste Spawning Chamber · 1"],"cham":["Spawn-Pools of the Braves · 2","Braves Spawning Chamber · 2"],"krox":["Spawn-Pools of the Chosen · 3"],"skink":["Lower Caste Spawning Chamber · 1"],"guard":["Temple Guard Barracks · 3"]}},
"vampires":{"slug":"vampire-counts","rows":{"ghoul":["Defiled Cairn · 1"],"necro":["Binding Circle · 2"],"horror":["Lodestone of Darkness · 3"],"wight":["Graveyard · 1"],"grave":["Graveyard · 1"],"gravegw":["Graveyard · 1"],"black":["Barrow · 2"],"vargh":["Sepulchral Grove · 3"],"terror":["The Haunted Wilds · 5"],"blood":["Vampiric Palace · 4"]}},
"slaanesh":{"slug":"slaanesh","rows":{"chariot":["Divine Circus · 1"],"heart":["Rapturous Circus · 2"],"furies":["Shrine of Decadence · 1"],"daemon":["Shrine of Decadence · 1"],"soul":["Drifting Bastion · 3"],"fiends":["Sensuous Caress · 1"],"keeper":["Daemonic Lure · 3"],"hell":["Scented Pavilion · 1"]}},
"khorne":{"slug":"khorne","rows":{"wardog":["Kennels · 1"],"spawn":["Abattoir · 3"],"minotaur":["Blood-Drenched Herdstones · 4"],"skull":["Foundry of Blood · 2"],"crushers":["Foundry of Skulls · 3"],"gore":["Khornate Calefactor · 1","Khornate Furnace · 2"],"furies":["Khornate Calefactor · 1"],"hounds":["Khornate Calefactor · 1"],"exalted":["Khornate Furnace · 2"],"thirster":["The Battlefields · 2"]}},
"beastmen":{"slug":"beastmen","rows":{"cent":["Scorched Grass Plains · 1"],"ungor":["Dug-Out · 1"],"gor":["Pit-Hovel · 2"],"best":["Pelt Totem · 3"],"razor":["Den · 1"],"cygor":["Ghorgon's Lair · 2"],"ghorgon":["Ghorgon's Lair · 2"],"mino":["Meat Larder · 2"],"raiders":["Pyre Clearing · 1"],"hounds":["Pyre Clearing · 1"]}},
"bretonnia":{"slug":"bretonnia","rows":{"spears":["Rally Field · 2"],"treb":["Carpenter's Workshop · 1"],"yeo":["Stables · 1"],"err":["Livery · 2"],"realm":["Royal Stables · 3"],"quest":["Royal Stables · 3"],"grail":["Pegasus Aerie · 4"],"hippo":["Royal Menagerie · 5"],"pil":["Grail Chapel · 2"],"guard":["Cathedral of the Lady · 3"]}},
"chorfs":{"slug":"chaos-dwarfs","rows":{"bull":["Monster Pens · 2"],"blun":["Ash Level · 1"],"war":["Ash Level · 1"],"guard":["Ore Level · 2"],"fire":["Iron Level · 3"],"hob":["Hobgoblin Mustering Camp · 1"],"hb":["Hobgoblin Mustering Camp · 1"],"magma":["Ironworks · 1"],"dread":["Manufactory Complex · 3"]}},
"daemons":{"slug":"daemons-of-chaos","rows":{"hounds":["Obelisk of Khorne · 1"],"flamer":["Monument of Tzeentch · 3"],"exalt":["Keep of Khorne · 1"],"thirst":["Fortress of Khorne · 3"],"blood":["Khornate Altar · 1"],"plague":["Nurglish Altar · 1"],"daemon":["Slaaneshi Altar · 1"],"pink":["Tzeenchian Altar · 1"]}},
"darkelves":{"slug":"dark-elves","rows":{"guard":["Dread Manse · 1"],"bleak":["Conscription Halls · 1","Raider Lodges · 2"],"shard":["Halls of Mustering · 2","Raider Lodges · 2"],"cors":["Halls of Ravaging · 3","Corsair Cabins · 1"],"bolt":["Halls of Ravaging · 3","Warrior Hall · 3"],"hydra":["Beastmaster's Stables · 2","Monster Holds · 2"],"dragon":["Dragon Hatchery · 3","Dragon Tower · 3"],"exec":["Palace of Dread Knights · 2","Temple of Khaine · 3"],"shade":["Den of Outlaws · 1"],"rider":["Reaver Stables · 1","Plateau of Dark Steeds · 1"]}},
"greenskins":{"slug":"greenskins","rows":{"wolf":["Wolf Den · 1"],"arch":["Goblin Camp · 1"],"night":["Mushroom Distillery · 3"],"troll":["Troll Cave · 1"],"boy":["Musta Fieldz · 1"],"big":["Fightin' Pit · 2"],"black":["Black Orc Barracks · 3"],"spider":["Sacred Spider Groundz · 2"],"rock":["Goblin Toolbox · 1"],"doom":["Goblin Workshop · 3"]}},
"kislev":{"slug":"kislev","rows":{"bear":["Ur-Szalas · 3"],"elem":["Grand Ur-Szalas · 4"],"tzar":["Ataman's Estate · 1","Royal Barracks · 1"],"wing":["Ataman's Estate · 1","Oblast Stajin · 3"],"ksp":["Kossar Hut · 1"],"arm":["Chataz · 2"],"strel":["Casern · 3"],"grom":["Smithery · 2"],"ice":["Convent of Ice · 1"],"der":["Oblast Hollow · 1"]}},
"norsca":{"slug":"norsca","rows":{"dog":["Warhound Kennels · 1","Shieling · 1"],"skin":["Warwolf Dens · 2","Carcass-Heap · 2"],"fimir":["Storm-Beaten Cliffs · 3"],"mar":["Skull-Rise · 1","Warrior Gathering · 1","Norse Encampment · 1"],"spear":["Skull-Rise · 1","Proving Pits · 1"],"hunt":["Carcass-Heap · 2","Raiding Camps · 2","Sparring Fields · 1"],"mam":["Shamanic Tribute · 2"],"champ":["Raiders' Bazaar · 3","Chieftain's Hall · 3"],"bers":["Raiders' Bazaar · 3","Raiders' Camp · 2"],"troll":["Ice Troll Lair · 1"]}},
"nurgle":{"slug":"nurgle","rows":{"nurg":["Nurglish Outpost · 1"]}},
"ogres":{"slug":"ogre-kingdoms","rows":{"dual":["Bull Pen · 1"],"bull":["Bull Pen · 1"],"lead":["Weapon Pile · 2"],"iron":["Weapon Pile · 2"],"blast":["Bestest Weapon Pile · 3"],"mourn":["Favoured Mournfang Cage · 2"],"gnob":["Pig-Jousting Fields · 1"],"trap":["Trapper Huts · 2"],"scrap":["Cast-Off Workyards · 3"],"cat":["Pack Cave · 1"],"stone":["Giant Pens · 3"]}},
"tomb":{"slug":"tomb-kings","rows":{"chariot":["Bone Shaper · 1"],"scorp":["Scorpion Nest · 1"],"bow":["Open Graves · 1"],"guard":["Crypt Barracks · 2"],"halb":["Royal Barracks · 3"],"necro":["Damaged Necrosphinx Statue · 1"],"ush":["Statuary of Khemri · 1"],"great":["Statue of Phakth · 2"]}},
"tzeentch":{"slug":"tzeentch","rows":{"scream":["The Spark · 1"],"flam":["Blue Bonfire · 2"],"spawn":["Transmogrification Locus · 1"],"soul":["Inchoate Forge · 3"],"for":["Many-Eyed Tribute · 1"],"lord":["Cult of Change · 3"],"fury":["Slither of Potential · 1"],"blue":["Slither of Potential · 1"],"pink":["Flicker of Potential · 2"],"ex":["Moment of Potential · 3"]}},
"undead":{"slug":"undead-legions","rows":{"ush":["Unliving Statuary · 1","Statuary of Nagash · 1"],"titan":["Chamber of the Servant Gods · 4"],"spear":["Warrior Forges · 1"],"grave":["Tombs of Vigilance · 2","Pauper’s Graves · 1"],"mor":["Gorge of Fallen Grace · 4"]}},
"coast":{"slug":"vampire-coast","rows":{"mort":["Munitions Hut · 1","Bombards · 1"],"carr":["Cannonry Shed · 2","Carronades · 2"],"deck":["Lagoon of Drowned Sailors · 1","Spar Deck · 1"],"dogs":["Deckhands’ Boneyard · 2","Upper Deck · 2"],"pole":["Deckhands’ Boneyard · 2","Upper Deck · 2"],"depth":["Tomb of First Mates · 3","Weather Deck · 3"],"gun":["Holes in the Side · 1","Rusty Pistol-Trove · 1"],"hand":["Portholes · 2","Hoard of Filched Firearms · 2"],"prom":["Cargo Hold · 2","Mangrove of Monsters · 2"],"lev":["Bulk Cargo Hold · 3","Cape of Conjuring · 3"],"necro":["Composite Hull · 3","Great Altar of the Necrarchs · 1"]}},
"warriors":{"slug":"warriors-of-chaos","rows":{"mar":["Soul Keep · 1"]}},
"wood":{"slug":"wood-elves","rows":{"rider":["Muster Stone · 1"],"wild":["Grove of the Horse · 2"],"dragon":["Dragon Lair · 3"],"dry":["Haunted Groves · 1","Sacrificial Grounds · 1"],"kin":["Tribal Stones · 2"],"treeman":["Moonstone Clearing · 4"],"et":["Selathoi Gallery · 1"],"ward":["Tricksters Gallery · 2"],"star":["Glade Guard Hide · 1"],"way":["Waywatcher's Perch · 3"],"glade":["Worldroot Pathway · 1"]}}};
function rankAdvice(l,lv){
 const f=RANK_FACTS[l.id];if(!f)return '';
 const near=f.skills.filter(x=>x[1]<=lv).at(-1)||f.skills[0];
 const mount=f.mounts.filter(x=>x[1]<=lv).at(-1)||f.mounts[0];
 const row=([name,n,locks=[]])=>'Rang '+n+' · '+esc(name)+(locks.length?' · incompatible avec '+esc(locks.join(', ')):'');
 return '<details class="fold"><summary>Rangs et choix exclusifs · 9.0.4</summary>'+
 (mount?'<p>Monture à vérifier · '+row(mount)+'</p>':'')+
 (near?'<p>'+(near[1]>lv?'Prochain repère':'À examiner')+' · '+row(near)+'</p>':'')+
 '<ul>'+[...f.mounts,...f.skills].sort((a,b)=>a[1]-b[1]).map(r=>'<li>'+row(r)+'</li>').join('')+'</ul><p>Le rang seul ne garantit pas les prérequis. Liste partielle, confirme les prérequis dans ton arbre. Compare les unités affectées à celles que tu conserveras.</p><a class="highlight" href="'+safeHref('https://twdatabase.com/skill-planner/'+f.slug)+'" target="_blank" rel="noopener noreferrer">Arbre source · TW Database</a></details>';
}
// Méthode de race vérifiée, sans déduire un coût ou un plafond individuel.
const RAISE_DEAD_IDS=new Set(['zombie','skel','spear','bats']);
function viaRaiseDead(l,id){return l.race==='vampires'&&RAISE_DEAD_IDS.has(id)}
function recruitmentHint(l,id){
 const alternative=alternativeHint(l,id);if(alternative)return esc(alternative);
 if(viaRaiseDead(l,id))return 'Levée des morts · vérifie les cadavres de la province et le coût affiché. Capacité exacte à vérifier.';
 const f=RECRUIT_FACTS[l.race],names=f?.rows[id];
 if(l.id==='drycha'&&DRYCHA_ACCESS[id])return esc(DRYCHA_ACCESS[id][1]);
 if(l.id==='malakai'&&VESSEL_ROUTES[id])return esc(names[0]+' / dirigeable · '+VESSEL_ROUTES[id]);
 return names?esc(names.join(' / ')):'Mode de recrutement à vérifier';
}
function recruitmentList(l){
 const r=rec(),f=RECRUIT_FACTS[l.race];
 if(!f)return '';
 const groups=new Map();
 for(const [id,n] of Object.entries(r.units)){
  const key=recruitmentHint(l,id);if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(n+' × '+getUnit(l,id).name);
 }
 return '<details class="fold spaced"><summary>Où recruter mon armée conseillée ?</summary><p>Repères de race. Le chiffre indique le rang dans la chaîne, distinct du niveau de colonie. Certaines variantes sont réservées à une faction, une horde ou un DLC. Vérifie la chaîne locale avant de construire.</p>'+
 [...groups].map(([key,units])=>'<p><strong>'+key+'</strong><br>'+esc(units.join(' · '))+'</p>').join('')+'<a class="highlight" href="'+safeHref('https://twdatabase.com/buildings/'+f.slug)+'" target="_blank" rel="noopener noreferrer">Bâtiments · TW Database 9.0.4</a></details>';
}

Object.assign(PROGRESSION,{
 elspeth:P('Elspeth von Draken','elspeth-von-draken',[[7,'Barded Warhorse','Reste à portée de tes sorts sans traverser tes tireurs.'],[16,'Carmine Dragon','Gagne un angle de lancement, mais évite les lignes de tir adverses.']],[
 [1,9,'Spirit Leech ×2 → Life-Leeching ×1','Soulblight ×2 → Doom & Darkness ×1','Vise une cible isolée, puis affaiblis le groupe qui atteint ta ligne.'],
 [10,16,'Evasion ×1 après les quatre points requis','Rang 12 · Unsettling Radiance → Advisor of Nuln','Ouvre le soutien aux ingénieurs si tes armes à poudre se multiplient.'],
 [17,28,'The Graveyard Rose ×1','The Dark Lady ×1 si tu exposes souvent Elspeth','Favorise sa survie quand le dragon attire les tirs.'],
 [29,50,'Consolide les unités de tir conservées','Garde tes derniers points pour le soutien de campagne','Évite de renforcer une unité remplacée à la prochaine étape.']]),
 wulfhart:P('Markus Wulfhart','markus-wulfhart',[],[
 [1,9,'Focused Shot ×1 → Seasoned Marksman ×2','Destroy the Heart ×2 → Executioner ×1','Renforce le tir ciblé contre les menaces qui dépassent ta ligne.'],
 [10,16,'Best of the Best ×1 → Telescopic Aim ×1','Irregular Elite ×1 si tu utilises des Huntsmen','La portée facilite les premiers tirs. Le bonus spécialisé dépend de tes recrues.'],
 [17,28,'Locked & Loaded ×2 si tes munitions manquent','Hard to Hit ×1 → Scarred Veteran ×2','Protège le chasseur si les unités rapides le rattrapent.'],
 [29,50,'Réévalue la ligne de tir','Complète la défense si les tireurs sont débordés','Des munitions supplémentaires ne servent que si la ligne tient.']]),
 volkmar:P('Volkmar le Sévère','volkmar-the-grim',[[4,'Barded Warhorse','Passe entre les groupes en difficulté.'],[16,'War Altar of Sigmar','Soutiens le point de contact et conserve une sortie.']],[
 [1,9,'Grand Hammer of Sigmar en place → Grand Shield of Faith ×1 au rang 5','Hard to Hit ×1','Reste au milieu de tes combattants pour profiter des prières.'],
 [10,16,'Grand Soulfire ×1 → Second Nature ×1','Mere Mortal Men! ×1 dès le rang 12','Des prières plus fréquentes aident quand le combat dure.'],
 [17,28,'War Eternal ×1 si tu conserves les Flagellants','Tools of Absolution ×1 → The Work of God après deux prérequis','Adapte tes améliorations aux troupes présentes et aux résistances adverses.'],
 [29,50,'Scarred Veteran ×2','Full Plate Armour ×2 si les dégâts ordinaires dominent','Préserve le porteur des prières au contact.']]),
 todbringer:P('Boris Todbringer','boris-todbringer',[[4,'Barded Warhorse','Renforce une aile.'],[12,'Imperial Pegasus','Survole la ligne pour intercepter un assaillant.'],[16,'Imperial Griffon','Choisis les combats isolés loin des tirs.']],[
 [1,9,'Hard to Hit ×1 → Scarred Veteran ×2','Full Plate Armour ×2','Augmente la durée pendant laquelle Boris peut fixer une cible.'],
 [10,16,'Eye Gouger ×1 au rang 12 → Unyielding ×1','Banners of Middenheim ×1 uniquement avec des troupes du culte','La récupération aide à enchaîner les batailles.'],
 [17,28,'The Wolf’s Call ×1 si tu développes les infrastructures concernées','Foe-Seeker ×1 après les prérequis','Prépare les interventions sur les ailes.'],
 [29,50,'Choisis entre défense et soutien de ligne','Renforce les troupes qui prennent le plus de pertes','Un bonus ciblé vaut peu si le régiment disparaît du groupe.']])
});
HERO_PROGRESSION['Ingénieur impérial']=P('Ingénieur impérial','engineer',[[7,'Barded Warhorse','Rejoins tes batteries.'],[13,'Mechanical Steed','Évite de partir seul au contact.']],[
 [1,7,'Prépare une position près de tes tireurs','Conserve un point pour le rang 8','La priorité dépend de la part de tir dans ton armée.'],
 [8,16,'Master of Ballistics ×1 → Triangulation ×3','Restock! ×1 si une batterie épuise ses réserves','Renforce les dégâts des projectiles de ton armée.'],
 [17,28,'Immortality ×1 au rang 20','Sigmar’s Ward ×1 si les tirs le visent','Protège ton investissement.'],
 [29,50,'Blackpowder Discipline ×1 selon prérequis','Mark of Hysh ×1 face à la magie','Garde tes tireurs opérationnels.']]);
function empireStep(l,rank){
 const steps=[
  'Training Field pour former ta ligne. Garde cette chaîne tant que tu ne peux pas la transférer dans une ville sûre.',
  l.id==='volkmar'?'Shrine of Sigmar pour les Flagellants si ton contenu le permet. Sinon, Rally Field pour les hallebardiers.':l.id==='elspeth'?'Firearms Academy pour les arquebusiers. Conserve une ligne devant leurs couloirs de tir.':'Rally Field pour les hallebardiers et arbalétriers. Si la ligne tient déjà, développe plutôt tes revenus.',
  l.id==='wulfhart'?'Barracks pour les Huntsmen si disponibles. Conserve les arbalétriers si le recrutement spécialisé est fermé.':l.id==='todbringer'?'Barracks pour les troupes de choc. Attends que ta première ligne puisse fixer la cible.':'Foundry pour les grands canons. Si tes batteries sont déjà vulnérables, renforce leur escorte avant de les multiplier.',
  l.id==='franz'?'Menagerie si tes ailes peuvent exploiter des demi-griffons. Sinon, conserve ta cavalerie existante.':'Engineer’s Workshop si tu veux des batteries de roquettes. Face à peu de cibles groupées, garde tes canons.',
  'Engineer’s Guildhall si tu veux un Tank à vapeur. Si ta ligne tient, consacre plutôt cet emplacement à une capacité qui manque.'
 ];
 return '<p>'+esc(steps[rank-1])+'</p><small>Exemples de recrutement · TW Database 9.0.4 · disponibilité locale à vérifier.</small>';
}

// Only exact roster-name matches in three-rank skills requiring Inspiring Presence.
const LINE_BONUSES={"rows":[[["Combined Elites",["spears","archers","riders","seaguard"]],["Bow Master",["archers","seaguard","sisters"]],["Master Strategist",["swordmaster","phoenix"]]],[["Sure Aim",["pbow","cross","celestial"]],["Eastern Fires",["ironhail","crane"]],["Mighty Charge",["lancers"]],["Stone Gaze",["sentinel"]]],[["Sacred Guardian",["guard","krox"]],["Hunt Leader",["carno"]],["Beast Driver",["steg"]]],[["Daemonic Inspiration",["daemon"]],["Hellish Stride",["hell"]],["Gratifying Charge",["heart"]]],[["Skulltakers",["blood","exalted","crushers"]],["Ferocious Hunters",["hounds"]],["Hellforged Engines",["skull"]]],[["Firing Drills",["kos","arm","strel"]],["Best of the Court",["tzar"]],["Relentless Chargers",["der","wing"]],["Creatures of the Land",["bear","elem"]],["Skilled Craftsmen",["grom"]]],[["Armour of Malady",["nurg","plague","for"]],["Bubonic Buzzers",["fly"]]],[["Accursed Horrors",["blue","pink","ex"]],["Myriad Servants",["for","scream","spawn"]],["Many-Coloured Fires",["flam"]]],[["Armour of Malady",["nurg","plague","for"]],["Bubonic Buzzers",["fly"]],["Filth Incarnate",["beast","soul","unclean"]]],[["Daemonic Inspiration",["daemon"]],["Hellish Stride",["hell"]],["Gratifying Charge",["heart"]],["Princely Chariots",["chariot"]],["Frenzied Revelry",["fiends"]]],[["Scrappy Fighters",["gnob"]],["Tools of Destruction",["scrap","lead","blast"]]],[["Scrappy Fighters",["gnob"]]],[["Axe Lord",["miners","warriors","longbeards"]]],[["Axe Lord",["miners","warriors","longbeards"]],["Thunderer",["q","thunder"]],["Tradition & Innovation",["gyro"]],["Fire & Fury",["flame"]],["Grimnir's Heirs",["iron","hammer"]]],[["Riderz",["squig"]]],[["Riderz",["squig"]],["Da Big Ladz",["troll","spider"]]],[["Peasant Proficiency",["bow"]],["Worshippers of the Grail",["pil"]],["Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]],["Guardians of the Lady",["hippo"]]],[["Peasant Proficiency",["bow"]],["Worshippers of the Grail",["pil"]]],[["Peasant Proficiency",["bow"]],["Worshippers of the Grail",["pil"]],["Glorfinial's Progeny",["yeo","err","realm","quest","grail","guard"]]],[["Piercing Thorns",["et","dry"]],["Bolts of the Forest",["glade","way"]],["Striking Branches",["rider","wild"]],["Swinging Boughs",["ward"]],["Ancient Bark",["kin","treeman"]],["Wings of the Forest",["dragon"]]],[["Piercing Thorns",["et","dry"]],["Bolts of the Forest",["glade","way"]],["Striking Branches",["rider","wild"]],["Swinging Boughs",["ward"]]],[["Militia Master",["spears","archers","seaguard"]],["Bow Master",["archers","seaguard","sisters"]]],[["Militia Master",["spears","archers","seaguard"]],["Bow Master",["archers","seaguard","sisters"]],["Cavalry Master",["riders"]],["Vanguard Master",["princes"]],["Master Strategist",["swordmaster","phoenix"]]],[["Line Breaker",["spear","bleak","cors"]],["Sheafmaster",["cors"]],["Raid Leader",["rider","shade"]]],[["Line Breaker",["spear","bleak","cors"]],["Sheafmaster",["cors"]],["Raid Leader",["rider","shade"]],["Lash Master",["hydra","dragon"]]],[["Line Breaker",["spear","bleak","cors"]],["Sheafmaster",["cors"]]],[["Pack Leader",["clan"]],["Infiltrator",["sling"]],["Blastmaster",["jezzail"]]],[["Pack Leader",["clan"]]],[["Held Together by Screws",["depth"]],["Reanimated Marksman",["gun"]],["Rotten Death",["prom","necro","lev"]]],[["Held Together by Screws",["depth"]],["Reanimated Marksman",["gun"]]]],"link":{"tyrion":0,"miao":1,"gorrok":2,"nkari":3,"skarbrand":4,"katarin":5,"zhao":1,"kugath":6,"kairos":7,"kostaltyn":5,"boris":5,"ostankya":5,"yuan":1,"bhashiva":1,"tamurkhan":8,"epidemius":8,"changeling":7,"masque":9,"greasus":10,"skrag":11,"golgfag":11,"thorgrim":12,"ungrim":13,"belegar":13,"grombrindal":13,"grimgor":14,"skarsnik":14,"grom":15,"gorbad":15,"louen":16,"alberic":17,"repanse":18,"orion":19,"durthu":19,"sisters":20,"teclis":21,"alarielle":22,"alith":22,"eltharion":22,"aislinn":22,"morathi":23,"hellebron":24,"malus":25,"lokhir":23,"rakarth":25,"queek":26,"skrolk":27,"snikch":26,"throt":26,"tretch":26,"harkon":28,"aranessa":29,"cylostra":29}};
function lineAdvice(l){
 const focused=INDIVIDUAL_PLANS[l.id]?.[5];
 if(focused?.length){
  const [root,bonus,ids]=focused,army=rec().units;
  const n=ids.reduce((total,id)=>total+(army[id]||0),0);
  const advice=n>=4?'Ce noyau justifie jusqu’à 3 points si tu le conserves.':n?'Un premier point suffit si ces troupes restent minoritaires.':'Diffère ce bonus tant que ces unités sont absentes.';
  return '<div class="lesson spaced"><strong>'+esc(root)+' → '+esc(bonus)+'</strong><p>'+n+' régiment(s) visés dans l’armée proposée. '+advice+'</p><small>Seuil conseillé par le guide, sans condition de jeu supplémentaire.</small></div>';
 }
 const rows=LINE_BONUSES.rows[LINE_BONUSES.link[l.id]];
 if(!rows)return '';
 const counts=rec().units;
 const candidates=rows.map(([name,ids])=>{
  const units=ids.filter(id=>counts[id]);
  return {name,units,n:units.reduce((s,id)=>s+counts[id],0)};
 }).filter(c=>c.n).sort((a,b)=>b.n-a.n);
 const best=candidates[0];
 if(!best)return '';
 return '<div class="lesson spaced"><strong>Ligne rouge · '+esc(best.name)+'</strong><p>Inspiring Presence ×1 → '+esc(best.name)+' ×1. '+best.n+' régiment(s) concernés dans la composition conseillée · '+esc(best.units.map(id=>getUnit(l,id).name).join(', '))+'.</p><p>'+(best.n>=4?'Monte à 3 points si tu gardes ce noyau.':'Attends avant de spécialiser davantage cette ligne.')+' Si ces unités quittent ton armée, privilégie les bonus de leurs remplaçantes.</p><small>Choix éditorial par effectif parmi les liens vérifiés · 9.0.4. Vérifie les effets de chaque rang.</small></div>';
}
PROGRESSION['daemon-prince']=P('Prince Démon','daemon-prince-daemons-of-chaos',[],[
 [1,9,'Glorious Warfare ×1 → Growing Chaos ×3','Unforgiving Rule ×1 → Route Marcher ×1','La croissance aide tes provinces. Les quatre points intermédiaires ouvrent le déplacement.'],
 [10,16,'Compare les coûts de tes contingents','Vengeful Companions ×1 si Khorne domine','Réduis les dépenses du groupe qui pèse le plus sur ton entretien.'],
 [17,28,'Si cette spécialisation dure, vise trois points','Friends of Decay pour Nurgle, Acolytes of Change pour Tzeentch ou Intimate Allies pour Slaanesh','Évite de répartir les points sur des troupes que tu ne recrutes plus.'],
 [29,50,'Réexamine la composition finale','Garde tes points de spécialisation pour les contingents permanents','Un faible effectif ne justifie pas toujours trois points.']]);

// Verified campaign paths. Each list groups only trees with the same chosen
// prerequisites. Data: TW Database 9.0.4, URLs from RANK_FACTS or the unit page.
const CAMPAIGN_PATHS=[
 ["tyrion teclis eltharion imrik","Route Marcher","Bonded Service","Iron Disciplinarian","Draftmaster","Réduis le coût des recrues avant de lever une deuxième armée."],
 ["miao zhao yuan bhashiva","Route Marcher","Inspiring Recruitment","Iron Disciplinarian","Irrepressible","Reconstitue les unités à moindre coût après une campagne longue."],
 ["gorrok mazda kroq tehenhauin tiktaqto oxyotl","Route Marcher","Bonded Service","Ancient Cunning","Draftmaster","Réduis le coût des recrues avant de lever une deuxième armée."],
 ["vlad kemmler isabella ghorst","The Restless Dead","Undying Horde","Ancient Cunning","Immortal Horror","Favorise le retour des unités détruites après une bataille coûteuse."],
 ["nkari dechala masque","Route Marcher","Serve or Die","Slaves to Excess","Draftmaster","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["skarbrand skulltaker arbaal","Route Marcher","Blood Feast","Premonition","Unholy Resilience","Enchaîne les combats en limitant le temps passé à reconstituer tes forces."],
 ["katarin kostaltyn boris ostankya","Route Marcher","Leader of Renown","Iron Disciplinarian","Draftmaster","Réduis le prix des recrues si la défense exige une nouvelle armée."],
 ["kugath tamurkhan epidemius","Route Marcher","Blessed by Blight","Serve or Die","Unholy Resilience","Allège l’entretien avant d’ajouter des unités plus coûteuses."],
 ["kairos","Route Marcher","Scrolls of Destiny","Control Through Confusion","Lightning Strike","Accumule les grimoires pour tes actions de campagne."],
 ["glottkin","Route Marcher","Serve or Die","Despoilers","Unholy Resilience","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["changeling","Route Marcher","Serve or Die","Despoilers","Irrepressible","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["belakor","Route Marcher","Relentless Advance","Devious Plotting","Unholy Resilience","Limite les pertes définitives de tes unités démoniaques."],
 ["greasus skrag golgfag","Route Marcher","Lovely Jubbly","Mawtooth","Draftmaster","Finance le remplacement des unités de départ avant une nouvelle offensive."],
 ["astragoth drazhoath zhatan","Route Marcher","Logistician","Cunning","Iron-Willed","Accélère la reconstitution de tes forces entre deux batailles."],
 ["archaon kholek sigvald azazel festus valkia vilitch","Route Marcher","Serve or Die","Despoilers","Unholy Resilience","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["thorgrim ungrim malakai","Route Marcher","Mason","Miner's Instinct","Iron-Willed","Profite des travaux de la province. Si tu pars aussitôt, investis plutôt dans le combat."],
 ["belegar","Route Marcher","Mason","Wall Master","Iron-Willed","Profite des travaux de la province. Si tu pars aussitôt, investis plutôt dans le combat."],
 ["grombrindal","Legendary Commerce","Absolutely Relentless","Eager Kin","Lightning Strike","Rends plusieurs armées plus mobiles sur la carte."],
 ["mannfred neferata","The Restless Dead","Undying Horde","Absolute","Inexhorable","Favorise le retour des unités détruites après une bataille coûteuse."],
 ["grimgor wurrzag grom gorbad","Route Marcher","Looter","Deff From Below","Iron-Hard","Rentabilise les prises de colonies si tu choisis le pillage."],
 ["skarsnik","Route Marcher","Troglodytes","Looter","Ready & Waitin'","Réduis le risque lié aux déplacements souterrains."],
 ["louen repanse","Route Marcher","Bonded Service","Tenth-Share","Irrepressible Spirit","Réduis le coût des recrues avant de lever une deuxième armée."],
 ["alberic","Route Marcher","Yield of the Sea","Bonded Service","Servants of Manann","Valorise les ports si tu contrôles déjà plusieurs villes côtières."],
 ["fay","Route Marcher","Bonded Service","Tenth-Share","Gifted Beginnings","Réduis le coût des recrues avant de lever une deuxième armée."],
 ["khazrak malagor morghur taurox","Gargantuan Hooves","Foetid Gallipot","Feasting Upon Man","Unholy Resilience","Favorise la récupération entre deux offensives."],
 ["orion durthu drycha sisters","Ever-Reaching Tendrils","Obscuring Canopy","Wonders of the Forest","Open Branches","Attire une armée isolée dans une embuscade près de tes bois."],
 ["wulfrik","Route Marcher","Serve or Die","Swelling of Doom","Devourers of Flesh","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["throgg","Route Marcher","Serve or Die","Swelling of Doom","Masters of the Fen","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["sayl","Route Marcher","Serve or Die","Swelling of Doom","Wielders of the Mists","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["alarielle","Route Marcher","Elven Healing","Radiant","Draftmaster","Récupère plus vite après un engagement coûteux."],
 ["alith","Route Marcher","Bonded Service","Looter","Draftmaster","Réduis le coût des recrues avant de lever une deuxième armée."],
 ["aislinn","Route Marcher","Renowned Admiral","Bonded Service","Draftmaster","Accélère la croissance de ton navire."],
 ["morathi hellebron malus lokhir rakarth","Route Marcher","Serve or Die","Dreaded Slaver","Draftmaster","Prépare tes recrutements avant de remplacer les troupes de départ."],
 ["nakai","Route Marcher","Spawned of Itza","Ancient Cunning","Draftmaster","Fais progresser ta horde avant d’investir dans de nouvelles recrues."],
 ["queek skrolk snikch throt tretch thanquol","Route Marcher","Ancient Cunning","Bonded Service","Draftmaster","Augmente tes chances de surprendre les renforts isolés."],
 ["settra khalida khatep","Route Marcher","Soul Reaper","Canopic Jar Hoarder","Attend Me!","Renouvelle les rangs de ton armée entre deux conquêtes."],
 ["arkhan","Route Marcher","Soul Reaper","Iron Disciplinarian","Attend Me!","Renouvelle les rangs de ton armée entre deux conquêtes."],
 ["harkon noctilus aranessa cylostra","Route Marcher","Ghost Fleet","Binded to Service","Go on Account","Réduis les arrêts nécessaires pour refaire tes effectifs."],
 ["nagash","The Restless Dead","Undying Horde","Absolute","Inexhorable","Favorise le retour des unités détruites après une bataille coûteuse."]
];
const LORD_FOCUS={
 thorgrim:['Axe Lord','Guerriers et Longues-barbes absorbent le contact. Si tu passes aux Brise-fer, réévalue cette dépense.',12,'Ancient Bloodline → High King','Attends le prérequis Ancient Bloodline même si High King indique déjà le rang 8.'],
 ungrim:["Grimnir's Heirs","Attends de disposer de plusieurs Tueurs. Jusque-là, conserve les points ou renforce les arbalétriers avec Thunderer.",12,'Slayer → Dragon Slayer → Doomseekers → Slayer King','Engage les Tueurs sur les grandes cibles après le contact de tes guerriers.'],
 belegar:['Thunderer','Les arbalétriers restent utiles pendant la marche vers Karak aux Huit Pics.',12,'Rally the Holds','Raccourcis le recrutement global lorsque tu es loin de tes bases.'],
 grombrindal:['Fire & Fury','Si tes Dracs de fer restent en réserve, préfère Thunderer pour les tireurs qui combattent déjà.',12,'Mountainstrider','Garde une marge de mouvement pour intercepter les ennemis qui évitent ton armée.'],
 malakai:['Tactician','Améliore les batteries que tes défenseurs arrivent à protéger. Si tu perds tes pièces au premier contact, renforce la ligne.',12,'Inventor','Prépare un ingénieur pour soutenir les batteries avant de multiplier les machines.'],
 morathi:["Melkoth's Mystifying Miasma ×1 → Power of Darkness ×1 → Soulblight ×2 → Doom & Darkness ×1","Affaiblis le groupe qui reçoit tes tirs. Ces quatre points après le premier sort ouvrent Evasion.",12,'Tenacious','Choisis les captifs pour une campagne offensive. Insidious est incompatible et vise les assassins.','Evasion ×1 → Soul Stealer ×1'],
 hellebron:['Slaughterlord','Renforce les Furies et les Exécuteurs si tu les gardes. Fais-les entrer après les lanciers.',8,'Witchbrew','Prépare le contact sur une seule aile pour concentrer les dégâts.'],
 malus:['Line Breaker','Sécurise le front pendant que Malus cherche un duel. Réoriente les points vers Slaughterlord si les Gardes noirs remplacent cette ligne.',8,'The Waking','Compare avec The Slumber en fonction des capacités que tu utilises le plus souvent.'],
 lokhir:['Line Breaker','Appuie les Corsaires dès que ton Arche peut en fournir régulièrement.',12,'Bonded by Blood','Prépare le recrutement de nouveaux seigneurs avant de multiplier les débarquements.'],
 rakarth:['Lash Master','Attends les hydres ou les dragons. Si tu restes sur une ligne de tireurs, choisis Sheafmaster à la place.',13,'Beast Tamer','Fais charger les monstres par un côté libre après avoir fixé les armes anti-grandes cibles.'],
 grimgor:['Da Boyz','Renforce les régiments orques qui combattent pendant les duels de Grimgor.',12,'Best of Da Best','Profite de la capacité en chefs orques noirs si tu peux déjà les recruter.'],
 wurrzag:['Gaze of Mork ×1 → Brain Bursta ×1 → Foot of Gork ×1','Vise une masse déjà fixée. Ne dépense pas tes Vents sur des tirailleurs dispersés.',12,'Real Savage Boyz','Privilégie cette branche si tu as accès aux Orques sauvages.','Inspiring Presence ×1 → Da Boyz ×3'],
 skarsnik:['Da Gobbos','Améliore la masse gobeline avant les unités de poursuite.',10,'Nastier Squigs','Investis seulement si tes Squigs peuvent charger les flancs sans traverser les lances.'],
 grom:['Da Gobbos','Les unités gobelines restent nombreuses malgré les changements de recette.',10,'Goblintide','Fais durer tes Gobelins au contact pour que les archers continuent à tirer.'],
 gorbad:['Da Boyz','Choisis les Orques si ton plan les rassemble. Avec un noyau de Trolls, préfère Da Big Ladz.',12,"Ere's da Plan",'Vérifie les unités requises par ton plan avant de spécialiser les régiments.']
};
for(const [members,root,primary,other,gate,why] of CAMPAIGN_PATHS){
 for(const id of members.split(' ')){
  const l=LORDS.find(x=>x.id===id),f=RANK_FACTS[id],focus=LORD_FOCUS[id];
  const direct=gate==='Lightning Strike'||id==='skarsnik';
  const finish=direct?gate+' ×3':gate+' ×1 → Lightning Strike ×3';
  const steps=[
   [1,9,root+' ×1',primary+' ×3 → '+other+' ×1',why],
   [10,16,'Après les 4 points de branche',finish,'Le point initial ne compte pas dans les quatre. Isole une armée si ses renforts sont plus dangereux que les tiens.'],
   [17,28,'Reviens sur '+other,'Vise 3 points au total si tu profites encore de son effet.','Si ton problème se joue en bataille, garde ces deux points pour les régiments que tu emploies.'],
   [29,50,'Réexamine tes unités de fin de campagne','Consulte les bonus de ligne rouge et les choix exclusifs avant de dépenser.','Ne complète pas une branche pour des régiments qui ont quitté ton armée.']
  ];
  if(focus){
   const [key,reason,rank,signature,detail,late]=focus;
   steps[0]=[1,9,root+' ×1',late?key:'Inspiring Presence ×1 → '+key+' ×3',reason];
   steps[1]=[10,16,'Dès le rang '+rank+' · '+signature,'1 point par compétence indiquée, après prérequis.',detail];
   steps[2]=[17,28,primary+' ×3 → '+other+' ×1',finish,why];
   steps[3]=[29,50,late||'Termine '+finish+' si les armées ennemies se regroupent','Déduis les points déjà investis.','Si les ennemis arrivent isolément, donne la priorité aux régiments que tu comptes conserver.'];
   if(id==='morathi')steps[1]=[10,16,'Evasion ×1 → Soul Stealer ×1','Au rang 12, Tenacious ×1 pour les captifs','Tenacious exclut Insidious. Préfère ce dernier si tu mises sur les assassins.'];
   if(id==='wurrzag')steps[3]=[29,50,late,'Déduis les points déjà investis.','Renforce ta ligne orque si elle combat encore en nombre.'];
   if(id==='morathi')steps[3]=[29,50,'Pit of Shades ×1 si les cibles se regroupent','Soul Stealer si tu cherches à survivre au contact.','Conserve les Vents quand les unités ennemies sont dispersées.'];
  }
  const plan=P(l.name,f?.slug||'the-glottkin',(f?.mounts||[]).map(([m,n])=>[n,m,'Teste la mobilité face au risque de devenir une cible plus visible.']),steps);
  plan.scope=focus?'Parcours de seigneur':'Parcours de campagne partagé';
  if(id==='glottkin'){
   plan.url='https://twdatabase.com/units/the-glottkin';
   plan.scope='Parcours de seigneur';
   plan.steps=[
    [1,9,'Miasma of Pestilence ×1 → Stream of Corruption ×2','Curse of the Leper ×2','Réserve le souffle aux lignes denses. Protège les unités qui encaissent le choc.'],
    [10,16,'Evasion ×1 après les quatre points','Fleshy Abundance ×1 → Magical Reserves ×1','Soigne les cibles encore engagées avant de dépenser les Vents restants.'],
    [17,28,'Route Marcher ×1 → Despoilers ×3','Serve or Die ×1 → Unholy Resilience ×1','Sécurise la récupération du seigneur si tu enchaînes les combats.'],
    [29,50,'Blight Boil ×1 après Evasion','Fleshy Abundance ×2 au total si tu soignes régulièrement.','Choisis la zone quand la cible reste engagée, les soins quand une pièce maîtresse faiblit.']
   ];
  }
  PROGRESSION[id]=plan;
 }
}

// Hero trees on the unit pages, not the similarly named lord pages.
const HERO_MOUNTS={"master-engineer":[],"thane":[],"runesmith":[],"dragon-slayer":[],"death-hag":[[10,"Cauldron of Blood","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."]],"orc-shaman":[[6,"War Boar","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."]],"black-orc-big-boss":[[4,"War Boar","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."]],"night-goblin-shaman":[],"light-wizard":[[7,"Barded Warhorse","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."],[16,"Imperial Pegasus","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."]],"sorceress-dark":[[7,"Dark Steed","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."],[11,"Cold One","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."],[16,"Dark Pegasus","Privilégie la mobilité si elle aide à rejoindre le groupe à soutenir."]]};
function heroRoute(name,slug,stages){
 const ranges=[[1,9],[10,16],[17,28],[29,50]];
 const plan=P(name,slug,HERO_MOUNTS[slug]||[],stages.map((s,i)=>[...ranges[i],...s]),[[20,'Immortality','Sécurise les points investis dans ton héros.']]);
 plan.url='https://twdatabase.com/units/'+slug;
 HERO_PROGRESSION[name]=plan;
}
heroRoute('Maître ingénieur','master-engineer',[
 ['Break Open the Casks! ×1 → Triangulation ×3','Requisition ×1','Améliore les projectiles de l’armée. Prends davantage de munitions seulement si tes pièces épuisent leurs réserves.'],
 ['Zhufbar 42-Pounders ×2','Flash Bomb ×1 si les flancs sont menacés','Après quatre points de soutien, vise une cible immobilisée plutôt qu’un groupe dispersé.'],
 ['Increase Mobility ×3','Immortality ×1 au rang 20','Gagne de la souplesse pour atteindre une colonie ou te replier.'],
 ['Requisition ×3 au total si tu manques de munitions','Rune of Grimnir ×1 sous les tirs','Si tu finis avec des réserves, privilégie la protection de ton ingénieur.']]);
heroRoute('Thane','thane',[
 ['Blade Master ×1 → Hard to Hit ×3','Deadly Blade ×1 → Foe-Seeker ×1','Place-le dans un intervalle entre les tireurs pour retenir une unité qui traverse.'],
 ['Rang 12 · Fell-Handed Warrior ×1','Unfaltering ×1 → Inherited Arms ×1 → Revered Thane ×1','Renforce sa survie avant de le lancer dans des duels prolongés.'],
 ['Scarred Veteran ×3','Immortality ×1 au rang 20','Garde le Thane près des batteries si la cavalerie contourne ta ligne.'],
 ['Blade Shield ×3','Wound-Maker ×3 si sa défense suffit','Si le front tient, augmente les dégâts contre les personnages qui restent au contact.']]);
heroRoute('Forgerune','runesmith',[
 ['Rune of Speed ×1 → Rune of Wrath & Ruin ×2','Rune of Slowness ×2 → Forgefire ×1','Ralentis la menace pour laisser tirer tes arbalétriers. Punis ensuite les ennemis immobilisés.'],
 ['Rune of Negation ×2 → Rune of Breaking ×2','Strike the Runes ×1 après les quatre points','Protège le secteur en difficulté et réserve la rune offensive au combat décisif.'],
 ['Rang 12 ou plus · Runic Imbuement ×1','Immortality ×1 au rang 20','Vérifie si les attaques magiques servent réellement contre la cible.'],
 ['Rune of Slowness ×3 au total','Rune of Negation ×3 au total si le front cède','Avec Thorek, répartis les interventions entre les ailes et surveille les délais communs.']]);
heroRoute('Tueur de dragons','dragon-slayer',[
 ['Blade Master ×1 → Hard to Hit ×3','Deadly Blade ×1 → Foe-Seeker ×1','Garde-le derrière les boucliers jusqu’à ce qu’une grande cible s’engage.'],
 ['Distinguished Slayer ×1 au rang 12','Big Game Slayer ×1 → Vanquish Chaos ×1 → Dragonsbane ×1','Vise les menaces qui percent ta ligne. Réévalue le détour si tu ne rencontres pas le Chaos.'],
 ['Replenish Troops ×3','Immortality ×1 au rang 20','Soutiens les unités qui subissent des pertes à chaque combat.'],
 ['Scarred Veteran ×3','Wound-Maker ×3 quand il survit aux duels','Conserve une issue plutôt que de poursuivre une cible sous le feu.']]);
heroRoute('Matriarche','death-hag',[
 ['Dance of Death ×1 → Impassioned ×3','Wild-Eyed ×1 → Foe-Seeker ×1','La défense lui permet de rester avec les Furies après la première charge.'],
 ['Replenish Troops ×3','Teste le chaudron au rang 10','Privilégie la récupération si ta ligne offensive perd beaucoup de combattants.'],
 ['Wild-Eyed ×3 au total','Immortality ×1 au rang 20','Investis dans les dégâts si la Matriarche reste assez longtemps au contact.'],
 ['Soothsaying ×3 pour couvrir une ligne étendue','Conviction ×3 si son moral flanche','Avec un front compact, les points d’aura sont moins urgents.']]);
heroRoute('Chef orque noir','black-orc-big-boss',[
 ["Dead 'Ard ×1 → Hard to Hit ×3","Thick-Skinned ×1 → Get Back 'Ere! ×1",'Fixe la cible principale pendant que les Boyz enveloppent le groupe.'],
 ['Scarred Veteran ×3','Blade Shield ×3','Conserve ta réserve de vie pour le deuxième engagement.'],
 ['Wound-Maker ×3','Immortality ×1 au rang 20','Cherche les personnages isolés quand le front est stable.'],
 ['Training ×3 si tu gardes ton noyau','Thick-Skinned ×3 au total contre les attaques ordinaires','Conserve le héros près des unités les plus exposées.']]);
for(const [name,slug,first,spell,passive,advanced,reason] of [
 ['Chaman orque','orc-shaman','Gaze of Mork','Brain Bursta','Power of da Waaagh!','Foot of Gork','Attends une masse bloquée sur tes Orques avant de lancer le Pied.'],
 ['Chaman gobelin de la nuit','night-goblin-shaman',"Sneaky Stabbin'","Itchy Nuisance ×2 → Vindictive Glare ×1","Sneaky Stealin'",'Curse of da Bad Moon','Affaiblis le groupe qui menace de percer ta ligne gobeline.'],
 ['Sorcier de lumière','light-wizard',"Shem's Burning Gaze",'Net of Amyntok','Exorcism','Banishment','Immobilise la menace quand tes arquebusiers disposent d’un angle de tir.'],
 ['Sorcière','sorceress-dark','Chillwind','Word of Pain','Spiteful Conjuration','Doombolt','Variante Magie noire uniquement. Affaiblis la cible qui va recevoir ta charge.']
]){
 heroRoute(name,slug,[
  [first+' ×1 → '+passive+' ×1',spell+(spell.includes('×')?'':' ×3'),reason],
  ['Evasion ×1 → '+advanced+' ×2','Magical Reserves ×1 → Earthing ×1','Les quatre points après le premier sort ouvrent Evasion. Réserve les surcharges aux cibles qui le justifient.'],
  ['Arcane Conduit ×1 après les quatre points de cette branche','Immortality ×1 au rang 20','Les lanceurs partagent les Vents. Garde assez de magie pour ton sort décisif.'],
  [advanced+' ×3 au total si tu le lances souvent',first+' ×2 au total si les petits engagements dominent','Si le sort coûte trop cher pour les cibles présentes, privilégie un sort moins coûteux.']]);
}
for(const [name,slug,mounts,steps] of [
 ['Seigneur nain','lord-dwarfs',[],[
 ['Route Marcher ×1 → Inspiring Presence ×1','Thunderer ×3 avec arbalétriers ou arquebusiers','Améliore les tirs qui font l’essentiel du travail pendant que le front tient.'],
 ['Full Plate Armour ×1 → Hard to Hit ×2','Axe Lord ×3 avec Guerriers ou Longues-barbes','Bloque une percée sans envoyer tes tireurs au contact.'],
 ['Tactician ×3 si tu conserves plusieurs batteries','Immortality ×1 au rang 20','Si tu remplaces les machines par des tireurs, termine plutôt Thunderer.'],
 ['Choisis les points restants selon le front','Fire & Fury ×3 avec des Dracs de fer','Privilégie la portée si tu ne peux pas dégager leurs couloirs de tir.']]],
 ['Seigneur des runes','runelord',[[14,'Anvil of Doom','Garde une escorte si tu restes au centre.']],[
 ['Rune of Speed ×1 → Rune of Wrath & Ruin ×2','Rune of Slowness ×2 → Forgefire ×1','Fais arriver les menaces séparément pour les concentrer sous les tirs.'],
 ['Rune of Negation ×2 → Rune of Breaking ×2','Strike the Runes ×1 après les quatre points','Alterne protection et pression là où la ligne plie.'],
 ['Inspiring Presence ×1 → Thunderer ×3','Immortality ×1 au rang 20','Avec plusieurs arbalétriers, chaque volée supplémentaire compte.'],
 ['Tactician ×3 avec une batterie durable','Sinon Axe Lord ×3 pour tes Guerriers et Longues-barbes','Retarde la dépense si tu changes de composition.']]],
 ['Dynaste','dreadlord-sword-shield',[[4,'Dark Steed','Protège les ailes.'],[7,'Cold One','Accompagne la charge.'],[14,'Dark Pegasus','Surveille les tireurs ennemis.'],[18,'Black Dragon','Évite le feu concentré.']],[
 ['Épée et bouclier · Route Marcher ×1','Inspiring Presence ×1 → Line Breaker ×3','Améliore la tenue des lanciers pendant le tir.'],
 ['Sea Dragon Cloak ×1 → Hard to Hit ×2','Blade Master ×2 → Foe-Seeker ×1','Fixe les menaces qui atteignent tes tireurs.'],
 ['Sheafmaster ×3 avec des Sombres-traits','Immortality ×1 au rang 20','Réserve ce choix aux armées qui utilisent réellement ces régiments.'],
 ['Lash Master ×3 si tu recrutes des monstres','Sinon Slaughterlord ×3 avec de l’infanterie d’élite','Choisis selon les régiments que tu comptes conserver.']]],
 ['Chef de guerre orque','orc-warboss',[[6,'War Boar','Intercepte sur une aile.'],[10,'Orc Boar Chariot','Garde de la place pour sortir.'],[15,'Wyvern','Surveille les tireurs avant le décollage.']],[
 ['Route Marcher ×1 → Inspiring Presence ×1','Da Boyz ×3 si la ligne est orque','Si les Gobelins dominent, choisis Da Gobbos.'],
 ['Blade Master ×1 → Scarred Veteran ×2','Choppas ×2 → Foe-Seeker ×1','Encaisse le choc puis aide les Boyz à ouvrir une brèche.'],
 ['Hard to Hit ×2','Immortality ×1 au rang 20','Prolonge les duels sans isoler le chef.'],
 ['Da Big Ladz ×3 si tes Trolls restent nombreux','Sinon Deff From Abuv ×3 avec plusieurs catapultes','Renforce les troupes qui font basculer tes combats.']]]
]){
 HERO_PROGRESSION[name]=P(name,slug,mounts,steps.map(([action,next,why],i)=>[[1,10,17,29][i],[9,16,28,50][i],action,next,why]),[[20,'Immortality','Préserve ton seigneur expérimenté.']]);
}

// First evidenced path in TW Database 9.0.4. Number after · is chain level.
// Faction-specific alternatives are named explicitly; omit unverified variants.
const DRYCHA_ACCESS={
 dry:['malevolent-dryads','Malevolent Dryads · Sacrificial Grounds I (avant-poste)'],
 kin:['malevolent-tree-kin','Malevolent Tree Kin · Temple of Ereth Khial I (colonie III, accès local à vérifier)'],
 treeman:['malevolent-treeman','Malevolent Treeman · Sacred Pools of Isha I (site particulier, colonie III)']
};
const LOCAL_ROUTES={
 wood:{dry:'Haunted Groves I ou Sacrificial Grounds I'},
 dwarfs:{miners:'Dwarf Mining Colony · 1',warriors:'Sparring Chamber · 1',longbeards:'Mustering Hall · 3',q:'Clan Barracks · 2',thunder:'Arms Forge · 1',flame:'Arms Forge · 1',troll:'Arms Foundry · 2',grudge:'Siege Workshop · 1',cannon:"Gunsmith’s Forge · 2",organ:'Foundry · 3',gyro:"Tinker’s Den · 1",slayer:'Slayer Shrine · 1 (colonie III)',giantSlayer:'Monument of Grimnir · 2 (colonie IV)',thane:'Clan Barracks · 2',eng:'Tinker’s Den · 1',rune:'Armoury · 1'},
 elves:{archers:'Hamlet · 1',spears:'Hamlet · 1',mage:'Archive · 1 (Mage, domaine à vérifier)'},
 skaven:{slave:'Nest · 1',spear:'Clan Pit · 1',doom:'Warp-Turbine Plant · 3 (capitale V)'},
 lizards:{priest:'Shrine of the Old Ones · 1 (prêtre, domaine à vérifier)'},
 slaanesh:{cult:'Cult of Pleasure I (chaîne Devotee, dans un culte)',marauder:'Soul Keep I (capitale)',spears:'Scented Pavilion I',daemon:'Shrine of Decadence I',hell:'Scented Pavilion I',furies:'Shrine of Decadence I',exalted:'Temple of Decadence · 2',alluress:'Drifting Tower · 1 (Alluress, domaine à vérifier)'},
 khorne:{warrior:'Soul Keep · 1',blood:'Dimensional Tear · 1'},
 bretonnia:{bow:'Fields · 1'},
 chorfs:{lab:'Outpost · 1',orc:'Outpost · 1'},
 daemons:{nurg:'Dedicated Hovel · 1 (dédié à Nurgle)',blue:'Dedicated Hovel · 1 (dédié à Tzeentch)'},
 darkelves:{spear:'Black Spire · 1 ou Small Black Ark · 1',witch:'Altar of Khaine · 1 (colonie II)',cors:'Halls of Ravaging · 3 ou Corsair Cabins · 1 sur Arche',dragon:'Dragon Hatchery · 3 ou Dragon Tower · 3 sur Arche',hydra:'Beastmaster’s Stables · 2 ou Monster Holds · 2 sur Arche',shade:'Den of Outlaws · 1 sur Arche (autres voies à vérifier)',guard:'Dread Manse · 1 sur Arche (autres voies à vérifier)'},
 greenskins:{gob:'Greenskin Hideout · 1',squig:'Greenskin Hideout · 1',savage:'Musta Fieldz · 1 (chaîne sauvage)',savageBig:'Fightin’ Pit · 3 (chaîne sauvage)'},
 kislev:{kos:'Village · 1 (capitale de province)'},
 tomb:{skel:'Crypts · 1',spear:'Crypts · 1'},
 undead:{zom:'Vampiric Enclave · 1',skel:'Crypt Colony · 1',bow:'Whistling Ranges · 1',blood:'Halls of Glories Past · 5'}
};
for(const [race,rows] of Object.entries(LOCAL_ROUTES)){
 for(const [id,label] of Object.entries(rows))RECRUIT_FACTS[race].rows[id]=[label];
}
// TW Database 9.0.4 · chaînes locales distinctes de l’avant-poste allié.
RECRUIT_FACTS.chorfs.rows.lab.push('Foundations · 1');
RECRUIT_FACTS.chorfs.rows.orc.push('Foundations · 1','Workshop · 1');
const VESSEL_ROUTES={warriors:'Bunks · 1',longbeards:'Barracks · 3',q:'Billets · 2',thunder:'Arms Store · 1',flame:'Arms Store · 1',troll:'Arms Locker · 2',grudge:'Compact Forge · 1',cannon:'Streamlined Smelters · 2',organ:'Automated Foundry · 3',gyro:'Engineering Workbench · 1',slayer:'Hardened Hull · 2',giantSlayer:'Rune Inscribed Frame · 3'};
function unitReference(l,id){
 const key=l.race+'/'+id;
 if(key==='tomb/casket')return ' <a class="highlight" target="_blank" rel="noopener noreferrer" href="https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/11329-total-war-warhammer-iii-hotfix-6-3-1">Rite · Creative Assembly 6.3.1</a>';
 const special=reinforcementSources[key]||({'lizards/kroak':'units/lord-kroak','vampires/isabella':'units/isabella-von-carstein'})[key];
 if(special||alternativeHint(l,id)){
  const path=special||'buildings/'+RECRUIT_FACTS[l.race].slug;
  const label=path.startsWith('buildings/')?'Bâtiments de race':'Fiche d’unité';
  return ' <a class="highlight" target="_blank" rel="noopener noreferrer" href="'+safeHref('https://twdatabase.com/'+path)+'">'+label+' · 9.0.4</a>';
 }
 if(viaRaiseDead(l,id))return ' <a class="highlight" target="_blank" rel="noopener noreferrer" href="https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/103-total-war-warhammer-iii-lords-of-the-end-times-free-lc-neferata">Refonte 9.0 · Creative Assembly</a>';
 const u=getUnit(l,id);
 const variant=l.id==='drycha'?DRYCHA_ACCESS[id]:null;
 if(l.race==='slaanesh'&&id==='cult')return ' <a class="highlight" target="_blank" rel="noopener noreferrer" href="https://twdatabase.com/buildings/slaanesh">Chaîne Devotee</a>';
 const override={big:'orc-big-uns',spears:l.race==='slaanesh'?'devoted-marauders-of-slaanesh-spears':undefined,exalted:'exalted-daemonettes-of-slaanesh',spear:l.race==='skaven'?'clanrat-spears':undefined,doom:l.race==='skaven'?'doomwheel':undefined};
 if(!u||['hero','caster'].includes(u.role)||(!variant&&!LOCAL_ROUTES[l.race]?.[id]&&!CITY_UNLOCKS[l.race]?.[id]))return '';
 if(['savageBig','savage'].includes(id)&&l.id!=='wurrzag')return '';
 const slug=variant?.[0]||override[id]||u.en.toLowerCase().replace(/['()]/g,'').replaceAll(' ','-');
 return ' <a class="highlight" target="_blank" rel="noopener noreferrer" href="'+safeHref('https://twdatabase.com/units/'+slug)+'">Fiche de recrutement</a>';
}

// Prefer a currently recommended regiment. Never infer the city tier from a
// chain rank. This table uses only settlement gates from the unit pages.
const CITY_UNLOCKS={
 dwarfs:{q:2,thunder:2,flame:2,grudge:2,gyro:2,longbeards:3,hammer:3,troll:3,cannon:3,slayer:3,iron:4,organ:4,giantSlayer:4},
 darkelves:{shard:2,witch:2,cors:3,bolt:3,exec:4,hydra:4,dragon:5},
 greenskins:{big:2,troll:2,rock:2,black:3,night:3,savageBig:3,doom:4}
};
function recruitmentPriority(l,rank){
 const gates=CITY_UNLOCKS[l.race];if(!gates)return '';
 const counts=rec().units;
 const preferences={ungrim:['slayer','giantSlayer'],malakai:['grudge','cannon','organ'],lokhir:['cors'],hellebron:['witch','exec'],rakarth:['hydra','dragon'],wurrzag:['savageBig'],grimgor:['black'],grom:['night'],skarsnik:['night'],grombrindal:['flame','troll']};
 const matches=Object.keys(counts).filter(id=>gates[id]===rank).sort((a,b)=>counts[b]-counts[a]);
 const id=preferences[l.id]?.find(k=>matches.includes(k))||matches[0];
 if(!id)return '';
 const u=getUnit(l,id);
 return '<p><strong>'+esc(u.name)+' · '+recruitmentHint(l,id)+'</strong></p><p>'+esc(u.why)+' Si une autre ville assure déjà ce recrutement, garde cet emplacement pour une chaîne manquante.</p>'+unitReference(l,id);
}

// TW Database 9.0.4. Les paliers sont des priorités éditoriales et non des prérequis.
const spiritPaths={
 nkari:[
  ['Route Marcher ×1 → Inspiring Presence ×1','Daemonic Inspiration ×3 si tes Démonettes restent au centre du plan','Laisse les Maraudeurs fixer la ligne. Tes Démonettes profitent de l’attaque en mêlée quand elles reviennent sur les côtés.'],
  ['Rang 10 · Willing Prey ×1 → Monstrous Figure ×1','Rang 16 · Exceptional Fiends ×1 seulement avec Gardiens ou Broyeurs','La baisse de défense adverse aide la percée. La vitesse de N’Kari sert aussi à sortir du combat.'],
  ['Soporific Musk ×1 après Willing Prey','Si tes pertes retardent la campagne, reprends la branche de campagne.','Freiner la reconstitution de l’adversaire est utile si tu peux poursuivre son armée.'],
  ['Exceptional Fiends ×1 au total si tu recrutes des Gardiens ou Broyeurs','Sinon, conserve les points pour les unités que tu emploies.','Malgré son nom, ce bonus vise ces deux monstres. Ne le choisis pas pour tes Bêtes de Slaanesh.']
 ],
 masque:[
  ['Route Marcher ×1 → Inspiring Presence ×1','Daemonic Inspiration ×3','Le bonus de mêlée profite aux Démonettes qui doivent gagner vite avant le retour des réserves.'],
  ['Rang 12 · Chanson of Caging ×1','Rang 13 · Irresistible Eagerness ×1','Le déploiement en avant permet de choisir un flanc. Reste à portée du soutien de tes Maraudeurs.'],
  ['Entrancing Arabesque ×1 après Chanson of Caging','Prends Rigorous Precision ×1 si le Masque combat souvent au contact.','Les attaques charmées favorisent les Démonettes ordinaires. Vérifie ton effectif avant de privilégier ce bonus.'],
  ['Rigorous Precision ×1 au total contre l’infanterie','Riders of Dissolution ×1 après Chanson of Caging si ta cavalerie démoniaque devient centrale.','À mesure que les Démonettes ordinaires disparaissent, réévalue les bonus des unités qui les remplacent.']
 ],
 dechala:[
  ['Route Marcher ×1 → Dominating Presence ×1','Hellish Stride ×3 si tu conserves les Maraudeurs','Avance assez vite pour retenir l’infanterie adverse pendant le débordement des Hellstriders.'],
  ['Rang 12 · The Praise of Slaanesh ×1 → The Tainted Cup ×1','Rang 14 · Otherworldly Reflexes ×1 si Dechala subit de nombreux tirs.','Le poison profite aux Maraudeurs, aux Hellstriders et aux chars. Ce choix perd de sa valeur dans une armée démoniaque.'],
  ['Daggerdance ×1 après The Praise of Slaanesh','Privilégie cette défense si Dechala doit tenir le temps du contournement.','Si les flancs arrivent trop tard, raccourcis leur trajet avant d’ajouter une autre unité rapide.'],
  ['Daemonic Inspiration ×3 si les Démonettes exaltées deviennent ton noyau','Devoted Monstrosities ×1 uniquement avec des Champions de Slaanesh.','La composition proposée ne contient pas de Champions. Évite de dépenser ce point par habitude.']
 ],
 drycha:[
  ['Ever-Reaching Tendrils ×1 → Inspiring Presence ×1','Piercing Thorns ×3 puis The Skewering Branch ×1 dès le rang 5','Les Dryades profitent de l’attaque en mêlée et des dégâts perforants. Si tu as déjà des Lémures, avance Skin of the Woods au rang 8.'],
  ['Skin of the Woods ×1 si tu as des Lémures','Rang 12 · Nature’s Vengeance ×1','La protection des Lémures aide à tenir la ligne. En leur absence, privilégie la portée de ton invocation.'],
  ['Ancient Bark ×3 pour les Lémures et Hommes-arbres','Roots of Woe ×1 après Nature’s Vengeance si Drycha charge régulièrement.','Renforce les troupes qui absorbent les coups pendant que les Dryades débordent.'],
  ['Scent of Blood ×1 uniquement avec des bêtes compatibles','Sans elles, complète Ancient Bark à 3 points si nécessaire.','Un bonus aux bêtes ne renforce pas automatiquement tes esprits forestiers.']
 ]
};
for(const [id,rows] of Object.entries(spiritPaths)){
 const plan=PROGRESSION[id];
 plan.scope='Parcours de seigneur';
 plan.steps=rows.map((row,i)=>[[1,10,17,29][i],[9,16,28,50][i],...row]);
}

// Les voies de campagne gardent leurs propres prérequis. Les bonus d’armée
// sont proposés uniquement pour les familles visées par la fiche du seigneur.
const prerequisites={nakai:'Legendary Warrior',tiktaqto:'Drop Sphere of Tepok',arkhan:'Vengeful',noctilus:'The Hunger',cylostra:'Ghosts of the Past'};
for(const l of LORDS){
 const profile=INDIVIDUAL_PLANS[l.id];
 if(!profile)continue;
 const [skill,rank,reason,tip,,red]=profile,plan=PROGRESSION[l.id];
 const [start,gate,extra]=plan.steps;
 const pre=prerequisites[l.id];
 const pick='Rang '+rank+' · '+skill+' ×1'+(pre?' après '+pre:'');
 const support=red.length?red[0]+' ×1 → '+red[1]+' ×1 à 3':'';
 const route=start[3],unlock=gate[3];
 const units=red.length?red[2].map(k=>getUnit(l,k).name).join(' ou '):'';
 const redPick=support+' si ton noyau reste composé de '+units;
 const mentorship=[29,50,'Mentor · 1 point aux rangs 30, 40 et 50 si utile','Priorité aux bonus de combat encore incomplets si tu joues avec peu de personnages.','Mentor aide à former les héros intégrés et les autres seigneurs actifs. '+tip];
 plan.scope='Parcours de seigneur';
 plan.steps=[
  [1,9,start[2],rank<=9?pick:route,rank<=9?reason:start[4]],
  rank<=9?[10,16,route,red.length?redPick:unlock,start[4]]:
   rank<=16?[10,16,pick,redPick,reason]:[10,16,unlock,redPick,gate[4]],
  rank>16?[17,28,pick,extra[2]+' si nécessaire',reason]:
   red.length?[17,28,'Après les quatre points de branche · '+unlock,extra[2]+' si nécessaire',gate[4]]:extra,
  mentorship
 ];
 if(!RANK_FACTS[l.id].skills.some(([name])=>name===skill)){
  RANK_FACTS[l.id].skills.push([skill,rank,({tyrion:['Bloodline of Aenarion'],taurox:['Orgy of Slaughter'],tehenhauin:['Promises of Reconstruction']})[l.id]||[]]);
  RANK_FACTS[l.id].skills.sort((a,b)=>a[1]-b[1]);
 }
}
const reinforcementSources={};
for(const [race,id,,,,,,,chain,slug] of REINFORCEMENTS){
 reinforcementSources[race+'/'+id]=slug.includes('/')?slug:'units/'+slug;
 if(race!=='warriors')RECRUIT_FACTS[race].rows[id]=[chain];
}
// Un gain de capacité, un héros ou un rite ne valent pas une chaîne de recrutement vérifiée.
const alternativeRoutes={
 empire:{life:'Wizard’s Conclave I · recrutement des sorciers de bataille. Vérifie que le domaine de la Vie est proposé.',light:'Wizard’s Conclave I · recrutement des sorciers de bataille. Vérifie que le domaine de la Lumière est proposé.'},
 lizards:{kroak:'Héros unique · vérifie la présence de Kroak dans ta campagne avant de lui réserver une place. Conditions exactes à vérifier.'},
 vampires:{isabella:'Partenaire de Vlad dans ce modèle. Vérifie sa présence comme héroïne dans tes personnages de départ.'},
 tomb:{casket:'Rite de Tahoth · cherche ensuite l’Arche dans tes réserves. Rite documenté en 6.3.1, coût et délai à vérifier en 9.0.6.'},
 warriors:{
  war:'Fighters’ Lodge I · capacité locale des Guerriers du Chaos. Consulte le stock de la région.',
  knight:'Horse Barn I · capacité locale des Chevaliers du Chaos. Vérifie le stock avant de déplacer ton armée.',
  dragonOgre:'Giant’s Hollow III · capacité locale de Dragons-ogres. Vérifie la réserve et la faction.',
  great:'Consulte les Maraudeurs disponibles et leurs variantes dans les bandes locales.',
  dog:'Consulte les bêtes de la réserve locale. Ne compte pas sur une promotion de fantassins.',
  halb:'Examine les variantes de Guerriers du Chaos dans les promotions avant de prévoir les hallebardes.',
  gw:'Vérifie la variante à armes lourdes dans les promotions de bande avant de remplacer tes boucliers.',
  troll:'Consulte la réserve locale de monstres avant de réserver une place aux Trolls.',
  chosen:'Inspecte les promotions de tes vétérans avant de prévoir des Élus.',
  chgw:'Vérifie les variantes d’Élus à armes lourdes dans les promotions. Garde tes vétérans disponibles.',
  chhal:'Vérifie les promotions vers les Élus à hallebardes. Conserve une ligne anti-large en attendant.',
  champ:'Consulte la réserve et les promotions avant de prévoir des Aspirants champions.'
 }
};
for(const u of DB.nurgle.units){
 if(RECRUIT_FACTS.nurgle.rows[u.id])continue;
 (alternativeRoutes.nurgle??={})[u.id]='Vérifie la réserve pour « '+u.name+' » et le prochain stade du cycle. Lesser Garden of Blight I augmente la capacité globale de 3. Le stade qui fournit cette unité reste à vérifier.';
}
function alternativeHint(l,id){
 const value=alternativeRoutes[l.race]?.[id];
 if(!value)return '';
 return value+(l.race==='warriors'&&!['war','knight','dragonOgre'].includes(id)?' Conditions exactes à vérifier.':'');
}

// Les conditions d’accès viennent des fiches TW Database 9.0.4.
// Les arbitrages sont éditoriaux. Chaque clé désigne une unité du catalogue local.
const BUILD_SYNERGIES={
 grimgor:[12,'Best of Da Best → Black Orc Wrecking Ball','Améliore la charge et les dégâts perforants des Orques noirs de son armée. Attends d’en aligner plusieurs pour investir dans le second talent.',{black:'Black Orc Barracks III donne accès aux Orques noirs et à leur variante à armes lourdes. Garde des troupes moins coûteuses pour protéger leurs flancs.'}],
 malakai:[12,'Inventor → Tinkerer','Inventor ouvre le recrutement des maîtres ingénieurs dans toutes les provinces. Tinkerer facilite le remplacement des pertes des machines et accélère le rechargement de l’artillerie.',{organ:'Foundry III débloque les canons-orgues. Réserve-leur des couloirs de tir face aux groupes qui approchent.',cannon:'Gunsmith’s Forge II débloque les canons. Garde-les pour les grandes cibles et les duels à distance.',grudge:'Siege Workshop I suffit pour les catapultes des rancunes. Conserve-les si le relief gêne le tir direct.'}],
 throt:[12,'Remouldered → Master of the Mutated','Le premier choix augmente la vie de Throt. Le suivant protège notamment les Rats-ogres et les Stormfiends contre les tirs et améliore leur mêlée.',{rats:'Pits of the Packmasters II débloque les Rats-ogres. Laisse les Guerriers des clans fixer la cible avant de charger sur son flanc.'}],
 kairos:[14,'Oracle of Eternity → Thaumaturgic Rejuvenation','La seconde compétence réduit de 25 % le délai de recharge de la barrière et améliore de 25 % sa vitesse de recharge pour l’armée. Décroche avant que la barrière ne tombe.',{pink:'Flicker of Potential II ouvre les Horreurs roses. Alterne deux lignes de tir pour laisser la barrière se reformer.'}],
 teclis:[7,'Sublime Focus → Potential Energy','Sublime Focus réduit les risques de fiasco et augmente la capacité de réserve. Potential Energy augmente encore cette capacité. Si tu ne remplis jamais la réserve, diffère ce second choix.',{}],
 imrik:[12,'Caledor Incumbent → Vaul’s Armaments','Privilégie cette branche si toute la ligne subit des dégâts. Elle renforce l’armure et la résistance aux sorts de l’armée. Minaithnir arrive au rang 14 indépendamment du recrutement des dragons.',{dragon:'Dragon Tower II ou Dragon Keep II selon la chaîne disponible pour le Dragon stellaire. Sa présence dans l’armée ne dépend pas du rang de la monture d’Imrik.'}],
 astragoth:[12,'Basalt Body → Architect of Evil','Réduit le coût en armements des capacités de centaures-taureaux et l’entretien des Centaures-taureaux lacérateurs dans cette armée. À privilégier si tu les gardes.',{bull:'Monster Pens II pour les armes lourdes. Lava Fields I donne déjà la variante de base. Attends le deuxième palier si tu recherches précisément les armes lourdes.'}],
 drazhoath:[12,'Towering Heights → We Are Legion','Towering Heights réduit localement les coûts de construction de 15 % et la durée d’un tour, avec un minimum d’un tour. We Are Legion réduit ensuite le coût en armements des capacités de la Garde infernale.',{fire:'Iron Level III pour les glaives de feu. Dégage leur axe de tir avant d’ajouter un autre régiment.',guard:'Ore Level II suffit pour la Garde infernale ordinaire. Ne monte au palier suivant que si tu vises une variante qui le demande.'}],
 zhatan:[12,'Brutality of Zharr → Subjugator','Le premier bonus contre les grandes cibles concerne Zhatan. Subjugator augmente la main-d’œuvre et le butin après bataille. Prends-le si les mines manquent de bras et que tu combats souvent.',{fire:'Iron Level III débloque les glaives de feu. Protège les tireurs du débordement avec Zhatan si de grandes unités approchent.',guard:'Ore Level II débloque la Garde infernale. Son rôle est de retenir l’ennemi à distance des machines.'}],
 grombrindal:[10,'Time of the Ancestors','Réduit de dix tours l’intervalle entre les événements Living Ancestor. Prends-le tôt si tu comptes profiter de plusieurs cycles.',{}]
};
function synergyAdvice(l,units,level){
 const entry=BUILD_SYNERGIES[l.id];if(!entry)return '';
 const [rank,skill,why,choices]=entry;
 const id=units&&Object.keys(choices).find(key=>units[key]>0);
 if(units&&!id)return '';
 const title=units?'Recrutement · '+getUnit(l,id).name:(level<rank?'À préparer pour le rang ':'Option dès le rang ')+rank+' · '+skill;
 const url=units?'https://twdatabase.com/buildings/'+RECRUIT_FACTS[l.race].slug:PROGRESSION[l.id].url;
 return '<details class="fold"><summary>'+esc(title)+'</summary><p>'+esc(units?choices[id]:why)+'</p><p class="note">'+(units?'Chiffre romain = rang dans la chaîne. ':'Rang de la première compétence. Respecte les prérequis. ')+'<a class="highlight" href="'+safeHref(url)+'" target="_blank" rel="noopener noreferrer">TW Database · 9.0.4</a></p></details>';
}
