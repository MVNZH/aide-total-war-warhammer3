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
// Anciens noms du guide et noms anglais, pour la recherche seulement.
const LORD_ALIASES={"thorek":"Thorek Ironbrow","ikit":"Ikit Claw","katarin":"Tzarina Katarin","kugath":"Ku’gath Plaguefather","kairos":"Kairos Fateweaver","skulltaker":"Skulltaker","arbaal":"Arbaal l’Invaincu","dechala":"Dechala","greasus":"Greasus Goldtooth","skrag":"Skrag le Massacreur","golgfag":"Golgfag Maneater","astragoth":"Astragoth Ironhand","archaon":"Archaon l’Élu des Dieux","kholek":"Kholek Suneater","festus":"Festus","valkia":"Valkia","vilitch":"Vilitch","thorgrim":"Thorgrim Grudgebearer","ungrim":"Ungrim Ironfist","belegar":"Belegar Ironhammer","grimgor":"Grimgor Boît’En Fer","gorbad":"Gorbad Ironclaw","alberic":"Alberic de Bordeleaux","repanse":"Repanse de Lyonesse","malagor":"Malagor","morghur":"Morghur","sayl":"Sayl le Sans-Foi","eltharion":"Eltharion","malekith":"Malekith","lokhir":"Lokhir Fellheart","queek":"Queek Headtaker","skrolk":"Lord Skrolk","tretch":"Tretch Craventail","khalida":"Reine Khalida","khatep":"Grand Hiérophante Khatep","aranessa":"Aranessa Saltspite","cylostra":"Cylostra Direfin"};
function drawChooser(){
 const target=1;
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'\s–-]+/g,'').toLocaleLowerCase('fr');
 const q=norm(state.search.trim());
 let list=LORDS.filter(l=>(!q||norm(l.name+' '+(LORD_ALIASES[l.id]||'')+' '+l.faction+' '+getRace(l).name+' '+getRace(l).style+' '+l.desc).includes(q))&&matchesCampaign(l));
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
function context(l){const t=tier(),auto=state.tier==='auto',home=state.tab==='home',combat=['army','strategy','skills','magic'].includes(state.tab);
 return '<section class="guide-head faction-'+l.race+'"><div class="guide-top">'+crest(l)+'<div><p class="sub">'+esc(getRace(l).name)+' · '+esc(l.faction)+'</p><h1>'+esc(l.name)+'</h1></div><button class="back" data-view="choose" aria-label="Changer de seigneur">Changer<span> de seigneur</span></button></div>'+
 '<div class="identity"><span class="tag '+(['','easy','medium','hard'][l.difficulty])+'">'+difficulty[l.difficulty]+'</span>'+funDetail(l)+evidenceDetail(l)+'</div></section>'+(l.limit?'<p class="warning">'+esc(l.limit)+'</p>':'')+
 '<button class="context-switch'+(['skills','province'].includes(state.tab)?' compact-config':'')+'" data-action="context" aria-expanded="'+showCampaignContext+'">Tour '+state.turn+' · Recrutement '+ROMAN[t]+(combat&&state.enemy!=='balanced'?' · '+esc(OPPONENTS[state.enemy].name):'')+'<strong>Réglages</strong></button><div class="campaign-config '+(showCampaignContext?'expanded':'')+'">'+
 '<div class="guide-context '+(combat&&state.tab!=='army'?'':'peace')+'">'+field('turn','Tour actuel','<input id="turn" data-control="turn" type="number" min="1" max="999" inputmode="numeric" value="'+state.turn+'">')+field('tier','Recrutement accessible',select('tier',[['auto','Auto (niv. '+autoTier(state.turn)+')'],[1,'Niveau I'],[2,'Niveau II'],[3,'Niveau III'],[4,'Niveau IV'],[5,'Niveau V']],state.tier))+(combat&&state.tab!=='army'?planField():'')+field('level','Mon niveau',select('level',Object.entries(PLAYER_LEVELS),state.level))+'</div>'+
 '<div class="context-meta"><span>'+(auto?'Niveau estimé d’après le tour. ':'Niveau de recrutement renseigné. ')+(combat?'Joueur · '+PLAYER_LEVELS[state.level]:'')+'</span><button class="plain" data-tab="tiers">Disponibilités</button></div></div>'+
 (home?'':guideNav(l))
}
function roleCount(l,units){const r={};Object.entries(units).forEach(([id,n])=>{const u=getUnit(l,id);if(u)r[u.role]=(r[u.role]||0)+n});return r}
function roleBar(l,units){const c=roleCount(l,units);return '<div class="rolebar">'+Object.entries(c).map(([r,n])=>'<span class="role-'+r+' grow-'+n+'"></span>').join('')+'</div><div class="legend">'+Object.entries(c).map(([r,n])=>'<span><i class="role-'+r+'"></i>'+n+' '+ROLE[r].label+'</span>').join('')+'</div>'}
function grade(l,u,cls=''){return '<span class="grade '+gradeFor(l,u)+' '+cls+'" aria-label="Tier '+gradeFor(l,u)+'">'+gradeFor(l,u)+'</span>'}
function reason(l,u,enemy){let a=u.why;if(enemy.tags.length&&fit(u,enemy))a+=' Contre cet adversaire, ses qualités répondent à une menace probable.';if(l.id==='thorek'&&u.id==='q')a+=' Les synergies de Thorek renforcent encore leur intérêt.';return a}
function formation(l,units){
 const t=currentTactics(l,units),f=t.ranks.selected,p=deploymentPlan(l,t.army.units,state.enemy,f.id,t.ranks.terrain,state.strategyEnemyFocus);
 const tiles=cards=>Object.entries(cards.reduce((a,u)=>{a[u.role]=(a[u.role]||0)+1;return a},{})).map(([role,n])=>'<div class="map-tile '+(role==='command'?'command':'role-'+role)+'"><strong>'+n+'×</strong>'+esc(role==='command'?'Seigneur':ROLE[role].label)+'</div>').join('');
 const wing=(cards,name)=>cards.length?'<div class="mini-wing"><span>'+name+'</span>'+tiles(cards)+'</div>':'';
 const rows=p.rows.map(r=>'<div class="mini-band"><span>'+esc(r.label)+'</span><div class="map-row">'+tiles(r.cards)+(r.lanes.length?'<div class="map-tile gap" title="Couloirs de tir">⋮ '+r.lanes.length+'</div>':'')+'</div></div>').join('');
 const map='<div class="field-map mini-formation" aria-label="Schéma de bataille, ennemi en haut"><div class="enemy-line">ARMÉE ENNEMIE</div><div class="mini-layout">'+wing(p.left,'Aile gauche')+'<div class="mini-centre">'+rows+'</div>'+wing(p.right,'Aile droite')+'</div><div class="map-center">ARRIÈRE DE L’ARMÉE</div></div>';
 return (t.army.current?armyProfile(l,t.army.units,t.army.label):'')+'<div class="box" id="placement"><div class="box-head deploy-preview-head"><h2>Placement en bataille</h2><button class="secondary deploy-open" type="button" data-action="deployment-open" aria-haspopup="dialog">Agrandir</button></div><dialog class="deployment-dialog" id="deployment-dialog" aria-labelledby="deployment-title"></dialog>'+tacticControls(l,t)+'<p class="note spaced">'+esc(t.army.label)+' · '+p.cards.length+'/20 · '+esc(t.ranks.enemy.name)+'</p>'+map+'<p class="mapcaption">Schéma de principe. Agrandis-le pour voir chaque régiment et ses consignes.</p>'+tacticAdvice(f)+'<details class="strategy-lesson"><summary><strong>Comment l’utiliser ?</strong></summary><div class="strategy-lesson-body"><ol class="steps">'+f.formation.steps.map((a,i)=>'<li><span class="step-num">'+(i+1)+'</span>'+esc(a)+'</li>').join('')+'</ol><p class="note">'+esc(TERRAINS[t.ranks.terrain].tip)+'</p><p class="note">Contre cet adversaire : '+esc(t.ranks.enemy.tip)+'</p><p class="note">À éviter : '+esc(f.formation.risk)+'</p>'+strategyRefs(f.formation.sources)+'</div></details><div class="row-actions"><button class="plain" data-tab="strategy">Toutes les stratégies</button><button class="plain" data-action="edit-tactical-army">Renseigner mon armée</button></div></div>'
}
function future(l,current,recommendation){
 const nextTurn=state.turn<=20?35:state.turn<=55?70:Math.max(state.turn,90),nextTier=Math.min(5,Math.max(tier()+1,autoTier(nextTurn))),nextPhase=Math.min(2,recommendation.phase+1);
 const next=deskPlan(l,force(),state.desk.index,nextTurn,nextTier,nextPhase),diff=diffBuild(current,next.units);
 if(!diff.length)return '<p class="muted small-text">Ta composition actuelle est déjà proche du projet suivant. Vérifie le coût d’entretien et le contexte avant d’investir.</p>';
 return '<p class="small-text">Objectif indicatif : '+(nextPhase===recommendation.phase?'meilleure disponibilité':phaseName[nextPhase].toLowerCase())+', recrutement niveau '+nextTier+'.</p><div class="changes spaced">'+diff.slice(0,8).map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id).name)+'</span>').join('')+'</div><p class="note spaced">Remplace progressivement, seulement si l’unité débloquée améliore le rôle recherché sans ruiner ton économie. Recalcule après chaque guerre ou déblocage.</p>'
}
function drawEditor(l,r){
 const v=state.custom[l.id]||{},n=sum(v),av=[...available(l,tier(),blocked(),state.noDlc),...extraStaff(l)],okIds=new Set(av.map(u=>u.id)),a=[...getRace(l).units.map(u=>lordUnit(l,u)),...extraStaff(l)].filter(u=>okIds.has(u.id)||v[u.id]>0),diff=diffBuild(v,r.units);
 return '<div class="box spaced" id="army-editor"><div class="box-head"><h2>Ton armée actuelle</h2><span class="count">'+(n+1)+'/20</span></div><p class="small-text">Renseigne les unités déjà recrutées pour comparer les priorités.</p><div class="row-actions"><button class="secondary" data-action="load-rec">Partir de la recommandation</button><button class="plain" data-action="clear-army">Vider</button></div><div class="editor spaced">'+(a.length?a.map(u=>'<div class="editrow"><span class="unit-title">'+esc(u.name)+'<small>'+ROLE[u.role].label+packLabel(l,u)+(u.staff?' · accès à vérifier':'')+'</small>'+altBox(l,u)+'</span><button data-edit="'+u.id+'" data-delta="-1" '+(!(v[u.id]>0)?'disabled':'')+' aria-label="Retirer '+esc(u.name)+'">−</button><span class="num">'+(v[u.id]||0)+'</span><button data-edit="'+u.id+'" data-delta="1" '+((n>=19||!okIds.has(u.id)||(['kroak','isabella'].includes(u.id)&&v[u.id]))?'disabled':'')+' aria-label="Ajouter '+esc(u.name)+'">+</button></div>').join(''):'<p class="muted">Aucune unité disponible à ce niveau.</p>')+'</div><div class="section-title"><h2>Priorités de recrutement</h2></div>'+(diff.length?'<div class="changes">'+diff.map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id)?.name||x.id)+'</span>').join('')+'</div>':'<p class="small-text">Ta composition correspond au plan.</p>')+'<p class="note spaced">Sauvegardé sur ce navigateur.</p></div>'
}
function accessNote(l,r){
 if(l.id==='drycha'&&r.units.dry&&Object.keys(r.units).length===1)
  return '<p class="note">Au début, tes esprits de la forêt sont presque tous des Dryades malveillantes. Garde tes troupes de départ et ajoute des Lémures malveillants dès que tu peux les recruter.</p>';
 if(l.race==='slaanesh'&&Number(r.tier)===1)
  return '<p class="note">Le niveau I suppose plusieurs chaînes. Scented Pavilion donne accès aux lances et aux Rabatteurs de Slaanesh, Shrine of Decadence aux Démonettes et aux Furies. Écarte les unités indisponibles chez toi.</p>';
 return '';
}
function armyHeading(l,u){
 return l.id==='drycha'&&u.dry&&Object.keys(u).length===1?'Exemple limité aux Dryades':'Composition conseillée';
}
function planField(){
 const choices=Object.entries(OPPONENTS).filter(([id])=>!['balanced','other'].includes(id)).map(([id,f])=>[id,f.name]).sort((a,b)=>a[1].localeCompare(b[1],'fr'));
 const list=options([['balanced','Polyvalente · toutes factions']],state.enemy)+'<optgroup label="Contre une faction">'+options(choices,state.enemy)+'</optgroup>';
 return field('enemy','Plan d’armée','<select id="enemy" data-control="enemy">'+list+'</select>','enemy-field');
}
function threatField(){
 return field('strategyEnemyFocus','Menace observée',select('strategyEnemyFocus',Object.entries(ENEMY_FOCUS).map(([id,f])=>[id,f.name]),state.strategyEnemyFocus),'strategy-wide');
}
function drawArmy(l){
 const r=rec(),u=r.units,n=sum(u)+1,enemy=tacticalEnemy(state.enemy,state.strategyEnemyFocus),blockedWarning=r.unfilled.length?'Le roster sélectionné ne permet pas de compléter cette armée à ce niveau. Ajuste le niveau de recrutement ou les disponibilités ; le jeu peut proposer d’autres unités.':'';
 return '<div class="army-plan">'+planField()+threatField()+'</div><button class="jump-map secondary" data-action="jump-map">Voir le placement en bataille</button><details class="lesson rationale"><summary>Pourquoi cette armée ?</summary><p>'+esc(l.tip)+' '+esc(enemy.why)+(r.learning.length?' Le plan privilégie les régiments disponibles pour limiter les héros à recruter et les capacités à gérer.':'')+'</p></details>'+ (blockedWarning?'<div class="warning">'+blockedWarning+'</div>':'')+
 '<div class="dashboard"><div class="stack"><div class="box"><div class="box-head"><div><h2>'+armyHeading(l,u)+'</h2><p class="small-text">'+phaseName[r.phase]+' · Tour '+state.turn+'</p></div><span class="count">'+n+'/20</span></div>'+'<p class="note">Effectif total visé, seigneur compris. Garde tes vétérans si leur rôle est déjà couvert.</p>'+accessNote(l,r)+(l.armyTip?'<p class="note">'+esc(l.armyTip)+'</p>':'')+matchupAdvice(l,r,enemy)+synergyAdvice(l,u)+armyProfile(l,u,armyHeading(l,u))+(r.sub.length?'<p class="note spaced">'+r.sub.length+' type(s) remplacé(s) selon le niveau de recrutement et tes exclusions.</p>':'')+armyTierPanel(l,u)+'<div class="spaced">'+illustratedRoster(l,u)+'</div><p class="note spaced">Illustrations par rôle. Les coûts réels dépendent de ta campagne.</p><div class="row-actions"><button class="secondary" data-action="copy">Copier la composition</button><button class="plain" data-action="editor">'+(state.editor?'Masquer mon armée':'Comparer à mon armée')+'</button></div><p id="copy-status" class="note" role="status"></p></div>'+
 '<div class="box future"><div class="box-head"><h2>Prochaine évolution</h2></div>'+future(l,u,r)+'</div></div><div class="stack">'+formation(l,u)+'</div></div>'+(state.editor?drawEditor(l,r):'')+videoAdvice(l,'army')
}
// The letter is the catalogue grade. The suffix describes use in this guide only.
function armyTierRows(l,units){
 const pool=available(l,5,blocked(),state.noDlc).filter(u=>u.role!=='hero'&&u.role!=='caster');
 return rankedUnits(l,units,pool);
}
function rankedUnits(l,units,pool){
 return pool
  .map(u=>{
   const base=gradeFor(l,u);
   const usage=units[u.id]>0?1:l.builds.some(build=>build[u.id]>0)?0:-1;
   return {u,base,label:base+(usage>0?'+':usage<0?'−':''),rank:GR[base]*3+usage};
  }).sort((a,b)=>b.rank-a.rank||a.u.tier-b.u.tier||a.u.name.localeCompare(b.u.name,'fr'));
}
function armyTierPanel(l,units){
 const rows=armyTierRows(l,units),current=tier(),levels=['','I','II','III','IV','V'];
 const badge=r=>'<span class="grade '+r.base+'">'+r.label+'</span>';
 const picks=levels.map((level,i)=>{
  const best=rows.filter(r=>r.u.tier===i).slice(0,2);
  if(!best.length)return '';
  return '<div class="rank-line'+(i===current?' rank-now':'')+'"><strong>Niv. '+level+'</strong><div>'+
   best.map(r=>'<span class="rank-pick">'+badge(r)+'<span>'+esc(r.u.name)+'</span></span>').join('')+'</div></div>';
 }).join('');
 const groups=[...new Set(rows.map(r=>r.label))].map(label=>{
  const group=rows.filter(r=>r.label===label);
  return '<div class="rank-line">'+badge(group[0])+'<div>'+group.map(({u})=>'<span>'+esc(u.name)+' <small>· '+levels[u.tier]+'</small></span>').join('')+'</div></div>';
 }).join('');
 return '<details class="army-ranks spaced"><summary>À découvrir · Meilleures unités</summary>'+
 (rows.length?'<div class="rank-switch" role="group" aria-label="Classement des unités"><button type="button" data-ranking="picks" aria-pressed="true">Par niveau</button><button type="button" data-ranking="all" aria-pressed="false">Classement général</button></div>'+
 '<div data-ranks="picks"><p class="note">Jusqu’à deux nouveautés par niveau de recrutement. Niveau actuel · '+levels[current]+'.</p>'+picks+'</div>'+
 '<div data-ranks="all" hidden><p class="note">Tous niveaux · du meilleur tier au plus situationnel. À tier égal, les unités sont ex æquo.</p>'+groups+'</div>'+
 '<p class="note">La lettre évalue le rôle. <b>+</b> dans la composition conseillée, lettre seule dans une autre phase, <b>−</b> hors des compositions types.</p><button class="plain" data-tab="tiers">Comparer les unités →</button>':
 '<p class="note">Aucun régiment disponible avec tes exclusions.</p>')+'</details>';
}
function drawTiers(l){
 const r=getRace(l),t=tier(),ex=blocked(),avail=available(l,t,ex,state.noDlc).map(u=>u.id),rows=r.units.map(u=>lordUnit(l,u)).filter(u=>(u.id!=='free'||l.id==='aranessa')&&(!state.onlyAvailable||avail.includes(u.id))&&(state.role==='all'||u.role===state.role));
 const ranked=rankedUnits(l,rec().units,rows);
 const groups=[...new Set(ranked.map(row=>row.label))];
 return '<div class="section-title"><h2>Meilleures unités · '+esc(r.name)+'</h2></div><p class="muted">S exceptionnel · A très rentable · B bon · C situationnel.</p><p class="note"><b>+</b> Composition conseillée · Lettre seule dans une autre phase · <b>−</b> Hors des compositions types.</p>'+
 '<div class="box spaced"><div class="form-grid">'+field('role','Rôle',select('role',[['all','Tous les rôles'],...Object.entries(ROLE).map(([k,v])=>[k,v.label])],state.role))+'<div class="field"><span class="field-label">Mes disponibilités</span><label class="toggle"><input type="checkbox" data-control="onlyAvailable" '+(state.onlyAvailable?'checked':'')+'> Seulement les unités accessibles</label><label class="toggle"><input type="checkbox" data-control="noDlc" '+(state.noDlc?'checked':'')+'> Exclure les unités DLC signalées</label></div></div><p class="note spaced">Décoche une unité indisponible dans ta partie : elle sera exclue des recommandations. Les DLC indiqués ne sont pas exhaustifs.</p></div>'+
 '<div class="tiers spaced">'+(groups.map(label=>{
  const group=ranked.filter(row=>row.label===label);
  return '<div class="tier-row"><span class="tier-rank '+group[0].base+'">'+label+'</span><div class="tier-content">'+group.map(({u})=>{const ok=avail.includes(u.id);return '<div class="tier-asset '+(!ok?'disabled':'')+'"><div class="unit-title">'+esc(u.name)+' <small>'+esc(u.en)+' · '+ROLE[u.role].label+' · Niv. '+u.tier+packLabel(l,u)+'</small><p class="tier-why">'+esc(u.why)+'</p>'+altBox(l,u)+'</div><div><div class="'+(ok?'available':'locked')+'">'+(ok?'Accessible':'Non retenue')+'</div></div><input type="checkbox" data-unit="'+u.id+'" aria-label="Autoriser '+esc(u.name)+'" '+(!ex.includes(u.id)?'checked':'')+' title="Autoriser cette unité"></div>'}).join('')+'</div></div>'}).join('')||'<p class="empty">Aucune unité pour ces filtres.</p>')+'</div><p class="note spaced">Les notes sont des choix éditoriaux par faction et rôle, pas des statistiques de victoire. Consulte le roster détaillé pour les variantes et DLC : <a class="highlight" href="https://wh3.ninja/races/'+r.slug+'" target="_blank" rel="noopener noreferrer">WH3 Ninja</a>.</p>'
}
function charactersFor(l){const chars=getRace(l).characters;const extra=l.race==='empire'?[H('Sorcier Flamboyant','Sorcier — Feu','Dégâts de zone.','Sorts de zone et gestion des Vents.'),H('Capitaine de l’Empire','Héros de mêlée','Protège les tireurs.','Défense personnelle et soutien.')]:[];return [...chars,...extra,...(EXTRA_CHARACTERS[l.race]||[])].map(h=>replacedCharacter(l,h)).filter(h=>characterAllowed(l,h))}
function drawChars(l){return drawCharacterTiers(l,charactersFor(l))}
function drawSkills(l){
 const chars=charactersFor(l),c=chars[Number(state.skillChar)]||null,lv=state.skillLevel;
 const plan=skillPlanFor(l,c);
 const controls=field('skillChar','Personnage',select('skillChar',[['lord',l.name],...chars.map((h,i)=>[String(i),h.name])],state.skillChar))+
  field('skillLevel','Niveau actuel','<input id="skillLevel" data-control="skillLevel" type="number" min="1" max="50" value="'+lv+'" inputmode="numeric">');
 const fallback=plan?'':focusCard('Conseil général · arbre à vérifier',c?c.skill:l.skills[lv<=12?0:lv<=28?1:2],
  c&&spellOptions(l,c).length?'Choisis un effet qui manque à ton armée pour éviter de doubler un sort déjà disponible.':'Privilégie un bonus que ce personnage utilisera souvent dans son rôle actuel.');
 const magic=magicChoices(l).some(m=>m.id===state.skillChar);
 const more=skillChoice(l,c)+(c?'':synergyAdvice(l,null,lv)+videoAdvice(l,'skills'))+
  '<p class="note">Les points sont des cibles par tranche de niveaux. Déduis ceux déjà investis et vérifie les prérequis.</p><a class="highlight" href="https://totalwarhammerplanner.com/" target="_blank" rel="noopener noreferrer">Consulter le planificateur</a>';
 return '<section class="box decision"><h2>Compétences à privilégier</h2><div class="form-grid">'+controls+'</div>'+
  fallback+drawPreciseSkills(l,c,lv)+foldGuide('Adapter le choix à mon armée',more)+
  (magic?'<button class="plain" data-tab="magic">Voir les '+(l.race==='dwarfs'?'runes':'sorts')+' de ce personnage →</button>':'')+'</section>';
}
function drawProvince(l){
 const r=getRace(l),units=rec().units,t=tier();
 const recruits=Object.keys(units).filter(id=>getUnit(l,id).tier===t).map(id=>getUnit(l,id).name);
 const extra=synergyAdvice(l,units)+(['dechala','glottkin','ostankya','changeling'].includes(l.id)?officialNotes(l):'')+
  recruitmentList(l)+videoAdvice(l,'province')+'<h3>Technologies à privilégier</h3><ol class="steps">'+r.tech.map(name=>'<li>'+esc(name)+'</li>').join('')+'</ol>'+
  (recruits.length?'<p>Recrutement de niveau '+ROMAN[t]+' · '+esc(recruits.join(' · '))+'</p>':'');
 return '<section class="box decision">'+drawProvinceProgression(l)+foldGuide('Recrutement et technologies',extra)+'</section>';
}
function drawGuide(){return drawGuide2(lord())}
function drawSources(){
 const coverage=videoCoverage();
 const raceCounts=Object.entries(DB).map(([id,r])=>{const ls=LORDS.filter(l=>l.race===id),es=ls.map(evidence);return '<div class="race-source"><strong>'+esc(r.name)+'</strong><span>'+ls.length+' seigneur(s) · '+Math.min(...es.map(e=>e.rows.length))+'–'+Math.max(...es.map(e=>e.rows.length))+' références / campagne</span><a href="https://wh3.ninja/races/'+esc(r.slug)+'" target="_blank" rel="noopener noreferrer">Roster</a></div>'}).join('');
 return '<div class="intro"><h1>Sources et méthode</h1><p>Forge & Front · guide communautaire indépendant · v2.7 · référence 9.0.6 · arbres et bâtiments 9.0.4 · '+SCORE_DATE+'</p></div><div class="box sources"><h2>Technologies, effets et mécaniques de faction</h2><p class="muted spaced">Bonus et malus de départ, effets, coûts, prérequis et paliers : fichiers du jeu 9.0.6, extraits par le projet Shazbot/WH3-Dump. Règles : aide intégrée du jeu. Le choix, l’ordre et les conseils sont ceux du guide. Les noms français sont indicatifs : le nom anglais reste affiché dessous.</p></div><div class="box sources"><h2>Unités, sorts et adversaires</h2><p class="muted spaced">Liste des unités de chaque seigneur, chiffres, bâtiments, DLC, liste et coût des sorts : mêmes fichiers du jeu 9.0.6. Le profil d’un adversaire compte toutes les unités de sa faction, pas l’armée que tu as en face. Les notes S à D, les armées et les échanges proposés sont des choix du guide : ils s’appuient sur ces chiffres et n’ont pas été testés en jeu.</p></div><div class="box sources"><h2>Fiabilité des sources, sur 100</h2><p class="muted spaced">Affichée sur la carte de chaque seigneur. Plus elle est haute, plus ce que dit le guide se vérifie dans une source sûre et récente. Elle ne note pas la force du seigneur et ne promet pas la victoire.</p><div class="score-legend"><span class="key-score low">0–59 · limitées</span><span class="key-score medium">60–69 · correctes</span><span class="key-score high">70–100 · solides</span></div><h3 class="spaced">Ce qui rapporte des points</h3><ul><li>20 pts : unités et recrutement, d’après les fichiers du jeu 9.0.6</li><li>25 pts : faction, bonus, sorts et technologies, d’après les mêmes fichiers</li><li>15 pts : compétences et bâtiments. 11 au plus aujourd’hui : la base consultée est en 9.0.4</li><li>12 pts : textes officiels de Creative Assembly sur ce seigneur</li><li>10 pts : vidéos de joueurs dont les passages ont été relus. Moins si la version du jeu est incertaine ou si la vidéo parle seulement de la race</li><li>8 pts : guides écrits</li><li>10 pts : conseils testés en partie. Personne ne les a : le guide n’a pas été joué</li></ul><p class="note spaced">Les faits viennent des mêmes fichiers pour tout le monde : les écarts entre seigneurs viennent surtout des textes officiels, des vidéos et des unités sans bâtiment connu. Le détail est en bas de chaque guide.</p><h3 class="spaced">Indice de plaisir (sur 5)</h3><p class="muted">Originalité 25 %, diversité d’armées 25 %, variété des adversaires 20 %, progression 20 %, faible répétitivité 10 %. Notes arrondies au demi-point : mesure éditoriale du potentiel d’amusement, indépendante de la difficulté. Des avis communautaires et de créateurs servent de repères lorsqu’ils sont directement pertinents ; ils ne constituent pas une enquête représentative. Ouvre « Pourquoi cette note ? » pour la ventilation et les références.</p><h3 class="spaced">Couverture</h3><p class="muted">'+LORDS.length+' seigneurs · '+Object.keys(DB).length+' races. Chaque seigneur dispose de priorités de compétences et de trois compositions éditoriales. Les modèles de race restent utilisés pour les autres rubriques. Les tier lists, difficultés et plaisir restent des appréciations. Niveaux de recrutement et noms français indicatifs ; le jeu et les DLC font foi.</p><p class="note spaced">Chaque fiche contient la liste cliquable et le nombre exact des références utilisées.</p><h3 class="spaced">Couverture vidéo</h3><p class="muted">'+coverage.direct+' / '+LORDS.length+' seigneurs bénéficient d’extraits transcrits ciblés ; '+coverage.shared+' autres profitent de guides de race. '+coverage.videos+' vidéos analysées. '+coverage.remaining+' seigneurs restent à documenter individuellement, dont '+coverage.candidates+' avec des vidéos repérées mais non analysées. Dernier lot : '+VIDEO_RESEARCH_DATE+'.</p><p class="note">Les avis vidéo enrichissent les guides ; seuls les passages effectivement consultés et résumés sont pris en compte. Les notes ne reproduisent pas les transcriptions intégrales.</p><h3 class="spaced">Sources communes (hors score)</h3><ul><li><a href="'+PATCH+'" target="_blank" rel="noopener noreferrer">Creative Assembly : patch 9.0.6</a></li><li><a href="'+PLANNER+'" target="_blank" rel="noopener noreferrer">Total Warhammer Planner</a></li><li><a href="https://twwstats.com/" target="_blank" rel="noopener noreferrer">TWW Stats</a></li></ul><h3 class="spaced">Par race</h3><div class="race-sources">'+raceCounts+'</div></div>';
}
function paint(){document.querySelectorAll('.navbtn,.iconbtn').forEach(b=>{b.classList.toggle('active',b.dataset.view===state.view);b.setAttribute('aria-current',b.dataset.view===state.view?'page':'false')});$('#app').innerHTML=state.view==='choose'?drawChooser():state.view==='sources'?drawSources():state.view==='saves'?drawSaves():state.view==='strategy'?drawAcademy():frenchView(drawGuide())}
function change(el){const key=el.dataset.control;if(key){
 if(deskChange(el,key))return;
 if(key==='magicUser'&&magicChoices(lord()).some(x=>x.id===el.value)){pickMember(el.value)}
 else if(['onlyAvailable','noDlc'].includes(key))state[key]=el.checked;
 else if(key==='turn')state.turn=Math.round(clamp(el.value,1,999));
 else if(key==='skillLevel')state.skillLevel=Math.round(clamp(el.value,1,50));
 else if(key==='provinceRole'&&PROVINCE_ROLES.some(([id])=>id===el.value)){state.provinceRole=el.value;state.provinceRank=cleanProvinceRank(state.provinceRank,state.provinceRole)}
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
 if(b.dataset.desk){deskAction(b);return}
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
 render();scrollTop();
}
function resetLord(id){
 Object.assign(state,sanitizeSaved(JSON.stringify({lordId:id,level:state.level,noDlc:state.noDlc,excluded:state.excluded,custom:activeSave?{}:state.custom,turn:1})),{skillChar:'lord',spellLore:'',editor:false,role:'all',onlyAvailable:false});
 saveNotice='';showCampaignContext=false;
}
let lastScreen='';
function render(){
 const path=route(),same=path===lastScreen;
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
