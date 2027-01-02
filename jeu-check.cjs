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

// Guerriers du Chaos : bâtiment, promotion ou Don de chaque unité, depuis les tables du jeu.
for(const [id,unit,kind,level,name] of [['archaon','mar','f',1,'Garnison tribale'],['archaon','war','f',2,'Pavillon des combattants'],['archaon','knight','f',3,'Grange à chevaux'],['archaon','troll','f',2,'Grotte des Rejetons'],['archaon','chaos-giant','f',3,'Antre des Manticores'],['archaon','chimera','f',4,'Grotte sombre'],['archaon','chaos-chariots','f',3,'Hall des haches'],['kholek','dragonOgre','f',1,''],['valkia','skullreapers','f',3,'Hall des haches'],['valkia','marauders-of-khorne','f',1,'Garnison tribale'],['glottkin','nurglings','j',1,'Orchidée miasmatique, étape 1 (Ensemencement)'],['glottkin','great-unclean-one','j',4,'Bosquet gangréneux, étape 1 (Ensemencement)']]){
 const x=warbandAccess(by(id),unit)?.[0];check(x?.kind===kind&&x.level===level&&x.name===name,'bande '+id+' '+unit+' : '+JSON.stringify(x));
}
for(const [id,unit,from,rank,tech] of [['archaon','chosen','war',7,'Rite d’ascension'],['archaon','champ','chosen',0,''],['archaon','chaos-trolls-armoured','troll',3,''],['belakor','exalted-bloodletters-of-khorne','bloodletters-of-khorne',4,null],['festus','rot-knights','knight',8,'Montures de Démon']]){
 const x=warbandAccess(by(id),unit)?.find(x=>x.kind==='m');check(x?.from===from&&x.rank===rank&&(tech===null||x.tech===tech),'promotion '+id+' '+unit+' : '+JSON.stringify(x));
}
for(const [id,unit,gift,turns] of [['valkia','bloodthirster','Poings de Khorne',4],['archaon','hellcannon','Déluge des Feux de l’Enfer',4],['azazel','daemonettes-of-slaanesh','Joyeuse déchéance',3],['vilitch','lord-of-change','Contemplateurs ailés',4]]){
 const x=warbandAccess(by(id),unit)?.find(x=>x.kind==='g');check(x?.name===gift&&x.turns===turns,'Don '+id+' '+unit+' : '+JSON.stringify(x));
}
for(const l of LORDS.filter(l=>l.race==='warriors')){
 state.lordId=l.id;state.enemy='balanced';
 const roster=new Set(rosterOf(l).map(u=>u.id)),root=id=>{const x=warbandAccess(l,id)?.[0];return x&&['m','v','d'].includes(x.kind)?root(x.from):x};
 // Unités que les réserves du jeu ne donnent pas à ce seigneur.
 for(const id of {festus:['dog','rot-flies','plague-toads-of-nurgle','pox-riders-of-nurgle'],valkia:['dog'],kholek:['skullreapers'],belakor:['skullreapers']}[l.id]||[])check(!roster.has(id),l.id+' : '+id+' sans origine dans les tables');
 // Aucune chaîne de promotion ne part d’une unité que ce seigneur n’a pas.
 for(const id of roster)for(const x of warbandAccess(l,id)||[])if(x.from)check(roster.has(x.from)&&x.from!==id&&!!root(x.from),l.id+' '+id+' vient de '+x.from);
 for(const noDlc of [false,true])[10,35,90].forEach((turn,phase)=>{
  state.turn=turn;state.noDlc=noDlc;
  for(const units of [rec().units,...nextArmies(l).map(a=>a.units)])for(const id of Object.keys(units)){
   if(String(id).startsWith('staff'))continue;
   const x=root(id);check(!!x,l.id+' '+id+' sans origine');check(!x?.level||x.level<=[2,3,5][phase],l.id+' '+id+' : forteresse '+x?.level+' en phase '+phase);
   check(!/undefined|NaN|inconnu|unité expérimentée/.test(recruitmentHint(l,id)+needLabel(l,getUnit(l,id))),'texte '+l.id+' '+id);
  }
 });
 state.noDlc=false;state.turn=10;
 check(recruitmentTrust(l)===1&&!/pas donné|règles générales/.test(JSON.stringify(trustParts(l))),'confiance '+l.id+' : bâtiments connus');
 const page=drawProvince2(l);
 check(page.includes('Tes forteresses sombres')&&l.builds.every((b,i)=>Object.keys(planFor(l,[10,35,90][i],'balanced').units).every(id=>{const x=root(id);return !x?.name||x.kind==='s'||page.includes(esc(x.name))})),'page Bâtiments '+l.id);
 check(!/undefined|NaN|unité expérimentée|Jardin de Corruption/.test(page),'texte page Bâtiments '+l.id);
 l.builds.forEach((b,i)=>Object.keys(planFor(l,[10,35,90][i],'balanced').units).forEach(id=>check(page.includes(esc(getUnit(l,id).name)),'page Bâtiments '+l.id+' sans '+id)));
 for(const [hero,place] of [['Héros Exalté','Pavillon des combattants'],['Sorcier du Chaos','Temple du Chaos']])check(heroPaths(l,hero).some(p=>p[1]==='f'&&p[0]===2&&p[2]===place),'héros '+l.id+' '+hero);
}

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
   check(casters.length<=2&&(casters.length<2||plan.phases[phase].why||plan.phases[phase].note),'trop de lanceurs '+id+' '+phase);
   check(own.length===chars(l,l.builds[phase]).length,'personnages gardés '+id+' '+phase+' '+enemy);
  }
  check(!chars(l,l.builds[phase]).length||/place/.test(charNote(l,phase)),'place cédée '+id+' '+phase);
  state.turn=turn;page=drawArmy2(l);
  for(const u of chars(l,l.builds[phase]))check(page.includes(plan.roles[u][0]+' · 1 par armée'),'rôle affiché '+id+' '+phase+' '+u);
 });
 if(plan.option)check(getUnit(l,plan.option.unit)&&l.builds[2][plan.option.instead]&&page.includes(plan.option.when),'option '+id);
}
// Les 110 seigneurs : chaque personnage est recrutable à ce moment, dans un domaine qu’il connaît, sans DLC s’il le faut.
check(LORDS.every(l=>typeof ARMY_CHARS!=='undefined'&&ARMY_CHARS[l.id]),'personnages décidés pour '+LORDS.filter(l=>ARMY_CHARS[l.id]).length+' seigneurs sur 110');
for(const l of LORDS){
 const plan=ARMY_CHARS[l.id];if(!plan)continue;
 [10,35,90].forEach((turn,phase)=>{
  const own=chars(l,l.builds[phase]),free=chars(l,recommend(l,turn,autoTier(turn),'balanced',[],true,phase).units);
  check(own.every(u=>getUnit(l,u).tier<=[2,3,5][phase]),'personnage hors niveau '+l.id+' '+phase+' '+own);
  check(own.every(u=>!/undefined|inconnu/.test(recruitmentHint(l,u)+needLabel(l,getUnit(l,u)))),'lieu du personnage '+l.id+' '+own);
  check(free.every(u=>ownsPack(l,getUnit(l,u))),'personnage DLC sans remplaçant '+l.id+' '+phase);
  check(own.length||plan.phases[phase].why,'absence expliquée '+l.id+' '+phase);
  check(phase===0||own.length>=1,'armée sans personnage '+l.id+' '+phase);
 });
 for(const [u,[,,lore]] of Object.entries(plan.roles))if(lore){
  const c=charactersFor(l).find(c=>c.name===plan.names[u]);
  check(spellOptions(l,c).includes(lore),'domaine inconnu '+l.id+' '+u+' '+lore);
  check(!spellOptions(l,null).includes(lore),'même domaine que le seigneur '+l.id+' '+lore);
 }
 // Un héros de soutien doit avoir des unités à soutenir, et un lanceur en moins s’explique.
 l.builds.forEach((b,phase)=>{
  const jobs=chars(l,b).map(u=>plan.roles[u][0]),shots=Object.entries(b).reduce((n,[u,k])=>n+(['archer','gun','artillery'].includes(getUnit(l,u).role)?k:0),0);
  check(!jobs.includes('Soutien au tir')||shots>=3,'soutien au tir sans tireurs '+l.id+' '+phase+' '+shots);
  check(phase===0||jobs.length===2&&chars(l,b).some(u=>getUnit(l,u).role==='caster'&&plan.roles[u][2])||(plan.phases[phase].note||plan.phases[phase].why||'').length>9,'écart sans raison '+l.id+' '+phase);
 });
 check(Object.values(plan.roles).every(r=>r[0].split('(').length<3),'libellé du rôle '+l.id);
 check(l.race!=='khorne'&&l.id!=='valkia'||l.builds.every(b=>chars(l,b).every(u=>getUnit(l,u).role==='hero')),'Khorne sans lanceur '+l.id);
}
// Les anciennes sauvegardes désignent ces héros par leur position : elle ne bouge pas.
check(getUnit(by('gelt'),'staff6').name==='Ingénieur'&&getUnit(by('kugath'),'staff1').name==='Pouacre'&&getUnit(by('settra'),'staff2').name==='Nécrotecte','positions des sauvegardes');
{
 // Sans le DLC d’un héros, la note parle de son remplaçant.
 const l=by('miao');state.lordId='miao';state.noDlc=true;state.turn=90;
 const page=drawArmy2(l),note=page.slice(page.indexOf('Pourquoi ces personnages')).split('</ul>')[0];
 check(note.includes('Astromancien')&&!note.includes('Gardien'),'note du remplaçant sans DLC');state.noDlc=false;
}
const gelt=by('gelt');
check(chars(gelt,gelt.builds[0]).join()==='priest','Gelt début : un Prêtre-Guerrier, sa magie suffit');
for(const i of [1,2])check(chars(gelt,gelt.builds[i]).sort().join()==='life,light,priest','Gelt '+i+' : Jade, Lumineux et Prêtre-Guerrier');
// Tes armées suivantes : des armées complètes, montrées en entier, chiffrées et recrutables.
const mixed=Object.keys(OPPONENTS).filter(k=>OPPONENTS[k].mix);
for(const [at,l] of LORDS.entries()){
 const id=l.id;state.lordId=id;
 check(typeof NEXT_PLANS!=='undefined'&&NEXT_PLANS[l.race],'armées suivantes absentes '+id);
 if(typeof NEXT_PLANS==='undefined'||!NEXT_PLANS[l.race])continue;
 [10,35,90].forEach((turn,phase)=>{
  for(const noDlc of [false,true])for(const enemy of ['balanced',mixed[(at+phase)%mixed.length],mixed[(at+phase+9)%mixed.length]]){
   state.turn=turn;state.noDlc=noDlc;state.enemy=enemy;
   const first=rec().units,next=nextArmies(l),where=id+' '+phase+' '+enemy+' '+noDlc;
   check(next.length===(phase?2:1),'nombre d’armées '+where);
   check(new Set(next.map(a=>a.job)).size===next.length,'même rôle '+where);
   const seen=chars(l,first).map(u=>(ARMY_CHARS[id].names?.[u]||getUnit(l,u).name)+'@'+(ARMY_CHARS[id].roles?.[u]?.[2]||''));
   for(const a of next){
    const own=chars(l,a.units),lead=charactersFor(l).find(c=>c.name===a.chief);
    check(sum(a.units)===19&&!a.unfilled.length,'vingt unités, armée suivante '+where+' '+sum(a.units));
    check(Object.keys(a.units).every(u=>getUnit(l,u)?.tier<=[2,3,5][phase]&&(!noDlc||ownsPack(l,getUnit(l,u)))),'recrutable, armée suivante '+where);
    check(lead&&chief(lead)&&!lead.unique&&lead.name!==l.name&&(!noDlc||!charDlc(l,lead)),'chef secondaire '+where+' '+a.chief);
    check(own.every(u=>!getUnit(l,u).unique&&!['kroak','isabella'].includes(u)&&a.units[u]===1),'personnage unique '+where);
    check(own.length<=(phase?2:1)&&own.length===a.chars.length,'personnages annoncés et placés '+where);
    check(!phase||own.length===2&&own.filter(u=>getUnit(l,u).role==='caster').length===1||a.note.length>20,'écart sans raison '+where);
    check(phase||own.length||a.note.length>20,'début sans personnage ni raison '+where);
    for(const c of a.chars){
     const who=charactersFor(l).find(x=>x.name===c.name),key=c.name+'@'+(c.lore||''),need=heroPaths(l,c.name);
     check(who&&!who.unique&&(!noDlc||!charDlc(l,who)),'héros '+where+' '+c.name);
     check(!need?.length||Math.min(...need.map(q=>q[0]))<=[2,3,5][phase],'niveau du héros '+where+' '+c.name);
     check(!c.lore||spellOptions(l,who).includes(c.lore),'domaine '+where+' '+key);
     check(!seen.includes(key)||a.note.includes(c.name),'même héros sans le dire '+where+' '+key);
     seen.push(key);
    }
    check(new Set(a.chars.map(c=>c.role)).size===a.chars.length,'même rôle de héros '+where);
    const again={...first};for(const {id:u,n} of diffBuild(first,a.units)){again[u]=(again[u]||0)+n;if(!again[u])delete again[u]}
    check(JSON.stringify(Object.entries(again).sort())===JSON.stringify(Object.entries(a.units).sort()),'différence fidèle '+where);
    check(enemy!=='balanced'||diffBuild(first,a.units).reduce((n,x)=>n+Math.abs(x.n),0)>=8,'armée trop proche de la première '+where);
    check(a.why&&a.when,'raison et moment '+where);
   }
   if(next.length===2&&enemy==='balanced')check(diffBuild(next[0].units,next[1].units).reduce((n,x)=>n+Math.abs(x.n),0)>=12,'2e et 3e trop proches '+where);
   if(enemy!=='balanced')continue;
   const page=drawArmy2(l),fold=page.slice(page.indexOf('Tes armées suivantes'),page.indexOf('Tier list des unités'));
   check(next.every(a=>Object.keys(a.units).every(u=>fold.includes(esc(getUnit(l,u).name))))&&(fold.match(/Ses 19 unités/g)||[]).length===next.length&&(fold.match(/<dt>Son prix/g)||[]).length===next.length,'composition complète '+where);
   check(page.includes('Tes armées suivantes')&&next.every(a=>fold.includes(esc(a.chief))&&a.chars.every(c=>fold.includes(esc(c.name)))),'affichage '+where);
   check(!/undefined|NaN|null/.test(fold),'texte '+where);
   const free=['tomb','beastmen','bretonnia','chorfs','khorne','warriors'].includes(l.race)||['nakai','bhashiva'].includes(id);
   check(fold.includes('augmente l’entretien')!==free,'entretien des armées en plus '+where);
  }
  state.noDlc=false;state.enemy='balanced';
 });
}
// Un conseil par phase, qui ne cite que des unités de l’armée affichée.
for(const l of LORDS){
 state.lordId=l.id;state.enemy='balanced';const tips=ARMY_TIPS[l.id];
 check(Array.isArray(tips)&&tips.length===3&&new Set(tips).size===3,'trois conseils '+l.id);
 for(const noDlc of [false,true])[10,35,90].forEach((turn,phase)=>{
  state.turn=turn;state.noDlc=noDlc;const units=rec().units,tip=armyTip(l,phase,units),where=l.id+' phase '+(phase+1)+(noDlc?' sans DLC':'');
  if(!noDlc){
   const cited=[...String(tips[phase]).matchAll(/\\[([^\\]|]+)/g)].map(m=>m[1]);
   check(cited.length>0&&cited.every(id=>units[id]),'conseil '+where+' cite '+cited.filter(id=>!units[id]));
   check(tip.length>=60&&tip.length<=260,'longueur '+where+' : '+tip.length);
  }
  check(tip.length>=40&&!/[[\\]|]|undefined|NaN|  /.test(tip),'texte du conseil '+where+' : '+tip);
  check(drawArmy2(l).includes(nb(tip)),'conseil affiché '+where);
 });
 state.noDlc=false;
}
// « Contre qui ? » : qui répond à chaque menace, et pourquoi chaque unité change.
for(const l of LORDS){
 state.lordId=l.id;
 for(const [key,enemy] of Object.entries(OPPONENTS)){
  if(!enemy.mix)continue;
  for(const turn of [10,35,90]){
   state.turn=turn;state.enemy=key;const r=rec(),where=l.id+' contre '+key+' tour '+turn;
   const lines=enemyAnswers(l,r.units,enemy.mix);
   check(lines.length>=2&&lines.every(x=>x.text&&!/undefined|NaN/.test(x.text)),'réponses '+where);
   for(const x of lines)check(x.ids.every(id=>r.units[id]&&x.fits(getUnit(l,id)))&&(x.ok===x.ids.length>0),'réponse '+where+' : '+x.key);
   for(const a of r.adjustments)check(swapReason(l,getUnit(l,a.from),getUnit(l,a.to),enemy.mix).length>10,'raison '+where+' '+a.from+' > '+a.to);
   for(const x of lines)check(x.thin===(x.ok&&x.share>=40&&x.ids.reduce((n,id)=>n+r.units[id],0)<=2),'un peu juste '+where+' '+x.key);
   const page=drawArmy2(l);
   check(!page.includes('réponse à chaque menace')||lines.every(x=>x.ok&&!x.thin),'promesse '+where);
   check(!page.includes('cette armée répond déjà à la menace')&&page.includes('Qui fait quoi dans ton armée'),'page '+where);
  }
 }
 state.enemy='balanced';state.turn=10;
}
// Nagash : sceaux de la Pyramide Noire, et ce qui les donne.
{
 const S=typeof SEALS==='undefined'?null:SEALS;check(!!S,'sceaux de Nagash absents');
 if(S){
  const rows=S.steps.flat(),gates=rows.filter(x=>x.gate);let n=0;
  for(const x of rows){
   if(x.gate)check(n>=x.gate,'portail '+x.gate+' après '+n+' sceaux seulement');
   n+=x.count||1;
   check(x.fr&&x.en&&x.group&&x.effect&&!/undefined|NaN|[?%]n|[{}\\[\\]?]/.test(x.fr+x.group+x.effect),'sceau mal lu : '+JSON.stringify(x));
  }
  check(S.steps.length===3&&S.steps[0].reduce((a,x)=>a+(x.count||1),0)===10,'première étape : les 10 sceaux du premier portail');
  check(gates[0]?.gate===10&&gates.some(x=>x.gate===50),'portails 10 et 50');
  check(rows[0].fr==='Sa marche finale commence'&&/déplacement de campagne \\+5/.test(rows[0].effect),'premier sceau');
  check(/−40/.test(rows[1].effect)&&/−10/.test(rows[1].effect),'entretien de Nagash');
  for(const name of ['Garde des Cryptes','Gardiens des Tombes','Ushabti','Artilleurs Pirates Zombies'])check(S.steps[1].some(x=>x.effect.includes('Appel de la tombe')&&x.effect.includes(name)),'étape 2 ouvre '+name);
  for(const name of ['Archai de Morghast','Émissaires de Morghast'])check(S.steps[2].some(x=>x.effect.includes(name)),'étape 3 ouvre '+name);
  check(JSON.stringify(S.necropolis)==='[2,3,4,5,8]'&&S.book===5&&JSON.stringify(S.mortarch)==='[5,10]'&&JSON.stringify(S.gates)==='[10,50,100]','ce qui donne des sceaux');
  const page=drawTech2(by('nagash'));
  for(const text of ['Rituel de la Non-Mort','Livre','Mortarque','Nécromancie','Portail I','avis'])check(page.includes(text),'page des sceaux : '+text);
  check(!/undefined|NaN/.test(page),'page des sceaux propre');
 }
 const text=RACE_MECHANICS.undead.join(' ');
 check(!/au moins la moitié des villes/.test(text)&&/plus de la moitié des villes/.test(text),'rituel : plus de la moitié');
 check(/toutes les trois provinces dévastées/.test(text),'limite de nécropoles');
 check(!/Une nécropole apporte des sceaux renforcés\\. /.test(text),'nécropole sans rituel : aucun sceau');
}
/* Victoire courte : un objectif lisible par seigneur, des ennemis qui existent, et trois repères relevés dans le script du jeu 9.0.6. */
check(Object.keys(VICTORY_SHORT).length===LORDS.length,'victoire courte : 110 seigneurs');
for(const l of LORDS){
 const v=VICTORY_SHORT[l.id];check(!!v&&v[1].length>0,l.id+' : objectifs de victoire');if(!v)continue;
 for(const x of v[0])check(x[0]!=='@'||x.slice(1)!==l.id&&LORDS.some(o=>o.id===x.slice(1)),l.id+' : ennemi '+x);
 const page=victoryBox(l);check(!/undefined|NaN|@/.test(page)&&page.includes('Avis du guide'),l.id+' : victoire affichée');
 check(drawFaction2(l).includes('Ta victoire courte'),l.id+' : victoire dans Faction');
}
check(VICTORY_SHORT.astragoth[0].join()==='@grimgor'&&VICTORY_SHORT.zhatan[0].join()==='@miao,@sayl'&&VICTORY_SHORT['daemon-prince'][0].join()==='@malus,@epidemius','victoires : trois repères du jeu');
/* Conseils de joueurs : guides connus, dates lisibles, et chaque faction dite « confirmée » se retrouve dans les données de départ ou de victoire. */
check(Object.keys(PLAYER_GUIDES).length>=100&&new Set(Object.values(PLAYER_GUIDES).map(g=>g[0])).size===Object.keys(PLAYER_GUIDES).length,'guides de joueurs : un par seigneur');
for(const id of Object.keys(PLAYER_GUIDES)){
 const l=LORDS.find(x=>x.id===id);check(!!l,'guide de joueur : seigneur '+id);if(!l)continue;
 const [num,date,notes]=PLAYER_GUIDES[id],s=STARTS[id],known=new Set([...VICTORY_SHORT[id][0].map(x=>x[0]==='@'?LORDS.find(o=>o.id===x.slice(1)).faction:x),...s.war,...s.ally,...s.pact,...s.trade]);
 check(num.length===10&&Number(num)>0&&date.slice(-4)>='2023'&&date.slice(-4)<='2026',id+' : numéro et date du guide');
 check(notes.some(n=>n[0]==='start')&&notes.some(n=>n[0]==='army'),id+' : départ et armée');
 for(const n of notes){
  check(['start','army'].includes(n[0])&&n[1].length>30&&n[1].length<230&&!/  |undefined/.test(n[1]),id+' : conseil lisible');
  if(n[2])for(const x of n[2]){const f=x[0]==='@'?LORDS.find(o=>o.id===x.slice(1)).faction:x;check(known.has(f),id+' : non confirmé par le jeu : '+x)}
 }
 check(drawFaction2(l).includes('Conseils de joueur')&&videoAdvice(l,'army').includes(num)&&evidence(l).rows.some(r=>r.url===guideUrl(PLAYER_GUIDES[id])),id+' : guide affiché et cité');
}
const advice=id=>trustParts(LORDS.find(l=>l.id===id)).find(x=>x[0]==='Conseils de joueurs')[1];
check(advice('astragoth')===5&&advice('vilitch')===2&&advice('cylostra')===1&&advice('todbringer')===0,'barème des guides : un vieux guide compte peu');
check(!PLAYER_GUIDES.gelt,'Gelt : guide dépassé écarté');
// Équilibre : une ligne d’au moins 5 régiments, et pas plus de 1,3 tireur ou machine à protéger par régiment qui tient.
for(const l of LORDS)l.builds.forEach((b,phase)=>{const {line,exposed}=armyBalance(l,b);check(line>=5&&exposed<=line*1.3,'armée déséquilibrée '+l.id+' '+phase+' ligne '+line+' exposés '+exposed)});
{const keep=[state.lordId,state.turn];for(const l of LORDS)for(const turn of [10,35,90]){state.lordId=l.id;state.turn=turn;
 const rows=characterTierRows(l,charactersFor(l),rec().units);
 for(const id of Object.keys(rec().units)){const u=getUnit(l,id);if(!['hero','caster'].includes(u.role))continue;const x=rows.find(x=>staffMatches(u,x.c.name));check(x&&rowGrade(l,u)===x.grade,'note du personnage '+l.id+' '+id)}
 nextArmies(l).forEach((a,i)=>{const {line,exposed}=armyBalance(l,a.units);check(exposed<=line*1.3&&(line>=5||!exposed||exposed<line),'armée suivante déséquilibrée '+l.id+' '+turn+' '+i+' '+line+'/'+exposed)});
}[state.lordId,state.turn]=keep}
if(bad.length)throw Error(bad.length+' erreur(s) sur '+tests+' :\\n'+bad.join('\\n'));
console.log(JSON.stringify({faitsDuJeu:tests}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
