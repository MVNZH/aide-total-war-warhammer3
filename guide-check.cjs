const fs=require('fs'),vm=require('vm');
const s=['data','expansion','campaigns','fun','evidence','engine','progression','saves','battle','app'].map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(s+`\n
let tests=0,warnings=0;
function assert(c,msg){if(!c)throw Error(msg)}
assert(LORDS.length===110,'110 lords');assert(Object.keys(DB).length===25,'25 races');assert(new Set(LORDS.map(l=>l.id)).size===LORDS.length,'unique lord id');assert(new Set(LORDS.map(l=>l.campaignUrl)).size===LORDS.length,'one verified profile each');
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
    if(r.unfilled.length)warnings++;
    tests++;
  }
}
for(const l of LORDS)for(const type of ['capital','minor'])for(const purpose of ['recruit','economy','frontier'])for(const rank of (type==='capital'?[1,2,3,4,5]:[1,2,3])){
 const c={...DEFAULT_CITY(l),type,purpose,rank,name:'Test'};
 const items=cityRecommendations(l,c);
 assert(items.every(b=>(b.where==='both'||b.where===type)&&(b.rank===null||b.available===(b.rank<=rank))),'city type and availability '+l.id);
 assert(items.every(b=>!b.url||safeHref(b.url)!=='#'),'building source');
 tests++;
}
const gelt=LORDS.find(l=>l.id==='gelt'),thorek=LORDS.find(l=>l.id==='thorek'),malekith=LORDS.find(l=>l.id==='malekith');
assert(drawPreciseSkills(gelt,null,15).includes('Prochaine monture · rang 16 : Quicksilver'),'Gelt future mount');
assert(drawPreciseSkills(gelt,null,16).includes('rang 16 : Quicksilver'),'Gelt current mount');
assert(drawPreciseSkills(thorek,null,9).includes('rang 9 : Anvil of Doom'),'Thorek mount');
assert(drawPreciseSkills(malekith,null,18).includes('rang 18 : Seraphon'),'Malekith mount');
assert(drawPreciseSkills(LORDS.find(l=>l.id==='tyrion'),null,10).includes('Arbre détaillé à documenter'),'unverified fallback');
assert(cityRecommendations(gelt,{...DEFAULT_CITY(gelt),type:'minor',purpose:'economy',rank:3})[0].role==='income','minor economy priority');
assert(cityRecommendations(thorek,{...DEFAULT_CITY(thorek),name:'Karak Izor',rank:2})[0].id==='landmark','landmark priority');
assert(cityRecommendations(malekith,{...DEFAULT_CITY(malekith),type:'minor',purpose:'frontier',rank:2})[0].role==='defense','frontier defense priority');
assert(cityRecommendations(LORDS.find(l=>l.id==='astragoth'),DEFAULT_CITY(gelt)).length===0,'special settlement excluded');
assert(videoAdvice(gelt,'army').includes('www.youtube.com'),'video advice visible');
tests+=10;
state.search='gelt';state.view='choose';assert(drawChooser().includes('Balthasar Gelt'),'search');assert(!drawChooser().includes('Skarbrand'),'filtered search');
state.search='';state.sort='reliable';let html=drawChooser();assert(html.includes('89/100'),'sort by score');
assert(drawSources().includes('110 seigneurs'),'source index');
console.log(JSON.stringify({tests,warnings,lords:LORDS.length,races:Object.keys(DB).length,units:Object.values(DB).reduce((a,r)=>a+r.units.length,0),min:Math.min(...LORDS.map(l=>evidence(l).score)),max:Math.max(...LORDS.map(l=>evidence(l).score)),range:[Math.min(...LORDS.map(l=>evidence(l).rows.length)),Math.max(...LORDS.map(l=>evidence(l).rows.length))],high:LORDS.filter(l=>evidence(l).level==='high').length,medium:LORDS.filter(l=>evidence(l).level==='medium').length,low:LORDS.filter(l=>evidence(l).level==='low').length,examples:LORDS.filter(l=>['gelt','thorek','franz','tyrion','katarin','nagash','bhashiva'].includes(l.id)).map(l=>({name:l.name,score:evidence(l).score,refs:evidence(l).rows.length}))}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
