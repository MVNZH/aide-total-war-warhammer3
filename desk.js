/* Extra armies of v1.4 saves: kept and exported as they are, no longer shown. The guide always reads the first one. */
const MISSIONS=['campaign','guard','support'],FUNDS=['low','mid','high'];
const PACKS=UNIT_PACKS;
const packNames=u=>(u.packs||[]).map(k=>PACKS[k]).join(' ou ');
// Several packs can open the same unit: it is out of reach only when all of them are unticked.
const packMissing=u=>!!u.packs?.length&&u.packs.every(k=>missingPacks.has(k));
const packLabel=(l,u)=>u.dlc?' · DLC · '+esc(packNames(u)||'accès à vérifier'):'';
const racePacks=l=>Object.keys(PACKS).filter(k=>rosterOf(l).some(u=>u.packs?.includes(k)));
let missingPacks=new Set();
try{const raw=JSON.parse(localStorage.getItem('ff-packs'));if(Array.isArray(raw))missingPacks=new Set(raw.filter(k=>typeof k==='string'&&Object.hasOwn(PACKS,k)))}catch{}
const chief=c=>c.role.includes('Seigneur')||['Seigneur Shugengan au Sang de Dragon','Prophète Gris','Héraut de Tzeentch'].includes(c.name);
const chiefs=l=>charactersFor(l).flatMap((c,i)=>chief(c)?[[String(i),c.name]]:[]);
const STAFF_ALIASES={scar:'Vétéran Scarifié Saurus',kroak:'Seigneur Kroak',isabella:'Isabella (avec Vlad)',cult:'Cultiste',alluress:'Tentatrice (Ombres)',gore:'Faucheur de Sang'};
const staffMatches=(u,name)=>STAFF_ALIASES[u.id]===name||u.name===name||u.name.startsWith(name+' (');
const staffCache=new Map();
function extraStaff(l){
 if(staffCache.has(l.id))return staffCache.get(l.id);
 const known=getRace(l).units.filter(u=>['hero','caster'].includes(u.role));
 const staff=charactersFor(l).flatMap((c,i)=>{
  if(chief(c)||c.name==='Aucun sorcier'||known.some(u=>staffMatches(u,c.name)))return [];
  return [{id:'staff'+i,name:c.name,en:'',role:spellOptions(l,c).length?'caster':'hero',tags:['hero','support'],tier:1,grade:'B',why:c.why,staff:true,unique:c.unique,packs:charPacks(c),dlc:charPacks(c).length>0}];
 });
 staffCache.set(l.id,staff);
 return staff;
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
   const n=Math.min(left,unique||u.unique?1:19,int(own(a.roster,u.id),1,19,0));
   if(n){roster[u.id]=n;left-=n}
  }
  const members=['lord',...chars.map((_,j)=>String(j))];
  for(const key of members){
   const rank=int(own(a.ranks,key),1,50,0),lore=own(a.lores,key);
   if(rank)ranks[key]=rank;
   if(typeof lore==='string'&&spellOptions(l,chars[Number(key)]||null).includes(lore))lores[key]=lore;
  }
  return {name:saveName(a.name).slice(0,32)||'Armée '+(i+1),mission:typeof a.mission==='string'&&MISSIONS.includes(a.mission)?a.mission:i?'guard':'campaign',
   budget:typeof a.budget==='string'&&FUNDS.includes(a.budget)?a.budget:i?'low':'high',leader,roster,ranks,lores,member:members.includes(a.member)?a.member:leader,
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
function deskChange(el,k){
 const v=el.value;
 if(k==='ffPack'&&Object.hasOwn(PACKS,v)){
  el.checked?missingPacks.delete(v):missingPacks.add(v);
  try{localStorage.setItem('ff-packs',JSON.stringify([...missingPacks]))}catch{saveNotice='Réglage DLC temporaire.'}
 }else return false;
 state.formationChoice='auto';persist();render();return true;
}
