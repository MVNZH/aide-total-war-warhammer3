const fs=require('fs'),vm=require('vm');
const s=['data','expansion','campaigns','fun','evidence','engine','units','progression','saves','battle','characters','spells','spellbook','roster','strategy','deployment','coach','desk','french','tech','app'].map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(s+`
let contexts=0,plans=0,tests=0;const covered=new Set(),top=new Set();
function check(ok,msg){if(!ok)throw Error(msg);tests++}
function validate(l,units,rank){
 const plan=deploymentPlan(l,units,rank.enemyKey,rank.id,rank.terrain);
 const counts={};for(const card of plan.cards)if(card.role!=='command')counts[card.id]=(counts[card.id]||0)+1;
 check(plan.cards.length===sum(units)+1&&new Set(plan.cards.map(c=>c.slot)).size===plan.cards.length&&plan.cards.filter(c=>c.role==='command').length===1,'roster '+l.id+' '+rank.id);
 check(Object.keys(counts).length===Object.keys(units).length&&Object.keys(units).every(id=>units[id]===counts[id]),'unit count '+l.id+' '+rank.id);
 for(const row of plan.rows){
 const cols=[...row.cards.map(c=>c.col),...row.lanes];check(cols.every(c=>c>=1&&c<=plan.columns)&&new Set(cols).size===cols.length,'overlapping cards '+l.id+' '+rank.id)
 }
 const fire=plan.rows.findIndex(row=>row.label==='Tir direct');
 if(fire>0)check(plan.rows.slice(0,fire).every(row=>plan.rows[fire].cards.every(u=>row.lanes.includes(u.col)&&row.cards.every(x=>x.col!==u.col))),'direct lane '+l.id+' '+rank.id);
 covered.add(rank.id);plans++;
 return plan;
}
check(Object.keys(DB).every(r=>RACE_CAMPAIGN[r]),'race campaign coverage');
for(const s of Object.values(STRATEGY_SOURCES))check(safeHref(s.url)!=='#','source allowlist '+s.url);
for(const l of LORDS){
 for(const [turn,tier] of [[10,2],[40,3],[90,5]])for(const enemyKey of Object.keys(OPPONENTS))for(const level of Object.keys(PLAYER_LEVELS)){
  const r=recommend(l,turn,tier,enemyKey,[],false,null,level);
  for(const terrain of ['unknown','plain','forest','narrow','hill','siege','shallow']){
   const ranks=formationRankings(l,r.units,enemyKey,level,terrain);
   check(ranks.choices.length+ranks.unavailable.length===Object.keys(FORMATION_LIBRARY).length&&ranks.choices[0]===ranks.best&&ranks.choices.every(x=>x.eligible&&['S','A','B'].includes(x.grade)),'valid ranks '+l.id);
   check(ranks.choices.every((x,i)=>i===0||x.score<=ranks.choices[i-1].score)&&ranks.choices.filter(x=>x.recommended).length===1,'sorted '+l.id);
   top.add(ranks.best.id);contexts++;
   // Validate every alternative on unknown terrain, and selected formation for every other terrain.
   for(const rank of (terrain==='unknown'?ranks.choices:[ranks.best]))validate(l,r.units,{...rank,enemyKey,terrain})
  }
 }
}
const l=LORDS.find(x=>x.id==='gelt'),r=recommend(l,90,5,'balanced',[],false,null,'advanced');
state.lordId=l.id;state.custom[l.id]={spears:6};state.strategyArmy='auto';state.strategyTerrain='forest';state.formationChoice='checker';
const t=currentTactics(l,r.units);
check(t.army.current&&sum(t.army.units)===6&&t.ranks.selected.id!=='checker','custom roster and incompatible fallback');
check(t.ranks.choices.every(x=>!['checker','chevron','fireline'].includes(x.id)),'no nonexistent ranged');
check(formation(l,r.units).includes('7/20'),'real army preview');
state.strategyArmy='recommended';check(!currentTactics(l,r.units).army.current,'manual recommended override');
state.strategyArmy='custom';state.strategyEnemyFocus='monsters';state.strategyFronts='multiple';state.strategyEconomy='negative';state.strategyReadiness='recovering';
const snap=snapshot();check(snap.strategyArmy==='custom'&&snap.strategyTerrain==='forest'&&snap.strategyEnemyFocus==='monsters'&&snap.strategyFronts==='multiple'&&snap.formationChoice==='checker','snapshot context');
check(campaignPriority(l,18,'multiple','stable','ready').task==='Réduire les fronts actifs','campaign context');
const bad=sanitizeSaved(JSON.stringify({strategyArmy:'__proto__',strategyEnemyFocus:'constructor',strategyTerrain:'constructor',formationChoice:'<img>',strategyFronts:[],strategyEconomy:5,strategyReadiness:{}}));
check(bad.strategyArmy==='auto'&&bad.strategyEnemyFocus==='auto'&&bad.strategyTerrain==='unknown'&&bad.formationChoice==='auto'&&bad.strategyFronts==='unknown'&&bad.strategyEconomy==='unknown'&&bad.strategyReadiness==='unknown','malformed imported fields');
check(sanitizeSaved(null).strategyTerrain==='unknown','legacy defaults');
for(const [id] of GENERAL_STRATEGY_SECTIONS){state.strategySection=id;check(drawGeneralStrategy().includes('Stratégie'),'general view '+id)}
// Every library entry has a distinct, bounded, labelled 2D example.
check(Object.keys(FORMATION_EXAMPLES).sort().join()===Object.keys(FORMATION_LIBRARY).sort().join(),'exact illustration coverage');
const sampleSvgs=new Set();
for(const [id,e] of Object.entries(FORMATION_EXAMPLES)){
 const html=formationExample(id);
 check(html.includes('data-example="'+id+'"')&&html.includes('role="img"')&&html.includes('aria-label=')&&html.includes('viewBox="0 0 360 236"'),'accessible diagram '+id);
 check(e.blocks.every(([role,x,y,a=0])=>Object.hasOwn(FORMATION_EXAMPLE_ROLES,role)&&[x,y,a].every(Number.isFinite)&&x>=22&&x<=338&&y>=46&&y<=224),'bounded unit groups '+id);
 check(e.arrows.every(([kind,points])=>['move','fire'].includes(kind)&&points.length>=2&&points.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=360&&y>=32&&y<=236)),'bounded arrows '+id);
 check(e.caption.length>30&&html.includes('example-legend')&&!html.includes('style="'),'legend and safe markup '+id);
 sampleSvgs.add(JSON.stringify([e.blocks,e.arrows,e.terrain]));
}
check(sampleSvgs.size===12,'distinct diagrams');
check(formationExample('__proto__')===''&&formationExample('<img>')==='','invalid diagram IDs rejected');
state.strategySection='battle';
const generalExamples=drawGeneralStrategy();
check(Object.keys(FORMATION_LIBRARY).every(id=>generalExamples.includes('data-example="'+id+'"')),'all diagrams in general library');
const contextualExamples=drawContextStrategy(l);
const current=currentTactics(l,rec().units);
check(current.ranks.choices.every(x=>contextualExamples.includes('data-roster-example="'+x.id+'" data-count="7"')),'exact contextual previews');
check(!contextualExamples.includes('data-example="')&&current.ranks.unavailable.every(x=>!contextualExamples.includes('data-roster-example="'+x.id+'"')),'no fictional contextual rosters');
let previewPlans=0;const previewCounts=new Set(),previewFormations=new Set();
for(const lord of LORDS){
 const complete=recommend(lord,90,5,'balanced',[],false,null,'advanced').units;
 for(const n of [1,12,13,14,20]){
  const units={};let remaining=n-1;
  for(const [id,count] of Object.entries(complete)){const take=Math.min(count,remaining);if(take)units[id]=take;remaining-=take;}
  if(remaining>0)continue; // Some base rosters cannot fill 20 slots.
  const rankings=formationRankings(lord,units,'balanced','intermediate','plain');
  for(const rank of rankings.choices){
   const plan=deploymentPlan(lord,units,'balanced',rank.id,'plain');
   const layout=personalFormationLayout(plan),html=personalFormationExample(plan,'Ton armée actuelle');
   const slots=[...html.matchAll(/data-regiment="([0-9]+)"/g)].map(m=>Number(m[1])).sort((a,b)=>a-b);
   check(slots.length===n&&slots.every((slot,i)=>slot===i+1),'SVG displays exact slots '+lord.id+' '+rank.id+' '+n);
   check(html.includes('data-count="'+n+'"')&&html.includes('Ton armée actuelle')&&html.includes('Unités et raisons du placement ('+n+')'),'preview count and rationale');
   check(layout.positions.every(({card,x,y})=>plan.cards.includes(card)&&x>=22&&x<=layout.width-22&&y>=15&&y<=layout.height-15),'bounded true roster');
   check(layout.positions.every((a,i)=>layout.positions.slice(i+1).every(b=>Math.abs(a.x-b.x)>=44||Math.abs(a.y-b.y)>=30)),'no graphical overlaps');
   check(layout.arrows.every(([kind,points])=>kind==='fire'&&layout.positions.filter(({card})=>card.role==='gun').some(({x,y})=>points[0][0]===x&&points[0][1]===y-17)&&layout.positions.every(({x,y})=>Math.abs(x-points[0][0])>=22||y>=points[0][1]+15)),'unblocked schematic fire lanes');
   check(!html.includes('style="')&&html.includes('role="img"'),'safe accessible preview');
   previewPlans++;previewCounts.add(n);previewFormations.add(rank.id);
  }
 }
}
check(previewCounts.size===5&&previewFormations.size===12,'all preview sizes and formations covered');
check(t.ranks.unavailable.every(x=>!libraryFormationCard(x.id,x.formation,x).includes('data-action="apply-tactic"')),'incompatible preview cannot be applied');

check(drawContextStrategy(l).includes('Stratégies de bataille'),'context view');
check(formationRankings(l,{},'balanced','beginner','unknown').best.grade==='B','incomplete army not S or A');
const sample=recommend(l,60,4,'balanced',[],false,null,'intermediate').units;
const plain=formationRankings(l,sample,'balanced','intermediate','plain','auto'),monsters=formationRankings(l,sample,'balanced','intermediate','plain','monsters');
check(plain.best.id==='checker'&&monsters.best.id==='depth','enemy focus changes recommended formation');
check(formationRankings(l,sample,'balanced','advanced','forest').best.id!==formationRankings(l,sample,'balanced','advanced','plain').best.id,'terrain changes recommendation');
const varied=[...new Set(Object.keys(PLAYER_LEVELS).map(level=>formationRankings(LORDS.find(x=>x.id==='nkari'),recommend(LORDS.find(x=>x.id==='nkari'),60,4,'balanced',[],false,null,level).units,'balanced',level,'plain').best.id))];
check(varied.length>1,'level changes recommendation');
const layouts=[plain.best,monsters.best].map(rank=>validate(l,sample,{...rank,enemyKey:'balanced',terrain:'plain'}));
check(JSON.stringify(layouts[0].rows)!==JSON.stringify(layouts[1].rows),'different patterns change placements');
state.formationChoice='checker';change({dataset:{control:'strategyEnemyFocus'},value:'cavalry'});
check(state.formationChoice==='auto'&&state.strategyEnemyFocus==='cavalry','threat resets explicit formation');
state.formationChoice='hammer';change({dataset:{control:'enemy'},value:'lizards'});
check(state.formationChoice==='auto'&&state.strategyEnemyFocus==='auto'&&state.enemy==='lizards','enemy resets explicit formation and threat');
check(covered.size===Object.keys(FORMATION_LIBRARY).length,'all formations exercised');
console.log(JSON.stringify({contexts,plans,tests,previewPlans,previewCounts:[...previewCounts],previewFormations:previewFormations.size,formations:covered.size,recommended:[...top]}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
