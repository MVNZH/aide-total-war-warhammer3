/* Engine standalone for tests and browser. */
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const stageOf=t=>t<=20?0:t<=55?1:2;
const autoTier=t=>t<=20?2:t<=55?3:t<=85?4:5;
const GR={S:5,A:4,B:3,C:2,D:1};
const getRace=l=>DB[l.race];
function lordUnit(l,u){
 if(l.id!=='drycha'||!u||u.id!=='kin')return u;
 return {...u,tier:3};
}
const getUnit=(l,id)=>lordUnit(l,getRace(l).units.find(u=>u.id===id)||(String(id).startsWith("staff")?extraStaff(l).find(u=>u.id===id):undefined));
const phaseName=['Début de campagne','Milieu de campagne','Fin de campagne'];
const gradeFor=(l,u)=>l.id==='thorek'&&u.id==='q'?'S':u.grade;
function available(l,tier,excluded=[],withoutDlc=false){return getRace(l).units.map(u=>lordUnit(l,u)).filter(u=>(u.id!=='free'||l.id==='aranessa')&&u.tier<=tier&&(!['savage','savageBig'].includes(u.id)||l.id==='wurrzag')&&!excluded.includes(u.id)&&(!withoutDlc||!u.dlc)&&(u.id!=='kroak'||l.id==='gorrok')&&(u.id!=='isabella'||l.id==='vlad')&&(l.id!=='skarsnik'||['gob','arch','wolf','squig','night','rock','doom'].includes(u.id))&&(l.id!=='drycha'||['dry','kin','treeman'].includes(u.id)))}
function fit(u,enemy){return u.tags.filter(t=>enemy.tags.includes(t)).length}
function eligiblePhase(l,tier,phase){
 if(phase===2&&tier<3)return 1;
 return phase
}
function recommend(l,turn,tier,enemyKey,excluded=[],withoutDlc=false,stageOverride=null,playerLevel='intermediate',focus='auto'){
 const enemy=typeof tacticalEnemy==='function'?tacticalEnemy(enemyKey,focus):OPPONENTS[enemyKey]||OPPONENTS.balanced,phase=stageOverride??stageOf(turn),recipe=l.builds[eligiblePhase(l,tier,phase)],avail=available(l,tier,excluded,withoutDlc),byId=new Map(avail.map(u=>[u.id,u]));
 const out={},sub=[],unfilled=[];
 const bump=(id,n)=>{out[id]=(out[id]||0)+n};
 const ranks=u=>GR[gradeFor(l,u)]||0;
 for(const [id,n] of Object.entries(recipe))if(byId.has(id))bump(id,n);
 const planned=id=>out[id]||0;
 function replacement(u){
  const pool=avail.filter(v=>(v.role!=='artillery'||u.role==='artillery'&&planned(v.id)<2)&&
   (!['hero','caster'].includes(v.role)||!planned(v.id))&&(!['hero','caster'].includes(v.role)||v.role===u.role)&&(!['kroak','isabella'].includes(v.id)||!out[v.id]&&!recipe[v.id]));
  return pool.map(v=>({v,score:(v.role===u.role?14:0)+((['archer','gun','artillery'].includes(v.role)&&['archer','gun','artillery'].includes(u.role))?6:0)+(v.role==='front'&&u.role==='monster'?4:0)+ranks(v)*2+v.tags.filter(t=>u.tags.includes(t)).length-(out[v.id]||0)*.35})).sort((a,b)=>b.score-a.score)[0]?.v;
 }
 for(const [id,n] of Object.entries(recipe)){
  if(byId.has(id))continue
  const u=getUnit(l,id);let counts={};
  if(!u)continue;
  for(let i=0;i<n;i++){const alt=replacement(u);if(alt){bump(alt.id,1);counts[alt.id]=(counts[alt.id]||0)+1}else unfilled.push(id)}
  if(Object.keys(counts).length)sub.push({from:id,to:counts,reason:'Non disponible à ce niveau de recrutement ou selon tes exclusions.'});
 }
 const adjustments=[],learning=[];
 for(const [id,n] of Object.entries(out)){
  if(n<2||!['caster','hero'].includes(byId.get(id).role))continue;
  const pick=avail.filter(v=>v.role==='front'&&out[v.id]).sort((a,b)=>out[a.id]-out[b.id]||ranks(b)-ranks(a))[0];
  if(pick){out[id]=1;bump(pick.id,n-1);learning.push({from:id,to:pick.id});}
 }
 // A simpler plan keeps useful magic without overwhelming a beginner.
 if(playerLevel==='beginner'&&['gelt','miao'].includes(l.id)){
  const casters=Object.entries(out).filter(([id])=>getUnit(l,id)?.role==='caster');
  if(casters.length>1){for(const [id,n] of casters.slice(1)){const pick=avail.filter(v=>['front','archer','gun'].includes(v.role)&&v.id!=='tank').sort((a,b)=>ranks(b)-ranks(a)+Number(!!out[b.id])-Number(!!out[a.id])+(out[a.id]||0)*.15-(out[b.id]||0)*.15)[0];if(pick){delete out[id];bump(pick.id,n);learning.push({from:id,to:pick.id});}}}
 }
 const swap=(from,to)=>{
  if(!--out[from])delete out[from];
  bump(to,1);adjustments.push({from,to});
 };
 if(l.id==='gelt'&&phase===2&&out.rocket===2&&out.helblaster===1){
  if(focus==='mass')swap('helblaster','rocket');
  else if(focus==='monsters'||focus==='auto'&&enemyKey==='ogres')swap('rocket','helblaster');
 }
 if(enemy.tags.length){
  const limit=playerLevel==='advanced'?3:playerLevel==='beginner'?1:2;
  const needs=enemy.tags.filter(t=>!['hold','range'].includes(t));
  const coverage=t=>Object.entries(out).reduce((n,[id,count])=>n+(byId.get(id).tags.includes(t)?count:0),0);
  while(adjustments.length<limit){
   const gaps=needs.filter(t=>coverage(t)<(t==='artillery'||t==='fast'?2:4));
   if(!gaps.length)break;
   let best;
   for(const [id,n] of Object.entries(out)){
    const from=byId.get(id);
    if(n<=1||['caster','hero','artillery'].includes(from.role)||adjustments.some(a=>a.to===id))continue;
    for(const to of avail){
     const reserve=to.role!==from.role;
     if(reserve){
      if(adjustments.length||n<4||!['shock','monster','mobile','front','gun','archer'].includes(from.role))continue;
      if(!['mobile','shock','monster','gun','archer','front'].includes(to.role))continue;
      if(from.role==='front'&&Object.entries(out).reduce((a,[key,c])=>a+(byId.get(key).role==='front'?c:0),0)<=5)continue;
      if(playerLevel==='beginner'&&!out[to.id]&&to.role!=='front')continue;
     }
     if(to.id===id||ranks(to)<ranks(from)-1||(out[to.id]||0)>=6)continue;
     const gains=gaps.filter(t=>to.tags.includes(t)&&!from.tags.includes(t));
     if(!gains.length||reserve&&!gains.some(t=>coverage(t)<2))continue;
     const losses=from.tags.filter(t=>!to.tags.includes(t));
     if(losses.some(t=>needs.includes(t)&&coverage(t)<=4||['large','armor','hold','shield','fast','infantry'].includes(t)&&coverage(t)<=2))continue;
     const score=gains.length*5-(reserve?3:0)+ranks(to)-ranks(from)-(out[to.id]||0)*.3;
     if(!best||score>best.score)best={id,to:to.id,score};
    }
   }
   if(!best)break;
   swap(best.id,best.to);
  }
 }
 return {units:out,phase,unfilled,sub,adjustments,learning,tier,available:avail}
}
function diffBuild(a,b){const diff=[];for(const id of new Set([...Object.keys(a),...Object.keys(b)])){const n=(b[id]||0)-(a[id]||0);if(n)diff.push({id,n})}return diff.sort((a,b)=>b.n-a.n)}
