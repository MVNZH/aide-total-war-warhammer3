"use strict";
// A deployment is a deterministic expansion of the displayed recommendation.
// Coordinates are schematic; no terrain, facing or enemy deployment is inferred.
function deploymentPlan(l,units,enemyKey,formationId='line',terrain='unknown',enemyFocus='auto'){
 const pattern=isFormationId(formationId)?formationId:'line',style=FORMATION_LIBRARY[pattern];
 const groups=Object.fromEntries(Object.keys(ROLE).map(role=>[role,[]]));let slot=1;
 const lordTactics=LORD_TACTICS[l.id];
 const commander={slot,id:null,name:l.name,role:'command',tags:[],why:lordTactics?.why||'Soutiens le groupe central. Si ton seigneur est un combattant, engage-le au contact adapté ; s’il lance des sorts, garde-le protégé et à portée.'};
 for(const [id,n] of Object.entries(units)){const u=getUnit(l,id);if(!u||!Number.isInteger(n)||n<1||!Object.hasOwn(groups,u.role))continue;for(let i=0;i<n&&slot<20;i++)groups[u.role].push({slot:++slot,id,name:u.name,role:u.role,tags:u.tags})}
 const enemy=tacticalEnemy(enemyKey,enemyFocus),threat=enemy.tags.includes('fast')||enemy.tags.includes('large');
 const frontline=groups.front.slice(),shock=groups.shock.slice(),monsters=groups.monster.slice(),mobile=groups.mobile.slice(),gun=groups.gun;
 if(!frontline.length){const pool=shock.length?shock:monsters.length?monsters:mobile;frontline.push(...pool.splice(0,Math.ceil(pool.length/2)))}
 if(threat&&frontline.length>2){const anti=frontline.filter(u=>u.tags.includes('large')),other=frontline.filter(u=>!u.tags.includes('large'));frontline.splice(0,frontline.length,...anti.slice(0,Math.ceil(anti.length/2)),...other,...anti.slice(Math.ceil(anti.length/2)))}
 const left=[],right=[],reserve=[],rearGuard=[];
 function wing(list,u,why){const zone=list===left?'Aile gauche':'Aile droite';list.push({...u,zone,why})}
 const guard='Protège le côté de la ligne ; intercepte les unités rapides et les grandes cibles. Ne poursuis pas trop loin.';
 const strike='Contourne lorsque le centre fixe la cible. Engage le flanc exposé, puis désengage si l’unité perd son avantage.';
 if(pattern==='diamond'&&frontline.length>=4){wing(left,frontline.shift(),guard);wing(right,frontline.pop(),guard);if(frontline.length>=3)rearGuard.push(frontline.pop())}
 if(pattern==='refused'&&frontline.length>=3){wing(left,frontline.shift(),'Ancre ce côté contre un obstacle réellement protecteur. Inverse la formation si nécessaire.')}
 if(['hammer','pincer','refused','mobile'].includes(pattern)){
  const maneuvers=[...mobile,...shock,...monsters];
  maneuvers.forEach((u,i)=>{if(pattern==='pincer')wing(i%2?right:left,u,strike);else if(pattern==='mobile'&&i%3===0)reserve.push(u);else if(pattern==='hammer'&&i===0&&maneuvers.length>=3)wing(left,u,guard);else wing(right,u,strike)});
 }else if(['corridor','assault'].includes(pattern)){reserve.push(...shock,...monsters,...mobile)}
 else{
  const flankUnits=[...mobile];
  for(const u of [...shock,...monsters]){if((getRace(l).formation==='flank'&&u.role==='shock')||(threat&&u.tags.includes('large')))flankUnits.push(u);else reserve.push(u)}
  flankUnits.forEach((u,i)=>wing(i%2?right:left,u,threat?guard:strike))
 }
 if(lordTactics?.role==='contact')frontline.splice(Math.floor(frontline.length/2),0,commander);
 const pairs=list=>list.map(u=>({u,direct:false})),guns=gun.map(u=>({u,direct:true}));
 const stagger=['checker','chevron'].includes(pattern),depth=['depth','assault','diamond','corridor'].includes(pattern);
 // Deep formations reuse the same ground columns in successive rows, never the fire lanes.
 const width=pattern==='corridor'?Math.min(2,frontline.length):depth?Math.ceil(frontline.length/2):frontline.length;
 const slots=frontline.slice(0,width),middle=Math.ceil(slots.length/2);
 const mixed=pattern==='fireline'?[...pairs(slots.slice(0,middle)),...guns,...pairs(slots.slice(middle))]:
 [...slots.map((u,i)=>({u,at:(i+.5)/slots.length,direct:false})),...gun.map((u,i)=>({u,at:(i+.5)/gun.length,direct:true}))].sort((a,b)=>a.at-b.at||Number(a.direct)-Number(b.direct));
 const supports=[...groups.hero,...groups.caster],columns=Math.max(3,mixed.length,groups.archer.length,groups.artillery.length,reserve.length,rearGuard.length,supports.length+1);
 const centre=(list,zone,reason)=>list.map((u,i)=>({...u,col:Math.floor((columns-list.length)/2)+i+1,zone,why:typeof reason==='function'?reason(u):reason}));
 const offset=Math.floor((columns-mixed.length)/2),fire=[],lanes=[],contactCols=[],bands=[];
 const firstLabel=pattern==='chevron'?'Pointes avancées':pattern==='checker'?'Blocs avancés':pattern==='diamond'?'Pointe de défense':pattern==='assault'?'Première vague':pattern==='corridor'?'Contact au passage':'Première ligne';
 const secondLabel=pattern==='chevron'?'Blocs en retrait':pattern==='checker'?'Blocs décalés':pattern==='assault'?'Deuxième vague':pattern==='diamond'?'Garde rapprochée':pattern==='corridor'?'Relais dans le passage':'Seconde ligne';
 mixed.forEach(({u,direct},i)=>{
  const col=offset+i+1;
  if(direct){fire.push({...u,col,zone:'Tir direct',why:'Vérifie la ligne de vue : le couloir devant toi doit rester libre. Repositionne-toi si le relief ou les alliés masquent la cible.'});if(frontline.length)lanes.push(col)}
  else contactCols.push(col);
 });
 frontline.forEach((u,i)=>{
  const band=stagger?i%2:depth?Math.floor(i/Math.max(1,width)):0;
  const col=contactCols[depth?i%width:i];
  const zone=band===0?firstLabel:band===1?secondLabel:'Relais '+band;
  (bands[band]??={label:zone,cards:[],lanes:[]}).cards.push({...u,col,zone,why:u.why||(band>0?'Reste en soutien de la première ligne et renforce les contacts ; conserve les couloirs de tir.':pattern==='chevron'?'Oriente la pointe du bloc vers l’ennemi et garde les côtés ouverts aux tirs croisés.':threat&&u.tags.includes('large')?'Prépare la réception des grandes cibles ; ne poursuis pas trop loin.':'Fixe l’ennemi et protège les unités derrière toi ; conserve les espaces pour les tirs.')});
 });
 const contactRows=bands.filter(Boolean).map(b=>({...b,lanes:[...lanes]}));
 const ranged=centre(groups.archer,'Tir indirect','Tire derrière la ligne tant que la portée et la trajectoire sont bonnes ; concentre tes tirs sur une cible utile.');
 const support=centre([...supports.slice(0,Math.ceil(supports.length/2)),...(lordTactics?.role==='contact'?[]:[commander]),...supports.slice(Math.ceil(supports.length/2))],'Soutien central',u=>u.why||(u.role==='caster'?'Reste protégé, à portée des cibles de tes sorts ; évite la mêlée inutile.':'Soutiens le contact et engage les menaces adaptées à ton héros.'));
 const reserves=centre(reserve,pattern==='assault'?'Renforts de la seconde vague':'Réserve de mêlée',u=>u.role==='monster'?'Engage une cible déjà fixée ; évite d’exposer le monstre seul ou de masquer les tirs.':'Charge une cible déjà fixée, ou renforce le point faible de ta ligne.');
 const artillery=centre(groups.artillery,'Arrière-garde','Protège cette unité derrière l’armée. Vérifie la trajectoire et la portée ; décale les pièces à tir tendu si les alliés masquent leurs cibles.');
 const rear=centre(rearGuard,'Garde arrière','Intercepte les menaces qui contournent la formation ; protège les pièces et les tireurs.');
 const rows=[...contactRows,{label:'Tir direct',cards:fire,lanes:[]},{label:'Tir indirect',cards:ranged,lanes:[]},{label:'Seigneur et soutien',cards:support,lanes:[]},{label:pattern==='assault'?'Renforts de la seconde vague':'Réserve',cards:reserves,lanes:[]},{label:'Artillerie',cards:artillery,lanes:[]},{label:'Garde arrière',cards:rear,lanes:[]}].filter(r=>r.cards.length||r.lanes.length);
 return {columns,left,right,rows,cards:[...left,...rows.flatMap(r=>r.cards),...right],lanes,enemy,pattern,style,terrain:cleanTerrain(terrain)};
}
function deploymentCard(u){
 const role=u.role==='command'?'Seigneur':ROLE[u.role].label,cls=u.role==='command'?'command':'role-'+u.role;
 return '<button type="button" class="deploy-card '+cls+(u.col?' deploy-col-'+u.col:'')+'" data-action="deployment-unit" data-slot="'+u.slot+'" aria-pressed="false" aria-label="'+esc(u.name+' — unité '+u.slot+', '+u.zone)+'"><span class="deploy-card-meta"><span>'+esc(role)+'</span><span>'+String(u.slot).padStart(2,'0')+'</span></span><strong>'+esc(u.name)+'</strong></button>';
}
function drawDeployment(l,plan){
 const wing=(cards,label)=>cards.length?'<div class="deploy-wing"><span class="deploy-row-label">'+label+'</span>'+cards.map(deploymentCard).join('')+'</div>':'';
 const layout='<div class="deploy-viewport" tabindex="0" role="region" aria-label="Champ de bataille défilable"><div class="deploy-field deploy-width-'+plan.columns+'"><div class="deploy-enemy">↑ Direction de l’armée ennemie</div><div class="deploy-formation">'+wing(plan.left,'Aile gauche')+'<div class="deploy-centre">'+plan.rows.map(r=>'<div class="deploy-band"><span class="deploy-row-label">'+esc(r.label)+'</span><div class="deploy-row">'+r.cards.map(deploymentCard).join('')+r.lanes.map(col=>'<div class="deploy-lane deploy-col-'+col+'" aria-label="Couloir de tir libre">↑<small>Tir libre</small></div>').join('')+'</div></div>').join('')+'</div>'+wing(plan.right,'Aile droite')+'</div><div class="deploy-rear">Arrière de l’armée</div></div></div>';
 return '<div class="deploy-header"><div><h2 id="deployment-title">Déploiement détaillé</h2><p class="small-text">'+esc(l.name)+' · '+esc(plan.style.name)+(plan.grade?' · Tier '+esc(plan.grade):'')+' · '+esc(plan.source||'')+' · '+plan.cards.length+'/20 · Tour '+state.turn+'</p></div><button class="secondary deploy-close" type="button" data-action="deployment-close" autofocus>Fermer ×</button></div><p class="note deploy-intro">Une carte = un régiment ou personnage. Touche une unité pour comprendre son placement. Fais glisser la carte pour voir les ailes.</p>'+layout+'<div class="deploy-explanation" aria-live="polite"><strong id="deployment-unit-title">Choisis une unité</strong><p id="deployment-unit-why">Les couleurs reprennent les rôles du schéma de principe. Les distances, angles et lignes de vue sont à ajuster en jeu.</p></div><div class="deploy-footer"><p class="note"><strong>Adversaire :</strong> '+esc(plan.enemy.name)+' — '+esc(plan.enemy.tip)+'</p><p class="note">'+esc(TERRAINS[plan.terrain].name)+': '+esc(TERRAINS[plan.terrain].tip)+' Schéma indicatif ; les angles et distances, notamment des chevrons, sont à ajuster en jeu.</p></div>';
}
let deploymentPreview=null;
function handleDeploymentAction(action,b){
 const dialog=$('#deployment-dialog');
 if(!dialog)return;
 if(action==='deployment-open'){
  const l=lord(),t=currentTactics(l,rec().units);deploymentPreview=deploymentPlan(l,t.army.units,state.enemy,t.ranks.selected.id,t.ranks.terrain,state.strategyEnemyFocus);deploymentPreview.source=t.army.label;deploymentPreview.grade=t.ranks.selected.grade;
  dialog.innerHTML=drawDeployment(l,deploymentPreview);
  if(!dialog.open)dialog.showModal();
 }else if(action==='deployment-close'){
  if(dialog.open)dialog.close();
  deploymentPreview=null;
 }else if(action==='deployment-unit'&&dialog.open&&deploymentPreview&&/^(?:[1-9]|1[0-9]|20)$/.test(b.dataset.slot||'')){
  const unit=deploymentPreview.cards.find(u=>u.slot===Number(b.dataset.slot));if(!unit)return;
  dialog.querySelectorAll('[data-slot]').forEach(card=>card.setAttribute('aria-pressed',String(card===b)));
  $('#deployment-unit-title').textContent=unit.name+' · '+unit.zone;
  $('#deployment-unit-why').textContent=unit.why;
 }
}
