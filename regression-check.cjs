const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+\.js)\?/g),m=>fs.readFileSync(m[1],'utf8')).join('\n');
const storage=()=>({getItem(k){return this[k]??null},setItem(k,v){this[k]=v},removeItem(k){delete this[k]}});
const localStorage=storage(),key='forge-front-campaigns-v1';
function openTab(sessionStorage=storage(),hash=''){
 const location={hash},history={stack:[],pushState(_,t,h){location.hash=h;this.stack.push(h)},replaceState(_,t,h){location.hash=h}};
 const listeners={},frames=[];
 const app={innerHTML:''},document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener(type,fn){(listeners[type]??=[]).push(fn)}};
 function fire(type,target){for(const fn of listeners[type]||[])fn({type,target})}
 function flush(){for(const fn of frames.splice(0))fn()}
 const box=vm.createContext({fire,flush,frames,requestAnimationFrame:fn=>frames.push(fn),console,URL,location,history,document,window:{addEventListener(){},scrollTo(){},confirm(){return true}},sessionStorage,localStorage});
 const run=s=>vm.runInContext(s,box);run(script);return run;
}
(async()=>{
 // Favoris : ajouter, rouvrir au même endroit, garder la campagne, ignorer un stockage abîmé.
 {
  const tab=openTab(storage(),'#guide/malakai/army'),K='forge-front-favoris-v1',click=(k,v)=>tab(`(()=>{const b={dataset:{${k}:'${v}'},closest:()=>b};fire('click',b)})()`),favs=()=>JSON.parse(localStorage[K]);
  assert.ok(tab("favoriteBar()===''&&guideHeader(lord()).includes('aria-pressed=\"false\"')"));
  tab("state.turn=90;state.enemy='skaven'in OPPONENTS?'skaven':Object.keys(OPPONENTS)[1];state.tab='skills';render()");
  const foe=tab('state.enemy');
  click('favoriteToggle','malakai');click('favoriteToggle','settra');
  assert.deepEqual(favs().map(f=>f.id),['malakai','settra']);assert.equal(favs()[0].turn,90);
  assert.ok(tab("(h=>h.includes('data-favorite=\"malakai\" aria-current')&&h.includes('data-favorite=\"settra\"'))(favoriteBar())"));
  click('favorite','settra');assert.equal(tab('state.lordId+state.tab+state.turn'),'settraarmy10');
  click('favorite','malakai');assert.equal(tab('[state.lordId,state.tab,state.turn,state.enemy].join()'),'malakai,skills,90,'+foe);
  // Par la carte du seigneur, ou par le bouton Retour : même phase.
  tab("chooseLord('settra');chooseLord('malakai')");assert.equal(tab('state.turn'),90);
  tab("location.hash='#guide/settra/army';followRoute();location.hash='#guide/malakai/army';followRoute()");assert.equal(tab('state.lordId+state.turn'),'malakai90');
  // Une campagne enregistrée reste la campagne active quand on y revient.
  await tab("saveCurrent('Essai')");tab('render()');const id=tab('activeSave');assert.ok(id);
  click('favorite','settra');assert.equal(tab('activeSave'),null);click('favorite','malakai');assert.equal(tab('activeSave'),id);
  // Personnages : un raccourci par personnage et par onglet, rouvert sans perdre la phase ni la campagne.
  {
   const M='forge-front-favoris-persos-v1',at=n=>tab("String(charactersFor(lord()).findIndex(c=>c.name==='"+n+"'))"),show=()=>tab('[state.lordId,state.tab,state.skillChar,state.turn].join()'),pick=(t,who)=>tab("state.view='guide';state.tab='"+t+"';pickMember('"+(who==='lord'?'lord':at(who))+"');render()");
   tab("state.tab='army';render()");assert.equal(tab('memberStar()'),'');
   for(const [t,who] of [['skills','Gotrek'],['skills','Maître des Runes'],['magic','Maître des Runes'],['skills','lord']]){pick(t,who);assert.ok(tab("(state.tab==='magic'?drawMagic2:drawSkills2)(lord()).includes('Mettre en raccourci')"));click('favoriteMember','1');assert.ok(tab("memberStar().includes('Retirer')&&favoriteBar().split('aria-current').length===2"))}
   assert.equal(JSON.parse(localStorage[M]).length,4);
   tab("state.view='choose';render()");click('favoriteOpen','2');assert.equal(show(),'malakai,magic,'+at('Maître des Runes')+',90');
   click('favoriteOpen','0');assert.equal(show(),'malakai,skills,'+at('Gotrek')+',90');assert.equal(tab('activeSave'),id);
   click('favorite','malakai');assert.equal(tab('state.tab'),'army');
   click('favorite','settra');assert.ok(!tab("favoriteBar().includes('Gotrek')"));click('favorite','malakai');click('favoriteOpen','1');assert.equal(show(),'malakai,skills,'+at('Maître des Runes')+',90');
   click('favoriteMember','1');assert.equal(JSON.parse(localStorage[M]).length,3);
   tab("chooseLord('gelt')");pick('skills','lord');click('favoriteMember','1');assert.ok(!tab("isFavorite('gelt')"));assert.ok(tab("favoriteBar().includes('data-favorite-open')"));
   // La partie garde ses propres raccourcis : indépendants du guide libre, rechargés, exportés, réimportés.
   const mine=()=>tab("shortcuts().map(m=>m.who+m.tab).join()"),inSave=()=>JSON.parse(localStorage[key]).campaigns.find(c=>c.id===id).data.shortcuts.length;
   assert.equal(inSave(),3);
   tab("activate(null);resetLord('malakai')");pick('skills','lord');click('favoriteMember','1');assert.equal(mine().split(',').length,2);
   tab("restoreCampaign(campaigns.findIndex(c=>c.id==='"+id+"'))");assert.equal(mine().split(',').length,3);assert.equal(inSave(),3);
   assert.equal(tab("readCampaigns(encodeCampaigns(campaigns))[0].data.shortcuts.length"),3);
   assert.equal(tab("sanitizeSaved(JSON.stringify({lordId:'malakai',shortcuts:[1,null,{who:'<b>'},{who:5,tab:'skills'},{who:'Gotrek',tab:'army'},{who:'Gotrek',tab:'skills',x:1}]})).shortcuts.length"),1);
   // Une partie d’avant la v2.19 reprend les raccourcis du seigneur.
   tab("delete activeItem().data.shortcuts;state.shortcuts=null");assert.equal(mine().split(',').length,2);
   tab("state.shortcuts=[]");
   localStorage[M]='[{"id":"malakai","who":"Inconnu","tab":"skills"},{"id":"malakai","who":"Gotrek","tab":"magic"},{"id":"malakai","who":"lord","tab":"army"},4,null,{"id":"x"}]';assert.equal(tab('readMembers().length'),0);
   localStorage[M]='{';assert.equal(tab('memberBar()'),'');delete localStorage[M];click('favorite','malakai');
  }
  click('favoriteToggle','malakai');assert.deepEqual(favs().map(f=>f.id),['settra']);assert.equal(tab('state.lordId'),'malakai');
  for(const bad of ['{','null','7','[1,null,{"id":"x"},{"id":"<img>"}]']){localStorage[K]=bad;assert.equal(tab('favoriteBar()'),'')}
  localStorage[K]='[{"id":"gelt","turn":-4,"enemy":"<b>","tab":"x","save":9},{"id":"gelt"}]';
  assert.deepEqual(JSON.parse(tab('JSON.stringify(readFavorites())')),[{id:'gelt',turn:10,enemy:'balanced',tab:'army',save:null}]);
  delete localStorage[K];delete localStorage[key];
  const put=localStorage.setItem;localStorage.setItem=()=>{throw Error('x')};click('favoriteToggle','gelt');localStorage.setItem=put;
  assert.ok(tab("favoriteBar().includes('Favori non enregistré')"));
 }
 const filters=openTab();
 filters(`function chooseFilter(group,value,action='campaign-filter'){
  const b={dataset:{group,value,action},closest:()=>b};fire('click',b)
 }
 chooseFilter(null,null,'filters');
 chooseFilter('race','empire');chooseFilter('race','dwarfs');
 chooseFilter('difficulty','1');chooseFilter('difficulty','2');chooseFilter('rating','fun');chooseFilter('rating','docs');`);
 assert.equal(filters("LORDS.filter(matchesCampaign).map(l=>l.id).sort().join(',')"),filters("LORDS.filter(l=>['empire','dwarfs'].includes(l.race)&&l.difficulty<3&&l.fun>=4&&evidence(l).score>=70).map(l=>l.id).sort().join(',')"));
 assert.ok(filters("(n=>n>0&&drawChooser().includes('Voir '+n+' résultat'+(n>1?'s':'')+'<'))(LORDS.filter(matchesCampaign).length)"));
 assert.ok(filters("state.search='gelt';drawChooser().includes('1 / 110')"));
 assert.ok(filters("state.search='';chooseFilter(null,null,'show-results');drawChooser().includes('Retirer Empire')"));
 assert.ok(filters("chooseFilter('race','empire');!drawChooser().includes('Balthasar Gelt')"));
 assert.ok(filters("chooseFilter('difficulty','2');drawChooser().includes('Aucun seigneur')"));
 assert.ok(filters("chooseFilter(null,null,'reset-filters');drawChooser().includes('110 / 110')"));
 filters(`function rankBy(order){const b={dataset:{action:'rank-campaigns',order},closest:()=>b};fire('click',b)}
 function resultIds(){state.visible=110;return Array.from(drawChooser().matchAll(/data-lord="([^"]+)"/g),m=>m[1])}
 change({dataset:{control:'campaignLevel'},value:'intermediate'});
 rankBy('fun')`);
 assert.equal(filters("resultIds().join()"),filters("LORDS.filter(l=>l.difficulty===2).sort((a,b)=>b.fun-a.fun).map(l=>l.id).join()"));
 filters("rankBy('reliable')");
 assert.equal(filters("resultIds().join()"),filters("LORDS.filter(l=>l.difficulty===2).sort((a,b)=>b.fun-a.fun||evidence(b).score-evidence(a).score).map(l=>l.id).join()"));
 filters("rankBy('fun');rankBy('fun')");
 assert.equal(filters("resultIds().join()"),filters("LORDS.filter(l=>l.difficulty===2).sort((a,b)=>evidence(b).score-evidence(a).score||b.fun-a.fun).map(l=>l.id).join()"));
 filters("chooseFilter(null,null,'reset-filters')");
 assert.equal(filters("resultIds().length"),110);
 const tap=openTab(storage(),'#guide/gelt/army');
 const ranks=openTab(storage(),'#guide/miao/army');
 assert.ok(ranks("drawGuide().includes('g-tiers')"));
 ranks(`const switches=['picks','all'].map(ranking=>({dataset:{ranking},closest:s=>s==='.army-ranks'?rankBox:switches.find(b=>b.dataset.ranking===ranking),setAttribute(k,v){this[k]=v}}));
 const panels=switches.map(b=>({dataset:{ranks:b.dataset.ranking}}));
 const rankBox={querySelectorAll:s=>s==='[data-ranking]'?switches:panels};`);
 for(const i of [1,0]){
  ranks('fire("click",switches['+i+'])');
  assert.ok(ranks('panels.every((p,j)=>p.hidden===(j!=='+i+')&&switches[j]["aria-pressed"]===String(j==='+i+'))'));
 }
 tap(`let focusCount=0;
 document.getElementById=()=>({focus(){focusCount++}});
 function picker(id,value){
  document.activeElement={tagName:'SELECT',isConnected:true,id,value,dataset:{control:id}};
  return document.activeElement;
 }
 const current=picker('strategyTerrain','hill');
 fire('pointerdown',current);fire('input',current);fire('change',current)`);
 assert.equal(tap('frames.length'),1);
 tap('flush()');assert.equal(tap('state.strategyTerrain'),'hill');assert.equal(tap('focusCount'),0);
 tap("fire('input',picker('enemy','elves'));flush()");
 assert.equal(tap('state.enemy'),'elves');
 tap("fire('change',picker('strategyTerrain','forest'));flush()");
 assert.equal(tap('state.strategyTerrain'),'forest');
 tap("state.turn=90;fire('change',picker('enemy','ogres'));flush()");
 assert.ok(tap("rec().adjustments.length>0"));
 tap("fire('change',picker('enemy','balanced'));flush()");
 assert.ok(tap("rec().units.rocket===2&&rec().units.helblaster===1"));
 tap("state.turn=18");
 tap("fire('keydown',current);fire('change',picker('strategyTerrain','siege'))");
 assert.equal(tap('state.strategyTerrain'),'siege');assert.equal(tap('focusCount'),1);
 const session=storage(),a=openTab(session),b=openTab();
 a("state.turn=33;saveCurrent('A')");b("saveCurrent('B')");
 const list=()=>JSON.parse(localStorage[key]).campaigns;
 assert.deepEqual(list().map(x=>x.name),['A','B']);
 const c=openTab(session);c('state.turn=50;persist()');assert.equal(list()[0].data.turn,50);
 a('state.turn=99;persist()');assert.equal(list()[0].data.turn,50);assert.equal(a('activeSave'),null);
 await b("handleCampaignAction({dataset:{action:'campaign-remove',id:activeSave}})");
 c('state.turn=51;persist()');assert.equal(list().length,1);
 c("chooseLord('throgg');switchGuide('army')");assert.equal(c('location.hash'),'#guide/throgg/army');
 assert.equal(openTab(storage(),c('location.hash'))('state.tab'),'army');
 c("switchGuide('province');history.stack.pop();location.hash=history.stack.at(-1);followRoute()");assert.equal(c('state.tab'),'army');
 for(const [old,now] of [['home','army'],['tiers','army'],['battle','strategy']])assert.equal(openTab(storage(),'#guide/throgg/'+old)('state.tab'),now);
 assert.equal(openTab(storage(),'#guide/unknown/army')('state.view'),'choose');
 assert.equal(c("state.search='hommes lezards';drawChooser().includes('Nakai')"),true);
 localStorage[key]='illisible';openTab()("saveCurrent('C')");assert.equal(localStorage[key+'-recovery'],'illisible');
 // Stockage plein : le nom tapé reste dans le champ ; il s’efface après une sauvegarde réussie.
 {
  const full=openTab(),put=localStorage.setItem;
  // Comme dans un navigateur : redessiner la page vide le champ.
  full("{const page=document.querySelector();let html='';Object.defineProperty(page,'innerHTML',{get:()=>html,set(v){html=v;page.value=''}})}");
  full("state.view='saves';render();document.querySelector().value='Ma campagne'");
  localStorage.setItem=()=>{throw Object.assign(Error('x'),{name:'QuotaExceededError'})};
  await full("handleCampaignAction({dataset:{action:'campaign-save'}})");localStorage.setItem=put;
  assert.ok(full("document.querySelector().innerHTML.includes('stockage de ce navigateur est plein')"));
  assert.equal(full("document.querySelector().value"),'Ma campagne');
  delete localStorage[key];
  await full("handleCampaignAction({dataset:{action:'campaign-save'}})");
  assert.equal(full("document.querySelector().value"),'');assert.equal(JSON.parse(localStorage[key]).campaigns[0].name,'Ma campagne');
 }
 localStorage[key]=JSON.stringify({format:'forge-front-campaigns',version:1,campaigns:[{name:'v1',data:{lordId:'gelt',turn:20}}]});
 const d=openTab();d("restoreCampaign(0);state.turn=25;persist()");assert.equal(list()[0].data.turn,25);assert.ok(list()[0].id);
 assert.equal(d("new Set(LORDS.filter(l=>l.race==='empire').map(l=>JSON.stringify(l.builds))).size"),6);
 assert.equal(d("LORDS.every(l=>l.builds.every(b=>sum(b)===19&&Object.values(b).every(x=>x>0)))"),true);
 for(const [id,unit,turn] of [['throgg','troll',18],['nakai','krox',40],['oxyotl','cham',18],['wulfhart','huntsmen',40],['volkmar','flagellants',18],['elspeth','guns',18]]){
  assert.ok(d("recommend(LORDS.find(l=>l.id==='"+id+"'),"+turn+",autoTier("+turn+"),'balanced').units."+unit)>0,id);
 }
 console.log('OK · favorites, touch and keyboard selections, persistence, conflicts, routes, inputs, v1 and roster');
})().catch(err=>{console.error(err);process.exitCode=1});
