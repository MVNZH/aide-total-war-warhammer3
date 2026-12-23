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
 for(const m of magicChoices(l)){state.skillChar=m.id;const html=drawMagic(l);check(html.includes(esc(m.name))&&!html.includes('undefined'),'magic '+m.name)}
 for(const turn of [1,35,90]){
  state.turn=turn;
  const r=rec();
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
