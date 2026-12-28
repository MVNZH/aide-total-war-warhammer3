const fs=require('node:fs'),vm=require('node:vm');
const source=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+\.js)\?/g)].map(m=>fs.readFileSync(m[1],'utf8')).join('\n');
const document={querySelector:()=>({}),querySelectorAll:()=>[],addEventListener(){}};
vm.runInNewContext(source+String.raw`
let tests=0;
function check(value,msg){if(!value)throw Error(msg);tests++}
function action(desk,val=''){deskAction({dataset:{desk,val:String(val)}})}
for(const l of LORDS){
 resetLord(l.id);
 check(journey(l).length===6&&journey(l).every(row=>row.every(x=>typeof x==='string'&&x.length)),l.id+' parcours');
 check(chiefs(l).length>0,l.id+' chefs');
 state.skillLevel=15;persist();
 action('add');action('add');
 check(state.desk.index===2&&state.skillLevel===1,l.id+' 3e');
 const html=frenchView(drawDesk(l));
 check(!/undefined|NaN|\[object Object\]/.test(html),l.id+' rendu');
 for(const c of charactersFor(l))if(!chief(c)&&c.name!=='Aucun sorcier')check(memberUnit(l,c),c.name);
 for(const a of state.desk.list){
  for(const mission of Object.keys(MISSIONS)){
   a.mission=mission;
   for(const turn of [1,35,90]){
    const r=deskPlan(l,a,state.desk.list.indexOf(a),turn,autoTier(turn),stageOf(turn));
    check(sum(r.units)+r.unfilled.length===19,l.id+' effectifs');
    check(Object.keys(r.units).every(id=>r.available.some(u=>u.id===id)),l.id+' accès');
   }
  }
 }
 action('pick',0);check(state.skillLevel===15,l.id+' niveau du commandant');
}
resetLord('gelt');
state.custom.gelt={cross:3};state.skillLevel=22;persist();
action('add');force().name='Défense';state.enemy='skaven';state.strategyTerrain='forest';
state.custom.gelt={life:1,staff6:1};pickMember('2');state.skillLevel=17;
state.spellLore=spellOptions(lord(),charactersFor(lord())[2])[0];
const lore=state.spellLore;
pickMember('6');state.skillLevel=5;pickMember('2');
check(state.spellLore===lore&&state.skillLevel===17,'domaine par personnage');
action('research',1);action('add');action('pick',1);
const record=readCampaigns(encodeCampaigns([{id:'test',name:'test',updated:1,data:snapshot()}]))[0].data;
check(record.desk.index===1&&record.desk.list.length===3&&record.desk.list[0].roster.cross===3,'sélection');
check(record.desk.list[1].name==='Défense'&&record.skillLevel===17&&record.enemy==='skaven'&&record.custom.gelt.staff6===1&&record.spellLore===lore,'restauration');
check(record.desk.researched[0]===1,'recherche commune');
const legacy=sanitizeSaved(JSON.stringify({lordId:'gelt',turn:52,custom:{gelt:{guns:3}},skillLevel:24}));
check(legacy.desk.list[0].roster.guns===3&&legacy.skillLevel===24,'migration');
const hostile=sanitizeSaved(JSON.stringify({lordId:'gelt',desk:{index:99,list:Array(23).fill({mission:{toString:null},leader:'constructor',roster:{guns:19,swords:19,staff99:2},ranks:{lord:900},name:'<img onerror=alert(1)>'})}}));
check(hostile.desk.list.length===20&&hostile.skillLevel===1&&sum(hostile.custom.gelt)===19,'bornes');
Object.assign(state,hostile);check(!drawDesk(lord()).includes('<img onerror'),'échappement');
resetLord('gelt');state.tier='5';state.turn=90;
missingPacks.add('hunter');check(blocked().includes('huntsmen')&&!rec().units.huntsmen,'chasseurs');
check(altBox(lord(),getUnit(lord(),'huntsmen')).includes('Alternative'),'alternative');
check(frenchView('Awakening of the Wood → Earth Blood ×3')==='Éveil du bois → Sang de la Terre ×3','traduction');
check(frenchView('<option value="Earth Blood">Earth Blood</option>')==='<option value="Earth Blood">Sang de la Terre</option>','valeurs stables');
console.log({tests,lords:LORDS.length,trees:Object.keys(TECH_PATHS).length});
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
