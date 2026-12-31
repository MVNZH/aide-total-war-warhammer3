/* Engine standalone for tests and browser. */
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const stageOf=t=>t<=20?0:t<=55?1:2;
const autoTier=t=>t<=20?2:t<=55?3:t<=85?4:5;
const GR={S:5,A:4,B:3,C:2,D:1};
const getRace=l=>DB[l.race];
// Drycha fields the malevolent versions of the forest spirits. Their save ids stay the same.
const DRYCHA_SPIRITS={dry:['Dryades malveillantes','Malevolent Dryads'],kin:['Lémures malveillants','Malevolent Tree Kin'],treeman:['Homme-Arbre malveillant','Malevolent Treeman']};
/* Recruitment, from recruit.js. A path is [level, place, building]; an empty list means that this lord has no building for the unit. */
const pathsOf=code=>!code?null:code==='0'?[]:code.split('/').map(x=>{const [a,i]=x.split('.');return [Number(a[0]),a.slice(1),i?PLACES[i]:'']});
const recruitPaths=(l,id)=>String(id).startsWith('staff')?heroPaths(l,extraStaff(l).find(u=>u.id===id)?.name):pathsOf(RECRUIT_LORD[l.id]?.[id]??RECRUIT[l.race]?.[id]);
/* Warriors of Chaos: warbands, promotions and Gifts instead of a recruitment building (see WARBANDS). */
function warbandAccess(l,id){
 if(l.race!=='warriors')return null;
 const code=WARBANDS[l.id]?.[id]??WARBANDS['*'][id];if(!code)return null;
 return code.split('/').map(x=>{
  if(x==='s')return {kind:'s'};
  const [head,a,...techs]=x.split('.'),[,n,k]=head.match(/^(\d*)([a-z]?)/),m=head.match(/^([mg])(\d+)$/);
  if(m?.[1]==='g')return {kind:'g',turns:Number(m[2]),name:PLACES[a]};
  if(m||k==='v'||k==='d')return {kind:m?'m':k,from:a,rank:m?Number(m[2]):0,tech:techs.map(t=>PLACES[t]).join(', ')};
  return {kind:k,level:Number(n),name:a?PLACES[a]:''};
 });
}
// Where a promotion starts: the first unit of the chain that a building, a Gift or the warband pool gives.
function warbandRoot(l,id){for(let n=0;n<6;n++){const x=warbandAccess(l,id)?.[0];if(!x?.from)return id;id=x.from}return id}
const heroPaths=(l,name)=>pathsOf(RECRUIT_HEROES_LORD[l.id]?.[name]??RECRUIT_HEROES[l.race]?.[name]);
// Units that come from a faction mechanic instead of a building.
const SPECIAL_ACCESS={
 vampires:{zombie:'dead',skel:'dead',spear:'dead',bats:'dead','corpse-cart':'dead2','spirit-host':'dead2','sylvanian-crossbowmen':'carstein','sylvanian-handgunners':'carstein'},
 empire:{'amethyst-helstorm-rocket-battery':'nuln','amethyst-ironsides':'nuln','amethyst-land-ship':'nuln','amethyst-outriders':'nuln'},
 tomb:{casket:'rite'},
 nurgle:{ghorgon:'chief','fimir-warriors':'chief','fimir-warriors-great-weapons':'chief','chaos-frost-dragon':'chief'}
};
// Level needed: the settlement, or the ogre camp and Aislinn’s dragonship when they come first. A landmark keeps the level of the unit.
function unitLevel(l,u){
 const p=recruitPaths(l,u.id);if(!p?.length||p.every(x=>x[1]==='s'))return u.tier;
 const main=p.filter(x=>['','p','v','k'].includes(x[1]));
 return Math.min(...(main.length?main:p).map(x=>x[0]));
}
function lordUnit(l,u){
 if(!u)return u;
 const spirit=l.id==='drycha'?DRYCHA_SPIRITS[u.id]:null,tier=unitLevel(l,u);
 return spirit?{...u,name:spirit[0],en:spirit[1],tier}:tier===u.tier?u:{...u,tier};
}
const getUnit=(l,id)=>lordUnit(l,getRace(l).units.find(u=>u.id===id)||(String(id).startsWith("staff")?extraStaff(l).find(u=>u.id===id):undefined));
const phaseName=['Début de campagne','Milieu de campagne','Fin de campagne'];
// A unit that the lord or his faction makes at least 20 % cheaper gains one grade.
const favourOf=(l,u)=>typeof LORD_FAVOURS==='undefined'?0:LORD_FAVOURS[l.id]?.[u.id]||0;
const gradeFor=(l,u)=>l.id==='thorek'&&u.id==='q'?'S':favourOf(l,u)<=-20?({A:'S',B:'A',C:'B',D:'C'}[u.grade]||u.grade):u.grade;
// Can this lord field this unit? Rosters come from the game's own permissions and from the buildings of his faction, plus the few story locks.
const canField=(l,u)=>(l.race!=='warriors'||!!u.staff||!!warbandAccess(l,u.id))&&(recruitPaths(l,u.id)?.length!==0||!!SPECIAL_ACCESS[l.race]?.[u.id])&&(!u.only||u.only.includes(l.id))&&(u.id!=='kroak'||l.id==='gorrok')&&(u.id!=='isabella'||l.id==='vlad')&&
 (l.id==='wurrzag'||!/^Savage Orc/.test(u.en))&&(l.id!=='skarsnik'||!/\bOrcs?\b/.test(u.en));
