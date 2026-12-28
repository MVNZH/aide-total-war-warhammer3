/* One campaign, multiple army plans. Mirror only the selected force into the legacy guide. */
const MISSIONS={campaign:'Conquête',guard:'Défense',support:'Renfort'};
const FUNDS={low:'Économe · I–II',mid:'Modéré · I–III',high:'Libre · I–V'};
const PACKS={
 hunter:['The Hunter & The Beast',1074320,'empire/huntsmen'],
 grim:['The Grim and the Grave',404013,'empire/flagellants'],
 queen:['The Queen & The Crone',779880,'elves/sisters','elves/shadow'],
 prophet:['The Prophet & The Warlock',965220,'skaven/ratling','skaven/jezzail'],
 silence:['The Silence & The Fury',1556110,'beastmen/ghorgon']
};
const packFor=(l,u)=>Object.keys(PACKS).find(k=>PACKS[k].includes(l.race+'/'+u.id));
const packLabel=(l,u)=>u.dlc?' · DLC · '+esc(PACKS[packFor(l,u)]?.[0]||'accès à vérifier'):'';
let missingPacks=new Set();
try{const raw=JSON.parse(localStorage.getItem('ff-packs'));if(Array.isArray(raw))missingPacks=new Set(raw.filter(k=>typeof k==='string'&&Object.hasOwn(PACKS,k)))}catch{}
const chief=c=>c.role.includes('Seigneur')||['Seigneur Shugengan','Seigneur gris','Héraut de Tzeentch'].includes(c.name);
const chiefs=l=>charactersFor(l).flatMap((c,i)=>chief(c)?[[String(i),c.name]]:[]);
function extraStaff(l){
 const known=getRace(l).units.filter(u=>['hero','caster'].includes(u.role));
 const aliases={scar:'Vétéran Scarifié',isabella:'Isabella (avec Vlad)',cult:'Cultiste',alluress:'Alluress (Ombres)',gore:'Bloodreaper'};
 return charactersFor(l).flatMap((c,i)=>{
  if(chief(c)||c.name==='Aucun sorcier'||known.some(u=>aliases[u.id]===c.name||u.name===c.name||u.name.startsWith(c.name+' (')))return [];
  return [{id:'staff'+i,name:c.name,en:'',role:spellOptions(l,c).length?'caster':'hero',tags:['hero','support'],tier:1,grade:'B',why:c.why,staff:true}];
 });
}
function cleanDesk(raw,l,legacy={}){
 const x=isRecord(raw)?raw:{},choices=chiefs(l),chars=charactersFor(l);
 const slots=Array.isArray(x.list)&&x.list.length?x.list.slice(0,20):[{...legacy,roster:legacy.custom?.[l.id],ranks:{lord:legacy.skillLevel}}];
 const list=slots.map((entry,i)=>{
  const a=isRecord(entry)?entry:{},leader=i?(choices.find(([id])=>id===a.leader)||choices[0])[0]:'lord';
  const roster={},ranks={},lores={};
  let left=19;
  for(const u of [...getRace(l).units,...extraStaff(l)]){
   const unique=['kroak','isabella'].includes(u.id);
   if(unique&&(i||l.id!==(u.id==='kroak'?'gorrok':'vlad')))continue;
   const n=Math.min(left,unique?1:19,int(own(a.roster,u.id),1,19,0));
   if(n){roster[u.id]=n;left-=n}
  }
  const members=['lord',...chars.map((_,j)=>String(j))];
  for(const key of members){
   const rank=int(own(a.ranks,key),1,50,0),lore=own(a.lores,key);
   if(rank)ranks[key]=rank;
   if(typeof lore==='string'&&spellOptions(l,chars[Number(key)]||null).includes(lore))lores[key]=lore;
  }
  return {name:saveName(a.name).slice(0,32)||'Armée '+(i+1),mission:typeof a.mission==='string'&&Object.hasOwn(MISSIONS,a.mission)?a.mission:i?'guard':'campaign',
   budget:typeof a.budget==='string'&&Object.hasOwn(FUNDS,a.budget)?a.budget:i?'low':'high',leader,roster,ranks,lores,member:members.includes(a.member)?a.member:leader,
   enemy:typeof a.enemy==='string'&&a.enemy!=='other'&&Object.hasOwn(OPPONENTS,a.enemy)?a.enemy:'balanced',
   strategyArmy:cleanArmySource(a.strategyArmy),strategyTerrain:cleanTerrain(a.strategyTerrain),strategyEnemyFocus:cleanEnemyFocus(a.strategyEnemyFocus),formationChoice:cleanFormation(a.formationChoice)};
 });
 return {list,index:int(x.index,0,list.length-1,0),step:int(x.step,0,5,0),researched:Array.isArray(x.researched)?[...new Set(x.researched.filter(i=>Number.isInteger(i)&&i>=0&&i<4))]:[]};
}
const force=()=>state.desk.list[state.desk.index];
const leaderName=l=>state.lordId===l.id&&state.desk.index?charactersFor(l)[Number(force().leader)]?.name||'Seigneur secondaire':l.name;
function mirrorArmy(target){
 const a=target.desk.list[target.desk.index];
 target.custom[target.lordId]={...a.roster};
 for(const k of ['enemy','strategyArmy','strategyTerrain','strategyEnemyFocus','formationChoice'])target[k]=a[k];
 target.skillChar=a.member;target.skillLevel=a.ranks[a.member]||1;target.spellLore=a.lores[a.member]||'';
}
function storeArmy(){
 const a=force();
 a.roster={...state.custom[state.lordId]};a.member=state.skillChar;
 a.ranks[a.member]=state.skillLevel;a.lores[a.member]=state.spellLore;
 for(const k of ['enemy','strategyArmy','strategyTerrain','strategyEnemyFocus','formationChoice'])a[k]=state[k];
}
function pickMember(id){
 storeArmy();state.skillChar=id;state.skillLevel=force().ranks[id]||1;state.spellLore=force().lores[id]||'';
}
function unavailable(l,i){
 return [...new Set([...(state.excluded[l.race]||[]),...getRace(l).units.filter(u=>missingPacks.has(packFor(l,u))).map(u=>u.id),...(i?['kroak','isabella']:[])])];
}
function deskPlan(l,a,i,turn=state.turn,limit=tier(),phase=stageOf(turn)){
 const cap={low:2,mid:3,high:5}[a.budget];
 const r=recommend(l,turn,Math.min(limit,cap),a.enemy,unavailable(l,i),state.noDlc,Math.min(phase,cap===2?0:cap===3?1:2),state.level,a.strategyEnemyFocus);
 if(a.mission==='campaign')return r;
 const guard=a.mission==='guard',want=guard?['front']:['mobile','archer'];
 const to=r.available.filter(u=>want.includes(u.role)).sort((u,v)=>(r.units[v.id]||0)-(r.units[u.id]||0))[0];
 const from=Object.keys(r.units).filter(id=>r.units[id]>=3&&(guard?['shock','mobile','archer','gun']:['front','shock']).includes(getUnit(l,id).role)).sort((x,y)=>r.units[y]-r.units[x])[0];
 if(to&&from&&(guard||roleCount(l,r.units).front>=6)){
  r.units[from]--;r.units[to.id]=(r.units[to.id]||0)+1;
  r.missionNote='Un régiment de '+getUnit(l,from).name+' cède sa place à '+to.name+(guard?' pour tenir plus longtemps.':' pour soutenir une autre ligne.');
 }
 return r;
}
function altBox(l,u){
 if(!u.dlc)return '';
 const candidates=available(l,tier(),blocked(),true).filter(v=>v.role===u.role||['archer','gun'].includes(u.role)&&['archer','gun'].includes(v.role));
 const score=v=>Number(v.role===u.role)*5+v.tags.filter(t=>u.tags.includes(t)).length+fit(v,OPPONENTS[state.enemy]);
 const v=candidates.sort((x,y)=>score(y)-score(x))[0];
 return '<details class="ff-alt"><summary>Alternative</summary>'+(v?'<strong>'+esc(v.name)+'</strong> · '+esc(v.why)+(state.custom[l.id]?.[u.id]?deskButton('swap','Remplacer un régiment',u.id+':'+v.id):''):'Aucun équivalent sans DLC répertorié à ce niveau.')+'</details>';
}

