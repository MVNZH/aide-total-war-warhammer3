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
const getUnit=(l,id)=>lordUnit(l,getRace(l).units.find(u=>u.id===id));
const phaseName=['Début de campagne','Milieu de campagne','Fin de campagne'];
const gradeFor=(l,u)=>l.id==='thorek'&&u.id==='q'?'S':u.grade;
function available(l,tier,excluded=[],withoutDlc=false){return getRace(l).units.map(u=>lordUnit(l,u)).filter(u=>(u.id!=='free'||l.id==='aranessa')&&u.tier<=tier&&(!['savage','savageBig'].includes(u.id)||l.id==='wurrzag')&&!excluded.includes(u.id)&&(!withoutDlc||!u.dlc)&&(u.id!=='kroak'||l.id==='gorrok')&&(u.id!=='isabella'||l.id==='vlad')&&(l.id!=='skarsnik'||['gob','arch','wolf','squig','night','rock','doom'].includes(u.id))&&(l.id!=='drycha'||['dry','kin','treeman'].includes(u.id)))}
function fit(u,enemy){return u.tags.filter(t=>enemy.tags.includes(t)).length}
function eligiblePhase(l,tier,phase){
 if(phase===2&&tier<3)return 1;
 return phase
}
function recommend(l,turn,tier,enemyKey,excluded=[],withoutDlc=false,stageOverride=null,playerLevel='intermediate'){
 const enemy=OPPONENTS[enemyKey]||OPPONENTS.balanced,phase=stageOverride??stageOf(turn),recipe=l.builds[eligiblePhase(l,tier,phase)],avail=available(l,tier,excluded,withoutDlc),byId=new Map(avail.map(u=>[u.id,u]));
 const out={},sub=[],unfilled=[];
 const bump=(id,n)=>{out[id]=(out[id]||0)+n};
 const ranks=u=>GR[gradeFor(l,u)]||0;
 function replacement(u){
  const pool=avail.filter(v=>(!['hero','caster'].includes(v.role)||v.role===u.role)&&(!['kroak','isabella'].includes(v.id)||!out[v.id]&&!recipe[v.id]));
  return pool.map(v=>({v,score:(v.role===u.role?14:0)+((['archer','gun','artillery'].includes(v.role)&&['archer','gun','artillery'].includes(u.role))?6:0)+(v.role==='front'&&u.role==='monster'?4:0)+ranks(v)*2+fit(v,enemy)*2+v.tags.filter(t=>u.tags.includes(t)).length-(out[v.id]||0)*.35})).sort((a,b)=>b.score-a.score)[0]?.v;
 }
 for(const [id,n] of Object.entries(recipe)){
  if(byId.has(id)){bump(id,n);continue}
  const u=getUnit(l,id);let counts={};
  if(!u)continue;
  for(let i=0;i<n;i++){const alt=replacement(u);if(alt){bump(alt.id,1);counts[alt.id]=(counts[alt.id]||0)+1}else unfilled.push(id)}
  if(Object.keys(counts).length)sub.push({from:id,to:counts,reason:'Non disponible à ce niveau de recrutement ou selon tes exclusions.'});
 }
 const adjustments=[],learning=[];
 // A simpler plan keeps useful magic without overwhelming a beginner.
 if(playerLevel==='beginner'&&['gelt','miao'].includes(l.id)){
  const casters=Object.entries(out).filter(([id])=>getUnit(l,id)?.role==='caster');
  if(casters.length>1){for(const [id,n] of casters.slice(1)){const pick=avail.filter(v=>['front','archer','gun'].includes(v.role)).sort((a,b)=>ranks(b)-ranks(a)+(out[a.id]||0)*.15-(out[b.id]||0)*.15)[0];if(pick){delete out[id];bump(pick.id,n);learning.push({from:id,to:pick.id});}}}
 }
 if(enemy.tags.length){
  for(let k=0;k<(playerLevel==='advanced'?3:playerLevel==='beginner'?1:2);k++){
   let candidates=[];
   for(const [id,n] of Object.entries(out)){
    if(n<=1)continue;const from=getUnit(l,id);if(!from||['caster','hero'].includes(from.role)||fit(from,enemy)>0)continue;
    for(const to of avail){
     if(to.id===id||['caster','hero'].includes(to.role))continue;
     // Keep the formation structurally intact: same category or one mobile reserve.
     const same=to.role===from.role||(['gun','archer','artillery'].includes(to.role)&&['gun','archer','artillery'].includes(from.role))||(['shock','monster','mobile'].includes(to.role)&&['shock','monster','mobile'].includes(from.role));
     if(!same||fit(to,enemy)===0||playerLevel==='beginner'&&to.role!==from.role)continue;
     if((out[to.id]||0)>=7)continue;
     const score=fit(to,enemy)*4+ranks(to)-ranks(from)-(out[to.id]||0)*.35;
     if(score>3)candidates.push({id,to:to.id,score})
    }
   }
   const best=candidates.sort((a,b)=>b.score-a.score)[0];if(!best)break;
   out[best.id]--;if(!out[best.id])delete out[best.id];bump(best.to,1);
   adjustments.push({from:best.id,to:best.to});
  }
 }
 return {units:out,phase,unfilled,sub,adjustments,learning,tier,available:avail}
}
function diffBuild(a,b){const diff=[];for(const id of new Set([...Object.keys(a),...Object.keys(b)])){const n=(b[id]||0)-(a[id]||0);if(n)diff.push({id,n})}return diff.sort((a,b)=>b.n-a.n)}
