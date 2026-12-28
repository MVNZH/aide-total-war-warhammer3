const fs=require('fs'),vm=require('vm');
const scripts=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+\.js)\?/g),m=>fs.readFileSync(m[1],'utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(scripts+`
let tests=0;
function check(v,m){if(!v)throw Error(m);tests++}
for(const l of LORDS){
 chooseLord(l.id);
 check(state.tab==='army'&&!TAB.some(([k])=>k==='home'),'no overview '+l.id);
 for(const [tab] of guideSections(l)){
  switchGuide(tab);check(app.innerHTML.includes(l.name)&&!app.innerHTML.includes('undefined'),'guide '+tab+' '+l.id);
 }
 switchGuide('skills');
 check((app.innerHTML.match(/<article>/g)||[]).length===4&&app.innerHTML.includes('class="main"'),'four skill stages '+l.id);
 switchGuide('province');
 check(app.innerHTML.includes('Quel bâtiment pour quelle unité')&&!app.innerHTML.includes('Technologies à viser'),'buildings '+l.id);
 const plan=LORD_TECHS[l.id];
 check(!plan===!!NO_TECH[l.race],'technologies or explanation '+l.id);
 if(plan){
  const [all,army,own]=plan,ids=[...all,...army.map(x=>x[0]),...own];
  check(all.length>=5&&army.length>=3&&new Set(ids).size===ids.length,'technology choice '+l.id);
  check(ids.every(i=>TECH_ROWS[i]?.split('~').length===6&&TECH_ROWS[i].split('~')[5]),'technology rows '+l.id);
  check(army.every(([,units])=>units.length&&units.every(u=>getUnit(l,u)&&l.builds.some(b=>b[u]))),'technology units belong to the army '+l.id);
 }
 const fx=LORD_EFFECTS[l.id];check(fx&&fx.length===3&&fx[0].length+fx[1].length>1,'starting effects '+l.id);
 for(const [k,list] of [...fx,RACE_EFFECTS[l.race]].entries())for(const r of list)check('+-*'.includes(r[0])&&r.length>3&&r[1]!==' '&&r.split('~').length<=2&&!r.includes('{{')&&!r.includes('%+n')&&(k!==2||r[0]==='*'),'effect row '+l.id+' '+r);
 const {own,race}=mechanicCards(l),titles=[...own,...race].map(c=>c[0]);
 check(race.length>=2&&[...own,...race].every(c=>c.length===4&&c.every(Boolean))&&new Set(titles).size===titles.length,'faction mechanics '+l.id);
 check(factionBoards(l).every(b=>titles.includes(b.on)),'board card '+l.id);
 check(FACTION_ASK[l.race]?.length===2,'faction question '+l.id);
 for(const [i] of charactersFor(l).entries()){state.skillChar=String(i);const html=drawSkills2(l);check(!/undefined|NaN/.test(html),'character skills '+l.id+i)}
 state.skillChar='lord';
 for(const m of magicChoices(l)){state.skillChar=m.id;const html=drawMagic2(l);check(html.includes(esc(m.name))&&!html.includes('undefined'),'magic '+m.name)}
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
  for(const draw of [drawArmy2,drawChars2,drawProvince2,drawTech2,drawFaction2,drawStrategy2])check(!/undefined|NaN/.test(draw(l)),draw.name+' '+l.id+turn);
  check((drawArmy2(l).match(/<details class="g-row">/g)||[]).length===Object.keys(r.units).length&&sum(r.units)+1===20,'army rows '+l.id+turn);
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
