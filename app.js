"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const LINK_HOSTS=new Set(['store.steampowered.com','guideannex.com','warhammerguild.com','wh3.ninja','support.sega.com','community.creative-assembly.com','twdatabase.com','www.honga.net','honga.net','totalwarhammerplanner.com','twwstats.com','www.reddit.com','www.youtube.com','glasp.co','academy.totalwar.com','allgameguides.com','github.com','steamcommunity.com','www.gamepressure.com','videogames.si.com','itswarhammertime.blogspot.com','www.gameskinny.com','www.pcgamesn.com']);
function safeHref(raw){try{const u=new URL(String(raw));if(u.protocol!=='https:'||u.username||u.password||u.port||!LINK_HOSTS.has(u.hostname))return '#';return esc(u.href)}catch{return '#'}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number(v)||a));
const difficulty=['','Accessible','Intermédiaire','Exigeante'];
const TAB=[['army','Armée'],['skills','Compétences'],['chars','Personnages'],['province','Bâtiments'],['tech','Technologies'],['faction','Faction'],['strategy','Bataille']];
const STORAGE='forge-front-guide-v2';
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const own=(o,k)=>isRecord(o)&&Object.hasOwn(o,k)?o[k]:undefined;
const int=(v,a,b,f)=>Number.isInteger(v)&&v>=a&&v<=b?v:f;
function sanitizeSaved(raw){
 const clean={excluded:Object.create(null),custom:Object.create(null),checks:Object.create(null),cityPlans:[],provinceRole:"capital",provinceRank:"auto",strategyArmy:"auto",strategyTerrain:"unknown",strategyEnemyFocus:"auto",formationChoice:"auto",strategyFronts:"unknown",strategyEconomy:"unknown",strategyReadiness:"unknown"};
 let v;try{if(typeof raw!=='string'||raw.length>200000)return clean;v=JSON.parse(raw)}catch{return clean}
 if(!isRecord(v))return clean;
 clean.lordId=LORDS.some(l=>l.id===own(v,'lordId'))?v.lordId:'gelt';
 clean.level=['beginner','intermediate','advanced'].includes(own(v,'level'))?v.level:'beginner';
 clean.turn=int(own(v,'turn'),1,999,18);clean.skillLevel=int(own(v,'skillLevel'),1,50,1);
 clean.tier=['auto','1','2','3','4','5',1,2,3,4,5].includes(own(v,'tier'))?String(v.tier):'auto';
 clean.enemy=own(v,'enemy')!=='other'&&typeof own(v,'enemy')==='string'&&Object.hasOwn(OPPONENTS,v.enemy)?v.enemy:'balanced';
 clean.strategyArmy=cleanArmySource(own(v,"strategyArmy"));clean.strategyTerrain=cleanTerrain(own(v,"strategyTerrain"));clean.strategyEnemyFocus=cleanEnemyFocus(own(v,"strategyEnemyFocus"));clean.formationChoice=cleanFormation(own(v,"formationChoice"));clean.strategyFronts=cleanFronts(own(v,"strategyFronts"));clean.strategyEconomy=cleanEconomy(own(v,"strategyEconomy"));clean.strategyReadiness=cleanReadiness(own(v,"strategyReadiness"));
 clean.noDlc=own(v,'noDlc')===true;clean.cityPlans=cleanCities(own(v,'cityPlans'));clean.provinceRole=cleanProvinceRole(own(v,'provinceRole'));clean.provinceRank=cleanProvinceRank(own(v,'provinceRank'),clean.provinceRole);
 for(const [race,r] of Object.entries(DB)){
  const ids=new Set(r.units.map(u=>u.id)),x=own(own(v,'excluded'),race);
  if(Array.isArray(x))clean.excluded[race]=[...new Set(x.slice(0,ids.size*2).filter(id=>typeof id==='string'&&ids.has(id)))];
 }
 for(const l of LORDS){
  const army=own(own(v,'custom'),l.id),c=Object.create(null);let left=19;
  if(isRecord(army))for(const u of DB[l.race].units){
   if(left===0)break;if((u.id==='kroak'&&l.id!=='gorrok')||(u.id==='isabella'&&l.id!=='vlad'))continue;
   const n=Math.min(left,int(own(army,u.id),1,19,0),['kroak','isabella'].includes(u.id)?1:19);
   if(n){c[u.id]=n;left-=n}
  }
  if(Object.keys(c).length)clean.custom[l.id]=c;
  const check=own(own(v,'checks'),l.id);
  if(Array.isArray(check))clean.checks[l.id]=[...new Set(check.slice(0,32).filter(n=>Number.isInteger(n)&&n>=0&&n<DB[l.race].buildings.length))];
 }
 clean.desk=cleanDesk(v.desk,LORDS.find(x=>x.id===clean.lordId),clean);
 // Anciens réglages sans bouton aujourd’hui : gardés dans la sauvegarde, sans effet sur le guide.
 clean.level='intermediate';clean.tier='auto';clean.desk.index=0;
 mirrorArmy(clean);
 return clean;
}
let saved=sanitizeSaved(null);try{saved=sanitizeSaved(localStorage.getItem(STORAGE))}catch{}
const state={view:'choose',lordId:saved.lordId||'gelt',level:saved.level||'beginner',search:'',visible:18,turn:saved.turn||18,tier:saved.tier||'auto',enemy:saved.enemy||'balanced',tab:'army',noDlc:saved.noDlc===true,excluded:saved.excluded,custom:saved.custom,checks:saved.checks,onlyAvailable:false,role:'all',editor:false,skillChar:'lord',skillLevel:saved.skillLevel||1,cityPlans:saved.cityPlans||[],provinceRole:saved.provinceRole||'capital',provinceRank:saved.provinceRank||'auto',strategySection:'campaign',strategyArmy:saved.strategyArmy,strategyTerrain:saved.strategyTerrain,strategyEnemyFocus:saved.strategyEnemyFocus,formationChoice:saved.formationChoice,strategyFronts:saved.strategyFronts,strategyEconomy:saved.strategyEconomy,strategyReadiness:saved.strategyReadiness};
state.desk=saved.desk||cleanDesk({},lord());
mirrorArmy(state);
function persist(){storeArmy();try{const {desk,lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}=state;localStorage.setItem(STORAGE,JSON.stringify({desk,lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}))}catch{};autosaveCampaign()}
function lord(){return LORDS.find(l=>l.id===state.lordId)||LORDS[0]}
function tier(){return autoTier(state.turn)}
function blocked(){const l=lord();return getRace(l).units.filter(packMissing).map(u=>u.id)}
function planFor(l,turn,enemy){return recommend(l,turn,autoTier(turn),enemy,blocked(),state.noDlc,stageOf(turn),'intermediate')}
function rec(){return planFor(lord(),state.turn,state.enemy)}
function options(list,value){return list.map(([v,label])=>'<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(label)+'</option>').join('')}
function badge(l){return '<span class="tag '+(['','easy','medium','hard'][l.difficulty])+'">'+difficulty[l.difficulty]+'</span><span class="fun" title="Indice de plaisir éditorial pondéré sur cinq critères">★ '+funNumber(l.fun)+'/5 plaisir</span>'+evidenceBadge(l)}
function field(name,label,html,extra=''){return '<div class="field '+extra+'"><label for="'+name+'">'+label+'</label>'+html+'</div>'}
function select(name,list,value){return '<select id="'+name+'" data-control="'+name+'">'+options(list,value)+'</select>'}
function scrollTop(){window.scrollTo({top:0,behavior:'instant'})}
function go(view,top=true){state.view=view;render();if(top)scrollTop()}
function chooseLord(id){
 if(!LORDS.some(l=>l.id===id))return;
 if(activeSave||state.lordId!==id)resetLord(id);
 else mirrorArmy(state);
 activate(null);showCampaignContext=false;
 Object.assign(state,{view:'guide',tab:'army',role:'all',onlyAvailable:false,editor:false});
 persist();render();scrollTop()
}
function setTab(tab){if(!TAB.some(t=>t[0]===tab))return;state.tab=tab;render()}
let extraFilters=false,showCampaignContext=false;
function crest(l){return '<span aria-hidden="true" class="heraldry crest-'+l.race+'"></span>'}
const campaignGroups=[
 ['difficulty','Difficulté',difficulty.slice(1).map((label,i)=>[String(i+1),label])],
 ['rating','Notes minimales',[['fun','Plaisir ≥ 4/5'],['docs','Sources ≥ 70/100']]],
 ['race','Races',Object.entries(DB).map(([id,r])=>[id,r.name]).sort((a,b)=>a[1].localeCompare(b[1],'fr'))]
];
const campaignFilters={difficulty:new Set(),rating:new Set(),race:new Set()};
function matchesCampaign(l){
 const {race,difficulty,rating}=campaignFilters;
 return (!race.size||race.has(l.race))&&(!difficulty.size||difficulty.has(String(l.difficulty)))&&
  (!rating.has('fun')||l.fun>=4)&&(!rating.has('docs')||evidence(l).score>=70);
}
function campaignControls(count){
 const active=[],groups=campaignGroups.map(([key,title,options])=>{
  const buttons=options.map(([value,label])=>{
   const on=campaignFilters[key].has(value),attr=' data-action="campaign-filter" data-group="'+key+'" data-value="'+esc(value)+'"';
   if(on)active.push('<button type="button"'+attr+' aria-label="Retirer '+esc(label)+'">'+esc(label)+' ×</button>');
   return '<button type="button" id="pick-'+key+'-'+esc(value)+'"'+attr+' aria-pressed="'+on+'">'+esc(label)+'</button>';
  }).join('');
  return '<fieldset><legend>'+title+'</legend><div class="filter-options options-'+key+'">'+buttons+'</div></fieldset>';
 }).join('');
 const reset='<button class="plain" data-action="reset-filters">Réinitialiser</button>';
 if(!extraFilters)return active.length||state.search||campaignOrder.length?'<div class="filter-options active-picks">'+active.join('')+reset+'</div>':'';
 return '<section class="campaign-options box"><p class="note">Choisis une ou plusieurs races et difficultés. Les notes minimales se cumulent.</p>'+groups+
  '<div class="filter-actions">'+reset+'<button class="secondary" data-action="show-results">Voir '+count+' résultat'+(count===1?'':'s')+'</button></div></section>';
}
const campaignOrder=[];
const orderLabels={fun:'Amusement',reliable:'Fiabilité des sources',easy:'Facilité'};
const levelKeys=['all','beginner','intermediate','advanced'];
function campaignRanking(target){
 const criteria={
  fun:(a,b)=>b.fun-a.fun,
  reliable:(a,b)=>evidence(b).score-evidence(a).score,
  easy:(a,b)=>a.difficulty-b.difficulty
 };
 return (a,b)=>{
  for(const key of campaignOrder){
   const delta=criteria[key](a,b);
   if(delta)return delta;
  }
  return Math.abs(a.difficulty-target)-Math.abs(b.difficulty-target)||b.fun-a.fun;
 };
}
function campaignRankingControls(){
 const selected=[...campaignFilters.difficulty];
 const value=selected.length>1?'multi':levelKeys[Number(selected[0]||0)];
 const levels=[['all','Tous niveaux'],['beginner','Débutant'],['intermediate','Intermédiaire'],['advanced','Avancé']];
 if(value==='multi')levels.push(['multi','Plusieurs niveaux']);
 return field('campaignLevel','Niveau recherché',select('campaignLevel',levels,value))+
  '<button class="filter-switch secondary" data-action="filters" aria-expanded="'+extraFilters+'">Filtres'+(campaignOrder.length?' · '+campaignOrder.length:'')+'</button></div>'+(!extraFilters?'':
  '<div class="filter-options order-picks" role="group" aria-label="Priorités de classement"><strong>Trier par</strong>'+
  Object.entries(orderLabels).map(([key,title])=>{
   const pos=campaignOrder.indexOf(key);
   return '<button id="order-'+key+'" data-action="rank-campaigns" data-order="'+key+'" aria-pressed="'+(pos>=0)+'">'+(pos>=0?(pos+1)+' · ':'')+title+'</button>';
  }).join('')+'</div>'+
  (campaignOrder.length?'<p class="note order-summary">'+(selected.length?selected.sort().map(i=>difficulty[i]).join(' ou '):'Tous niveaux')+' · '+campaignOrder.map(k=>orderLabels[k]).join(' puis ')+(campaignOrder.length>1?' (à égalité)':'')+'</p>':''));
}
// Anciens noms du guide et noms anglais, pour la recherche seulement. Le nom anglais complet vient de SKILL_TREES.
const RACE_ALIASES={wood:'elfes des bois',darkelves:'druchii',elves:'asur',warriors:'chaos undivided',coast:'pirates',undead:'mort vivant',lizards:'hommes lezards seraphon',beastmen:'hommes betes'};
const LORD_ALIASES={"thorek":"Thorek Ironbrow","ikit":"Ikit Claw","katarin":"Tzarina Katarin","kugath":"Ku’gath Plaguefather","kairos":"Kairos Fateweaver","skulltaker":"Skulltaker","arbaal":"Arbaal l’Invaincu","dechala":"Dechala","greasus":"Greasus Goldtooth","skrag":"Skrag le Massacreur","golgfag":"Golgfag Maneater","astragoth":"Astragoth Ironhand","archaon":"Archaon l’Élu des Dieux","kholek":"Kholek Suneater","festus":"Festus","valkia":"Valkia","vilitch":"Vilitch","thorgrim":"Thorgrim Grudgebearer","ungrim":"Ungrim Ironfist","belegar":"Belegar Ironhammer","grimgor":"Grimgor Boît’En Fer","gorbad":"Gorbad Ironclaw","alberic":"Alberic de Bordeleaux","repanse":"Repanse de Lyonesse","malagor":"Malagor","morghur":"Morghur","sayl":"Sayl le Sans-Foi","eltharion":"Eltharion","malekith":"Malekith","lokhir":"Lokhir Fellheart","queek":"Queek Headtaker","skrolk":"Lord Skrolk","tretch":"Tretch Craventail","khalida":"Reine Khalida","khatep":"Grand Hiérophante Khatep","aranessa":"Aranessa Saltspite","cylostra":"Cylostra Direfin"};
function drawChooser(){
 const target=1;
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'\s–-]+/g,'').toLocaleLowerCase('fr');
 const q=norm(state.search.trim());
 let list=LORDS.filter(l=>(!q||norm([l.name,LORD_ALIASES[l.id],SKILL_TREES[l.id]?.[0].split('/')[1],l.faction,getRace(l).name,getRace(l).slug,RACE_ALIASES[l.race],getRace(l).style,l.desc].join(' | ')).includes(q))&&matchesCampaign(l));
 list.sort(campaignRanking(target));
 const extraCount=Object.values(campaignFilters).reduce((n,group)=>n+group.size,0)+campaignOrder.length;
 return '<section class="intro panorama"><p class="kicker">Empires immortels</p><h1>Choisis ton seigneur</h1><p>Trouve la campagne qui correspond à ton style de jeu.</p></section>'+
 '<div class="filter-panel multi-panel '+(extraFilters?'expanded':'')+'">'+
 field('search','Rechercher un seigneur','<input id="search" data-control="search" type="search" maxlength="100" placeholder="Nom, faction ou style de jeu…" value="'+esc(state.search)+'">','seek')+
 campaignRankingControls()+campaignControls(list.length)+
 '<div class="section-title roster-title"><h2 tabindex="-1">'+(q||extraCount?'Sélection de seigneurs':'Seigneurs recommandés')+'</h2><small aria-live="polite">'+list.length+' / '+LORDS.length+'</small></div><div class="grid">'+
 (list.length?list.slice(0,state.visible).map(l=>'<button class="lord-card faction-'+l.race+'" data-lord="'+l.id+'"><span class="lord-title">'+crest(l)+'<span><small>'+esc(getRace(l).name)+'</small><strong>'+esc(l.name)+'</strong></span></span><span class="lord-copy">'+esc(l.desc)+'</span><span class="metrics">'+badge(l)+'</span></button>').join(''):'<div class="empty">Aucun seigneur pour ces filtres. Retire un critère ou réinitialise la recherche.</div>')+
 '</div>'+(list.length>state.visible?'<div class="more-row"><button class="secondary" data-action="more">Afficher plus ('+(list.length-state.visible)+' restants)</button></div>':'');
}
function roleCount(l,units){const r={};Object.entries(units).forEach(([id,n])=>{const u=getUnit(l,id);if(u)r[u.role]=(r[u.role]||0)+n});return r}
function roleBar(l,units){const c=roleCount(l,units);return '<div class="rolebar">'+Object.entries(c).map(([r,n])=>'<span class="role-'+r+' grow-'+n+'"></span>').join('')+'</div><div class="legend">'+Object.entries(c).map(([r,n])=>'<span><i class="role-'+r+'"></i>'+n+' '+ROLE[r].label+'</span>').join('')+'</div>'}
// The letter is the catalogue grade. The suffix describes use in this guide only.
function charactersFor(l){const chars=getRace(l).characters;const extra=l.race==='empire'?[H('Sorcier Flamboyant','Sorcier — Feu','Dégâts de zone.','Sorts de zone et gestion des Vents.'),H('Capitaine de l’Empire','Héros de mêlée','Protège les tireurs.','Défense personnelle et soutien.')]:[];return [...chars,...extra,...(EXTRA_CHARACTERS[l.race]||[])].map(h=>replacedCharacter(l,h)).filter(h=>characterAllowed(l,h))}
function drawGuide(){return drawGuide2(lord())}
function drawSources(){
 const coverage=videoCoverage();
 const span=(a,b)=>a===b?a:a+' à '+b;
 const raceCounts=Object.entries(DB).sort((a,b)=>a[1].name.localeCompare(b[1].name,'fr')).map(([id,r])=>{const ls=LORDS.filter(l=>l.race===id),ns=ls.map(l=>evidence(l).rows.length);return '<div class="race-source"><strong>'+esc(r.name)+'</strong><span>'+ls.length+(ls.length>1?' seigneurs':' seigneur')+' · '+span(Math.min(...ns),Math.max(...ns))+' références'+(ls.length>1?' chacun':'')+'</span><a href="https://wh3.ninja/races/'+esc(r.slug)+'" target="_blank" rel="noopener noreferrer">Unités de la race</a></div>'}).join('');
 return '<div class="intro"><h1>Sources et méthode</h1><p>Forge & Front · guide communautaire indépendant · v2.10 · jeu 9.0.6 (8 décembre 2026) · contrôlé le '+SCORE_DATE+'</p></div><div class="box sources"><h2>Seigneurs, compétences et technologies</h2><p class="muted spaced">Bonus et malus de départ, arbres de compétences, technologies, effets, coûts, prérequis et montures : fichiers du jeu 9.0.6, extraits par le projet Shazbot/WH3-Dump. Règles des mécaniques : aide intégrée du jeu. Les noms français sont ceux du jeu en français ; le nom anglais reste affiché dessous. Le choix, l’ordre et les conseils sont ceux du guide.</p></div><div class="box sources"><h2>Unités, bâtiments et sorts</h2><p class="muted spaced">Unités de chaque seigneur, chiffres, bâtiment et niveau de ville demandés, DLC, liste et coût des sorts : mêmes fichiers du jeu 9.0.6. Une unité que sa faction ne peut construire nulle part n’est pas proposée. Le profil d’un adversaire compte toutes les unités de sa faction, pas l’armée que tu as en face. Les notes S à D, les armées et les échanges proposés sont des choix du guide : ils s’appuient sur ces chiffres et n’ont pas été testés en jeu.</p></div><div class="box sources"><h2>Fiabilité des sources, sur 100</h2><p class="muted spaced">Affichée sur la carte de chaque seigneur. Plus elle est haute, plus ce que dit le guide se vérifie dans une source sûre et récente. Elle ne note pas la force du seigneur et ne promet pas la victoire.</p><div class="score-legend"><span class="key-score low">0–59 · limitées</span><span class="key-score medium">60–69 · correctes</span><span class="key-score high">70–100 · solides</span></div><h3 class="spaced">Ce qui rapporte des points</h3><ul><li>20 pts : unités et recrutement, d’après les fichiers du jeu 9.0.6</li><li>25 pts : faction, bonus, sorts et technologies, d’après les mêmes fichiers</li><li>15 pts : compétences et bâtiments, d’après les mêmes fichiers</li><li>12 pts : textes officiels de Creative Assembly sur ce seigneur</li><li>10 pts : vidéos de joueurs dont les passages ont été relus. Moins si la version du jeu est incertaine ou si la vidéo parle seulement de la race</li><li>8 pts : guides écrits</li><li>10 pts : conseils testés en partie. Aucun seigneur ne les a : le guide n’a pas été joué</li></ul><p class="note spaced">Les faits viennent des mêmes fichiers pour tout le monde : les écarts entre seigneurs viennent surtout des textes officiels, des vidéos et des unités sans bâtiment connu. Le détail est en bas de chaque guide.</p><h3 class="spaced">Indice de plaisir (sur 5)</h3><p class="muted">Originalité 25 %, diversité d’armées 25 %, variété des adversaires 20 %, progression 20 %, faible répétitivité 10 %. Notes arrondies au demi-point : avis du guide sur la variété, indépendant de la difficulté. Quelques avis de joueurs servent de repères, sans être un sondage. Le détail est en bas de chaque guide, sous « Pourquoi cette note ? ».</p><h3 class="spaced">Couverture</h3><p class="muted">'+LORDS.length+' seigneurs · '+Object.keys(DB).length+' races. Chaque seigneur a son parcours de compétences, ses bâtiments et trois armées conseillées. Les tier lists, la difficulté et le plaisir sont des appréciations du guide. En cas de doute, le jeu fait foi : une mise à jour peut changer un chiffre avant que le guide ne suive. La prochaine annoncée est la 9.1, prévue en février 2027.</p><p class="note spaced">Chaque fiche contient la liste cliquable et le nombre exact des références utilisées.</p><h3 class="spaced">Couverture vidéo</h3><p class="muted">'+coverage.direct+' / '+LORDS.length+' seigneurs bénéficient d’extraits transcrits ciblés ; '+coverage.shared+' autres profitent de guides de race. '+coverage.videos+' vidéos analysées. '+coverage.remaining+' seigneurs restent à documenter individuellement, dont '+coverage.candidates+' avec des vidéos repérées mais non analysées. Dernier lot : '+VIDEO_RESEARCH_DATE+'.</p><p class="note">Les avis vidéo enrichissent les guides ; seuls les passages effectivement consultés et résumés sont pris en compte. Les notes ne reproduisent pas les transcriptions intégrales.</p><h3 class="spaced">Sources communes (hors score)</h3><ul><li><a href="'+PATCH+'" target="_blank" rel="noopener noreferrer">Creative Assembly : patch 9.0.6</a></li><li><a href="'+PLANNER+'" target="_blank" rel="noopener noreferrer">Total Warhammer Planner</a></li><li><a href="https://twwstats.com/" target="_blank" rel="noopener noreferrer">TWW Stats</a></li></ul><h3 class="spaced">Par race</h3><div class="race-sources">'+raceCounts+'</div></div>';
}
function paint(){document.querySelectorAll('.navbtn,.iconbtn').forEach(b=>{b.classList.toggle('active',b.dataset.view===state.view);b.setAttribute('aria-current',b.dataset.view===state.view?'page':'false')});$('#app').innerHTML=state.view==='choose'?drawChooser():state.view==='sources'?drawSources():state.view==='saves'?drawSaves():state.view==='strategy'?drawAcademy():frenchView(drawGuide())}
function change(el){const key=el.dataset.control;if(key){
 if(deskChange(el,key))return;
 if(key==='magicUser'&&magicChoices(lord()).some(x=>x.id===el.value)){pickMember(el.value)}
 else if(['onlyAvailable','noDlc'].includes(key))state[key]=el.checked;
 else if(key==='turn')state.turn=Math.round(clamp(el.value,1,999));
 else if(key==='skillLevel')state.skillLevel=Math.round(clamp(el.value,1,50));
 else if(key==='provinceRole'&&PROVINCE_ROLES.includes(el.value)){state.provinceRole=el.value;state.provinceRank=cleanProvinceRank(state.provinceRank,state.provinceRole)}
 else if(key==='provinceRank'&&['auto','1','2','3','4','5'].includes(el.value))state.provinceRank=cleanProvinceRank(el.value==='auto'?'auto':Number(el.value),state.provinceRole);
 else if(key==='level'&&['beginner','intermediate','advanced'].includes(el.value))state[key]=el.value;
 else if(key==='campaignLevel'&&levelKeys.includes(el.value)){
  campaignFilters.difficulty.clear();
  if(el.value!=='all'){
   campaignFilters.difficulty.add(String(levelKeys.indexOf(el.value)));
      state.formationChoice='auto';
  }
 }
 else if(key==='tier'&&['auto','1','2','3','4','5'].includes(el.value))state[key]=el.value;
 else if(key==='enemy'&&Object.hasOwn(OPPONENTS,el.value))state[key]=el.value;
 else if(key==='role'&&(el.value==='all'||Object.hasOwn(ROLE,el.value)))state[key]=el.value;
 else if(key==='strategyArmy'&&cleanArmySource(el.value)===el.value)state[key]=el.value;
 else if(key==='strategyTerrain'&&cleanTerrain(el.value)===el.value)state[key]=el.value;
 else if(key==='strategyEnemyFocus'&&cleanEnemyFocus(el.value)===el.value)state[key]=el.value;
 else if(key==='formationChoice'&&(el.value==='auto'||currentTactics(lord(),rec().units).ranks.choices.some(x=>x.id===el.value)))state[key]=el.value;
 else if(key==='strategyFronts'&&cleanFronts(el.value)===el.value)state[key]=el.value;
 else if(key==='strategyEconomy'&&cleanEconomy(el.value)===el.value)state[key]=el.value;
 else if(key==='strategyReadiness'&&cleanReadiness(el.value)===el.value)state[key]=el.value;
 else if(key==='skillChar'&&(el.value==='lord'||/^[0-9]{1,2}$/.test(el.value)&&Number(el.value)<charactersFor(lord()).length)){pickMember(el.value)}
 else if(key==='spellLore'&&spellOptions(lord(),state.skillChar==='lord'?null:charactersFor(lord())[Number(state.skillChar)]).includes(el.value))state.spellLore=el.value;
 else return;
 if(key==='enemy')state.strategyEnemyFocus='auto';
 if(['turn','tier','enemy','level','noDlc','strategyArmy','strategyTerrain','strategyEnemyFocus'].includes(key))state.formationChoice='auto';
 if(['search','campaignLevel','level'].includes(key))state.visible=18;
 persist();render();return
 }
 if(el.dataset.unit){let race=lord().race,ex=new Set(state.excluded[race]||[]);el.checked?ex.delete(el.dataset.unit):ex.add(el.dataset.unit);state.excluded[race]=Array.from(ex);state.formationChoice='auto';persist();render();return}
 if(el.dataset.check!==undefined){let key=lord().id,arr=new Set(state.checks[key]||[]),n=Number(el.dataset.check);el.checked?arr.add(n):arr.delete(n);state.checks[key]=Array.from(arr);persist();render()}
}
// Laisser le sélecteur natif terminer le geste avant de remplacer son DOM.
// Une sélection tactile peut émettre input, change, ou les deux.
let keyboardSelection=false;
const pendingSelections=new WeakSet();
document.addEventListener('pointerdown',()=>{keyboardSelection=false},true);
document.addEventListener('keydown',()=>{keyboardSelection=true},true);
function applySelection(el){
 if(!el.isConnected)return;
 if(el.id==='guide-section')switchGuide(el.value);
 else change(el);
}
function handleSelection(e){
 const el=e.target;
 if(el.tagName!=='SELECT'||(!el.dataset.control&&el.id!=='guide-section'))return false;
 if(keyboardSelection){
  if(e.type==='change')applySelection(el);
 }else if(!pendingSelections.has(el)){
  pendingSelections.add(el);
  requestAnimationFrame(()=>{
   pendingSelections.delete(el);
   applySelection(el);
  });
 }
 return true;
}
document.addEventListener('change',e=>{
 if(handleSelection(e))return;
 if(e.target.id==='campaign-import'){void importCampaignFile(e.target);return}
 if(e.target.dataset.control!=='search')change(e.target)
});
document.addEventListener('input',e=>{if(handleSelection(e))return;if(e.target.dataset.control!=='search')return;const position=e.target.selectionStart;state.search=e.target.value.slice(0,100);state.visible=18;render();const i=$('#search');i.focus();try{i.setSelectionRange(position,position)}catch{}});
document.addEventListener('click',async e=>{const b=e.target.closest('button,a[data-view],.study-map [data-slot]');if(!b)return;
 if(b.dataset.ranking){
  const box=b.closest('.army-ranks');
  for(const button of box.querySelectorAll('[data-ranking]'))button.setAttribute('aria-pressed',String(button===b));
  for(const panel of box.querySelectorAll('[data-ranks]'))panel.hidden=panel.dataset.ranks!==b.dataset.ranking;
  return
 }
 if(b.dataset.view){e.preventDefault();go(b.dataset.view);return}
 if(b.dataset.lord){chooseLord(b.dataset.lord);return}
 if(b.dataset.tab){switchGuide(b.dataset.tab);return}
 if(b.dataset.char!==undefined){pickMember(b.dataset.char);persist();setTab('skills');scrollTop();return}
 if(b.dataset.edit){const l=lord(),id=b.dataset.edit,v=state.custom[l.id]||{},delta=Number(b.dataset.delta);if(!getUnit(l,id)||![1,-1].includes(delta)||(delta===1&&![...available(l,tier(),blocked(),state.noDlc),...extraStaff(l)].some(u=>u.id===id)))return;if(delta===1&&(sum(v)>=19||((['kroak','isabella'].includes(id)||getUnit(l,id).unique)&&v[id])))return;let n=Math.max(0,(v[id]||0)+delta);if(n)v[id]=n;else delete v[id];state.custom[l.id]=v;state.formationChoice='auto';persist();render();return}
 const act=b.dataset.action;if(!act)return;

 if(act==='jump-map'){$('#placement')?.scrollIntoView?.({block:'start'});return}
 if(act==='rank-campaigns'){
  const key=b.dataset.order;
  if(!Object.hasOwn(orderLabels,key))return;
  const pos=campaignOrder.indexOf(key);
  if(pos===-1)campaignOrder.push(key);else campaignOrder.splice(pos,1);
  state.visible=18;render();return
 }
 if(act==='campaign-filter'){
  const {group,value}=b.dataset;
  if(!campaignGroups.some(([key,,opts])=>key===group&&opts.some(([v])=>v===value)))return;
  const set=campaignFilters[group];
  if(set.has(value))set.delete(value);else set.add(value);
  state.visible=18;render();
  if(!extraFilters)$('.filter-switch')?.focus?.({preventScroll:true});
  return
 }
 if(act==='show-results'){extraFilters=false;render();const results=$('.roster-title h2');results?.focus?.({preventScroll:true});results?.scrollIntoView?.({block:'start'});return}
 if(act==='filters'){extraFilters=!extraFilters;render();$('.filter-switch')?.focus?.({preventScroll:true});return}
 if(act==='context'){showCampaignContext=!showCampaignContext;render();$('.context-switch')?.focus?.({preventScroll:true});return}
 if(act==='reset-filters'){campaignOrder.length=0;Object.values(campaignFilters).forEach(set=>set.clear());Object.assign(state,{search:'',visible:18});render();$('.filter-switch')?.focus?.({preventScroll:true});return}
 if(act.startsWith('deployment-')){handleDeploymentAction(act,b);return}if(act.startsWith('battle-')){await handleBattleAction(act);return}if(act.startsWith('campaign-')){await handleCampaignAction(b);return}
 if(act==='general-strategy'&&GENERAL_STRATEGY_SECTIONS.some(([k])=>k===b.dataset.section)){state.strategySection=b.dataset.section;render();return}
 if(act==='open-context-strategy'){state.tab='strategy';go('guide');return}
 if(act==='apply-tactic'&&currentTactics(lord(),rec().units).ranks.choices.some(x=>x.id===b.dataset.formation)){state.formationChoice=b.dataset.formation;state.tab='army';state.view='guide';persist();render();$('#placement')?.scrollIntoView?.({block:'start'});return}
 if(act==='more'){state.visible+=18;render();return}
 if(act==='edit-tactical-army'&&state.tab==='home'&&state.view==='guide'){
  const panel=$('[data-fold="units"]');panel.open=true;$('#army-editor')?.scrollIntoView?.({block:'start'});return
 }
 if(act==='edit-tactical-army'){state.editor=true;state.view='guide';state.tab='army';render();$('#army-editor')?.scrollIntoView?.({block:'start'});return}
 if(act==='editor'){state.editor=!state.editor;render();return}
 if(act==='load-rec'){if(sum(state.custom[lord().id]||{})&&!window.confirm('Remplacer les effectifs saisis de cette armée par la composition conseillée ?'))return;state.custom[lord().id]={...rec().units};state.formationChoice='auto';persist();render();return}
 if(act==='clear-army'){if(sum(state.custom[lord().id]||{})&&!window.confirm('Vider les effectifs de cette armée ?'))return;state.custom[lord().id]={};state.formationChoice='auto';persist();render();return}
 if(act==='copy'){const l=lord(),r=rec(),message=l.name+' · Tour '+state.turn+'\n1 × '+l.name+'\n'+Object.entries(r.units).map(([id,n])=>n+' × '+getUnit(l,id).name).join('\n');try{await navigator.clipboard.writeText(message);$('#copy-status').textContent='Composition copiée.'}catch{const t=document.createElement('textarea');t.value=message;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();$('#copy-status').textContent=ok?'Composition copiée.':'Copie indisponible.'}}
});


function route(){
 if(state.view==='guide')return '#guide/'+lord().id+'/'+state.tab;
 if(state.view==='strategy')return '#academie/'+state.strategySection;
 return ({choose:'#campagnes',saves:'#parties',sources:'#sources'})[state.view];
}
function followRoute(){
 const [page,id,tab,extra]=location.hash.slice(1).split('/');
 state.view='choose';
 if(!id&&['parties','sources'].includes(page))state.view=page==='parties'?'saves':'sources';
 if(page==='academie'&&!tab&&GENERAL_STRATEGY_SECTIONS.some(([k])=>k===id)){
  state.strategySection=id;state.view='strategy';
 }
 const l=LORDS.find(x=>x.id===id);
 const wanted={home:'army',tiers:'army',battle:'strategy'}[tab]||tab;
 if(page==='guide'&&l&&!extra&&guideSections(l)  .some(([k])=>k===wanted)){
  if(id!==state.lordId){activate(null);resetLord(id)}
  state.view='guide';state.tab=wanted;
  if(wanted==='magic'&&!magicChoices(l).some(x=>x.id===state.skillChar))pickMember(magicChoices(l)[0]?.id||'lord');
 }
 if(location.hash!==route())history.replaceState(null,'',route());
 render();
 if(state.view==='choose'&&chooserPlace)window.scrollTo({top:chooserPlace,behavior:'instant'});else scrollTop();
}
function resetLord(id){
 Object.assign(state,sanitizeSaved(JSON.stringify({lordId:id,level:state.level,noDlc:state.noDlc,excluded:state.excluded,custom:activeSave?{}:state.custom,turn:1})),{skillChar:'lord',spellLore:'',editor:false,role:'all',onlyAvailable:false});
 saveNotice='';showCampaignContext=false;
}
let lastScreen='',chooserPlace=0;
function render(){
 const path=route(),same=path===lastScreen;
 if(!same&&lastScreen==='#campagnes')chooserPlace=window.scrollY||0;
 if(typeof history!=='undefined'&&location.hash!==path)history.pushState(null,'',path);
 const details=()=>Array.from(document.querySelectorAll('#app details'));
 const label=d=>d.dataset.fold||d.querySelector('summary')?.textContent;
 const expanded=new Set(same?details().filter(d=>d.open).map(label):[]);
 const focus=same&&document.activeElement;
 const raceScroll=extraFilters&&same?$('.options-race')?.scrollTop:0;
 lastScreen=path;
 paint();
 const raceList=raceScroll&&$('.options-race');
 if(raceList)raceList.scrollTop=raceScroll;
 if(expanded.size)for(const d of details())if(expanded.has(label(d)))d.open=true;
 // Réactiver le nouveau select peut rouvrir le menu natif sur écran tactile.
 if(focus?.tagName==='SELECT'&&!keyboardSelection)return;
 if(focus?.id)document.getElementById(focus.id)?.focus({preventScroll:true});
 else if(focus?.dataset)for(const k of ['unit','tab','edit','phaseTurn','formationPick','action','char']){
  if(!focus.dataset[k])continue;
  const replacement=Array.from(document.querySelectorAll('[data-'+k.replace(/[A-Z]/g,x=>'-'+x.toLowerCase())+']')).find(b=>b.dataset[k]===focus.dataset[k]&&b.dataset.delta===focus.dataset.delta);
  replacement?.focus({preventScroll:true});break;
 }
}
Object.assign(state,{strategyEnemyFocus:'auto',strategyArmy:'recommended',level:'intermediate'});
initCampaigns();
if(typeof history!=='undefined'){window.addEventListener('hashchange',followRoute);followRoute()}else render();
