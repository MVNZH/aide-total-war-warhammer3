"use strict";
// A deployment is a deterministic expansion of the displayed recommendation.
// Coordinates are schematic; no terrain, facing or enemy deployment is inferred.
function deploymentPlan(l,units,enemyKey,formationId='line',terrain='unknown',enemyFocus='auto'){
 const pattern=isFormationId(formationId)?formationId:'line',style=FORMATION_LIBRARY[pattern];
 const groups=Object.fromEntries(Object.keys(ROLE).map(role=>[role,[]]));let slot=1;
 const lordTactics=state.desk.index?charactersFor(l)[Number(force().leader)]:LORD_TACTICS[l.id];
 const commander={slot,id:null,name:leaderName(l),role:'command',tags:[],why:lordTactics?.why||'Soutiens le groupe central. Si ton seigneur est un combattant, engage-le au contact adapté ; s’il lance des sorts, garde-le protégé et à portée.'};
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
// The contextual gallery shares the exact plan used by the detailed deployment.
const PERSONAL_BOARD_ROLES={command:'Seig.',front:'Ligne',shock:'Choc',archer:'Ind.',gun:'Dir.',artillery:'Art.',mobile:'Flanc',monster:'Mon.',hero:'Héros',caster:'Magie'};
function personalFormationLayout(plan){
 const pitch=49,rowPitch=44,top=67,margin=14,wingGap=15;
 const wingCols=cards=>Math.ceil(cards.length/5);
 const lc=wingCols(plan.left),rc=wingCols(plan.right);
 const centreWidth=plan.columns*pitch,leftWidth=lc?lc*pitch+wingGap:0,rightWidth=rc?rc*pitch+wingGap:0;
 const natural=2*margin+leftWidth+centreWidth+rightWidth,width=Math.max(330,natural),pad=(width-natural)/2;
 const centre=margin+pad+leftWidth,wingRows=cards=>cards.length?Math.ceil(cards.length/wingCols(cards)):0;
 const rowCount=Math.max(1,plan.rows.length,wingRows(plan.left),wingRows(plan.right)),height=top+(rowCount-1)*rowPitch+28;
 const positions=[],arrows=[];
 const add=(card,x,y)=>positions.push({card,x,y});
 plan.rows.forEach((row,i)=>row.cards.forEach(card=>{
  const x=centre+(card.col-.5)*pitch,y=top+i*rowPitch;
  add(card,x,y);
  if(row.label==='Tir direct')arrows.push(['fire',[[x,y-17],[x,33]]]);
 }));
 function wing(cards,cols,x){
  if(!cols)return;
  const rows=wingRows(cards),startY=top+Math.floor((rowCount-rows)/2)*rowPitch;
  cards.forEach((card,i)=>add(card,x+(Math.floor(i/rows)+.5)*pitch,startY+(i%rows)*rowPitch));
 }
 wing(plan.left,lc,margin+pad);
 wing(plan.right,rc,centre+centreWidth+wingGap);
 return {width,height,positions,arrows,centre,leftLabel:lc?margin+pad+lc*pitch/2:null,rightLabel:rc?centre+centreWidth+wingGap+rc*pitch/2:null};
}
function personalFormationExample(plan,source){
 const {width:w,height:h,positions,arrows,leftLabel,rightLabel}=personalFormationLayout(plan);
 const count=plan.cards.length,roles=[...new Set(plan.cards.map(c=>c.role))],roleName=role=>role==='command'?'Seigneur':ROLE[role].label;
 const number=slot=>String(slot).padStart(2,'0');
 const blocks=positions.map(({card:u,x,y})=>'<g class="example-block role-'+u.role+'" data-regiment="'+u.slot+'" data-role="'+u.role+'"><title>'+esc(u.name+' — '+u.zone)+'</title><rect x="'+(x-22)+'" y="'+(y-15)+'" width="44" height="30" rx="4"/><text x="'+x+'" y="'+(y-2)+'">'+number(u.slot)+'</text><text class="personal-role-label" x="'+x+'" y="'+(y+10)+'">'+PERSONAL_BOARD_ROLES[u.role]+'</text></g>').join('');
 const wingLabel=(x,label)=>x===null?'':'<text class="personal-wing-label" x="'+x+'" y="46">'+label+'</text>';
 const legend=roles.map(role=>'<span><i class="example-swatch role-'+role+'"></i>'+esc(roleName(role))+'</span>').join('')+(arrows.length?'<span><i class="example-arrow-key fire">↑</i>Couloir de tir</span>':'');
 const items=plan.cards.slice().sort((a,b)=>a.slot-b.slot).map(u=>'<li><span class="personal-slot role-'+u.role+'">'+number(u.slot)+'</span><span><strong>'+esc(u.name)+'</strong><small>'+esc(u.zone)+' — '+esc(u.why)+'</small></span></li>').join('');
 return '<figure class="formation-example personal-example" data-roster-example="'+plan.pattern+'" data-count="'+count+'"><div class="personal-example-header"><strong>'+count+'/20 éléments</strong><span>'+esc(source)+'</span></div><div class="personal-board-viewport" tabindex="0" role="region" aria-label="Placement défilable : '+esc(plan.style.name)+'"><svg xmlns="http://www.w3.org/2000/svg" class="personal-board" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(plan.style.name+' — '+count+' éléments, seigneur compris')+'"><rect class="example-field" x="0" y="0" width="'+w+'" height="'+h+'" rx="8"/><text class="example-enemy-label" x="'+w/2+'" y="19">↑ DIRECTION DE L’ENNEMI</text><path class="example-enemy-line" d="M12 30 H'+(w-12)+'"/>'+wingLabel(leftLabel,'Aile gauche')+wingLabel(rightLabel,'Aile droite')+arrows.map(formationArrow).join('')+blocks+'</svg></div><figcaption><div class="example-legend">'+legend+'</div><details class="personal-roster-details"><summary>Unités et raisons du placement ('+count+')</summary><ul>'+items+'</ul></details></figcaption></figure>';
}
function deploymentCard(u){
 const role=u.role==='command'?'Seigneur':ROLE[u.role].label,cls=u.role==='command'?'command':'role-'+u.role;
 return '<button type="button" class="deploy-card '+cls+(u.col?' deploy-col-'+u.col:'')+'" data-action="deployment-unit" data-slot="'+u.slot+'" aria-pressed="false" aria-label="'+esc(u.name+' — unité '+u.slot+', '+u.zone)+'"><span class="deploy-card-meta"><span>'+esc(role)+'</span><span>'+String(u.slot).padStart(2,'0')+'</span></span><strong>'+esc(u.name)+'</strong></button>';
}
let deploymentPreview=null;
function handleDeploymentAction(action,b){
 const dialog=$('#deployment-dialog');
 if(!dialog)return;
 if(action==='deployment-open'){
  const l=lord(),t=currentTactics(l,rec().units),choice=t.ranks.choices.find(x=>x.id===b?.dataset?.formation)||t.ranks.selected;deploymentPreview=deploymentPlan(l,t.army.units,state.enemy,choice.id,t.ranks.terrain,state.strategyEnemyFocus);deploymentPreview.source=t.army.label;deploymentPreview.grade=choice.grade;
  dialog.innerHTML=drawDeployment(l,deploymentPreview);
  if(!dialog.open)dialog.showModal();
 }else if(action==='deployment-phase'&&dialog.open&&deploymentPreview&&/^[012]$/.test(b.dataset.phase)){
  const selected=$('#pick-unit').value;
  dialog.innerHTML=drawDeployment(lord(),deploymentPreview,Number(b.dataset.phase));
  if(selected)handleDeploymentAction('deployment-unit',dialog.querySelector('[data-slot="'+Number(selected)+'"]'));
  dialog.querySelector('[data-phase="'+b.dataset.phase+'"]').focus({preventScroll:true});
 }else if(action==='deployment-close'){
  if(dialog.open)dialog.close();
  deploymentPreview=null;
 }else if(action==='deployment-unit'&&dialog.open&&deploymentPreview&&/^(?:[1-9]|1[0-9]|20)$/.test(b.dataset.slot||'')){
  const unit=deploymentPreview.cards.find(u=>u.slot===Number(b.dataset.slot));if(!unit)return;
  dialog.querySelectorAll('[data-slot]').forEach(card=>card.setAttribute('aria-pressed',String(card===b)));
  $('#deployment-unit-title').textContent=unit.name+' · '+unit.zone;
  $('#deployment-unit-why').textContent=unit.why;
  const select=$('#pick-unit');if(select)select.value=String(unit.slot);
 }
}
const PHASES=['Déploiement','Engagement','Exploitation'];
const MARKS={
 command:'M1 4L5 8L9 2L13 8L17 4L15 15H3Z M4 12H14',
 front:'M2 3L9 1L16 3V9Q15 14 9 17Q3 14 2 9Z M9 2V16',
 shock:'M2 2L15 15M2 2L6 3L13 10M10 15L15 10M16 2L3 15M3 10L8 15',
 archer:'M2 2Q25 9 2 16V2M1 9H17L14 6M17 9L14 12',
 gun:'M1 14L14 1L17 4L4 17ZM4 11L7 14M8 13L11 16',
 artillery:'M5 8L15 2L17 6L8 10M1 16H17M10 12A4 4 0 1 1 2 12A4 4 0 1 1 10 12',
 mobile:'M2 3L8 9L2 15M9 3L15 9L9 15',
 monster:'M1 1L6 6H12L17 1L15 11L9 17L3 11ZM5 9L7 10M13 9L11 10',
 hero:'M2 10V7Q9 -3 16 7V14L11 17V10L15 8H3L7 10V17L2 14Z',
 caster:'M9 1L11 7L17 9L11 11L9 17L7 11L1 9L7 7Z'
};
function terrainSketch(key,w,h,pattern){
 const scene=key==='unknown'&&pattern==='corridor'?'narrow':key;
 const tree='<path d="M0 0L-9 16H-5L-12 26H12L5 16H9ZM0 26V32" fill="#326356" stroke="#77a488"/>';
 const hill=[11,21,32,42].map(r=>'<ellipse cx="9" cy="48" rx="'+r+'" ry="'+(r*1.6)+'" fill="none" stroke="#b09a68"/>').join('');
 const rock='<path d="M0 19L35 35L24 74L39 108L0 142Z" fill="#49524f" stroke="#8c9b8e"/>';
 const terrain={forest:[0,1,2,3].map(i=>'<g transform="translate('+(i%2?13:30)+' '+(21+i*25)+')">'+tree+'</g>').join(''),hill,
 narrow:rock,siege:'<path d="M0 22H37V52H0ZM0 75H35V111H0Z" fill="#676557" stroke="#b2a987"/>',
 shallow:[0,1,2,3,4].map(i=>'<path transform="translate(0 '+(26+i*17)+')" d="M0 0Q10 -7 20 0T40 0" fill="none" stroke="#6399b4" stroke-width="3"/>').join('')};
 const side=terrain[scene]||'';
 return '<g opacity=".8">'+(side||(pattern==='refused'?rock:''))+'<g transform="translate('+w+' 0) scale(-1 1)">'+side+'</g></g>';
}
function studyMap(plan,phase){
 const layout=personalFormationLayout(plan),w=layout.width+102,h=layout.height+57,mid=w/2;
 const coords=layout.positions.map(({card,x,y})=>({card,x:x+51,y:y+46}));
 const flanked=plan.enemy.tags.includes('fast'),far=plan.enemy.tags.includes('artillery');
 const signals=flanked?[42,w-42]:[mid-47,mid,mid+47];
 const red=signals.map(x=>'<rect x="'+(x-16)+'" y="13" width="32" height="10" rx="3" fill="#b15b53"/>'+(phase===1?formationArrow(['hostile',[[x,26],[x,far?51:76]]]):'')).join('');
 const movement=[];
 const troops=coords.map(({card:u,x,y})=>{
  const wing=plan.left.includes(u)||plan.right.includes(u),side=x<mid?-1:1;
  if(phase===0&&u.role==='gun')movement.push(['fire',[[x,y-17],[x,63]]]);
  if(phase===1&&y===113&&['shock','front','monster','mobile','command'].includes(u.role))movement.push(['advance',[[x,y-17],[x,67]]]);
  if(phase===1&&['artillery','gun','archer'].includes(u.role)&&!movement.some(m=>m[0]==='fire'))movement.push(['fire',[[x,y-17],[x,62]]]);
  if(phase===2&&wing&&['mobile','shock','monster'].includes(u.role)&&!movement.some(a=>a[1][1][0]===(side<0?45:w-45)))movement.push(['advance',[[x+side*22,y],[side<0?45:w-45,y],[side<0?45:w-45,68],[mid+side*55,53]]]);
  return '<g role="button" tabindex="0" aria-pressed="false" aria-label="'+esc(u.slot+' · '+u.name+' · '+u.zone)+'" data-action="deployment-unit" data-slot="'+u.slot+'" class="example-block role-'+u.role+'" transform="translate('+x+' '+y+')"><title>'+esc(u.name)+'</title><rect x="-22" y="-16" width="44" height="32" rx="5"/><path transform="translate(-19 -9)" d="'+MARKS[u.role]+'" stroke="#fff" fill="none" stroke-linejoin="round" stroke-width="1.6"/><text x="10" y="5">'+u.slot+'</text></g>';
 }).join('');
 if(phase===2&&!movement.length&&coords.length>1){
  const ranged=coords.filter(a=>['gun','archer','artillery'].includes(a.card.role));
  const sources=ranged.length?ranged:coords.filter(a=>a.y===113);
  for(const a of [sources[0],sources.at(-1)].filter((v,i,arr)=>v&&arr.indexOf(v)===i))movement.push([ranged.length?'fire':'advance',[[a.x,a.y-18],[mid,55]]]);
 }
 const legend=[...new Set(plan.cards.map(c=>c.role))].map(r=>'<span><i class="example-swatch role-'+r+'"></i>'+esc(r==='command'?'Seigneur':ROLE[r].label)+'</span>').join('');
 return '<div class="map-stage"><svg class="study-map" role="group" aria-label="Schéma interactif des régiments" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" rx="9" fill="#192d2b"/>'+terrainSketch(plan.terrain,w,h,plan.pattern)+red+movement.map(formationArrow).join('')+troops+'</svg></div><div class="example-legend coaching-key">'+legend+'</div>';
}
function drawDeployment(l,plan,phase=0){
 const names=plan.cards.slice().sort((a,b)=>a.slot-b.slot);
 const risk=plan.enemy.tags.includes('fast')?'Pression possible sur les ailes':plan.enemy.tags.includes('artillery')?'Tirs à distance possibles':'Contact frontal possible';
 return '<div class="deploy-header"><div><h2 id="deployment-title">Déploiement détaillé</h2><p class="small-text">'+esc(plan.style.name)+' · '+plan.cards.length+'/20 · '+esc(plan.source||l.name)+'</p></div><button class="secondary deploy-close" autofocus data-action="deployment-close">Fermer ×</button></div>'+
 '<div class="study-phases">'+PHASES.map((label,i)=>'<button data-action="deployment-phase" data-phase="'+i+'" aria-pressed="'+(i===phase)+'">'+label+'</button>').join('')+'</div>'+
 '<div class="war-table"><div><p class="mapline">'+esc(TERRAINS[plan.terrain].name)+' · '+risk+'</p>'+studyMap(plan,phase)+'</div><aside><h3>'+PHASES[phase]+'</h3><p>'+esc(plan.style.steps[phase])+'</p>'+
 '<label for="pick-unit">Examiner un régiment</label><select id="pick-unit"><option value="">Sur la carte ou dans la liste</option>'+names.map(u=>'<option value="'+u.slot+'">'+u.slot+' · '+esc(u.name)+'</option>').join('')+'</select><div class="deploy-explanation" aria-live="polite"><strong id="deployment-unit-title">Pourquoi ce placement ?</strong><p id="deployment-unit-why">'+esc(plan.style.why)+'</p></div>'+
 question('Qu’est-ce qui peut faire échouer ce plan ?',plan.style.risk+' '+TERRAINS[plan.terrain].tip+' '+plan.enemy.tip)+'</aside></div><p class="note spaced">Positions de départ fixes. Les flèches illustrent des possibilités de mouvement en or et de tir en bleu. Les menaces en rouge et le terrain sont schématiques. Vérifie les lignes de vue en jeu.</p>';
}
document.addEventListener('keydown',e=>{
 if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.study-map [data-slot]')){e.preventDefault();handleDeploymentAction('deployment-unit',e.target)}
});
document.addEventListener('change',e=>{
 if(e.target.id==='pick-unit'&&e.target.value){
  const node=document.querySelector('.study-map [data-slot="'+Number(e.target.value)+'"]');
  if(node)handleDeploymentAction('deployment-unit',node);
 }
});
