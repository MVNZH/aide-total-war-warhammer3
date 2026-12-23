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
 return '<div class="lesson spaced"><strong>Priorité au niveau '+lv+'</strong><p>'+esc(chosen[2])+' — '+esc(chosen[4])+'</p><p><strong>Puis </strong>'+esc(chosen[3])+'</p></div>'+
 (last?'<div class="priority-alert"><strong>Monture disponible à partir du rang '+last[0]+' : '+esc(last[1])+'</strong><p>'+esc(last[2])+' Vérifie si elle est déjà obtenue et équipée ; ne dépense pas de point si le jeu la donne automatiquement.</p></div>':'')+
 (next?'<div class="priority-alert"><strong>Prochaine monture · rang '+next[0]+' : '+esc(next[1])+'</strong><p>'+esc(next[2])+'</p></div>':'')+
 alert.map(a=>'<div class="priority-alert"><strong>'+(a[0]?'Rang '+a[0]:'Choix à vérifier')+' · '+esc(a[1])+'</strong><p>'+esc(a[2])+'</p></div>').join('')+
 '<details class="fold"><summary>Ordre conseillé des compétences</summary>'+plan.steps.map(row).join('')+'</details>'+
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
 ProvinceRow(1,1,'Poser les bases','Monter le bâtiment principal dès que possible ; croissance si disponible, puis une chaîne de recrutement de '+basic+'.',['growth','military']),
 ProvinceRow(2,2,'Débloquer l’armée du début','Améliorer la capitale et développer la chaîne des '+basic+'. Ajouter un revenu si un emplacement reste libre.',['military','income']),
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
 return '<div class="section-title"><h2>Bâtiments à privilégier</h2></div><div class="box"><div class="form-grid">'+field('provinceRole','Colonie',select('provinceRole',PROVINCE_ROLES,role))+field('provinceRank','Niveau actuel de la colonie',select('provinceRank',[['auto','Auto · estimation selon le tour'],...ROMAN.slice(1,max+1).map((r,i)=>[String(i+1),'Niveau '+r])],String(choice)))+'</div><p class="note spaced">'+esc(PROVINCE_TITLES[role])+' · '+phaseName[stageOf(state.turn)]+' · Tour '+state.turn+'. '+(choice==='auto'?'Le niveau '+ROMAN[rank]+' est estimé ; sélectionne ton niveau réel.':'Niveau '+ROMAN[rank]+' renseigné.')+'</p><div class="lesson spaced"><strong>Au niveau '+ROMAN[rank]+', priorité</strong><p>'+esc(current.title)+' — '+esc(current.why)+'</p>'+exampleLinks(current)+'</div>'+cityChoice(l,role,rank)+'<details class="fold"><summary>Ordre conseillé des constructions</summary>'+rows+'</details>'+
 (cav?'<div class="lesson spaced"><strong>À retenir pour '+esc(getRace(l).name)+'</strong><p>'+esc(cav)+'</p>'+landmarks+(l.id==='bhashiva'?' <a class="highlight" href="'+safeHref(BHASHIVA_OFFICIAL)+'" target="_blank" rel="noopener noreferrer">Source officielle</a>':'')+'</div>':'')+
 '<p class="note spaced">Les trois villes secondaires correspondent à des rôles à répartir, pas à un ordre imposé. Si tu n’en as qu’une, combine croissance et revenu ; privilégie un monument ou une ressource locale lorsque c’est plus utile. Les noms anglais documentés indiquent des chaînes à repérer, pas la disponibilité de tous leurs paliers. Vérifie les emplacements et les niveaux en jeu.</p></div>'+
 '<div class="lesson spaced"><strong>Comment raisonner</strong><p>Une seule province militaire bien développée suffit souvent au début. Dans les autres provinces sûres, préfère les revenus et les ressources aux casernes répétées. Ne sacrifie la croissance qu’une fois le développement utile terminé.</p></div>';
}