const ownsPack=(l,u)=>!u.dlc||!!u.packs?.includes(LORD_PACK[l.id]);
const rosterOf=l=>getRace(l).units.map(u=>lordUnit(l,u)).filter(u=>canField(l,u));
// Heroes chosen for the advised armies who have no entry of their own in the unit tables.
const advisedStaff=l=>extraStaff(l).filter(u=>l.staffIds?l.staffIds.includes(u.id):ARMY_CHARS[l.id]?.roles[u.id]).map(u=>lordUnit(l,u));
function available(l,tier,excluded=[],withoutDlc=false){return rosterOf(l).filter(u=>u.tier<=tier&&!excluded.includes(u.id)&&(!withoutDlc||ownsPack(l,u)))}
// Daemon Prince: glory a unit may ask for in each phase. Late game: what the Chaos Undivided path opens.
const GLORY_BUDGET=[330,700];
const gloryFits=(l,u,phase)=>{const g=l.race==='daemons'&&GLORY[u.id];return !g||Math.min(...Object.values(g))<=(GLORY_BUDGET[phase]||3190)||phase===2&&!!g.undivided};
function fit(u,enemy){return u.tags.filter(t=>enemy.tags.includes(t)).length}
/* How well a unit answers an enemy roster. mix: share of large, armoured, ranged… units, in % (see OPPONENTS). */
function matchValue(u,mix){
 const share=k=>mix[k]/100,has=t=>u.tags.includes(t),large=has('large'),mass=has('infantry'),L=share('large');
 // A specialist still deals ordinary damage to the other half of the enemy army, hence the .45 floor.
 let v=large&&mass?.95:large?L+(1-L)*.45:mass?1-L+L*.45:.5;
 v+=has('armor')?share('armor')*.8:-share('armor')*.25;
 if(u.role==='front'&&has('shield'))v+=share('missile')*.6;
 if(['mobile','monster'].includes(u.role)&&has('artillery'))v+=share('artillery')*1.6+share('missile')*.3;
 return v;
}
const enemyScore=(l,u,mix)=>matchValue(u,mix)+(GR[gradeFor(l,u)]||0)*.13;
// Average of the 25 rosters: a swap must be justified by this enemy, not by a general preference.
const AVERAGE_MIX={large:50,armor:35,missile:28,artillery:6,fly:11,fast:28};
const specific=(u,mix)=>matchValue(u,mix)-matchValue(u,AVERAGE_MIX);
const SWAP_GROUP={front:'front',shock:'shock',monster:'monster',archer:'fire',gun:'fire',mobile:'mobile'};
function eligiblePhase(l,tier,phase){
 if(phase===2&&tier<3)return 1;
 return phase
}
function recommend(l,turn,tier,enemyKey,excluded=[],withoutDlc=false,stageOverride=null,playerLevel='intermediate',focus='auto'){
 const enemy=typeof tacticalEnemy==='function'?tacticalEnemy(enemyKey,focus):OPPONENTS[enemyKey]||OPPONENTS.balanced,phase=stageOverride??stageOf(turn),stage=eligiblePhase(l,tier,phase),recipe=l.builds[stage],swaps=typeof ARMY_ALT==='undefined'?0:ARMY_ALT[l.id]?.[stage],avail=[...available(l,tier,excluded,withoutDlc),...advisedStaff(l).filter(u=>u.tier<=tier&&!excluded.includes(u.id)&&(!withoutDlc||ownsPack(l,u)))].filter(u=>gloryFits(l,u,stage)),byId=new Map(avail.map(u=>[u.id,u]));
 const out={},sub=[],unfilled=[];
 const bump=(id,n)=>{out[id]=(out[id]||0)+n};
 const ranks=u=>GR[gradeFor(l,u)]||0;
 for(const [id,n] of Object.entries(recipe))if(byId.has(id))bump(id,n);
 const planned=id=>out[id]||0;
 // Elspeth: five amethyst units at most in one army.
 const amethyst=u=>u.id.startsWith('amethyst'),spare=()=>5-Object.entries(out).reduce((n,[id,c])=>n+(id.startsWith('amethyst')?c:0),0);
 function replacement(u){
  // Missing because of a DLC, not because of the level: named substitute first, and never a unit from yet another DLC.
  const locked=u.dlc&&u.tier<=tier,named=locked?[swaps?.[u.id],...(typeof DLC_ALT==='undefined'?[]:DLC_ALT[l.race]?.[u.id]||[])].find(id=>byId.has(id)&&ownsPack(l,byId.get(id))):0;
  if(named)return byId.get(named);
  const pool=avail.filter(v=>(!locked||ownsPack(l,v))&&(v.role!=='artillery'||u.role==='artillery'&&planned(v.id)<2)&&
   (!['hero','caster'].includes(v.role)||!planned(v.id))&&(!['hero','caster'].includes(v.role)||v.role===u.role)&&(!['kroak','isabella'].includes(v.id)||!out[v.id]&&!recipe[v.id])&&(!amethyst(v)||spare()>0));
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
 if(enemy.mix){
  // Move up to three blocks of regiments, inside the same role, toward units that suit this enemy better.
  // Every unit of the plan stays present: the army is bent, not replaced.
  let left=playerLevel==='advanced'?6:playerLevel==='beginner'?3:5;
  const used=new Set(),heavy=u=>u.role==='monster'||u.tier===5,reach=u=>unitStats(l,u)?.[9]||0;let giants=2;
  for(let block=0;block<3&&left>0;block++){
   let best;
   for(const [id,n] of Object.entries(out)){
    const from=byId.get(id),group=SWAP_GROUP[from.role];
    if(n<2||!group||used.has(id)||l.id==='drycha'&&DRYCHA_SPIRITS[id])continue;
    for(const to of avail){
     if(to.id===id||SWAP_GROUP[to.role]!==group||used.has('-'+to.id)||to.tier<from.tier-1||ranks(to)<ranks(from)-1)continue;
     const room=Math.min(heavy(to)?Math.min(giants,2-(out[to.id]||0)):7-(out[to.id]||0),amethyst(to)?spare()+(amethyst(from)?7:0):7);
     if(room<1||group==='fire'&&reach(to)<reach(from)-40)continue;
     const gain=enemyScore(l,to,enemy.mix)-enemyScore(l,from,enemy.mix)+(out[to.id]?.12:0)-(favourOf(l,from)<=-20?.2:favourOf(l,from)?.1:0),why=specific(to,enemy.mix)-specific(from,enemy.mix);
     if(gain>=.1&&why>=.12&&(!best||(gain+why)*Math.min(n-1,3)>best.value))best={id,to:to.id,n:Math.min(left,Math.ceil((n-1)*.6),room),value:(gain+why)*Math.min(n-1,3)};
    }
   }
   if(!best)break;
   for(let i=0;i<best.n;i++)swap(best.id,best.to);
   left-=best.n;if(heavy(byId.get(best.to)))giants-=best.n;used.add('-'+best.id);used.add(best.to);
  }
 }
 return {units:out,phase,unfilled,sub,adjustments,learning,tier,available:avail}
}
function diffBuild(a,b){const diff=[];for(const id of new Set([...Object.keys(a),...Object.keys(b)])){const n=(b[id]||0)-(a[id]||0);if(n)diff.push({id,n})}return diff.sort((a,b)=>b.n-a.n)}
