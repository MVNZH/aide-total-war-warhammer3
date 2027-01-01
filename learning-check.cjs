const fs=require('fs'),vm=require('vm');
const scripts=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+\.js)\?/g),m=>fs.readFileSync(m[1],'utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(scripts+`
let tests=0;
function check(v,m){if(!v)throw Error(m);tests++}
// Every lord has his own advice, and the notes and mounts of his characters are shown.
for(const l of LORDS){
 check(ARMY_TIPS[l.id]?.every(t=>t.length>30)&&(LORD_CAMPAIGN[l.id]||RACE_CAMPAIGN[l.race]).length>60&&l.funProfile.reason,'own advice '+l.id);
 for(const c of charactersFor(l))for(const [rank,name] of (c.mounts?.length?c.mounts:HERO_MOUNTS[l.race]?.[c.name])||[])check(Number.isInteger(rank)&&rank>=1&&rank<=50&&name,'mount '+l.id+' '+c.name);
 for(const old of ['Repanse','Boneripper','Mistwalker','ferraille','pas simulées','ne vérifie pas','modèle de race'])check(![l.desc,...ARMY_TIPS[l.id],LORD_CAMPAIGN[l.id]||''].join(' ').includes(old),'old wording '+old+' '+l.id);
}
check(Object.keys(HERO_MOUNTS).every(r=>Object.keys(HERO_MOUNTS[r]).every(n=>LORDS.some(l=>l.race===r&&charactersFor(l).some(c=>c.name===n)))),'mounts of listed characters');
for(const [word,id] of [['changeling','changeling'],['wood elves','orion'],['elfes des bois','orion'],['vampire coast','harkon']]){state.view='choose';state.visible=110;state.search=word;check(drawChooser().includes('data-lord="'+id+'"'),'search '+word)}
for(const [word,id] of [['homme lezard','nakai'],['hommes-lézards','nakai'],['hommeslezards','nakai'],['elfe sylvain','orion'],['nain du chaos','astragoth'],['débutant','miao'],['debutants','miao'],['facile','miao'],['karl franz','franz'],['miao ying','miao'],['snikch','snikch'],['aislinn','aislinn']]){state.search=word;check(drawChooser().includes('data-lord="'+id+'"'),'search '+word)}
for(const word of ['débutant','facile']){state.search=word;check(!drawChooser().includes('data-lord="kugath"')&&LORDS.filter(l=>l.difficulty===1).every(l=>drawChooser().includes('data-lord="'+l.id+'"')),'only easy lords for '+word)}
state.search='zzz';check(drawChooser().includes('Aucun seigneur'),'empty search');
state.search='';state.view='guide';
// Ton départ : villes, province et guerres des tables de départ, pour les 110 seigneurs.
{
 const page=id=>{state.view='guide';state.lordId=id;state.tab='faction';return drawGuide()};
 check(Object.keys(STARTS).length===110&&LORDS.every(l=>STARTS[l.id]),'a start for every lord');
 for(const l of LORDS){
  const s=STARTS[l.id],html=page(l.id);
  check(html.includes('Ton départ')&&s.war.every(f=>html.includes(esc(f)))&&s.cities.every(c=>html.includes(esc(c))),'start shown '+l.id);
  check([...s.cities,...s.war,...s.pact,...s.trade,...s.ally,...s.provinces.flat(3)].every(x=>typeof x==='number'||x===''||!/[{}_']/.test(x)),'clean names '+l.id);
  check(s.provinces.every(([name,rest])=>name&&rest.every(([city])=>city&&!s.cities.includes(city))),'province '+l.id);
 }
 check(STARTS.franz.cities.join()==='Altdorf,Helmgart'&&STARTS.franz.war.includes('Séparatistes de l’Empire')&&STARTS.malus.ally.includes('Naggarond'),'known starts');
 check(!STARTS.gelt.cities.length&&page('gelt').includes('n’indiquent pas de ville de départ'),'no invented city');
}
// Mise à jour du jeu : une page touchée le dit, les autres non.
{
 const show=(id,tab)=>{state.view='guide';state.lordId=id;state.tab=tab;return drawGuide()};
 check(GAME_UPDATES.every(u=>u.version&&u.date&&u.note&&safeHref(u.url)!=='#')&&show('gelt','army').includes('Vérifié avec le jeu '+GAME_CHECKED),'checked version');
 check(LORDS.every(l=>!show(l.id,'army').includes('g-stale')),'no alert before a patch is out');
 GAME_UPDATES.push({version:'9.9',date:'test',out:true,note:'Essai.',url:PATCH,races:{dwarfs:['army']},lords:{gelt:['skills']}});
 check(show('thorgrim','army').includes('Le patch 9.9')&&!show('thorgrim','tech').includes('g-stale')&&!show('franz','army').includes('g-stale')&&show('gelt','skills').includes('g-stale'),'alert only where needed');
 GAME_UPDATES.pop();state.view='sources';check(drawSources().includes('9.1'),'announced patch in Sources');
}
// Comparer deux unités du même seigneur.
{
 const l=LORDS.find(l=>l.id==='gelt'),a=getUnit(l,'spears'),b=getUnit(l,'halberds'),html=compareUnits(l,a,b);
 check(html.includes(esc(a.name))&&html.includes(esc(b.name))&&html.includes('Armure')&&html.includes('Prends'),'comparison');
 check(compareReasons([30,20,20,25,5,0,0,10,30],[90,20,20,25,25,0,0,10,30]).length===0&&compareReasons([90,20,20,25,25,0,0,10,30],[30,20,20,25,5,0,0,10,30]).length===2,'reasons follow the numbers');
 for(const l of LORDS)for(const u of comparable(l))check(unitStats(l,u)&&!compareUnits(l,u,comparable(l)[0]).includes('undefined'),'compare '+l.id+' '+u.id);
}
// Sièges : trois leçons, présentées comme un avis, avec la refonte annoncée.
{
 state.view='strategy';state.strategySection='learning';const html=drawAcademy();
 check(SIEGE_LESSONS.length===3&&SIEGE_LESSONS.every(x=>x.sources.length>=2&&x.sources.every(s=>STRATEGY_SOURCES[s])&&html.includes(esc(x.name)))&&html.includes('9.1'),'siege lessons');
}
state.view='guide';
// Noms du jeu en français, tels que le jeu les écrit.
for(const [id,name] of Object.entries({franz:'Empereur Karl Franz',miao:'Miao Ying, le Dragon de Tempête',zhao:'Zhao Ming, le Dragon de Fer',yuan:'Yuan Bo, le Dragon de Jade',skarbrand:'Skarbrand l’Exilé',kugath:'Ku’gath, Père des Épidémies',bhashiva:'Bhashiva le Tigre Blanc',tamurkhan:'Tamurkhan le Seigneur des Vers',archaon:'Archaon, Seigneur de la Fin des Temps',sigvald:'Prince Sigvald le Magnifique',grombrindal:'Grombrindal – Le Nain Blanc',louen:'Roy Louen Cœur de Lion',taurox:'Taurox le Taureau d’Airain',aislinn:'Seigneur des Mers Aislinn',hellebron:'Hellebron l’Ancienne',mazda:'Seigneur Mazdamundi',snikch:'Maître Assassin Snikch'}))check(LORDS.find(l=>l.id===id).name===name,'name '+id);
{
 const names=(id)=>charactersFor(LORDS.find(l=>l.id===id)).map(c=>c.name);
 check(names('thorgrim').includes('Seigneur')&&names('louen').includes('Seigneur')&&names('gelt').includes('Ingénieur')&&names('gelt').includes('Maître Ingénieur')&&names('bhashiva').includes('Guerrier tigre sawai'),'character names');
 for(const l of LORDS)for(const c of charactersFor(l))check(!/Seigneur nain|Seigneur bretonnien|ngénieur impérial|Sawai/.test(c.name),'invented name '+l.id+' '+c.name);
 const tree=(id,name)=>{const l=LORDS.find(l=>l.id===id);return treeOf(l,charactersFor(l).find(c=>c.name===name))?.[0]||''};
 check(tree('thorgrim','Seigneur')==='skill-planner/lord-dwarfs'&&!tree('louen','Seigneur')&&!tree('gelt','Maître Ingénieur')&&tree('gelt','Ingénieur')==='skill-planner/engineer'&&tree('thorgrim','Maître Ingénieur')==='skill-planner/master-engineer','each race keeps its own tree');
 const chief=LORDS.find(l=>l.id==='thorgrim'),packs=(id,name)=>{const l=LORDS.find(l=>l.id===id);return charPacks(charactersFor(l).find(c=>c.name===name)).join()};
 check(packs('gelt','Maître Ingénieur')==='todEls'&&packs('gelt','Ingénieur')==='todEls'&&!packs('thorgrim','Maître Ingénieur'),'DLC of engineers');
 const said=id=>toLeader(LORDS.find(l=>l.id===id));
 check(said('franz')==='à l’Empereur Karl Franz'&&said('mazda')==='au Seigneur Mazdamundi'&&said('fay')==='à la Fée Enchanteresse'&&said('miao')==='à Miao Ying'&&said('glottkin')==='aux Glottkin'&&said('archaon')==='à Archaon','reserved to a lord');
}
// Packs, French names and prices of the DLC switches.
resetLord('gelt');state.turn=35;missingPacks.add('hunter');check(blocked().includes('huntsmen')&&!rec().units.huntsmen,'missing pack');missingPacks.clear();
check(frenchView('Awakening of the Wood → Earth Blood')==='Éveil du Bois → Sang de la Terre','french names');
check(frenchView('<option value="Earth Blood">Earth Blood</option>')==='<option value="Earth Blood">Sang de la Terre</option>','stable values');
// DLC: every unit from another DLC has a substitute that needs none, and the army stays full without any of them.
for(const l of LORDS){
 state.lordId=l.id;state.enemy='balanced';
 for(const [turn] of PHASES_UI){
  state.turn=turn;state.noDlc=false;const r=rec(),dlc=Object.keys(r.units).map(id=>getUnit(l,id)).filter(u=>foreignPacks(l,u).length);
  check(dlc.every(u=>dlcFallback(l,r,u).includes('× ')),'DLC substitute '+l.id+' '+turn);
  if(dlc.length)check(dlcBox(l).includes(esc(PACKS[dlc[0].packs[0]])),'DLC choice '+l.id);
  for(const u of dlc)check(planWithout(l,u.packs).sub.filter(s=>s.from===u.id).every(s=>Object.keys(s.to).every(id=>!foreignPacks(l,getUnit(l,id)).length)),'substitute without DLC '+l.id+' '+u.id);
  state.noDlc=true;const base=rec();
  check(sum(base.units)===19&&!base.unfilled.length&&Object.keys(base.units).every(id=>!foreignPacks(l,getUnit(l,id)).length),'army without DLC '+l.id+' '+turn);
 }
}
state.noDlc=false;resetLord('gelt');
// The forge: the list matches the crafting tables 9.0.6, and every advised item comes from it.
{
 const all=FORGE.flatMap(g=>g[2]);
 check(all.length===87&&FORGE_ITEMS.size===87&&FORGE.map(g=>g[2].length).join()==='13,13,13,13,19,11,5','forge size');
 check(all.every(r=>[30,90,200,300,500,1000].includes(r[0])&&r[1]&&r[2]&&!/undefined|%\+n|\{\{/.test(r[2])),'forge rows');
 const price=n=>FORGE_ITEMS.get(n)?.[1][0];
 for(const [key,kit] of Object.entries(FORGE_KITS)){
  for(const slot of BASE_SLOTS)check(kit[slot].length&&kit[slot].every((n,i,a)=>FORGE_ITEMS.get(n)?.[0]===slot&&(!i||price(n)>=price(a[i-1]))),'forge kit '+key+' '+slot);
  check(kit.runes.every(n=>FORGE_ITEMS.get(n)?.[0]==='Rune de personnage'),'forge runes '+key);
 }
 check(FORGE_FOES.every(x=>x[1].every(n=>FORGE_ITEMS.has(n)))&&FORGE_TROOPS.every(x=>x[1].every(n=>/^Pour/.test(FORGE_ITEMS.get(n)?.[0]))),'forge foes and troops');
}
// Items: 109 lords have personal items with a rank; the Daemon Prince wears his gifts instead.
{
 const slots=[...BASE_SLOTS,'Objet cabalistique','Monture','Étendard'];
 check(Object.keys(LORD_ITEMS).length===109&&LORDS.every(l=>LORD_ITEMS[l.id]||l.id==='daemon-prince')&&Object.values(LORD_ITEMS).flat().length===196,'items for every lord');
 for(const [id,list] of Object.entries(LORD_ITEMS))check(list.every((x,i,a)=>x[0]>=2&&x[0]<=22&&slots.includes(x[1])&&x[3]&&x[4]&&!['undefined','??','§','{','[[','%n'].some(t=>(x[3]+x[4]).includes(t))&&(!i||x[0]>=a[i-1][0])),'items '+id);
 check(Object.entries(ITEM_ADVICE).every(([,a])=>BASE_SLOTS.every(s=>a[s].every(n=>COMMON_ITEMS[n]?.[0]===s))),'common items in the right slot');
 check(LORD_ITEMS.malakai.map(x=>x[0]).join()==='8,12'&&FORGE_STYLE.malakai==='tir'&&freeSlots(LORDS.find(l=>l.id==='malakai')).join()==='Armure,Talisman','Malakai items');
 check([...ITEM_SHOOTERS,...ITEM_MAGES,...Object.keys(FORGE_STYLE),...Object.keys(DOUBLE_SLOT)].every(id=>LORDS.some(l=>l.id===id)),'item roles name real lords');
 check(LORDS.every(l=>l.race==='khorne'?!casts(l):true),'no arcane item for Khorne');
}
// Following armies: full list, a real price, and a stronger version that respects roles, packs, caps and city levels.
for(const turn of [10,35,90])for(const no of [false,true])for(const l of LORDS){
 chooseLord(l.id);state.turn=turn;state.noDlc=no;
 check(getRace(l).units.filter(u=>!['hero','caster'].includes(u.role)).every(u=>UPKEEP[l.race].has(u.id)),'upkeep known '+l.id);
 for(const a of nextArmies(l)){
  const r=a.rich,g=u=>SWAP_GROUP[u.role]||u.role,where=l.id+' '+turn+' '+no;
  check(sum(r.units)===sum(a.units),'stronger army keeps its size '+where);
  check(r.swaps.every(s=>{const x=getUnit(l,s.from),y=getUnit(l,s.to);return g(x)===g(y)&&(!UPKEEP[l.race].get(s.to)[2]||UPKEEP[l.race].get(s.from)[2])&&(GR[gradeFor(l,y)]||0)>=(GR[gradeFor(l,x)]||0)&&y.tier>=x.tier&&y.tier<=autoTier(turn)&&(!no||ownsPack(l,y))&&(FREE_UPKEEP(l)||!isCapped(l,s.to))}),'stronger units are allowed '+where);
  check(FREE_UPKEEP(l)||upkeepOf(l,r.units)>=upkeepOf(l,a.units),'stronger army costs more '+where);
 }
}
state.noDlc=false;resetLord('gelt');
for(const l of LORDS){
 chooseLord(l.id);
 check(state.tab==='army'&&!TAB.some(([k])=>k==='home'),'no overview '+l.id);
 for(const [tab] of guideSections(l)){
  switchGuide(tab);check(app.innerHTML.includes(l.name)&&!app.innerHTML.includes('undefined'),'guide '+tab+' '+l.id);
 }
 switchGuide('skills');
 check((app.innerHTML.match(/<article class="g-line/g)||[]).length===LORD_ROUTES[l.id][1].length&&app.innerHTML.includes('class="main"'),'skill route '+l.id);
 switchGuide('province');
 check((app.innerHTML.includes('niveau par niveau')||!RECRUIT[l.race])&&!app.innerHTML.includes('Technologies à viser'),'buildings '+l.id);
 const plan=LORD_TECHS[l.id];
 check(!plan===!!NO_TECH[l.race],'technologies or explanation '+l.id);
 if(plan){
  const [all,army,own]=plan,ids=[...all,...army.map(x=>x[0]),...own];
  check(all.length>=5&&army.length>=3&&new Set(ids).size===ids.length,'technology choice '+l.id);
  // One queue: every recommended technology appears once, in one of the three steps or in the far list.
  const queue=TECH_PLANS[l.id],steps=queue.slice(2,5).flat(),wanted=steps.concat(queue[5]).filter(x=>x[0]!=='p').map(x=>Number(x.slice(1).split('.')[0]));
  check(/^[ea]$/.test(queue[0])&&TECH_WHY[queue[1]]&&queue[2].length&&new Set(steps).size===steps.length&&[...new Set(ids)].every(i=>wanted.includes(i))&&steps.every(x=>x[0]==='p'?TECH_PASS[x.slice(1)]?.[0]:TECH_ROWS[x.slice(1)]),'technology queue '+l.id);
  check(ids.every(i=>TECH_ROWS[i]?.split('~').length===6&&TECH_ROWS[i].split('~')[5]),'technology rows '+l.id);
  check(army.every(([,units])=>units.length&&units.every(u=>getUnit(l,u)&&(l.builds.some(b=>b[u])||(ARMY_ALT[l.id]||[]).some(x=>x&&Object.values(x).includes(u))))),'technology units belong to the army '+l.id);
 }
 const fx=LORD_EFFECTS[l.id];check(fx&&fx.length===3&&fx[0].length+fx[1].length>1,'starting effects '+l.id);
 for(const [k,list] of [...fx,RACE_EFFECTS[l.race]].entries())for(const r of list)check('+-*'.includes(r[0])&&r.length>3&&r[1]!==' '&&r.split('~').length<=2&&!r.includes('{{')&&!r.includes('%+n')&&(k!==2||r[0]==='*'),'effect row '+l.id+' '+r);
 const {own,race}=mechanicCards(l),titles=[...own,...race].map(c=>c[0]);
 check(race.length>=2&&[...own,...race].every(c=>c.length===4&&c.every(Boolean))&&new Set(titles).size===titles.length,'faction mechanics '+l.id);
 check(factionBoards(l).every(b=>titles.includes(b.on)),'board card '+l.id);
 check(FACTION_ASK[l.race]?.length===2,'faction question '+l.id);
 // Skill routes: one point per rank, cells inside the line, and the gate only after enough points.
 for(const [name,rows,steps] of [['',...LORD_ROUTES[l.id]],...charactersFor(l).flatMap(c=>CHAR_ROUTES[l.race+'|'+c.name]||[])]){
  let rank=0;const spent=rows.map(()=>0);
  for(const [row,from,to,items] of steps){
   const cells=rows[row][3].split('.').reduce((n,x)=>n+Number(x),0),points=items.reduce((n,x)=>n+x[1],0);
   check(from===rank+1&&to===rank+points,'one point per rank '+l.id+name);rank=to;
   for(const [id,n,col=0,,after=0,min=0] of items){check(ROUTE_SKILLS[id]?.[2]&&col<cells&&spent[row]>=after&&min<=to,'route item '+l.id+name+id);spent[row]+=n}
  }
  check(rank>=20,'route length '+l.id+name+rank);
 }
 for(const [i] of charactersFor(l).entries()){state.skillChar=String(i);const html=drawSkills2(l);check(!/undefined|NaN/.test(html),'character skills '+l.id+i)}
 state.skillChar='lord';
 for(const m of magicChoices(l)){state.skillChar=m.id;const html=drawMagic2(l);check(html.includes(esc(m.name))&&!html.includes('undefined'),'magic '+m.name)}
 for(const turn of [1,35,90]){
  state.turn=turn;
  const r=rec();
  const pool=available(l,5,blocked(),state.noDlc);tierRole='all';
  check(pool.every(u=>tierListBody(l).includes('data-unit-info="'+u.id+'"')),'tier list '+l.id);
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
// v2.2: full rosters, independent spell grades, enemy profiles, formation evidence.
for(const l of LORDS){
 state.lordId=l.id;state.enemy='balanced';
 const all=available(l,5,blocked(),state.noDlc);tierRole='all';
 check((tierListBody(l).match(/data-unit-info="/g)||[]).length===all.length,'every unit in the tier list '+l.id);
 check(all.every(u=>!u.only||u.only.includes(l.id)),'units of another lord '+l.id);
 check(all.every(u=>['hero','caster'].includes(u.role)||unitStats(l,u)?.length>=9),'unit figures '+l.id);
 check(new Set(all.map(u=>u.name)).size===all.length,'distinct unit names '+l.id);
 check(l.builds.every(b=>sum(b)===19&&Object.keys(b).every(id=>canField(l,getUnit(l,id)))),'army within the roster '+l.id);
 for(const [id,e] of Object.entries(OPPONENTS))if(e.mix){
  state.enemy=id;const html=drawArmy2(l);
  check(html.includes('g-mix')&&!/undefined|NaN/.test(html),'enemy panel '+l.id+' '+id);
  check(counterUnits(l,e.mix).length>=4,'answers '+l.id+' '+id);
 }
 state.enemy='balanced';
}
for(const [name,s] of Object.entries(SPELLBOOK))check(s.slice(0,3).every(g=>'SABC-'.includes(g))&&SPELL_KINDS[s[3]]&&s[4]>0&&s[5]&&FR_NAMES[name],'spell '+name);
check(Object.entries(SPELL_LORES).filter(([k])=>!['itza','lahmian'].includes(k)).every(([,l])=>l.spells.length===6),'six spells per lore');
// Gotrek and Felix: the playable lords of five races, from turn 1 for Malakai only.
for(const l of LORDS){
 const list=charactersFor(l).filter(c=>['Gotrek','Félix'].includes(c.name)),wanted=['dwarfs','empire','bretonnia','kislev','cathay'].includes(l.race);
 check(list.length===(wanted?2:0),'Gotrek and Felix '+l.id);
 for(const c of list)check(c.unique&&CHAR_ROUTES[l.race+'|'+c.name]&&heroAccess(l,c)[1].includes(l.id==='malakai'?'dès le tour 1':'rang 15')&&heroPlace(l,c).includes('g-where'),'Gotrek and Felix access '+l.id);
}
check(LORDS.find(l=>l.id==='malakai').builds.every(b=>Object.keys(b).filter(id=>['Gotrek','Félix'].includes(getUnit(LORDS.find(l=>l.id==='malakai'),id).name)).length===2),'Malakai keeps both heroes');
// Every faction lists the heroes and lords it can really have, each with its own reachable card.
{
 const names=l=>charactersFor(l).map(c=>c.name),of=id=>names(LORDS.find(l=>l.id===id));
 for(const id of ['miao','zhao','yuan','bhashiva'])check(of(id).includes('Gardien des Portes')&&of(id).includes('Saytang le Veilleur'),'Cathay characters '+id);
 check(!of('drycha').includes('Enchanteur')&&of('drycha').includes('Hamadryade malveillante'),'Drycha has her own characters');
 check(!of('daemon-prince').includes('Cultiste'),'no cultist for the Daemon Prince');
 check(of('isabella').includes('Vlad (avec Isabella)')&&!of('vlad').includes('Vlad (avec Isabella)'),'Vlad follows Isabella only');
 for(const l of LORDS){
  const list=charactersFor(l),lords=list.filter(chief),heroes=list.filter(c=>!chief(c)&&c.name!=='Aucun sorcier');
  check(new Set(list.map(c=>c.name)).size===list.length,'unique character names '+l.id);
  check(lords.length>=1&&heroes.length>=3,'heroes and second lords '+l.id);
  check(list.every(c=>!c.lores||c.lores.every(k=>SPELL_LORES[k]?.spells.length)),'known spells '+l.id);
  check(list.every(c=>!c.keys||c.keys.every(([r,n,e])=>r>=0&&r<=50&&n&&e&&FR_NAMES[n])),'named skills '+l.id);
  check(list.every(c=>charPacks(c).every(k=>PACKS[k])),'known packs '+l.id);
 }
 check(charDlc(LORDS.find(l=>l.id==='yuan'),charactersFor(LORDS.find(l=>l.id==='yuan')).find(c=>c.name==='Gardien des Portes'))===''&&charDlc(LORDS.find(l=>l.id==='miao'),charactersFor(LORDS.find(l=>l.id==='miao')).find(c=>c.name==='Gardien des Portes')).includes('Yuan Bo'),'pack shown only when it is missing');
}
check(Object.values(SPELL_LORES).filter(l=>l.spells.filter(x=>spellTop(SPELLBOOK[x[0]])==='S').length>1).length>=12,'several S spells per lore');
check(Object.values(FORMATION_LIBRARY).every(t=>PROOF[t.proof[0]]&&t.proof[1]&&t.sources.length&&t.sources.every(k=>safeHref(STRATEGY_SOURCES[k].url)!=='#')),'formation evidence');
// v2.3: source reliability on every lord card.
state.view='choose';state.search='';state.visible=110;
{
 const cards=drawChooser();
 for(const l of LORDS){
  const e=evidence(l),card=cards.split('data-lord="'+l.id+'"')[1]?.split('</button>')[0];
  check(card?.includes('Sources '+e.score+'/100'),'score on the card '+l.id);
  check(e.parts.reduce((n,p)=>n+p[2],0)===100&&e.parts.reduce((n,p)=>n+p[1],0)===e.score,'score adds up '+l.id);
  check(e.parts.every(([label,got,max,why])=>label&&why&&got>=0&&got<=max)&&e.parts.at(-1)[1]===0,'score parts '+l.id);
  check(e.rows.every(r=>sourceTrust(r)[1])&&evidenceDetail(l).includes('g-trust'),'score explained '+l.id);
 }
}
console.log({tests})
`,{console,URL,document,app,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}})
