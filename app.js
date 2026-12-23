"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const LINK_HOSTS=new Set(['guideannex.com','warhammerguild.com','wh3.ninja','support.sega.com','community.creative-assembly.com','twdatabase.com','www.honga.net','honga.net','totalwarhammerplanner.com','twwstats.com','www.reddit.com','www.youtube.com','glasp.co']);
function safeHref(raw){try{const u=new URL(String(raw));if(u.protocol!=='https:'||u.username||u.password||u.port||!LINK_HOSTS.has(u.hostname))return '#';return esc(u.href)}catch{return '#'}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number(v)||a));
const difficulty=['','Accessible','Intermédiaire','Exigeante'];
const TAB=[['army','Armée'],['tiers','Tier list'],['chars','Personnages'],['skills','Compétences'],['province','Province'],['battle','Bataille']];
const STORAGE='forge-front-guide-v2';
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const own=(o,k)=>isRecord(o)&&Object.hasOwn(o,k)?o[k]:undefined;
const int=(v,a,b,f)=>Number.isInteger(v)&&v>=a&&v<=b?v:f;
function sanitizeSaved(raw){
 const clean={excluded:Object.create(null),custom:Object.create(null),checks:Object.create(null),cityPlans:[]};
 let v;try{if(typeof raw!=='string'||raw.length>200000)return clean;v=JSON.parse(raw)}catch{return clean}
 if(!isRecord(v))return clean;
 clean.lordId=LORDS.some(l=>l.id===own(v,'lordId'))?v.lordId:'gelt';
 clean.level=['beginner','intermediate','advanced'].includes(own(v,'level'))?v.level:'beginner';
 clean.turn=int(own(v,'turn'),1,999,18);clean.skillLevel=int(own(v,'skillLevel'),1,50,1);
 clean.tier=['auto','1','2','3','4','5',1,2,3,4,5].includes(own(v,'tier'))?String(v.tier):'auto';
 clean.enemy=typeof own(v,'enemy')==='string'&&Object.hasOwn(OPPONENTS,v.enemy)?v.enemy:'balanced';
 clean.noDlc=own(v,'noDlc')===true;clean.cityPlans=cleanCities(own(v,'cityPlans'));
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
 return clean;
}
let saved=sanitizeSaved(null);try{saved=sanitizeSaved(localStorage.getItem(STORAGE))}catch{}
const state={view:'choose',lordId:saved.lordId||'gelt',level:saved.level||'beginner',diff:'all',sort:'recommended',race:'all',search:'',visible:18,turn:saved.turn||18,tier:saved.tier||'auto',enemy:saved.enemy||'balanced',tab:'army',noDlc:saved.noDlc===true,excluded:saved.excluded,custom:saved.custom,checks:saved.checks,onlyAvailable:false,role:'all',editor:false,skillChar:'lord',skillLevel:saved.skillLevel||1,cityPlans:saved.cityPlans||[],cityIndex:-1};
function persist(){try{const {lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans}=state;localStorage.setItem(STORAGE,JSON.stringify({lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans}))}catch{};autosaveCampaign()}
function lord(){return LORDS.find(l=>l.id===state.lordId)||LORDS[0]}
function tier(){return state.tier==='auto'?autoTier(state.turn):clamp(state.tier,1,5)}
function blocked(){return state.excluded[lord().race]||[]}
function rec(){return recommend(lord(),state.turn,tier(),state.enemy,blocked(),state.noDlc,null,state.level)}
function options(list,value){return list.map(([v,label])=>'<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(label)+'</option>').join('')}
function badge(l){return '<span class="tag '+(['','easy','medium','hard'][l.difficulty])+'">'+difficulty[l.difficulty]+'</span><span class="fun" title="Indice de plaisir éditorial pondéré sur cinq critères">✦ '+funNumber(l.fun)+'/5 plaisir</span>'}
function field(name,label,html,extra=''){return '<div class="field '+extra+'"><label for="'+name+'">'+label+'</label>'+html+'</div>'}
function select(name,list,value){return '<select id="'+name+'" data-control="'+name+'">'+options(list,value)+'</select>'}
function scrollTop(){window.scrollTo({top:0,behavior:'instant'})}
function go(view,top=true){state.view=view;render();if(top)scrollTop()}
function chooseLord(id){if(!LORDS.some(l=>l.id===id))return;if(activeSave!==null){const fresh=sanitizeSaved(JSON.stringify({lordId:id,level:state.level,turn:1}));Object.assign(state,fresh)}activeSave=null;state.cityIndex=-1;state.lordId=id;state.view='guide';state.tab='army';state.enemy='balanced';state.skillChar='lord';state.editor=false;persist();render();scrollTop()}
function setTab(tab){if(!TAB.some(t=>t[0]===tab))return;state.tab=tab;render()}
function drawChooser(){
 const target={beginner:1,intermediate:2,advanced:3}[state.level]||1;
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr');
 const q=norm(state.search.trim());
 let list=LORDS.filter(l=>(!q||norm(l.name+' '+l.faction+' '+getRace(l).name).includes(q))&&(state.diff==='all'||l.difficulty===Number(state.diff))&&(state.race==='all'||l.race===state.race));
 const score=l=>Math.abs(l.difficulty-target)*10-l.fun;
 list.sort((a,b)=>state.sort==='reliable'?evidence(b).score-evidence(a).score||score(a)-score(b):state.sort==='fun'?b.fun-a.fun||a.difficulty-b.difficulty:state.sort==='easy'?a.difficulty-b.difficulty||b.fun-a.fun:score(a)-score(b));
 return '<section class="intro"><p class="kicker">EMPIRES IMMORTELS</p><h1>Choisis ta prochaine campagne.</h1><p>Trouve un seigneur adapté à ton niveau et au style de bataille que tu veux apprendre.</p></section>'+
 '<div class="box filter-panel">'+field('level','Ton niveau',select('level',[['beginner','Débutant'],['intermediate','Intermédiaire'],['advanced','Avancé']],state.level))+field('diff','Difficulté de campagne',select('diff',[['all','Toutes'],['1','Accessible'],['2','Intermédiaire'],['3','Exigeante']],state.diff))+field('sort','Trier par',select('sort',[['recommended','Adapté à mon niveau'],['fun','Amusement'],['easy','Facilité'],['reliable','Documentation']],state.sort))+
 field('race','Race',select('race',[['all','Toutes les races'],...Object.entries(DB).map(([id,r])=>[id,r.name])],state.race),'wide')+field('search','Rechercher un seigneur','<input id="search" data-control="search" type="search" maxlength="100" placeholder="Nom, race, faction…" value="'+esc(state.search)+'">','wide')+'</div>'+
 '<div class="section-title"><h2>Seigneurs recommandés</h2><small>'+list.length+' / '+LORDS.length+' seigneurs'+'</small></div><div class="grid">'+
 (list.length?list.slice(0,state.visible).map(l=>'<button class="lord-card" data-lord="'+l.id+'"><div class="lord-title"><span class="race-icon" aria-hidden="true">'+getRace(l).icon+'</span><div><strong>'+esc(l.name)+'</strong><small>'+esc(getRace(l).name)+' · '+esc(getRace(l).style)+'</small></div></div><p class="lord-copy">'+esc(l.desc)+'</p><div class="metrics">'+badge(l)+'</div>'+evidenceBadge(l)+'</button>').join(''):'<p class="empty">Aucun seigneur pour ces filtres.</p>')+
 '</div>'+(list.length>state.visible?'<div class="more-row"><button class="secondary" data-action="more">Afficher plus ('+(list.length-state.visible)+' restants)</button></div>':'')+'<p class="note spaced">Indice documentaire : <span class="key-score high">70–100 élevé</span> · <span class="key-score medium">45–69 moyen</span> · <span class="key-score low">0–44 faible</span>. Il ne mesure pas une probabilité de victoire. <button class="plain" data-view="sources">Méthode</button></p><p class="note spaced">Plaisir : pondération de cinq critères, distincte de la difficulté. Les notes sont des appréciations éditoriales, pas un sondage.</p>';
}
function context(l){const t=tier(),auto=state.tier==='auto';
 return '<button class="back" data-view="choose">← Tous les seigneurs</button><div class="guide-top"><span class="race-icon" aria-hidden="true">'+getRace(l).icon+'</span><div><h1>'+esc(l.name)+'</h1><p class="sub">'+esc(getRace(l).name)+' · '+esc(l.faction)+'</p><div class="metrics">'+badge(l)+'</div></div></div>'+evidenceDetail(l)+funDetail(l)+(l.limit?'<p class="warning">'+esc(l.limit)+'</p>':'')+
 '<div class="guide-context">'+field('turn','Tour actuel','<input id="turn" data-control="turn" type="number" min="1" max="999" inputmode="numeric" value="'+state.turn+'">')+field('tier','Recrutement accessible',select('tier',[['auto','Auto (niv. '+autoTier(state.turn)+')'],[1,'Niveau I'],[2,'Niveau II'],[3,'Niveau III'],[4,'Niveau IV'],[5,'Niveau V']],state.tier))+field('enemy','Adversaire principal',select('enemy',Object.entries(OPPONENTS).map(([k,v])=>[k,v.name]),state.enemy),'enemy-field')+'</div>'+
 '<div class="context-meta"><span>'+(auto?'Niveau estimé d’après le tour. ':'Niveau de recrutement renseigné. ')+'Joueur : '+({beginner:'débutant',intermediate:'intermédiaire',advanced:'avancé'}[state.level])+' · '+(l.template?'Adversaires : ':'Voisins typiques : ')+esc(l.neighbors)+'</span><button class="plain" data-tab="tiers">Disponibilités</button></div>'+
 '<nav class="tabs" aria-label="Sections du guide">'+TAB.map(([key,label])=>'<button class="tab '+(state.tab===key?'active':'')+'" data-tab="'+key+'" aria-current="'+(state.tab===key?'page':'false')+'">'+label+'</button>').join('')+'</nav>'
}
function roleCount(l,units){const r={};Object.entries(units).forEach(([id,n])=>{const u=getUnit(l,id);if(u)r[u.role]=(r[u.role]||0)+n});return r}
function roleBar(l,units){const c=roleCount(l,units);return '<div class="rolebar">'+Object.entries(c).map(([r,n])=>'<span class="role-'+r+' grow-'+n+'"></span>').join('')+'</div><div class="legend">'+Object.entries(c).map(([r,n])=>'<span><i class="role-'+r+'"></i>'+n+' '+ROLE[r].label+'</span>').join('')+'</div>'}
function grade(l,u,cls=''){return '<span class="grade '+gradeFor(l,u)+' '+cls+'" aria-label="Tier '+gradeFor(l,u)+'">'+gradeFor(l,u)+'</span>'}
function reason(l,u,enemy){let a=u.why;if(enemy.tags.length&&fit(u,enemy))a+=' Contre cet adversaire, ses qualités répondent à une menace probable.';if(l.id==='thorek'&&u.id==='q')a+=' Les synergies de Thorek renforcent encore leur intérêt.';return a}
function unitList(l,units){
 const order=['front','shock','archer','gun','artillery','mobile','monster','hero','caster'],enemy=OPPONENTS[state.enemy];
 const rows=Object.entries(units).sort((a,b)=>order.indexOf(getUnit(l,a[0]).role)-order.indexOf(getUnit(l,b[0]).role));
 return '<div class="unit-list"><div class="unititem hero"><div class="lord-unit"><span class="qty">1</span><span class="unit-title">'+esc(l.name)+'<small>Seigneur légendaire</small></span></div></div>'+rows.map(([id,n])=>{const u=getUnit(l,id);return '<details class="unititem"><summary><span class="qty">'+n+'</span><span class="unit-title">'+esc(u.name)+'<small>'+ROLE[u.role].label+' · Niv. '+u.tier+(u.dlc?' · DLC':'')+'</small></span>'+grade(l,u)+'</summary><p class="why">'+esc(reason(l,u,enemy))+'</p></details>'}).join('')+'</div>'
}
function formation(l,units){
 const r=roleCount(l,units),groups={};for(const [id,n] of Object.entries(units)){const u=getUnit(l,id);if(!u)continue;(groups[u.role]??=[]).push({name:u.name,n,id})}
 const short={front:'Ligne',shock:'Choc',archer:'Archers',gun:'Tir direct',artillery:'Artillerie',mobile:'Cavalerie / flanc',monster:'Monstres',hero:'Héros',caster:'Sorcier'};
 function tile(role,n,label){return '<div class="map-tile role-'+role+'"><strong>'+n+'×</strong>'+esc(label||short[role])+'</div>'}
 const tiles=role=>(groups[role]||[]).map(u=>tile(role,u.n,u.name)).join('');
 function aggregate(role,n,label){return n>0?tile(role,n,label):''}
 function row(inner,cls=''){return inner?'<div class="map-row '+cls+'">'+inner+'</div>':''}
 const fronts=r.front||0,shock=r.shock||0,mob=r.mobile||0,monsters=r.monster||0,guns=r.gun||0;
 const gap='<div class="map-tile gap" title="Couloir de tir">⋮</div>';
 let front=guns&&fronts>=3?aggregate('front',Math.ceil(fronts/3),'Ligne gauche')+gap+aggregate('front',Math.floor(fronts/3),'Ligne centre')+gap+aggregate('front',fronts-Math.ceil(fronts/3)-Math.floor(fronts/3),'Ligne droite'):tiles('front');
 const left=Math.ceil(mob/2),right=mob-left;const hero='<div class="map-tile command"><strong>1×</strong>Seigneur</div>';
 const kind=getRace(l).formation;const advice=kind==='gun'?['Place la ligne en groupes espacés : les trous évitent de bloquer les arquebusiers.','Fais viser aux tireurs une menace que l’infanterie n’a pas encore masquée.','L’artillerie reste à l’arrière ; dispose les unités mobiles ou héros aux flancs.']:kind==='archer'?['Place la ligne devant les archers ; ces derniers peuvent tirer en cloche.','Garde les unités rapides aux ailes pour intercepter la cavalerie.','Avance ou recule en groupe et garde les tirs directs dans des couloirs.']:kind==='flank'?['Fais avancer la ligne principale d’abord ; elle fixe l’adversaire.','Simultanément, contourne les deux ailes avec tes unités rapides.','Charge les flancs ou l’arrière, puis repositionne les unités de choc.']:['Fais tenir la ligne centrale et garde les unités rapides en réserve.','Envoie les unités de choc ou les monstres contre la cible déjà fixée.','Protège les héros de soutien et lance les sorts sur les groupes ennemis.'];
 const supportLord=['gelt','ikit','miao'].includes(l.id);const map='<div class="field-map" aria-label="Schéma de bataille, ennemi en haut"><div class="enemy-line">ARMÉE ENNEMIE</div>'+(mob?'<div class="map-movement"><span>↖ Contourner</span><span>Contourner ↗</span></div>':'')+row((left?aggregate('mobile',left,'Aile gauche'):'')+(supportLord?'':hero)+(right?aggregate('mobile',right,'Aile droite'):''),'flanks')+row(front)+row(aggregate('shock',shock,'Choc / réserve')+aggregate('monster',monsters,'Monstres'))+row(tiles('gun')+tiles('archer'))+row((supportLord?hero:'')+tiles('hero')+tiles('caster'))+row(tiles('artillery'))+'<div class="map-center">ARRIÈRE DE L’ARMÉE</div></div>';
 return '<div class="box"><div class="box-head"><h2>Placement en bataille</h2></div>'+map+'<p class="mapcaption">Schéma de principe, vu du dessus. Adapte les distances au terrain et à la portée.</p><ol class="steps">'+advice.map((a,i)=>'<li><span class="step-num">'+(i+1)+'</span>'+esc(a)+'</li>').join('')+'</ol><div class="lesson spaced"><strong>Contre cet adversaire</strong><p>'+esc(OPPONENTS[state.enemy].tip)+'</p></div></div>'
}
function future(l,current,recommendation){
 const nextTurn=state.turn<=20?35:state.turn<=55?70:Math.max(state.turn,90),nextTier=Math.min(5,Math.max(tier()+1,autoTier(nextTurn))),nextPhase=Math.min(2,recommendation.phase+1);
 const next=recommend(l,nextTurn,nextTier,state.enemy,blocked(),state.noDlc,nextPhase,state.level),diff=diffBuild(current,next.units);
 if(!diff.length)return '<p class="muted small-text">Ta composition actuelle est déjà proche du projet suivant. Vérifie le coût d’entretien et le contexte avant d’investir.</p>';
 return '<p class="small-text">Objectif indicatif : '+(nextPhase===recommendation.phase?'meilleure disponibilité':phaseName[nextPhase].toLowerCase())+', recrutement niveau '+nextTier+'.</p><div class="changes spaced">'+diff.slice(0,8).map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id).name)+'</span>').join('')+'</div><p class="note spaced">Remplace progressivement, seulement si l’unité débloquée améliore le rôle recherché sans ruiner ton économie. Recalcule après chaque guerre ou déblocage.</p>'
}
function drawEditor(l,r){
 const v=state.custom[l.id]||{},n=sum(v),av=available(l,tier(),blocked(),state.noDlc),okIds=new Set(av.map(u=>u.id)),a=getRace(l).units.filter(u=>okIds.has(u.id)||v[u.id]>0),diff=diffBuild(v,r.units);
 return '<div class="box spaced"><div class="box-head"><h2>Ton armée actuelle</h2><span class="count">'+(n+1)+'/20</span></div><p class="small-text">Renseigne les unités déjà recrutées pour comparer les priorités.</p><div class="row-actions"><button class="secondary" data-action="load-rec">Partir de la recommandation</button><button class="plain" data-action="clear-army">Vider</button></div><div class="editor spaced">'+(a.length?a.map(u=>'<div class="editrow"><span class="unit-title">'+esc(u.name)+'<small>'+ROLE[u.role].label+'</small></span><button data-edit="'+u.id+'" data-delta="-1" '+(!(v[u.id]>0)?'disabled':'')+' aria-label="Retirer '+esc(u.name)+'">−</button><span class="num">'+(v[u.id]||0)+'</span><button data-edit="'+u.id+'" data-delta="1" '+((n>=19||!okIds.has(u.id)||(['kroak','isabella'].includes(u.id)&&v[u.id]))?'disabled':'')+' aria-label="Ajouter '+esc(u.name)+'">+</button></div>').join(''):'<p class="muted">Aucune unité disponible à ce niveau.</p>')+'</div><div class="section-title"><h2>Priorités de recrutement</h2></div>'+(diff.length?'<div class="changes">'+diff.map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id)?.name||x.id)+'</span>').join('')+'</div>':'<p class="small-text">Ta composition correspond au plan.</p>')+'<p class="note spaced">Sauvegardé sur ce navigateur.</p></div>'
}
function drawArmy(l){
 const r=rec(),u=r.units,n=sum(u)+1,enemy=OPPONENTS[state.enemy],adjust=r.adjustments,blockedWarning=r.unfilled.length?'Le roster sélectionné ne permet pas de compléter cette armée à ce niveau. Ajuste le niveau de recrutement ou les disponibilités ; le jeu peut proposer d’autres unités.':'';
 return '<div class="lesson"><strong>Pourquoi cette armée ?</strong><p>'+esc(l.tip)+' '+esc(enemy.why)+(r.learning.length?' Pour ton niveau, un sorcier de soutien suffit ici : moins de magie à gérer, davantage de troupes faciles à utiliser.':'')+'</p></div>'+ (blockedWarning?'<div class="warning">'+blockedWarning+'</div>':'')+
 '<div class="dashboard"><div class="stack"><div class="box"><div class="box-head"><div><h2>Composition conseillée</h2><p class="small-text">'+phaseName[r.phase]+' · Tour '+state.turn+'</p></div><span class="count">'+n+'/20</span></div>'+roleBar(l,u)+(adjust.length?'<p class="note spaced">Adaptation : '+adjust.map(x=>esc(getUnit(l,x.from).name)+' remplacé par '+esc(getUnit(l,x.to).name)).join(' ; ')+'.</p>':'')+(r.sub.length?'<p class="note spaced">'+r.sub.length+' type(s) remplacé(s) selon le niveau de recrutement et tes exclusions.</p>':'')+'<div class="spaced">'+unitList(l,u)+'</div><p class="note spaced">Déplie une unité pour comprendre son rôle. La recommandation est indicative, non un calcul des coûts réels.</p><div class="row-actions"><button class="secondary" data-action="copy">Copier la composition</button><button class="plain" data-action="editor">'+(state.editor?'Masquer mon armée':'Comparer à mon armée')+'</button></div><p id="copy-status" class="note" role="status"></p></div>'+
 '<div class="box future"><div class="box-head"><h2>Prochaine évolution</h2></div>'+future(l,u,r)+'</div></div><div class="stack">'+formation(l,u)+'</div></div>'+(state.editor?drawEditor(l,r):'')+videoAdvice(l,'army')
}
function drawTiers(l){
 const r=getRace(l),t=tier(),ex=blocked(),avail=available(l,t,ex,state.noDlc).map(u=>u.id),rows=r.units.filter(u=>(!state.onlyAvailable||avail.includes(u.id))&&(state.role==='all'||u.role===state.role));
 return '<div class="section-title"><h2>Meilleures unités de '+esc(r.name)+'</h2></div><p class="muted">Tier S = exceptionnel pour son rôle ; A = très rentable ; B = bon ; C = situationnel. Niveau I–V = recrutement, distinct de la note.</p>'+
 '<div class="box spaced"><div class="form-grid">'+field('role','Rôle',select('role',[['all','Tous les rôles'],...Object.entries(ROLE).map(([k,v])=>[k,v.label])],state.role))+'<div class="field"><span class="field-label">Mes disponibilités</span><label class="toggle"><input type="checkbox" data-control="onlyAvailable" '+(state.onlyAvailable?'checked':'')+'> Seulement les unités accessibles</label><label class="toggle"><input type="checkbox" data-control="noDlc" '+(state.noDlc?'checked':'')+'> Exclure les unités DLC signalées</label></div></div><p class="note spaced">Décoche une unité indisponible dans ta partie : elle sera exclue des recommandations. Les DLC indiqués ne sont pas exhaustifs.</p></div>'+
 '<div class="tiers spaced">'+(['S','A','B','C','D'].map(g=>{const units=rows.filter(u=>gradeFor(l,u)===g);return units.length?'<div class="tier-row"><span class="tier-rank '+g+'">'+g+'</span><div class="tier-content">'+units.map(u=>{const ok=avail.includes(u.id);return '<div class="tier-asset '+(!ok?'disabled':'')+'"><div class="unit-title">'+esc(u.name)+' <small>'+esc(u.en)+' · '+ROLE[u.role].label+' · Niv. '+u.tier+(u.dlc?' · DLC':'')+'</small><p class="tier-why">'+esc(u.why)+'</p></div><div><div class="'+(ok?'available':'locked')+'">'+(ok?'Accessible':'Non retenue')+'</div></div><input type="checkbox" data-unit="'+u.id+'" aria-label="Autoriser '+esc(u.name)+'" '+(!ex.includes(u.id)?'checked':'')+' title="Autoriser cette unité"></div>'}).join('')+'</div></div>':''}).join('')||'<p class="empty">Aucune unité pour ces filtres.</p>')+'</div><p class="note spaced">Les notes sont des choix éditoriaux par faction et rôle, pas des statistiques de victoire. Consulte le roster détaillé pour les variantes et DLC : <a class="highlight" href="https://wh3.ninja/races/'+r.slug+'" target="_blank" rel="noopener noreferrer">WH3 Ninja</a>.</p>'
}
function charactersFor(l){const chars=getRace(l).characters;const extra=l.race==='empire'?[H('Sorcier flamboyant','Sorcier — Feu','Dégâts de zone.','Sorts de zone et gestion des Vents.'),H('Capitaine impérial','Héros de mêlée','Protège les tireurs.','Défense personnelle et soutien.')]:[];return [...chars,...extra].filter(h=>(l.id!=='valkia'||!h.role.includes('Sorcier'))&&(l.id==='gorrok'||!h.name.includes('Kroak'))&&(l.id==='vlad'||!h.name.includes('Isabella')))}
function drawChars(l){
 const chars=charactersFor(l);
 return '<div class="section-title"><h2>Qui recruter ?</h2></div><p class="muted">Choisis les personnages en fonction des besoins de ton armée. Une armée de tir profite plus d’un soutien que d’une collection de héros sans synergie.</p><div class="cards2 spaced">'+
 '<div class="info-card"><p class="label">SEIGNEUR DE CAMPAGNE</p><h3>'+esc(l.name)+'</h3><p>'+esc(l.desc)+'</p><p><strong>Synergie :</strong> '+esc(l.tip)+'</p><button class="secondary" data-char="lord">Compétences de '+esc(l.name)+'</button></div>'+
 chars.map((h,i)=>'<div class="info-card"><p class="label">'+esc(h.role.toUpperCase())+'</p><h3>'+esc(h.name)+'</h3><p>'+esc(h.why)+'</p><p class="note">Priorité : '+esc(h.skill)+'</p><button class="secondary" data-char="'+i+'">Voir les compétences</button></div>').join('')+'</div>'
}
function drawSkills(l){
 const chars=charactersFor(l),idx=state.skillChar==='lord'?-1:Number(state.skillChar),c=chars[idx],isLord=idx<0||!c,lv=state.skillLevel;
 const parts=isLord?l.skills:[c.skill,'Soutien au rôle principal : complète les compétences qui améliorent le groupe qu’il accompagne.','Résistance et compétences uniques accessibles ; complète ce qui manque réellement à l’armée.'];
 const stage=lv<=12?0:lv<=28?1:2;
 const reference=isLord?SKILLREFS[l.id]:null;const detailed=skillPlanFor(l,isLord?null:c);
 return '<div class="section-title"><h2>Compétences à privilégier</h2></div><div class="box"><div class="form-grid">'+field('skillChar','Personnage',select('skillChar',[['lord',l.name],...chars.map((h,i)=>[String(i),h.name])],state.skillChar))+field('skillLevel','Niveau actuel','<input id="skillLevel" data-control="skillLevel" type="number" min="1" max="50" value="'+lv+'" inputmode="numeric">')+'</div>'+(!detailed?'<div class="lesson spaced"><strong>Au niveau '+lv+', priorité</strong><p>'+esc(parts[stage])+'</p></div>':'')+(detailed?drawPreciseSkills(l,isLord?null:c,lv):drawPreciseSkills(l,isLord?null:c,lv)+parts.map((p,i)=>'<div class="skill-row"><span class="level">Niv. '+['1–12','13–28','29–50'][i]+'</span><div><h3>'+['Poser les bases','Spécialiser le personnage','Compléter le build'][i]+'</h3><p>'+esc(p)+'</p></div></div>').join(''))+(!detailed&&reference?'<div class="section-title"><h2>Compétences concrètes</h2></div>'+reference.examples.map(([name,why])=>'<div class="skill-row"><span class="level">À repérer</span><div><h3>'+esc(name)+'</h3><p>'+esc(why)+'</p></div></div>').join('')+'<p class="note">Intitulés et effets observés dans la base de données (9.0.4 pour TW Database). Vérifie les prérequis et le nom localisé dans ton jeu. <a class="highlight" href="'+safeHref(reference.url)+'" target="_blank" rel="noopener noreferrer">Source de l’arbre</a>.</p>':'')+'<p class="note spaced">Itinéraire de compétences par niveau, pas une attribution point par point validée. Les héros ont des arbres et prérequis différents. Vérifie l’ordre exact dans le planificateur.</p><div class="row-actions"><a class="secondary" href="https://totalwarhammerplanner.com/" target="_blank" rel="noopener noreferrer">Ouvrir l’arbre exact</a></div></div>'+
 '<div class="lesson spaced"><strong>Comment raisonner</strong><p>Une compétence rouge n’a de valeur que si tu recrutes les unités qu’elle améliore. Un sorcier doit apprendre ses sorts principaux avant de cumuler les bonus. Un héros assigné hors de l’armée ne profite pas des mêmes compétences.</p></div>'
}
function drawProvince(l){
 const r=getRace(l),check=state.checks[l.id]||[],t=tier(),phase=stageOf(state.turn);
 const priority=l.id==='changeling'?'Développe tes cultes et stratagèmes, plutôt qu’une province classique.':l.id==='nakai'?'Concentre le développement dans ta horde ; tes vassaux contrôlent les colonies.':l.race==='beastmen'?'Développe ta horde et les capacités de recrutement.':phase===0?'Assure d’abord ton revenu, une province stable et une seule chaîne de recrutement cohérente.':phase===1?'Concentre les bâtiments militaires dans une province, améliore les chaînes qui débloquent les unités du prochain build.':'Conserve une économie capable de soutenir les armées, sécurise les frontières et complète les chaînes de recrutement élite.';
 return drawCityPlanner(l)+videoAdvice(l,'province')+'<div class="lesson spaced"><strong>Tour '+state.turn+' · prochain objectif</strong><p>'+priority+'</p></div><div class="dashboard"><div class="box"><div class="box-head"><h2>Bâtiments prioritaires</h2></div>'+(l.id==='changeling'?[['Cultes','Développe le réseau de cultes et les stratagèmes.'],['Armée','Prépare les objectifs de stratagèmes et la disponibilité des unités.']]:l.id==='nakai'?[['Horde','Développe les chaînes de recrutement embarqué dans ta horde.'],['Vassal','Sécurise les territoires qui soutiennent ta progression.']]:r.buildings).map(([label,why],i)=>'<div class="skill-row"><span class="level"><label class="toggle"><input type="checkbox" data-check="'+i+'" '+(check.includes(i)?'checked':'')+'> Fait</label></span><div><h3>'+esc(label)+'</h3><p>'+esc(why)+'</p></div></div>').join('')+'<p class="note spaced">Liste à cocher enregistrée localement. Les bâtiments précis dépendent du type de colonie, des chaînes débloquées et des ressources.</p></div><div class="stack"><div class="box"><div class="box-head"><h2>Technologies</h2></div><ol class="steps">'+r.tech.map((name,i)=>'<li><span class="step-num">'+(i+1)+'</span>'+esc(name)+'</li>').join('')+'</ol></div><div class="box"><div class="box-head"><h2>Objectifs de recrutement</h2></div><p class="small-text">À rechercher dans les chaînes de bâtiments au prochain palier de recrutement.</p><div class="changes spaced">'+Object.entries(rec().units).filter(([id])=>getUnit(l,id).tier===t).map(([id])=>'<span class="tag">'+esc(getUnit(l,id).name)+'</span>').join('')+'</div><p class="note spaced">Ne monte pas toutes les provinces de façon identique : privilégie le revenu dans les régions sûres, les capacités militaires là où tu recrutes, et une défense suffisante aux frontières.</p></div></div></div>'
}
function drawGuide(){const l=lord(),renderTab={army:drawArmy,tiers:drawTiers,chars:drawChars,skills:drawSkills,province:drawProvince,battle:drawBattle};return context(l)+renderTab[state.tab](l)}
function drawSources(){
 const raceCounts=Object.entries(DB).map(([id,r])=>{const ls=LORDS.filter(l=>l.race===id),es=ls.map(evidence);return '<div class="race-source"><strong>'+esc(r.name)+'</strong><span>'+ls.length+' seigneur(s) · '+Math.min(...es.map(e=>e.rows.length))+'–'+Math.max(...es.map(e=>e.rows.length))+' références / campagne</span><a href="https://wh3.ninja/races/'+esc(r.slug)+'" target="_blank" rel="noopener noreferrer">Roster</a></div>'}).join('');
 return '<div class="intro"><h1>Sources et méthode</h1><p>Forge & Front · guide communautaire indépendant · patch 9.0.6 · '+SCORE_DATE+'</p></div><div class="box sources"><h2>Indice de documentation</h2><p class="muted spaced">Score de 0 à 100 : plus il est haut, mieux la campagne est documentée. Il ne garantit pas la fiabilité de chaque conseil, une armée optimale ou une victoire. Les refs ciblées, les données de race et les références générales sont séparées.</p><div class="score-legend"><span class="key-score low">0–44 · faible</span><span class="key-score medium">45–69 · moyen</span><span class="key-score high">70–100 · élevé</span></div><h3 class="spaced">Calcul transparent</h3><ul><li>25 pts : fiche individuelle du seigneur</li><li>10 pts : avis comparatif indépendant</li><li>20 pts : roster de données de jeu de la race</li><li>8 pts : actualité du roster (9.0.6)</li><li>5 pts : confirmation officielle de disponibilité du seigneur</li><li>12 pts : référence complémentaire ciblée</li><li>10 pts : arbre de compétences précis</li></ul><p class="note spaced">Un même éditeur ne reçoit que 4 points supplémentaires au maximum par référence répétée. Les modèles de race reçoivent un coefficient de prudence de 0,82 (ou 0,68 si restrictions spécifiques). Sans tests en jeu, plafond 89. Aucun point pour les simples liens généraux.</p><h3 class="spaced">Indice de plaisir (sur 5)</h3><p class="muted">Originalité 25 %, diversité d’armées 25 %, variété des adversaires 20 %, progression 20 %, faible répétitivité 10 %. Notes arrondies au demi-point : mesure éditoriale du potentiel d’amusement, indépendante de la difficulté. Des avis communautaires et de créateurs servent de repères lorsqu’ils sont directement pertinents ; ils ne constituent pas une enquête représentative. Ouvre « Pourquoi cette note ? » pour la ventilation et les références.</p><h3 class="spaced">Couverture</h3><p class="muted">'+LORDS.length+' seigneurs · '+Object.keys(DB).length+' races. '+LORDS.filter(l=>!l.template).length+' guides personnalisés, '+LORDS.filter(l=>l.template).length+' modèles éditoriaux de race avec contexte propre au seigneur. Les tier lists, difficultés et plaisir restent des appréciations. Niveaux de recrutement et noms français indicatifs ; le jeu et les DLC font foi.</p><p class="note spaced">Chaque fiche contient la liste cliquable et le nombre exact des références utilisées.</p><h3 class="spaced">Sources communes (hors score)</h3><ul><li><a href="'+PATCH+'" target="_blank" rel="noopener noreferrer">Creative Assembly : patch 9.0.6</a></li><li><a href="'+PLANNER+'" target="_blank" rel="noopener noreferrer">Total Warhammer Planner</a></li><li><a href="https://twwstats.com/" target="_blank" rel="noopener noreferrer">TWW Stats</a></li></ul><h3 class="spaced">Par race</h3><div class="race-sources">'+raceCounts+'</div></div>';
}
function render(){document.querySelectorAll('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.view===state.view));$('#app').innerHTML=state.view==='choose'?drawChooser():state.view==='sources'?drawSources():state.view==='saves'?drawSaves():drawGuide()}
function change(el){if(changeCity(el))return;const key=el.dataset.control;if(key){
 if(['onlyAvailable','noDlc'].includes(key))state[key]=el.checked;
 else if(key==='turn')state.turn=clamp(el.value,1,999);
 else if(key==='skillLevel')state.skillLevel=clamp(el.value,1,50);
 else if(key==='level'&&['beginner','intermediate','advanced'].includes(el.value))state[key]=el.value;
 else if(key==='diff'&&['all','1','2','3'].includes(el.value))state[key]=el.value;
 else if(key==='race'&&(el.value==='all'||Object.hasOwn(DB,el.value)))state[key]=el.value;
 else if(key==='sort'&&['recommended','fun','easy','reliable'].includes(el.value))state[key]=el.value;
 else if(key==='tier'&&['auto','1','2','3','4','5'].includes(el.value))state[key]=el.value;
 else if(key==='enemy'&&Object.hasOwn(OPPONENTS,el.value))state[key]=el.value;
 else if(key==='role'&&(el.value==='all'||Object.hasOwn(ROLE,el.value)))state[key]=el.value;
 else if(key==='skillChar'&&(el.value==='lord'||/^[0-9]{1,2}$/.test(el.value)&&Number(el.value)<charactersFor(lord()).length))state[key]=el.value;
 else return;
 if(['search','race','sort','diff','level'].includes(key))state.visible=18;
 persist();render();return
 }
 if(el.dataset.unit){let race=lord().race,ex=new Set(blocked());el.checked?ex.delete(el.dataset.unit):ex.add(el.dataset.unit);state.excluded[race]=Array.from(ex);persist();render();return}
 if(el.dataset.check!==undefined){let key=lord().id,arr=new Set(state.checks[key]||[]),n=Number(el.dataset.check);el.checked?arr.add(n):arr.delete(n);state.checks[key]=Array.from(arr);persist();render()}
}
document.addEventListener('change',e=>{if(e.target.id==='campaign-import'){void importCampaignFile(e.target);return}if(e.target.dataset.control!=='search')change(e.target)});
document.addEventListener('input',e=>{if(e.target.dataset.control!=='search')return;const position=e.target.selectionStart;state.search=e.target.value.slice(0,100);state.visible=18;render();const i=$('#search');i.focus();try{i.setSelectionRange(position,position)}catch{}});
document.addEventListener('click',async e=>{const b=e.target.closest('button,a[data-view]');if(!b)return;
 if(b.dataset.view){e.preventDefault();go(b.dataset.view);return}
 if(b.dataset.lord){chooseLord(b.dataset.lord);return}
 if(b.dataset.tab){setTab(b.dataset.tab);return}
 if(b.dataset.char!==undefined){state.skillChar=b.dataset.char;setTab('skills');return}
 if(b.dataset.edit){const l=lord(),id=b.dataset.edit,v=state.custom[l.id]||{},delta=Number(b.dataset.delta);if(delta===1&&(sum(v)>=19||(['kroak','isabella'].includes(id)&&v[id])))return;let n=Math.max(0,(v[id]||0)+delta);if(n)v[id]=n;else delete v[id];state.custom[l.id]=v;persist();render();return}
 const act=b.dataset.action;if(!act)return;if(cityAction(act))return;if(act.startsWith('battle-')){await handleBattleAction(act);return}if(act.startsWith('campaign-')){await handleCampaignAction(b);return}
 if(act==='more'){state.visible+=18;render();return}
 if(act==='editor'){state.editor=!state.editor;render();return}
 if(act==='load-rec'){state.custom[lord().id]={...rec().units};persist();render();return}
 if(act==='clear-army'){state.custom[lord().id]={};persist();render();return}
 if(act==='copy'){const l=lord(),r=rec(),message=l.name+' · Tour '+state.turn+'\n1 × '+l.name+'\n'+Object.entries(r.units).map(([id,n])=>n+' × '+getUnit(l,id).name).join('\n');try{await navigator.clipboard.writeText(message);$('#copy-status').textContent='Composition copiée.'}catch{const t=document.createElement('textarea');t.value=message;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();$('#copy-status').textContent=ok?'Composition copiée.':'Copie indisponible.'}}
});
initCampaigns();render();
