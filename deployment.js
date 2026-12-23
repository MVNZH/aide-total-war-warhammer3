"use strict";
// A deployment is a deterministic expansion of the displayed recommendation.
// Coordinates are schematic; no terrain, facing or enemy deployment is inferred.
function deploymentPlan(l,units,enemyKey){
 const groups=Object.fromEntries(Object.keys(ROLE).map(role=>[role,[]]));
 let slot=1;
 const commander={slot,id:null,name:l.name,role:'command',tags:[],why:'Reste au centre pour soutenir la ligne. Si ton seigneur est un combattant de mêlée, engage-le au contact au moment opportun ; s’il lance des sorts, garde-le en retrait.'};
 for(const [id,n] of Object.entries(units)){
  const u=getUnit(l,id);if(!u||!Number.isInteger(n)||n<1||!Object.hasOwn(groups,u.role))continue;
  for(let i=0;i<n&&slot<20;i++)groups[u.role].push({slot:++slot,id,name:u.name,role:u.role,tags:u.tags});
 }
 const enemy=OPPONENTS[enemyKey]||OPPONENTS.balanced,threat=enemy.tags.includes('fast')||enemy.tags.includes('large');
 const frontline=groups.front.slice(),shock=groups.shock.slice(),monsters=groups.monster.slice(),gun=groups.gun;
 // A melee-heavy army without line infantry still needs a contact group.
 if(!frontline.length){
  const pool=shock.length?shock:monsters;
  frontline.push(...pool.splice(0,Math.ceil(pool.length/2)));
 }
 if(threat&&frontline.length>2){
  const anti=frontline.filter(u=>u.tags.includes('large')),other=frontline.filter(u=>!u.tags.includes('large'));
  frontline.splice(0,frontline.length,...anti.slice(0,Math.ceil(anti.length/2)),...other,...anti.slice(Math.ceil(anti.length/2)));
 }
 const left=[],right=[],reserve=[];
 const flankUnits=[...groups.mobile];
 for(const u of [...shock,...monsters]){
  if((getRace(l).formation==='flank'&&u.role==='shock')||(threat&&u.tags.includes('large')))flankUnits.push(u);
  else reserve.push(u);
 }
 flankUnits.forEach((u,i)=>(i%2?right:left).push({...u,zone:i%2?'Aile droite':'Aile gauche',why:threat?'Protège ton côté et intercepte les unités rapides ou les grandes cibles. Contourne seulement lorsque le flanc est sûr.':'Contourne la ligne adverse une fois l’ennemi fixé ; reviens protéger tes tireurs si nécessaire.'}));
 // Alternate the front and firing slots as evenly as possible. Each direct-fire
 // regiment gets its own clear forward column, rather than a second blocked rank.
 const mixed=[...frontline.map((u,i)=>({u,at:(i+.5)/frontline.length,direct:false})),...gun.map((u,i)=>({u,at:(i+.5)/gun.length,direct:true}))].sort((a,b)=>a.at-b.at||Number(a.direct)-Number(b.direct));
 const supports=[...groups.hero,...groups.caster];
 const columns=Math.max(3,mixed.length,groups.archer.length,groups.artillery.length,reserve.length,supports.length+1);
 const centre=(list,zone,reason)=>list.map((u,i)=>({...u,col:Math.floor((columns-list.length)/2)+i+1,zone,why:typeof reason==='function'?reason(u):reason}));
 const offset=Math.floor((columns-mixed.length)/2);
 const front=[],fire=[],lanes=[];
 mixed.forEach(({u,direct},i)=>{
  const col=offset+i+1;
  if(direct){fire.push({...u,col,zone:'Tir direct',why:frontline.length?'Tire dans le couloir devant toi sans traverser l’infanterie alliée. Réoriente ou décale-toi si le couloir se ferme.':'Place-toi face à une cible avec une ligne de tir dégagée ; recule ou repositionne-toi avant le contact.'});if(frontline.length)lanes.push(col)}
  else front.push({...u,col,zone:'Première ligne',why:threat&&u.tags.includes('large')?'Prépare la réception des grandes cibles et évite de poursuivre les unités rapides trop loin.':'Fixe les ennemis et protège les unités derrière toi. Ne bouche pas les couloirs de tir.'});
 });
 const ranged=centre(groups.archer,'Tir indirect','Tire derrière la ligne tant que la portée et la trajectoire sont bonnes ; concentre tes tirs sur une cible utile.');
 const support=centre([...supports.slice(0,Math.ceil(supports.length/2)),commander,...supports.slice(Math.ceil(supports.length/2))],'Soutien central',u=>u.why||(u.role==='caster'?'Reste protégé, à portée des cibles de tes sorts ; évite la mêlée inutile.':'Soutiens le point de contact et engage les menaces adaptées à ton héros.'));
 const reserves=centre(reserve,'Réserve de mêlée',u=>u.role==='monster'?'Engage une cible déjà fixée ; évite d’exposer le monstre seul ou de masquer les tirs.':'Charge une cible déjà fixée, ou renforce le point faible de ta ligne.');
 const artillery=centre(groups.artillery,'Arrière-garde','Protège cette unité derrière l’armée. Vérifie la trajectoire et la portée ; décale les pièces à tir tendu si les alliés masquent leurs cibles.');
 const rows=[{label:'Première ligne',cards:front,lanes},{label:'Tir direct',cards:fire,lanes:[]},{label:'Tir indirect',cards:ranged,lanes:[]},{label:'Seigneur et soutien',cards:support,lanes:[]},{label:'Réserve',cards:reserves,lanes:[]},{label:'Artillerie',cards:artillery,lanes:[]}].filter(r=>r.cards.length||r.lanes.length);
 return {columns,left,right,rows,cards:[...left,...rows.flatMap(r=>r.cards),...right],lanes,enemy};
}
function deploymentCard(u){
 const role=u.role==='command'?'Seigneur':ROLE[u.role].label,cls=u.role==='command'?'command':'role-'+u.role;
 return '<button type="button" class="deploy-card '+cls+(u.col?' deploy-col-'+u.col:'')+'" data-action="deployment-unit" data-slot="'+u.slot+'" aria-pressed="false" aria-label="'+esc(u.name+' — unité '+u.slot+', '+u.zone)+'"><span class="deploy-card-meta"><span>'+esc(role)+'</span><span>'+String(u.slot).padStart(2,'0')+'</span></span><strong>'+esc(u.name)+'</strong></button>';
}
function drawDeployment(l,plan){
 const wing=(cards,label)=>cards.length?'<div class="deploy-wing"><span class="deploy-row-label">'+label+'</span>'+cards.map(deploymentCard).join('')+'</div>':'';
 const layout='<div class="deploy-viewport" tabindex="0" role="region" aria-label="Champ de bataille défilable"><div class="deploy-field deploy-width-'+plan.columns+'"><div class="deploy-enemy">↑ Direction de l’armée ennemie</div><div class="deploy-formation">'+wing(plan.left,'Aile gauche')+'<div class="deploy-centre">'+plan.rows.map(r=>'<div class="deploy-band"><span class="deploy-row-label">'+esc(r.label)+'</span><div class="deploy-row">'+r.cards.map(deploymentCard).join('')+r.lanes.map(col=>'<div class="deploy-lane deploy-col-'+col+'" aria-label="Couloir de tir libre">↑<small>Tir libre</small></div>').join('')+'</div></div>').join('')+'</div>'+wing(plan.right,'Aile droite')+'</div><div class="deploy-rear">Arrière de l’armée</div></div></div>';
 return '<div class="deploy-header"><div><h2 id="deployment-title">Déploiement détaillé</h2><p class="small-text">'+esc(l.name)+' · '+plan.cards.length+'/20 · Tour '+state.turn+'</p></div><button class="secondary deploy-close" type="button" data-action="deployment-close" autofocus>Fermer ×</button></div><p class="note deploy-intro">Une carte = un régiment ou personnage. Touche une unité pour comprendre son placement. Fais glisser la carte pour voir les ailes.</p>'+layout+'<div class="deploy-explanation" aria-live="polite"><strong id="deployment-unit-title">Choisis une unité</strong><p id="deployment-unit-why">Les couleurs reprennent les rôles du schéma de principe. Les distances, angles et lignes de vue sont à ajuster en jeu.</p></div><div class="deploy-footer"><p class="note"><strong>Adversaire :</strong> '+esc(plan.enemy.name)+' — '+esc(plan.enemy.tip)+'</p><p class="note">Formation indicative sur terrain ouvert, pas une simulation ni une carte du terrain réel.</p></div>';
}
let deploymentPreview=null;
function handleDeploymentAction(action,b){
 const dialog=$('#deployment-dialog');
 if(!dialog)return;
 if(action==='deployment-open'){
  const l=lord();deploymentPreview=deploymentPlan(l,rec().units,state.enemy);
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
