const fs=require('fs'),vm=require('vm');
const s=[...fs.readFileSync('./index.html','utf8').matchAll(/<script src="([a-z]+)\.js/g)].map(m=>m[1]).map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(s+`\n
let tests=0,warnings=0;
function assert(c,msg){if(!c)throw Error(msg)}
assert(LORDS.length===110,'110 lords');assert(Object.keys(DB).length===25,'25 races');assert(new Set(LORDS.map(l=>l.id)).size===LORDS.length,'unique lord id');assert(new Set(LORDS.map(l=>l.campaignUrl)).size===LORDS.length,'one verified profile each');
for(const lord of LORDS){
  if(lord.id!=='wurrzag')assert(!available(lord,5).some(u=>['savage','savageBig'].includes(u.id)),'savage restriction '+lord.id);
}
for(const race of ['dwarfs','greenskins','darkelves']){
  const group=LORDS.filter(l=>l.race===race);
  assert(new Set(group.map(l=>JSON.stringify(l.builds))).size===group.length,'distinct builds '+race);
}
for(const [race,id,tier] of [['dwarfs','slayer',3],['dwarfs','giantSlayer',4],['darkelves','witch',2],['skaven','doom',5]]){
  const lord=LORDS.find(l=>l.race===race);
  assert(!available(lord,tier-1).some(u=>u.id===id)&&available(lord,tier).some(u=>u.id===id),'recruitment gate '+id);
}
for(const l of LORDS){
  const ev=evidence(l);assert(ev.score>=0&&ev.score<=100,'score '+l.id);assert(ev.rows.length===ev.campaign+ev.race,'source count '+l.id);assert(ev.rows.length===new Set(ev.rows.map(r=>r.url)).size,'duplicate refs')
  for(const plan of l.builds){assert(sum(plan)===19,'plan '+l.id);assert(Object.keys(plan).every(id=>getUnit(l,id)),'unknown unit '+l.id)}
  state.lordId=l.id;state.view='guide';state.skillChar='lord';state.turn=18;state.tier='auto';state.enemy='balanced';state.level='beginner';state.editor=false;
  for(const [tab] of TAB){state.tab=tab;assert(drawGuide().includes(l.name),'render '+l.id+' '+tab);tests++}
  for(const t of [1,2,3,4,5])for(const turn of [10,40,90])for(const enemy of Object.keys(OPPONENTS))for(const level of ['beginner','intermediate','advanced']){
    const r=recommend(l,turn,t,enemy,[],false,null,level);
    assert(sum(r.units)+r.unfilled.length===19,'army count '+l.id+' '+t+' '+enemy);
    assert(Object.keys(r.units).every(id=>r.available.some(u=>u.id===id)),'unavailable '+l.id);
    assert(!r.units.kroak||l.id==='gorrok','Kroak restriction');
    assert(!r.units.isabella||l.id==='vlad','Isabella restriction');
    const deploy=deploymentPlan(l,r.units,enemy);
    assert(deploy.cards.length===sum(r.units)+1,'deployment count '+l.id);
    assert(new Set(deploy.cards.map(u=>u.slot)).size===deploy.cards.length,'unique regiment slots '+l.id);
    assert(deploy.cards.filter(u=>u.role==='command').length===1,'one commander '+l.id);
    const counts={};for(const card of deploy.cards)if(card.role!=='command')counts[card.id]=(counts[card.id]||0)+1;
    assert(Object.keys(r.units).every(id=>counts[id]===r.units[id])&&Object.keys(counts).length===Object.keys(r.units).length,'exact army in map '+l.id);
    assert(deploy.rows.every(row=>new Set([...row.cards.map(c=>c.col),...row.lanes]).size===row.cards.length+row.lanes.length&&row.cards.every(c=>c.col>=1&&c.col<=deploy.columns)),'no overlapping positions '+l.id);
    const front=deploy.rows.find(row=>row.label==='Première ligne'),fire=deploy.rows.find(row=>row.label==='Tir direct');
    if(front?.cards.length&&fire)assert(fire.cards.every(u=>front.lanes.includes(u.col)&&!front.cards.some(v=>v.col===u.col)),'clear direct-fire lanes '+l.id);
    if(r.unfilled.length)warnings++;
    tests++;
    tests++;
  }
}
for(const l of LORDS){
 state.lordId=l.id;state.enemy='balanced';state.turn=18;state.tier='auto';state.noDlc=false;
 const chars=charactersFor(l),rows=characterTierRows(l,chars,rec().units);
 assert(rows.length===chars.filter(c=>c.name!=='Aucun sorcier').length,'all character types in tier list '+l.id);
 assert(rows.every(x=>['S','A','B'].includes(x.grade)&&chars[x.index]===x.c),'character grades and skill links '+l.id);
 for(const row of rows){
  state.skillChar=String(row.index);state.spellLore='';
  const opts=spellOptions(l,row.c);
  assert(opts.every(k=>Object.hasOwn(SPELL_LORES,k)),'known lore '+row.c.name);
 }
 state.skillChar='lord';state.spellLore='';
 const map=deploymentPlan(l,rec().units,state.enemy),html=drawDeployment(l,map);
 assert((html.match(/data-slot="/g)||[]).length===map.cards.length,'one clickable card per unit '+l.id);
 assert(html.includes('deployment-close')&&html.includes('deployment-unit-why'),'dialog detail controls');
 tests+=5;
}
for(const [id,p] of Object.entries(SPELL_LORES)){assert(p.spells.length>=3&&new Set(p.spells.map(x=>x[0])).size===p.spells.length&&safeHref(p.url)!=='#','lore schema '+id);tests++}
for(const [id,p] of Object.entries(MIXED_SPELLS)){assert(LORDS.some(l=>l.id===id)&&safeHref(p.url)!=='#'&&p.spells.length>=3,'mixed lore '+id);tests++}
for(const [id,turn,unit,expected] of [['yuan',40,'cannon',2],['noctilus',40,'carr',2],['drazhoath',40,'magma',3],['kugath',90,'soul',3],['gelt',90,'tank',3],['elspeth',90,'amethyst-ironsides',4]]){
 const l=LORDS.find(x=>x.id===id);
 assert(recommend(l,turn,autoTier(turn),'balanced',[],false,null,'beginner').units[unit]===expected,'final recipe '+id);
}
const factionKeys=Object.keys(OPPONENTS).filter(k=>!['balanced','other'].includes(k));
assert(factionKeys.length===25&&Object.values(DB).every(r=>factionKeys.some(k=>OPPONENTS[k].name===r.name)),'one opponent per race');
for(const [id,race] of Object.entries(DB)){
 const ids=new Set();
 for(const u of race.units){
  assert(!ids.has(u.id)&&u.en&&u.name&&u.why&&ROLE[u.role]&&u.tags.length&&GR[u.grade]&&u.tier>=1&&u.tier<=5,'unit '+id+'/'+u.id);
  ids.add(u.id);
 }
}
for(const l of LORDS){
 for(const turn of [18,40,90]){
  const t=autoTier(turn);
  const base=recommend(l,turn,t,'balanced');
  const count=units=>Object.entries(units).reduce((a,[id,n])=>a+(getUnit(l,id).role==='artillery'?n:0),0);
  for(const key of factionKeys){
   const r=recommend(l,turn,t,key);
   assert(count(r.units)===count(base.units),'artillery inflation '+l.id+'/'+key);
   assert(Object.keys(base.units).every(id=>r.units[id]>0),'lost core unit '+l.id+'/'+key);
   assert(JSON.stringify(recommend(l,turn,t,key,[],false,null,'intermediate','mixed').units)===JSON.stringify(base.units),'mixed override '+l.id);
   tests++;
  }
 }
}
const gelt=LORDS.find(l=>l.id==='gelt'),thorek=LORDS.find(l=>l.id==='thorek'),malekith=LORDS.find(l=>l.id==='malekith');
for(const level of Object.keys(PLAYER_LEVELS)){
 for(const [key,focus,rockets,volleys] of [['balanced','auto',2,1],['ogres','auto',1,2],['ogres','mass',3,0],['ogres','mixed',2,1],['skaven','monsters',1,2]]){
  const u=recommend(gelt,90,4,key,[],false,null,level,focus).units;
  assert(u.rocket===rockets&&(u.helblaster||0)===volleys&&sum(u)===19,'Gelt '+level+'/'+focus);
  for(const ban of ['rocket','helblaster']){
   const limited=recommend(gelt,90,4,key,[ban],true,null,level,focus);
   assert(!limited.units[ban]&&sum(limited.units)===19,'excluded '+ban);
  }
  const low=recommend(gelt,90,3,key,[],false,null,level,focus).units;
  assert(!low.rocket&&!low.helblaster,'early artillery');
 }
}
assert(specialProvince(LORDS.find(l=>l.id==='astragoth')).title==='Tours, postes avancés et usines','special settlement plan');
assert(videoAdvice(gelt,'army').includes('www.youtube.com'),'video advice visible');
tests+=10;
state.search='gelt';state.view='choose';assert(drawChooser().includes('Balthasar Gelt'),'search');assert(!drawChooser().includes('Skarbrand'),'filtered search');
state.search='';campaignOrder.push('reliable');let html=drawChooser();campaignOrder.pop();assert(evidence(LORDS.find(l=>l.id===html.match(/data-lord="([^"]+)"/)[1])).score===Math.max(...LORDS.map(l=>evidence(l).score)),'sort by score');
assert(drawSources().includes('110 seigneurs'),'source index');
// Compare the actual recommendations, ignoring object key order.
for(const turn of [18,40,90]){
 const signatures=new Map();
 for(const l of LORDS){
  const units=recommend(l,turn,autoTier(turn),'balanced',[],false,null,'beginner').units;
  const signature=JSON.stringify(Object.entries(units).sort());
  assert(!signatures.has(signature),'duplicate '+turn+' '+l.id+' '+signatures.get(signature));
  signatures.set(signature,l.id);
  tests++;
 }
}
assert(warnings===0,'incomplete baseline armies '+warnings);
// Recruitment: every unit a lord can field has a building with a level, or a named mechanic.
for(const l of LORDS){
 const roster=[...rosterOf(l),...advisedStaff(l)];
 for(const u of roster){
  const paths=recruitPaths(l,u.id),special=SPECIAL_ACCESS[l.race]?.[u.id],hint=recruitmentHint(l,u.id);
  assert(hint&&!/undefined|inconnu/.test(hint),'missing access '+l.id+' '+u.id);
  if(RECRUIT[l.race]&&!special&&!heroAccess(l,u)){
   assert(paths.length&&paths.every(([n,k,name])=>n>=1&&n<=5&&(k==='s'||PLACE_KIND[k])&&name!==undefined),'recruitment path '+l.id+' '+u.id);
   assert(paths.every(p=>p[1]==='s')||paths.some(p=>p[0]===u.tier),'shown level '+l.id+' '+u.id);
  }
  tests++;
 }
 const plan=buildingPlan(l);
 assert(l.race==='warriors'||plan.levels.every((m,i)=>[...m.values()].flat().every(u=>u.tier===i+1)),'building plan '+l.id);
 assert(l.builds.every(b=>Object.keys(b).every(id=>roster.some(u=>u.id===id))),'recruitable army '+l.id+' '+l.builds.flatMap(b=>Object.keys(b)).filter(id=>!roster.some(u=>u.id===id)));
 for(const c of charactersFor(l)){const p=heroPaths(l,c.name);assert(p===null||p.length&&p.every(x=>x[0]>=1&&x[0]<=5),'hero place '+l.id+' '+c.name)}
 if(l.race==='coast')assert(available(l,5).some(u=>u.id==='free')===(l.id==='aranessa'),'Sartosa restriction');
}
for(const [id,unit,level] of [['thorek','slayer',3],['thorek','giantSlayer',4],['malekith','witch',2],['ikit','doom',5],['gelt','knights',2],['tyrion','princes',5],['drycha','kin',2],['tyrion','silverin-guard',3]])assert(getUnit(LORDS.find(l=>l.id===id),unit).tier===level,'known level '+id+' '+unit);
assert(recruitmentHint(LORDS.find(l=>l.id==='malakai'),'slayer').includes('dirigeable'),'Malakai vessel');
assert(!rosterOf(LORDS.find(l=>l.id==='tyrion')).some(u=>u.id==='knights-of-tor-gaval')&&rosterOf(LORDS.find(l=>l.id==='eltharion')).some(u=>u.id==='knights-of-tor-gaval'),'faction units');
for(const e of Object.keys(OPPONENTS))assert(Object.entries(recommend(LORDS.find(l=>l.id==='elspeth'),90,5,e).units).reduce((n,[id,c])=>n+(id.startsWith('amethyst')?c:0),0)<=5,'five amethyst units '+e);
console.log(JSON.stringify({tests,warnings,lords:LORDS.length,races:Object.keys(DB).length,units:Object.values(DB).reduce((a,r)=>a+r.units.length,0),min:Math.min(...LORDS.map(l=>evidence(l).score)),max:Math.max(...LORDS.map(l=>evidence(l).score)),range:[Math.min(...LORDS.map(l=>evidence(l).rows.length)),Math.max(...LORDS.map(l=>evidence(l).rows.length))],high:LORDS.filter(l=>evidence(l).level==='high').length,medium:LORDS.filter(l=>evidence(l).level==='medium').length,low:LORDS.filter(l=>evidence(l).level==='low').length,examples:LORDS.filter(l=>['gelt','thorek','franz','tyrion','katarin','nagash','bhashiva'].includes(l.id)).map(l=>({name:l.name,score:evidence(l).score,refs:evidence(l).rows.length}))}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
