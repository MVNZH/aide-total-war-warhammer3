// Faits du jeu 9.0.6 que le guide a déjà eus faux une fois : node jeu-check.cjs
const fs=require('fs'),vm=require('vm');
const code=[...fs.readFileSync('./index.html','utf8').matchAll(/<script src="([a-z]+)\.js/g)].map(m=>fs.readFileSync('./'+m[1]+'.js','utf8')).join('\n');
const app={innerHTML:''},document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener(){}};
vm.runInNewContext(code+`
let tests=0;const bad=[];
const check=(ok,what)=>{tests++;if(!ok)bad.push(what)};
const by=id=>LORDS.find(l=>l.id===id),tierOf=(id,unit)=>getUnit(by(id),unit).tier;
const armies=l=>[10,35,90].map(t=>recommend(l,t,autoTier(t),'balanced',[],false,stageOf(t),'intermediate').units);

// Nurgle : niveau de ville demandé par l’étape du bâtiment cyclique.
for(const [unit,level] of [['nurg',1],['plague',1],['for',1],['toad',1],['ex',2],['bile-trolls',2],['beast',2],['spawn',3],['chaos-warriors-of-nurgle',3],['soul',3],['chaos-knights-of-nurgle',4],['unclean',4],['rot-knights',5],['toad-dragon',5]])check(tierOf('kugath',unit)===level,'Nurgle '+unit+' : niveau '+tierOf('kugath',unit)+' au lieu de '+level);
check(recruitmentHint(by('kugath'),'plague').includes('Coquelicots de la peste'),'Nurgle : bâtiment des Portepestes');
check(/chef/i.test(recruitmentHint(by('tamurkhan'),'ghorgon')),'Tamurkhan : le Ghorgon vient d’un chef');
for(const id of ['kugath','tamurkhan','epidemius'])check(by(id).builds.every((b,i)=>Object.keys(b).every(u=>tierOf(id,u)<=[2,3,5][i])),'Nurgle : armée hors niveau '+id);

// Norsca : l’autel des Guerriers du Chaos sans marque est réservé à Sayl.
for(const id of ['wulfrik','throgg'])for(const unit of ['chaos-warriors','chaos-warriors-great-weapons','chaos-warriors-halberds','chaos-spawn'])check(!rosterOf(by(id)).some(u=>u.id===unit),id+' : '+unit+' sans bâtiment');
check(rosterOf(by('sayl')).some(u=>u.id==='chaos-warriors'),'Sayl garde ses Guerriers du Chaos');

// Technologies : chaque recherche exigée par une autre passe avant elle.
const NEEDS={
 elves:[['Preserved Seafood',['Trade Advancements']],['Healing Salve',['Trade Advancements']]],
 darkelves:[['Upgrade I',['Battle as Business']],['Upgrade II',['Broken by the Lash','Tempered in Blood']],['Upgrade III',['An Instrument of War','Consumed by Rivalry']]],
 coast:[['Protection Racket',['Command Crews']],['Raise the Masses',['Command Crews']],['The Pirate Code',['Command Crews']]],
 tomb:[['The Heralds Empowered',['First','Second','Third','Fourth','Fifth','Sixth'].map(n=>'Wisdom of the '+n+' Dynasty')],['Proclamation of the Third Dynasty',['Wisdom of the Third Dynasty']]],
 tzeentch:[['Teleport',['Way of Fate','Way of War','Way of Manipulation','Temporal Switch']]]};
const techName=x=>x[0]==='p'?TECH_PASS[x.slice(1)][0]:TECH_ROWS[x.slice(1)].split('~')[0];
for(const l of LORDS){
 const plan=TECH_PLANS[l.id];if(!plan)continue;
 const steps=plan.slice(2,5).flat(),queue=steps.map(techName);
 check(new Set(steps).size===steps.length,'technologie en double '+l.id);
 for(const [tech,needs] of NEEDS[l.race]||[]){const at=queue.indexOf(tech);if(at>=0)for(const n of needs)check(queue.indexOf(n)>=0&&queue.indexOf(n)<at,l.id+' : '+n+' avant '+tech)}
}

// Prince Démon : seuils de gloire affichés, et une armée possible pour chaque voie.
const dp=by('daemon-prince'),glory=id=>typeof GLORY==='undefined'?null:GLORY[id];
for(const [unit,god,points] of [['blood','khorne',330],['plague','nurgle',330],['pink','tzeentch',440],['thirst','khorne',4400],['great-unclean-one','nurgle',4400],['pleasureseekers','slaanesh',4070],['exalted-flamer-of-tzeentch','tzeentch',2420]])check(glory(unit)?.[god]===points,'gloire '+unit);
check(glory('thirst')?.undivided===5060,'gloire universelle du Buveur de Sang');
check(needLabel(dp,getUnit(dp,'blood')).includes('330'),'seuil visible sur la ligne de l’unité');
if(typeof GLORY!=='undefined'){
 check(Object.keys(armies(dp)[2]).every(id=>!GLORY[id]||GLORY[id].undivided||Math.min(...Object.values(GLORY[id]))<3190),'armée de fin hors de la voie universelle');
 check(Object.keys(armies(dp)[1]).every(id=>!GLORY[id]||Math.min(...Object.values(GLORY[id]))<=700),'armée du milieu trop chère en gloire');
 const paths=typeof GLORY_ARMIES==='undefined'?{}:GLORY_ARMIES;
 check(Object.keys(paths).length===4,'quatre dévouements');
 for(const [god,a] of Object.entries(paths)){
  check(sum(a.units)===19,'vingt unités '+god);
  check(Object.keys(a.units).every(id=>getUnit(dp,id)&&(!GLORY[id]||GLORY[id][god])),'unité d’un autre dieu '+god);
 }
}
// Personnages dans l’armée : rôle, nombre, place, et jamais deux fois le même rôle.
let page='';
const chars=(l,units)=>Object.keys(units).filter(id=>['hero','caster'].includes(getUnit(l,id).role));
for(const [id,plan] of Object.entries(typeof ARMY_CHARS==='undefined'?{}:ARMY_CHARS)){
 const l=by(id);state.lordId=id;state.tab='army';state.enemy='balanced';
 [10,35,90].forEach((turn,phase)=>{
  for(const noDlc of [false,true])for(const enemy of Object.keys(OPPONENTS)){
   const r=recommend(l,turn,autoTier(turn),enemy,[],noDlc,phase),own=chars(l,r.units),casters=own.filter(u=>getUnit(l,u).role==='caster');
   check(sum(r.units)===19&&!r.unfilled.length,'vingt unités '+id+' '+phase+' '+enemy);
   check(own.every(u=>r.units[u]===1&&plan.roles[u]),'rôle et nombre '+id+' '+phase+' '+enemy+' '+own);
   check(new Set(own.map(u=>plan.roles[u][0])).size===own.length,'même rôle deux fois '+id+' '+phase);
   check(casters.length<=2&&(casters.length<2||plan.phases[phase].why),'trop de lanceurs '+id+' '+phase);
   check(own.length===chars(l,l.builds[phase]).length,'personnages gardés '+id+' '+phase+' '+enemy);
  }
  check(plan.phases[phase].place,'place cédée '+id+' '+phase);
  state.turn=turn;page=drawArmy2(l);
  for(const u of chars(l,l.builds[phase]))check(page.includes(plan.roles[u][0]+' · 1 par armée'),'rôle affiché '+id+' '+phase+' '+u);
 });
 if(plan.option)check(getUnit(l,plan.option.unit)&&l.builds[2][plan.option.instead]&&page.includes(plan.option.when),'option '+id);
}
const gelt=by('gelt');
check(chars(gelt,gelt.builds[0]).join()==='priest','Gelt début : un Prêtre-Guerrier, sa magie suffit');
for(const i of [1,2])check(chars(gelt,gelt.builds[i]).sort().join()==='life,light,priest','Gelt '+i+' : Jade, Lumineux et Prêtre-Guerrier');
if(bad.length)throw Error(bad.length+' erreur(s) sur '+tests+' :\\n'+bad.join('\\n'));
console.log(JSON.stringify({faitsDuJeu:tests}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
