const fs=require('fs'),vm=require('vm');
const scripts=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+\.js)\?/g),m=>fs.readFileSync(m[1],'utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(scripts+`
let tests=0;
function check(v,m){if(!v)throw Error(m);tests++}
for(const l of LORDS){
 chooseLord(l.id);
 check(state.tab==='home'&&!drawGuide().includes('id="enemy"'),'overview '+l.id);
 for(const [tab] of guideSections(l)){
  switchGuide(tab);check(app.innerHTML.includes(l.name)&&!app.innerHTML.includes('undefined'),'guide '+tab+' '+l.id);
 }
 for(const screen of ['skills','province']){
  switchGuide(screen);
  check(app.innerHTML.split('class="decision-main"').length===2,'unique priority '+screen+l.id);
  check(!app.innerHTML.includes('class="spell-guide')&&app.innerHTML.includes('class="decision-why"'),'focused advice '+screen+l.id);
 }
 for(const m of magicChoices(l)){state.skillChar=m.id;const html=drawMagic(l);check(html.includes(esc(m.name))&&!html.includes('undefined'),'magic '+m.name)}
 for(const turn of [1,35,90]){
  state.turn=turn;
  const r=rec();
  const ranking=armyTierRows(l,r.units),panel=armyTierPanel(l,r.units);
  const tiers=drawTiers(l).split('<span class="tier-rank ').slice(1);
  check(ranking.every(x=>tiers.some(section=>section.startsWith(x.base+'">'+x.label+'</span>')&&section.includes('data-unit="'+x.u.id+'"'))),'consistent tiers '+l.id);
  const pool=available(l,5,blocked(),state.noDlc).filter(u=>!['hero','caster'].includes(u.role));
  check(ranking.length===pool.length&&pool.every(u=>ranking.some(x=>x.u.id===u.id)),'rank pool '+l.id);
  check(ranking.every((x,i)=>x.base===gradeFor(l,x.u)&&(!i||x.rank<=ranking[i-1].rank)&&x.label.endsWith('+')===!!r.units[x.u.id]),'rank order '+l.id);
  check(panel.includes('data-ranks="all" hidden')&&panel.split('class="rank-pick"').length-1===[1,2,3,4,5].reduce((n,t)=>n+Math.min(2,pool.filter(u=>u.tier===t).length),0),'rank overview '+l.id);
  check(!drawOverview(l).includes('undefined'),'overview '+l.id);
  for(const a of currentTactics(l,r.units).ranks.choices){
   const plan=deploymentPlan(l,r.units,'balanced',a.id,'forest');
   for(let i=0;i<3;i++){
    const html=drawDeployment(l,plan,i);
    check((html.match(/data-slot="/g)||[]).length===sum(r.units)+1&&!/NaN|undefined|<script/.test(html),'map '+l.id+' '+a.id+' '+i);
   }
  }
 }
}
console.log({tests})
`,{console,URL,document,app,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}})