function deskButton(key,label,val='',extra=''){
 return '<button type="button" class="secondary" data-original data-desk="'+key+'" data-val="'+esc(val)+'" '+extra+'>'+esc(label)+'</button>';
}
function deskAction(b){
 const {desk:key,val:v}=b.dataset,d=state.desk,l=lord(),a=force();storeArmy();
 if(key==='savePanel'){const el=$('[data-fold="save"]');el.open=true;el.scrollIntoView({block:'center'});return}
 if(key==='journey'){showJourney(Number(v));return}
 if(key==='close'||key==='finish'){if(key==='finish'){d.step=0;persist()}document.querySelector('#ff-dialog').close();render();return}
 if(key==='lang'){englishNames=!englishNames;try{localStorage.setItem('ff-lang',englishNames?'en':'fr')}catch{}render();return}
 if(key==='add'&&d.list.length<20){
  d.list.push(cleanDesk({list:[{},{}]},l).list[1]);d.index=d.list.length-1;force().name='';
  let n=d.list.length;while(d.list.some(x=>x.name==='Armée '+n))n++;force().name='Armée '+n;
 }else if(key==='pick'&&d.list[Number(v)])d.index=Number(v);
 else if(key==='delete'&&d.index){
  if(!window.confirm('Retirer cette armée et ses réglages de la campagne ?'))return;
  d.list.splice(d.index,1);d.index=0;
 }else if(key==='swap'){
  const [id,to]=v.split(':');
  if(!a.roster[id]||!getUnit(l,id)?.dlc||!available(l,tier(),blocked(),true).some(u=>u.id===to))return;
  if(!--a.roster[id])delete a.roster[id];a.roster[to]=(a.roster[to]||0)+1;a.formationChoice='auto';
 }else if(key==='research'&&/^[0-3]$/.test(v)){
  const i=Number(v);d.researched=d.researched.includes(i)?d.researched.filter(j=>j!==i):[...d.researched,i];
 }else if(key==='rename'){
  a.name=saveName($('#ff-name').value).slice(0,32)||a.name;
 }
 mirrorArmy(state);persist();render();
}
function deskChange(el,k){
 const a=force(),v=el.value;
 if(k==='ffMission'&&Object.hasOwn(MISSIONS,v))a.mission=v;
 else if(k==='ffBudget'&&Object.hasOwn(FUNDS,v))a.budget=v;
 else if(k==='ffLeader'&&state.desk.index&&chiefs(lord()).some(([id])=>id===v)){a.leader=v;pickMember(v)}
 else if(k==='ffPack'&&Object.hasOwn(PACKS,v)){
  el.checked?missingPacks.delete(v):missingPacks.add(v);
  try{localStorage.setItem('ff-packs',JSON.stringify([...missingPacks]))}catch{saveNotice='Réglage DLC temporaire.'}
 }else return false;
 state.formationChoice='auto';persist();render();return true;
}
const ffField=(k,title,opts,v)=>field(k,title,select(k,Array.isArray(opts)?opts:Object.entries(opts),v));
function ffFold(id,icon,title,hint,body){
 return '<details class="ff-pane" data-fold="'+id+'"><summary>'+art(icon)+'<span><strong>'+esc(title)+'</strong><small>'+esc(hint)+'</small></span></summary><div class="ff-content">'+body+'</div></details>';
}
function ffPacks(l){
 return '<p>Décoche les extensions que tu ne possèdes pas. Le guide ajuste les propositions sur ce navigateur et garde tes unités saisies.</p>'+
 Object.entries(PACKS).map(([k,[name,app]])=>'<div class="ff-pack"><label><input type="checkbox" data-control="ffPack" value="'+k+'" '+(missingPacks.has(k)?'':'checked')+'> '+esc(name)+'</label><a class="highlight" href="https://store.steampowered.com/app/'+app+'/" target="_blank" rel="noopener noreferrer">Steam ↗</a></div>').join('')+
 '<label><input type="checkbox" data-control="noDlc" '+(state.noDlc?'checked':'')+'> Écarter toutes les unités signalées DLC</label><p class="note">Catalogue partiel. Les variantes, héros et accès de faction sont à contrôler en jeu.</p>'+
 getRace(l).units.filter(u=>u.dlc).map(u=>'<div class="ff-unit"><strong>'+esc(u.name)+'</strong>'+packLabel(l,u)+altBox(l,u)+'</div>').join('');
}
function memberUnit(l,c){
 if(!c||chief(c))return null;
 const matches={scar:'Vétéran Scarifié',isabella:'Isabella (avec Vlad)',cult:'Cultiste',gore:'Bloodreaper'};
 return [...getRace(l).units,...extraStaff(l)].find(u=>['hero','caster'].includes(u.role)&&(u.name===c.name||u.name.startsWith(c.name+' (')||matches[u.id]===c.name));
}
function ffStaff(l){
 const a=force(),chars=charactersFor(l),c=chars[Number(state.skillChar)]||null;
 const members=[[a.leader,leaderName(l)+' · commandement'],...chars.flatMap((h,i)=>{
  if(chief(h)||h.name==='Aucun sorcier'||(h.name==='Seigneur Kroak'&&(l.id!=='gorrok'||state.desk.index))||(h.name.startsWith('Isabella')&&(l.id!=='vlad'||state.desk.index)))return [];
  const u=memberUnit(l,h);
  return [[String(i),h.name+(u&&a.roster[u.id]?' · présent':'')]];
 })];
 if(!members.some(([id])=>state.skillChar===id))members.push([state.skillChar,(c?.name||l.name)+' · consultation']);
 const unit=memberUnit(l,c),n=unit?a.roster[unit.id]||0:0;
 const canAdd=unit&&sum(a.roster)<19&&(unit.staff||available(l,tier(),blocked(),state.noDlc).some(u=>u.id===unit.id))&&(!n||!['kroak','isabella'].includes(unit.id));
 const quick=unit?'<div class="ff-row"><b>'+n+' dans cette armée</b>'+(n?'<button class="plain" data-edit="'+unit.id+'" data-delta="-1">Retirer</button>':'')+(canAdd?'<button class="secondary" data-edit="'+unit.id+'" data-delta="1">Ajouter</button>':!n?'<small>Vérifie les places et le recrutement.</small>':'')+'</div>':'';
 return '<div class="form-grid">'+ffField('skillChar','Personnage',members,state.skillChar)+field('skillLevel','Niveau actuel','<input id="skillLevel" data-control="skillLevel" type="number" min="1" max="50" value="'+state.skillLevel+'" inputmode="numeric">')+
 '</div>'+quick+'<p class="note">Vérifie le déblocage en jeu. Le niveau et le domaine sont mémorisés par type de personnage et par armée.</p>'+
 (skillPlanFor(l,c)?drawPreciseSkills(l,c,state.skillLevel):focusCard('Priorité · arbre à vérifier',c?c.skill:l.skills[state.skillLevel<=12?0:state.skillLevel<=28?1:2],c?.why||l.tip))+
 (magicChoices(l).some(m=>m.id===state.skillChar)?drawSpellGuide(l,c):'');
}
function ffExpansion(){
 const n=state.desk.list.length;
 if(state.strategyEconomy==='negative'||state.strategyEconomy==='tight')return ['Diffère les recrutements','Conserve assez de trésorerie pour remplacer les pertes. Un renfort permanent peut immobiliser le budget de ton armée principale.'];
 if(state.strategyFronts==='multiple'&&state.strategyEconomy==='stable')return ['Prépare une '+(n+1)+'ᵉ armée si un front reste découvert','Commence par une petite défense près d’une garnison. Les renforts libèrent ton armée de conquête sans exiger vingt unités.'];
 return ['Vérifie la frontière avant de recruter','Si ton armée arrive trop tard pour défendre une ville et que tes revenus couvrent l’entretien, envisage une force locale. Sinon, améliore les régiments déjà engagés.'];
}
function ffUnits(l,r){
 const v=state.custom[l.id]||{},diff=diffBuild(v,r.units);
 const gains=diff.filter(x=>x.n>0).slice(0,3);
 return '<p>'+esc(r.missionNote||({guard:'Protège une garnison et garde une réserve. Le temps gagné permet aux renforts d’arriver.',support:'Arrive avec l’armée principale et profite des flancs déjà engagés.',campaign:l.tip})[force().mission])+'</p>'+
 '<div class="ff-row"><h3>Composition visée · '+(1+sum(r.units))+'/20</h3><button class="plain" data-action="edit-tactical-army">Modifier mes effectifs ↓</button></div>'+Object.entries(r.units).map(([id,n])=>{
  const u=getUnit(l,id);return '<div class="ff-unit"><b>'+n+' × '+esc(u.name)+'</b>'+packLabel(l,u)+'<small>'+esc(u.why)+'</small><details><summary>Recrutement et évolution</summary><p>'+recruitmentHint(l,u.id)+'</p><p>'+esc(KEEP_RULE[u.role]||u.why)+'</p>'+unitReference(l,u.id)+'</details>'+altBox(l,u)+'</div>';
 }).join('')+accessNote(l,r)+matchupAdvice(l,r,tacticalEnemy(state.enemy,state.strategyEnemyFocus))+
 (gains.length?'<h3>Prochains renforts à envisager</h3><p>'+gains.map(x=>'+'+x.n+' '+esc(getUnit(l,x.id).name)).join(' · ')+'</p>':'')+
 drawEditor(l,r)+'<h3>Évolution possible</h3>'+future(l,sum(v)?v:r.units,r);
}
function drawDesk(l){
 const a=force(),d=state.desk,r=rec(),n=sum(state.custom[l.id]||{}),t=currentTactics(l,r.units),tech=ffTech(l),m=mechanic(l),p=campaignPriority(l,state.turn,state.strategyFronts,state.strategyEconomy,state.strategyReadiness);
 const controls='<div class="form-grid">'+(d.index?ffField('ffLeader','Commandant',chiefs(l),a.leader):'')+ffField('ffMission','Mission',MISSIONS,a.mission)+ffField('ffBudget','Budget indicatif',FUNDS,a.budget)+planField().replace('id="enemy"','id="deskEnemy"').replace('for="enemy"','for="deskEnemy"')+'</div>';
 const [task,why]=ffExpansion();
 const setup='<div class="ff-row"><label>Nom de l’armée<input id="ff-name" maxlength="32" value="'+esc(a.name)+'"></label>'+deskButton('rename','Renommer')+(d.index?deskButton('delete','Supprimer'):'')+'</div>'+controls+'<p class="note">Le budget limite les paliers de la proposition. Les coûts réels et les capacités dépendent de ta partie.</p>';
 const front='<div class="form-grid">'+ffField('strategyFronts','Fronts ouverts',{unknown:'À évaluer',one:'Un seul',multiple:'Plusieurs',none:'Aucun'},state.strategyFronts)+ffField('strategyEconomy','Finances',{unknown:'À évaluer',stable:'Stables',tight:'Serrées',negative:'Déficitaires'},state.strategyEconomy)+'</div>';
 const save='<label>Nom de la campagne<input id="save-name" maxlength="80" value="'+esc(activeItem()?.name||l.name)+'"></label><div class="ff-row"><button class="secondary" data-action="campaign-save">'+(activeItem()?'Enregistrer une copie':'Enregistrer la campagne')+'</button><button class="plain" data-action="campaign-export" '+(!campaigns.length?'disabled':'')+'>Exporter mes parties</button></div><label>Importer un fichier JSON<input type="file" id="campaign-import" accept=".json,application/json"></label><p class="note">'+esc(saveNotice||'Enregistre ta campagne avant l’export. La reprise se fait dans Mes parties.')+'</p>';
 return '<section class="ff-desk"><div class="box-head"><h2>Mes armées</h2>'+deskButton('journey',d.step?'Reprendre le parcours':'Bien démarrer',d.step,'aria-haspopup="dialog"')+'</div><dialog id="ff-dialog" aria-labelledby="ff-step"></dialog>'+
 (!activeItem()&&d.list.length>1?'<p class="note">Enregistre cette campagne avant de changer de seigneur. <button class="plain" data-desk="savePanel">Sauvegarder ↓</button></p>':'')+'<div class="ff-row">'+d.list.map((x,i)=>deskButton('pick',x.name,i,'aria-pressed="'+(i===d.index)+'"')).join('')+(d.list.length<20?deskButton('add','+ Armée'):'')+'</div>'+
 '<div class="ff-banner"><div>'+art('command')+'<div><h3>'+esc(leaderName(l))+'</h3><small>'+MISSIONS[a.mission]+' · '+esc(a.enemy==='balanced'?'Polyvalente':OPPONENTS[a.enemy].name)+' · '+(n?(n+1)+'/20 saisis':'Plan conseillé')+'</small></div></div><details data-fold="setup"><summary>Configurer</summary>'+setup+'</details></div>'+
 '<div class="ff-grid"><div>'+ffFold('units','front','Effectifs et améliorations',(sum(r.units)+1)+'/20 conseillés · '+FUNDS[a.budget],ffUnits(l,r))+
 ffFold('staff','caster','Compétences et sorts',(charactersFor(l)[Number(state.skillChar)]?.name||l.name)+' · Niv. '+state.skillLevel,ffStaff(l))+
 ffFold('formation','mobile','Placement en bataille',t.ranks.selected.formation.name,formation(l,r.units))+
 ffFold('packs','archer','DLC et alternatives',state.noDlc?'Sans DLC signalés':missingPacks.size+' extension(s) écartée(s)',ffPacks(l))+'</div><div>'+
 ffFold('mechanic','command',m[0],p.task,'<h3>'+esc(m[1])+'</h3><p>'+esc(m[2])+'</p>'+mechanicSource(l)+'<h3>'+esc(p.task)+'</h3><p>'+esc(p.explanation)+' '+esc(p.specific||p.race[1])+'</p>'+front+'<h3>'+esc(task)+'</h3><p>'+esc(why)+'</p>')+
 ffFold('tech','book','Technologies',tech.title,tech.body)+ffFold('province','province','Bâtiments',specialProvince(l)?.title||PROVINCE_ROLES.find(([id])=>id===state.provinceRole)?.[1],drawProvinceProgression(l))+
 ffFold('save','hero','Sauvegarde et transfert',activeItem()?.name||'Enregistrer cette campagne',save)+'</div></div>'+languageChoice()+'</section>';
}

