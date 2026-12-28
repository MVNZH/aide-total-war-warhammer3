const fs=require('fs'),vm=require('vm');
const s=['data','expansion','campaigns','fun','evidence','engine','units','progression','saves','battle','characters','spells','spellbook','roster','strategy','deployment','coach','desk','french','tech','techplan','routes','effects','faction','guide','app'].map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(s+`\n
let tests=0,warnings=0;
function assert(c,msg){if(!c)throw Error(msg)}
assert(LORDS.length===110,'110 lords');assert(Object.keys(DB).length===25,'25 races');assert(new Set(LORDS.map(l=>l.id)).size===LORDS.length,'unique lord id');assert(new Set(LORDS.map(l=>l.campaignUrl)).size===LORDS.length,'one verified profile each');
for(const lord of LORDS){
  const path=skillPlanFor(lord,null);
  assert(path && safeHref(path.url)!=='#','skill source '+lord.id);
  for(let rank=1;rank<=50;rank++){
    const rows=path.steps.filter(([a,b])=>a<=rank&&rank<=b);
    assert(rows.length===1&&rows[0][2]&&rows[0][4],'skill range '+lord.id+' '+rank);
    tests++;
  }
  if(lord.id!=='wurrzag')assert(!available(lord,5).some(u=>['savage','savageBig'].includes(u.id)),'savage restriction '+lord.id);
}
for(const race of ['dwarfs','greenskins','darkelves']){
  const group=LORDS.filter(l=>l.race===race);
  assert(new Set(group.map(l=>JSON.stringify(l.builds))).size===group.length,'distinct builds '+race);
}
for(const [race,id,tier] of [['dwarfs','slayer',3],['dwarfs','giantSlayer',4],['darkelves','witch',2],['skaven','doom',5]]){
  const lord=LORDS.find(l=>l.race===race);
  assert(!available(lord,tier-1).some(u=>u.id===id)&&available(lord,tier).some(u=>u.id===id),'recruitment gate '+id);
  assert(RECRUIT_FACTS[race].rows[id]&&unitReference(lord,id),'recruitment source '+id);
}
assert(recruitmentHint(LORDS.find(l=>l.id==='malakai'),'slayer').includes('Hardened Hull'),'Malakai vessel');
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
for(const l of LORDS)for(const [role] of PROVINCE_ROLES)for(const rank of (role==='capital'?[1,2,3,4,5]:[1,2,3]))for(const turn of [10,40,90]){
 state.lordId=l.id;state.provinceRole=role;state.provinceRank=rank;state.turn=turn;
 const html=drawProvince(l),special=specialProvince(l),timeline=provinceTimeline(l,role);
 assert(!/city-add|cityName|provinceName|cityIndex|data-city-check|type="checkbox"/.test(html),'removed city planner '+l.id);
 assert(html.includes('Ordre conseillé'),'province progression '+l.id);
 assert((html.match(/current-priority/g)||[]).length===1,'one highlighted row '+l.id);
 if(!special){
  assert(html.includes('Au niveau '+ROMAN[rank]+', priorité'),'level progression '+l.id);
  assert(timeline.filter(s=>rank>=s.min&&rank<=s.max).length===1,'no level gap '+l.id);
  assert(timeline.every(row=>provinceExamples(l,role,row).every(b=>(b.where==='both'||b.where===(role==='capital'?'capital':'minor'))&&(b.rank===null||b.rank<=row.max)&&safeHref(b.url)!=='#')),'valid building examples '+l.id);
  assert((role==='capital')===html.includes('value="5"'),'secondary cap III '+l.id);
 }else assert(!html.includes('id="provinceRank"'),'special avoids false tiers '+l.id);
 tests++;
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
  if(opts.length)for(const opt of opts){state.spellLore=opt;
   const skills=drawSkills(l);
   assert(skills.includes('data-tab="magic"')&&!skills.includes('Sorts à privilégier'),'dedicated magic shortcut '+row.c.name);
   const html=drawMagic(l);
   assert(html.includes('value="'+row.index+'" selected')&&html.includes('Sorts à privilégier')&&html.includes(esc(SPELL_LORES[opt].spells[0][0])),'specific spells visible '+row.c.name+' '+opt);tests++}
  else {assert(drawSkills(l).includes('Compétences à privilégier'),'character skills render');tests++}
 }
 state.skillChar='lord';state.spellLore='';
 assert(drawChars(l).includes('Personnages · tier list'),'character tier display '+l.id);
 const map=deploymentPlan(l,rec().units,state.enemy),html=drawDeployment(l,map);
 assert((html.match(/data-slot="/g)||[]).length===map.cards.length,'one clickable card per unit '+l.id);
 assert(formation(l,rec().units).includes('data-action="deployment-open"'),'open map from preview');
 assert(html.includes('deployment-close')&&html.includes('deployment-unit-why'),'dialog detail controls');
 tests+=5;
}
for(const [id,p] of Object.entries(SPELL_LORES)){assert(p.spells.length>=3&&new Set(p.spells.map(x=>x[0])).size===p.spells.length&&safeHref(p.url)!=='#','lore schema '+id);tests++}
for(const [id,p] of Object.entries(MIXED_SPELLS)){assert(LORDS.some(l=>l.id===id)&&safeHref(p.url)!=='#'&&p.spells.length>=3,'mixed lore '+id);tests++}
for(const [id,turn,unit,expected] of [['yuan',40,'cannon',2],['noctilus',40,'carr',2],['drazhoath',40,'magma',3],['kugath',90,'soul',3],['gelt',90,'tank',3],['elspeth',90,'amethyst-ironsides',5]]){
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
assert(drawPreciseSkills(gelt,null,15).includes('Prochaine monture · rang 16 : Quicksilver'),'Gelt future mount');
assert(drawPreciseSkills(gelt,null,16).includes('rang 16 : Quicksilver'),'Gelt current mount');
assert(drawPreciseSkills(thorek,null,9).includes('rang 9 : Anvil of Doom'),'Thorek mount');
assert(drawPreciseSkills(malekith,null,18).includes('rang 18 : Seraphon'),'Malékith mount');
assert(drawPreciseSkills(LORDS.find(l=>l.id==='tyrion'),null,10).includes('Majesty of Ulthuan'),'verified rank landmark');
assert(drawPreciseSkills(LORDS.find(l=>l.id==='glottkin'),null,10).includes('Fleshy Abundance'),'Glottkin unit source');
assert(drawPreciseSkills(gelt,{name:'Inconnu'},10).includes('Arbre détaillé à documenter'),'unverified fallback');
assert(provinceTimeline(gelt,'minor1')[0].roles.includes('growth'),'minor 1 growth priority');
assert(provinceTimeline(gelt,'minor2')[0].roles[0]==='income','minor 2 economy priority');
assert(provinceTimeline(malekith,'minor3')[1].roles.includes('defense'),'minor 3 defense priority');
assert(provinceTimeline(gelt,'capital').length===5,'capital levels I–V');
assert(specialProvince(LORDS.find(l=>l.id==='astragoth')).title==='Tours, postes avancés et usines','special settlement plan');
assert(provinceRank('capital','auto',10)===2&&provinceRank('capital','auto',40)===3&&provinceRank('capital','auto',90)===5,'auto rank capital');
assert(provinceRank('minor3','auto',10)===1&&provinceRank('minor3','auto',40)===2&&provinceRank('minor3','auto',90)===3,'auto rank minor');
assert(provinceExamples(gelt,'capital',provinceTimeline(gelt,'capital')[2]).some(b=>b.id==='barracks'),'named building preserved');
assert(videoAdvice(gelt,'army').includes('www.youtube.com'),'video advice visible');
tests+=14;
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
for(const l of LORDS){
 const plan=PROGRESSION[l.id],specific=INDIVIDUAL_PLANS[l.id];
 assert(!plan.scope?.includes('partagé'),'shared plan '+l.id);
 if(specific){
  const [name,rank,reason,tip,,red]=specific;
  const row=plan.steps.find(([a,b])=>a<=rank&&rank<=b);
  assert(row[2].includes(name)||row[3].includes(name),'skill not in correct range '+l.id);
  assert(row[4]===reason&&l.armyTip===tip,'reason missing '+l.id);
  if(red.length)assert(red[2].every(k=>getUnit(l,k)&&l.builds.some(b=>b[k])),'invalid skill target '+l.id);
  tests++;
 }
 for(const u of DB[l.race].units){
  const normal=RECRUIT_FACTS[l.race].rows[u.id];
  const other=alternativeHint(l,u.id)||viaRaiseDead(l,u.id);
  assert(normal||other,'missing method '+l.id+' '+u.id);
  assert(recruitmentHint(l,u.id)&&(!other||unitReference(l,u.id).includes('https://')),'missing access '+l.id+' '+u.id);
  tests++;
 }
 if(l.race==='coast')assert(available(l,5).some(u=>u.id==='free')===(l.id==='aranessa'),'Sartosa restriction');
}
assert(warnings===0,'incomplete baseline armies '+warnings);
for(const id of ['nkari','dechala','masque','drycha']){
 const lord=LORDS.find(l=>l.id===id);
 assert(PROGRESSION[id].scope==='Parcours de seigneur'&&victoryNote(lord).includes('16440'),'individual path '+id);
 const r=recommend(lord,10,1,'balanced',[],false,null,'beginner');
 assert(sum(r.units)===19&&accessNote(lord,r),'tier I guidance '+id);
 assert(recommend(lord,10,1,'balanced',r.available.map(u=>u.id)).unfilled.length===19,'exclusions respected '+id);
}
const drychaLord=LORDS.find(l=>l.id==='drycha');
assert(!available(drychaLord,2).some(u=>u.id==='kin')&&available(drychaLord,3).some(u=>u.id==='kin'),'Drycha Tree Kin');
assert(unitReference(drychaLord,'dry').includes('malevolent-dryads'),'Drycha variant');
assert(!viaRaiseDead({race:'tomb'},'skel')&&viaRaiseDead({race:'vampires'},'skel'),'race recruitment scope');
console.log(JSON.stringify({tests,warnings,lords:LORDS.length,races:Object.keys(DB).length,units:Object.values(DB).reduce((a,r)=>a+r.units.length,0),min:Math.min(...LORDS.map(l=>evidence(l).score)),max:Math.max(...LORDS.map(l=>evidence(l).score)),range:[Math.min(...LORDS.map(l=>evidence(l).rows.length)),Math.max(...LORDS.map(l=>evidence(l).rows.length))],high:LORDS.filter(l=>evidence(l).level==='high').length,medium:LORDS.filter(l=>evidence(l).level==='medium').length,low:LORDS.filter(l=>evidence(l).level==='low').length,examples:LORDS.filter(l=>['gelt','thorek','franz','tyrion','katarin','nagash','bhashiva'].includes(l.id)).map(l=>({name:l.name,score:evidence(l).score,refs:evidence(l).rows.length}))}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
