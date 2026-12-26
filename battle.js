/* Offline tactical brief produced by an external ChatGPT conversation. All content is untrusted. */
let battlePlan=null,battleRaw='',battleError='';
const BATTLE_ZONES=['front-gauche','front-centre','front-droite','milieu-gauche','milieu-centre','milieu-droite','arriere-gauche','arriere-centre','arriere-droite'];
const BATTLE_LABELS=['Avant gauche','Avant centre','Avant droite','Milieu gauche','Milieu centre','Milieu droite','Arrière gauche','Arrière centre','Arrière droite'];
const BATTLE_ROLES=['front','shock','archer','gun','artillery','mobile','monster','hero','caster','unknown'];
function battleText(x,max,required=true){
 if(typeof x!=='string'||x.length>max||required&&!x.trim())throw Error('Texte absent ou trop long.');
 return x.trim();
}
function parseBattle(raw){
 if(typeof raw!=='string'||raw.length>50000)throw Error('JSON trop volumineux (50 000 caractères maximum).');
 let x;try{x=JSON.parse(raw.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,'$1'))}catch{throw Error('Copie le bloc JSON complet, de la première accolade à la dernière.')}if(!isRecord(x)||own(x,'version')!==1)throw Error('Version de format non reconnue.');
 const groups=own(x,'units');
 if(!Array.isArray(groups)||!groups.length||groups.length>40)throw Error('La liste des unités doit contenir 1 à 40 groupes.');
 const units=groups.map(u=>{
  if(!isRecord(u)||!['ally','enemy'].includes(own(u,'side'))||!BATTLE_ZONES.includes(own(u,'zone'))||!BATTLE_ROLES.includes(own(u,'role'))||!Number.isInteger(own(u,'count'))||u.count<1||u.count>20)throw Error('Groupe d’unités invalide.');
  return {side:u.side,zone:u.zone,role:u.role,count:u.count,name:battleText(own(u,'name'),100),why:battleText(own(u,'why'),300)};
 });
 for(const side of ['ally','enemy']){const number=units.filter(u=>u.side===side).reduce((n,u)=>n+u.count,0);if(number>40)throw Error('Limite de 40 unités de chaque côté (renforts compris).')}
 const steps=own(x,'steps'),unknowns=own(x,'uncertainties');
 if(!Array.isArray(steps)||!steps.length||steps.length>6||!Array.isArray(unknowns)||unknowns.length>8)throw Error('Conseils ou incertitudes invalides.');
 return {terrain:battleText(own(x,'terrain'),200),units,steps:steps.map(s=>battleText(s,300)),uncertainties:unknowns.map(s=>battleText(s,250))};
}
function battlePrompt(){
 return 'Analyse cette capture de la fenêtre avant bataille dans Total War: WARHAMMER III. Mon seigneur : '+lord().name+'. Mon niveau : '+({beginner:'débutant',intermediate:'intermédiaire',advanced:'avancé'}[state.level])+'. N’invente aucune unité ni caractéristique de terrain illisible. Distingue placement ennemi supposé et unités confirmées. Oriente tous les groupes avec front=vers le milieu du champ, arrière=loin du milieu; gauche/droite vus par mon armée. Propose un déploiement adapté, explique pourquoi chaque groupe est là et donne 3 à 6 actions chronologiques pendant la bataille. Réponds uniquement en JSON brut conforme à cet exemple : '+JSON.stringify({version:1,terrain:'Ce que la capture permet de déterminer',units:[{side:'ally',zone:'front-centre',role:'front',count:1,name:'Nom exact visible',why:'Raison du placement'}],steps:['Action et raison'],uncertainties:['Élément non lisible ou hypothèse']})+'. side = ally ou enemy; zone = '+BATTLE_ZONES.join(', ')+'; role = '+BATTLE_ROLES.join(', ')+'. Regroupe les unités identiques; maximum 40 groupes au total, 40 unités par camp renforts inclus, count entier de 1 à 20. Chaque nom <=100 caractères; why et étapes <=300; terrain <=200; 8 incertitudes maximum <=250. Ne remplace pas un élément illisible par une supposition. Les positions ennemies sont toujours hypothétiques si non visibles sur la capture.';
}
function drawBattle(){
 const tiles=(side,reverse)=>{const zones=reverse?BATTLE_ZONES.slice(6).concat(BATTLE_ZONES.slice(3,6),BATTLE_ZONES.slice(0,3)):BATTLE_ZONES;return '<div class="battle-grid">'+zones.map(z=>'<div class="battle-cell"><small>'+BATTLE_LABELS[BATTLE_ZONES.indexOf(z)]+'</small>'+battlePlan.units.filter(u=>u.side===side&&u.zone===z).map(u=>'<details class="battle-unit role-'+u.role+'"><summary>'+u.count+'× '+esc(u.name)+'</summary><p>'+esc(u.why)+'</p></details>').join('')+'</div>').join('')+'</div>'}
 return '<section class="intro"><h2>Préparer ma bataille</h2><p>Un plan pédagogique, adapté à ta capture. Le terrain réel et les mouvements ennemis restent prioritaires.</p></section>'+
 '<div class="box"><h3>1. Analyse la capture avec ChatGPT</h3><p class="small-text spaced">Prends une capture de l’écran avant la bataille : liste des deux armées et aperçu de la carte. Ouvre ChatGPT, joins la capture et colle les instructions ci-dessous.</p><div class="row-actions"><button class="secondary" data-action="battle-copy">Copier les instructions</button><a class="secondary" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Ouvrir ChatGPT</a></div><p class="note" id="battle-copy-status" role="status"></p><h3 class="spaced">2. Colle la réponse JSON</h3><div class="field spaced"><label for="battle-json">Réponse de ChatGPT</label><textarea id="battle-json" maxlength="50000" rows="6" placeholder="Colle le JSON ici">'+esc(battleRaw)+'</textarea></div><div class="row-actions"><button class="secondary" data-action="battle-parse">Afficher le plan</button></div><p role="status" class="note">'+esc(battleError)+'</p></div>'+
 (battlePlan?'<div class="box spaced"><h3>3. Ton plan de déploiement</h3><p class="note">'+esc(battlePlan.terrain)+'</p><p class="battle-side enemy-side">Adversaire · placement hypothétique</p>'+tiles('enemy',true)+'<div class="battle-middle">Zone de contact</div>'+tiles('ally',false)+'<p class="battle-side ally-side">Ton armée · déploiement conseillé</p><p class="note">Déplie un groupe pour comprendre son placement. Les cases sont des zones relatives, non une carte réelle.</p></div><div class="box spaced"><h3>Pendant le combat</h3><ol class="steps">'+battlePlan.steps.map((s,i)=>'<li><span class="step-num">'+(i+1)+'</span>'+esc(s)+'</li>').join('')+'</ol>'+(battlePlan.uncertainties.length?'<h3 class="spaced">À vérifier en jeu</h3><ul>'+battlePlan.uncertainties.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'')+'<p class="note">Ce plan provient de la réponse importée, pas de données vérifiées par Forge & Front. Il ne modifie pas l’indice documentaire.</p></div>':'');
}
async function handleBattleAction(act){
 if(act==='battle-copy'){try{await navigator.clipboard.writeText(battlePrompt());$('#battle-copy-status').textContent='Instructions copiées.'}catch{battleError='Copie indisponible : sélectionne les instructions ci-dessous.';render();const area=document.createElement('textarea');area.value=battlePrompt();area.readOnly=true;$('#battle-copy-status').append(area);area.select()}return true}
 if(act==='battle-parse'){battleRaw=$('#battle-json').value;try{battlePlan=parseBattle(battleRaw);battleError='Plan chargé.'}catch(e){battlePlan=null;battleError='JSON refusé : '+String(e.message).slice(0,150)}render();return true}return false;
}