// TW Database, technology trees 9.0.6. Indicative French labels and editorial priorities.
const TECH_PATHS={"dwarfs":[["Heavy Quernstones","Meules lourdes","Croissance des provinces","early"],["Marching Songs","Chants de marche","Vitesse de l’infanterie","front"],["Vanguard Proficiency","Maîtrise de l’avant-garde","Armure des arbalétriers et rôdeurs","archer"]],
"empire":[["State Troop Standards","Étendards des troupes régulières","Recrutement de l’infanterie à un rang supérieur","front"],["Mass-Produced Small Ammunition","Munitions de petit calibre en série","Munitions des unités de tir","archer gun"],["Ordnance Canisters","Caissons d’artillerie","Munitions d’artillerie +20 %, coût de recrutement −5 %","artillery"],["Improved Cavalry Armour","Armure de cavalerie améliorée","Armure et résistance aux projectiles de la cavalerie","mobile"]],
"elves":[["Call the Great Herds","Appel des grands troupeaux","Vitesse des patrouilleurs, heaumes d’argent et princes dragons","mobile"],["Awakening the Ancient Ones","Réveil des anciens","Recrutement moins cher pour dragons et wyrms marins","monster"],["Gemsetting","Sertissage","Revenus industriels","eco"]],
"cathay":[["Grace of Xen Yang","Grâce de Xen Yang","Reconstitution de toutes les armées","early"],["Dragon Scales","Écailles de dragon","Entretien allégé pour toutes les armées","eco"],["Drill Training","Exercices militaires","Armure en mêlée","front shock"]],
"skaven":[["Ferocious Plans","Plans féroces","Capacité de recrutement locale","early"],["Ruthless Plans","Plans impitoyables","Production de nourriture","eco"],["Devious Plans","Plans sournois","Entretien des esclaves skavens réduit","front"]],
"lizards":[["Tablet of Order","Tablette de l’ordre","Contrôle provincial","early"],["Sequence of Weapon Crafting","Séquence de fabrication d’armes","Dégâts des Saurus","front"],["Sequence of Purpose","Séquence de la vocation","Dégâts des skinks, dont les caméléons","archer"]],
"vampires":[["Unnatural Resilience","Résilience surnaturelle","Résistance aux tirs des loups funestes et chauves-souris","mobile"],["Rotten Gifts","Dons putrides","Résistance physique des zombies","front"],["Barrow-Wrought Arms","Armes des tertres","Armure des gardes des cryptes","shock"]],
"slaanesh":[["Frustrated Affinity","Affinité contrariée","Blocage des projectiles par les démonettes","shock"],["Eternal Agony","Agonie éternelle","Reconstitution plus rapide","early"],["Dazzling Sturdiness","Robustesse éblouissante","Armure des monstres et bêtes","monster"]],
"khorne":[["Gift of Defiance","Don de défiance","Revenus du butin de bataille","eco"],["Spread Rage","Propagation de la rage","Colonisation automatique des ruines plus probable","early"],["Slaughterer’s Pride","Fierté du massacreur","Capacité de rage pour les armées","front shock"]],
"beastmen":[["Plight of the No-Horns","Malheur des sans-cornes","Attaque des ungors et lanciers ungors","front"],["The Unnatural Order","Ordre contre nature","Charge des gors et variantes","shock"],["Days of Wrath","Jours de colère","Armure des minotaures","monster"]],
"bretonnia":[["Economic Investment","Investissement économique","Croissance et revenus des colonies","eco"],["The Chivalric Code","Code de chevalerie","Chevalerie et armure des personnages intégrés","early"],["Leaders of Men Diplomacy","Meneurs d’hommes","Relations notamment avec l’Empire et Kislev","diplomacy"]],
"chorfs":[["Stronghold Syndrome","Syndrome de la forteresse","Attaque des travailleurs et de l’infanterie hobgobeline","front"],["The Call to War","Appel à la guerre","Commandement de l’infanterie naine du Chaos au contact","shock"],["Reduced Rations","Rations réduites","Entretien allégé pour toutes les armées","eco"]],
"darkelves":[["Black Iron Armour","Armure de fer noir","Armure des lanciers, affrelames et traits noirs","front"],["Forged to Kill","Forgés pour tuer","Puissance de tir des traits noirs et de certains corsaires","archer"],["Chartered Piracy","Piraterie autorisée","Entretien des corsaires réduit","eco"]],
"greenskins":[["More Grub","Plus de bouffe","Commandement des gobelins","front"],["Betta Arrer 'Eads","Meilleures pointes de flèches","Puissance de tir de l’infanterie","archer"],["Spider Worship","Culte des araignées","Attaque des chevaucheurs d’araignées","mobile"]],
"kislev":[["Convalescence","Convalescence","Croissance et reconstitution","early"],["Hooked Axe Blades","Lames de hache crochues","Défense en mêlée des kossars","front archer"],["Lens Crafters","Fabricants de lentilles","Vision accrue autour des colonies","diplomacy"]],
"norsca":[["Running With the Hound","Courir avec le chien","Attaque des maraudeurs à pied","front"],["As the Serpent","Tel le serpent","Expérience des unités","early"],["Dreams Become Real","Les rêves deviennent réalité","Résistance aux sorts contre les factions de Tzeentch","caster"]],
"nurgle":[["Carcinogenic","Croissance cancéreuse","Croissance de toutes les provinces","early"],["Contaminating Claws","Griffes contaminantes","Résistance aux tirs des volants","mobile"],["Curse of the Slug","Malédiction de la limace","Entretien réduit et rang de recrutement","eco"]],
"ogres":[["Ogre Breath","Souffle ogre","Commandement des buffles ogres","front"],["Camp Huddle","Regroupement des camps","Limite de camps augmentée","eco"],["Dinner Gong","Gong du dîner","Croissance","early"]],
"tomb":[["Wisdom of the First Dynasty","Sagesse de la première dynastie","Une armée supplémentaire, compare les capacités de héros","early"],["Wisdom of the Second Dynasty","Sagesse de la deuxième dynastie","Une armée supplémentaire, compare les prérequis","eco"],["Wisdom of the Third Dynasty","Sagesse de la troisième dynastie","Une armée supplémentaire, compare les coûts","diplomacy"]],
"tzeentch":[["Thaumatic Locus","Foyer thaumaturgique","Capacité de réserve des Vents de magie","caster"],["Warpflame Formulae","Formules de feu mutant","Puissance de tir des incendiaires","archer gun"],["Endless Mutation","Mutation sans fin","Reconstitution des déchus de Tzeentch","front"]],
"coast":[["Dominion Over Mortals","Emprise sur les mortels","Contrôle des territoires","early"],["The Pirate Code","Code des pirates","Recrutement de seigneurs moins cher","eco"],["Serrated Harpoon","Harpon dentelé","Bonus contre les grandes cibles pour les matelots zombies à armes d’hast","front"]],
"warriors":[["Inscribed Chaos Armour","Armure du Chaos gravée","Armure des guerriers du Chaos et élus","front"],["Scrutiny of the Dark Gods","Regard des dieux sombres","Expérience des maraudeurs","early"],["Herald of Doom","Héraut de la ruine","Charge des dragons-ogres et shaggoths","monster"]],
"wood":[["Isha, the Mother","Isha, la Mère","Reconstitution des dryades et lémures","front monster"],["Estreath, Lord of Hunger","Estreath, seigneur de la faim","Entretien réduit des elfes","eco"],["Morai-Heg, the Crone","Morai-Heg, la Vieille","Vision accrue autour des colonies","diplomacy"]]};
// Restrict family-specific effects to matching catalogue entries. No estimated stats.
const TECH_UNITS={
 dwarfs:{2:'q'},elves:{0:'riders princes',1:'dragon'},skaven:{2:'slave'},
 lizards:{1:'saurus spears',2:'skink skirm cham'},vampires:{0:'bats',1:'zombie',2:'grave gravegw'},
 slaanesh:{0:'daemon exalted',2:'fiends keeper'},beastmen:{0:'ungor',1:'gor',2:'mino'},
 chorfs:{0:'lab hob',1:'war guard'},darkelves:{0:'spear shard bleak',1:'shard',2:'cors'},
 greenskins:{0:'gob arch night',2:'spider'},kislev:{1:'kos ksp arm'},norsca:{0:'mar spear'},
 nurgle:{1:'fly'},ogres:{0:'bull dual'},tzeentch:{1:'flam',2:'for'},coast:{2:'pole'},
 warriors:{0:'war halb gw chosen chgw chhal',1:'mar great',2:'dragonOgre'},wood:{0:'dry kin treeman',1:'et glade star rider ward way wild'}
};
function ffTech(l){
 const d=state.desk,counts={},ids={};let planned=0;
 d.list.forEach((a,i)=>{
  const roster=i===d.index?state.custom[l.id]||{}:a.roster;
  if(!sum(roster))planned++;
  const army=sum(roster)?roster:deskPlan(l,a,i).units,roles=roleCount(l,army);
  for(const [id,n] of Object.entries(army))ids[id]=(ids[id]||0)+n;
  for(const [key,n] of Object.entries(roles))counts[key]=(counts[key]||0)+n;
 });
 const data=TECH_PATHS[l.race];
 if(!data)return {title:getRace(l).tech[0],body:'<p>Axes à vérifier en campagne. Aucun arbre classique confirmé ici.</p>'+getRace(l).tech.map(t=>'<p>'+esc(t)+'</p>').join('')};
 const rows=data.map(([en,title,effect,tags],i)=>{
  const targets=TECH_UNITS[l.race]?.[i]?.split(' ');
  const n=targets?targets.reduce((s,k)=>s+(ids[k]||0),0):tags.split(' ').reduce((s,k)=>s+(counts[k]||0),0),done=d.researched.includes(i);
  const score=targets?n/d.list.length:tags==='eco'?(state.strategyEconomy==='tight'||state.strategyEconomy==='negative'?50:d.list.length>1?6:1):tags==='early'&&state.turn<=20?5:n/d.list.length;
  const why=n?n+(targets?' régiment(s) ciblé(s) dans tes armées.':' régiment(s) de rôles proches. Vérifie les variantes éligibles.'):targets?'Aucune unité correspondante pour le moment.':tags==='eco'?'Compare le gain à la charge de tes armées.':tags==='early'?'À envisager pour stabiliser le départ.':'À retenir si le besoin se présente.';
  return {title,score,done,html:'<div class="ff-unit"><b>'+esc(title)+'</b><small data-original>'+esc(en)+'</small><p>'+esc(effect)+'. '+esc(why)+'</p>'+deskButton('research',done?'Déjà acquise ✓':'Marquer acquise',i,'aria-pressed="'+done+'"')+'</div>'};
 }).sort((a,b)=>a.done-b.done||b.score-a.score);
 return {title:rows.find(x=>!x.done&&x.score>0)?.title||(rows.every(x=>x.done)?'Sélection terminée':'Comparer les options'),body:'<p>Priorité indicative pour '+d.list.length+' armée(s), dont '+planned+' sur plan conseillé. Vérifie les prérequis avant de lancer une recherche.</p>'+rows.map(x=>x.html).join('')+'<a class="highlight" href="'+safeHref('https://twdatabase.com/technologies/'+RECRUIT_FACTS[l.race].slug)+'" target="_blank" rel="noopener noreferrer">Arbre complet · TW Database 9.0.6 ↗</a>'};
}

const FF_MECHANICS={
 empire:'Diplomatie impériale|Préserve un voisin utile.|Une alliance locale peut sécuriser une route sans immobiliser de troupes.',
 dwarfs:'Forge et rancunes|Choisis une rancune sur ton axe de marche.|Un détour coûte des tours de défense et de développement.',
 skaven:'Nourriture|Garde une réserve avant une conquête.|Une occupation ambitieuse peut épuiser ta marge pour la suivante.',
 cathay:'Caravanes|Compare le danger des routes avant un départ.|Une livraison plus sûre finance ton développement.',
 elves:'Influence|Choisis une frontière à stabiliser.|Améliorer une relation clé peut libérer une armée.',
 lizards:'Réseau géomantique|Consolide les provinces voisines.|Des centres proches sont plus faciles à protéger ensemble.',
 vampires:'Résurrection|Repère les sites de grandes batailles.|Les levées locales peuvent éviter un retour à ta base.',
 slaanesh:'Séduction|Cible une pièce qui menace ton flanc.|Retirer un contre est parfois plus utile qu’ajouter des dégâts.',
 khorne:'Élan offensif|Prépare le combat suivant avant la victoire.|Une route courte limite les temps morts.',
 beastmen:'Pierres des hardes|Compare les cibles autour du site.|Plusieurs batailles proches valorisent la même zone.',
 bretonnia:'Économie paysanne|Vérifie la limite avant une nouvelle levée.|Une défense trop nombreuse peut fragiliser tes finances.',
 chorfs:'Industrie|Équilibre matières premières et usines.|Une usine sans approvisionnement ne résout pas une pénurie.',
 daemons:'Gloire|Choisis un rôle manquant avant de te spécialiser.|Une nouvelle option doit compléter tes forces actuelles.',
 darkelves:'Arches noires|Suis les côtes si ton arche peut accompagner l’offensive.|Tu gardes un appui près du front.',
 greenskins:'Waaagh!|Choisis une cible que tu peux atteindre à temps.|Un trajet trop long gaspille ton élan.',
 kislev:'Défense des frontières|Garde une route entre tes villes clés.|Un renfort central peut couvrir deux approches.',
 norsca:'Raids|Prépare un itinéraire de retour.|Une expédition rentable peut laisser ton port sans défense.',
 nurgle:'Cycles de recrutement|Anticipe la prochaine levée.|Une réserve prête évite de retarder une offensive.',
 ogres:'Camps|Choisis un emplacement derrière le front.|Ton soutien reste accessible sans être directement exposé.',
 tomb:'Dynasties|Compare capacité d’armée et unités réellement disponibles.|Un commandant supplémentaire a besoin de troupes.',
 tzeentch:'Grimoires|Identifie le blocage avant de dépenser.|Garder une réserve protège tes options diplomatiques.',
 undead:'Déblocages de campagne|Consulte les conditions de tes prochains déblocages.|Les priorités de recrutement dépendent des options ouvertes.',
 coast:'Navigation|Prévois une escale sûre.|Elle te laisse le temps de renouveler tes troupes.',
 warriors:'Forteresses noires|Défends les points qui soutiennent ton recrutement.|Une garnison dispersée affaiblit ta force de frappe.',
 wood:'Santé des forêts|Regarde les territoires bordant la forêt.|Contrôler les approches protège ton cœur économique.',
 gelt:'Collèges de magie|Emmène un sorcier dans l’armée de Gelt.|Les batailles avec des sorciers rapportent des essais arcaniques. Leur nombre compte. Recrute un domaine complémentaire, par exemple la Vie pour soigner. Les sorciers partagent la réserve de magie.',
 thorek:'Forge des artefacts|Compare les fragments proches de tes objectifs.|Réunir les pièces au passage évite une longue expédition.',
 ikit:'Atelier interdit|Renforce l’équipe d’armes que tu utilises le plus.|Un bonus répété est plus rentable qu’une option rarement déployée.',
 elspeth:'École impériale d’artillerie|Améliore les armes que tu peux protéger.|Plus de puissance ne sert à rien si la cavalerie atteint tes pièces.',
 grom:'Chaudron|Choisis une recette pour tes gobelins présents.|Un effet collectif vaut surtout par le nombre de bénéficiaires.',
 skarbrand:'Enchaîner les batailles|Garde une cible accessible après le premier choc.|N’engage pas un combat de plus si tes unités clés sont épuisées.',
 miao:'Grand Bastion|Surveille les portes avant de quitter la région.|Le délai de retour peut coûter une défense.'
};
function mechanic(l){return (FF_MECHANICS[l.id]||FF_MECHANICS[l.race]).split('|')}
function mechanicSource(l){
 const url=l.id==='gelt'?'https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/14-thrones-of-decay-introducing-elspeth-von-draken':l.campaignUrl||l.source;
 return '<p class="note">'+(l.id==='gelt'?'Creative Assembly · refonte 5.0':'Conseil de campagne · vérifie les exceptions de ta faction')+(safeHref(url)!=='#'?' · <a class="highlight" target="_blank" rel="noopener noreferrer" href="'+safeHref(url)+'">Référence ↗</a>':'')+'</p>';
}
function journey(l){
 const m=mechanic(l),special=specialProvince(l),s=special?.steps[0],p=s?null:provinceTimeline(l,'capital')[0];
 const u=available(l,tier(),unavailable(l,0),state.noDlc).find(x=>l.builds[0][x.id]);
 return [
 ['Lire le départ',l.desc,LORD_CAMPAIGN[l.id]||RACE_CAMPAIGN[l.race][1],'Si ta situation de départ diffère, repère d’abord la menace la plus proche.'],
 ['Choisir le premier combat','Isole une armée qui menace ton territoire.',l.tip,'Si elle reçoit des renforts, recule vers une garnison et observe son déplacement.'],
 [m[0],m[1],m[2],'Si la mécanique est encore bloquée, garde tes ressources pour le prochain palier.'],
 ['Construire',s?s[0]:p.title,s?s[1]:p.why,'Si une attaque est imminente, vérifie le délai de construction avant de dépenser.'],
 ['Recruter',u?'Examine les '+u.name+' pour ton armée principale.':'Conserve tes troupes disponibles.',u?.why||l.tip,'Si ce rôle est déjà couvert, finance plutôt le maillon faible.'],
 ['Préparer la suite',...ffExpansion(),'Reviens sur cette décision après ta prochaine guerre ou une variation de revenus.']
 ];
}
function showJourney(i){
 const el=$('#ff-dialog'),steps=journey(lord()),[title,what,why,other]=steps[i];
 state.desk.step=i;persist();
 el.innerHTML=frenchView('<div class="box-head"><small>'+esc(lord().name)+' · '+(i+1)+' / 6</small>'+deskButton('close','Fermer')+'</div><progress max="6" value="'+(i+1)+'"></progress><h2 tabindex="-1" id="ff-step">'+esc(title)+'</h2><h3>'+esc(what)+'</h3><p>'+esc(why)+'</p><p class="note">'+esc(other)+'</p><div class="ff-row">'+(i?deskButton('journey','Retour',i-1):'')+(i<5?deskButton('journey','Suivant →',i+1):deskButton('journey','Revoir',0)+deskButton('finish','Terminer'))+'</div>');
 if(!el.open){el.oncancel=()=>{el.close();render()};el.showModal();}el.querySelector('h2').focus();
}
