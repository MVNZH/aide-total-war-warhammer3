const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('./index.html','utf8').matchAll(/<script src="([a-z]+)\.js/g)].map(m=>m[1]);
const scripts=files.map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const app={innerHTML:''}; const document={querySelector:()=>app,querySelectorAll:()=>[],addEventListener:()=>{}};
vm.runInNewContext(scripts+`
let tests=0;
function check(v,m){if(!v)throw Error(m);tests++}
check(Object.keys(FUN_PROFILES).length===110,'110 fun profiles');
const distribution={};
for(const l of LORDS){
  const p=l.funProfile;
  check(l.fun>=1&&l.fun<=5&&Number.isInteger(2*l.fun),'fun scale '+l.id);
  check(p.values.length===5&&p.refs.every(id=>Object.hasOwn(FUN_SOURCES,id)),'fun data '+l.id);
  for(const src of evidence(l).rows)check(safeHref(src.url)!=='#','allowed reference '+src.url);
  for(const ref of p.refs)check(safeHref(FUN_SOURCES[ref].url)!=='#','allowed fun reference');
  distribution[l.fun]=(distribution[l.fun]||0)+1;
}
check(Object.keys(distribution).length>=5,'discriminating score');
for (const value of ['javascript:alert(1)','data:text/html,test','http://wh3.ninja/','https://evil.example/','https://wh3.ninja.evil.example','https://user:pass@wh3.ninja/','https://wh3.ninja:123/'])check(safeHref(value)==='#','bad URL '+value);
const bad='"><img src=x onerror=alert(1)>';
check(!esc(bad).includes('<img'),'HTML escaping');
const clean=sanitizeSaved(JSON.stringify({lordId:bad,level:'constructor',turn:99999,skillLevel:100,enemy:'__proto__',tier:'bad',noDlc:'true',excluded:{empire:[bad,'spears','spears']},custom:{gelt:{spears:19,cross:19,[bad]:19}},checks:{gelt:[-1,0,0,'<img>',999]}}));
check(clean.lordId==='gelt'&&clean.enemy==='balanced'&&clean.level==='intermediate'&&clean.tier==='auto','bad state enum');
check(clean.turn===18&&clean.skillLevel===1&&!clean.noDlc,'bad state numbers');
check(clean.excluded.empire.length===1&&clean.excluded.empire[0]==='spears','invalid unit filter');
check(sum(clean.custom.gelt)===19&&Object.keys(clean.custom.gelt).length===1,'army sum');
check(clean.checks.gelt.length===1&&clean.checks.gelt[0]===0,'checkbox schema');
for(const raw of ['null','[]','{','{"__proto__":{"bad":true}}','"abc"','x'.repeat(200001)]){const out=sanitizeSaved(raw);check(!!out.custom&&!!out.excluded&&!({}).bad,'invalid raw');}
state.search=bad;check(!drawChooser().includes('<img'),'search injection');
state.lordId='gelt';state.search='';state.tab='army';state.view='guide';const h=drawGuide();
check(!h.includes(' style="'),'inline style removed');
check(funFold(lord()).includes('Originalité de campagne')&&h.includes('Sources de ce guide'),'criteria and sources available');
const initial=snapshot();
state.turn=18;saveCurrent('Gelt test');state.turn=31;autosaveCampaign();
check(campaigns[0].data.turn===31,'automatic save');
activeSave=null;state.turn=9;saveCurrent('Deuxième partie');
check(campaigns[0].data.turn===31&&campaigns[1].data.turn===9,'isolated slots');
restoreCampaign(0);check(state.turn===31&&activeSave===campaigns[0].id,'restore slot');
const exported=readCampaigns(encodeCampaigns(campaigns));
check(exported.length===2&&exported[1].data.turn===9,'export/import roundtrip');
storeCampaigns([...campaigns,...exported.map(c=>({...c,id:newId()}))]);check(campaigns.length===4,'import appends');
const malicious=normalizeCampaign({name:bad,data:{lordId:'gelt',turn:99999,enemy:'__proto__',custom:{gelt:{spears:19,cross:19}}}});
check(malicious.data.turn===18&&malicious.data.enemy==='balanced','import sanitization');
storeCampaigns([...campaigns,malicious]);check(!drawSaves().includes('<img'),'escaped save name');
for(const raw of ['null','{}','{"format":"forge-front-campaigns","version":2,"campaigns":[]}',encodeCampaigns([{name:'',data:initial}]),'x'.repeat(MAX_SAVE_BYTES+1)]){let rejected=false;try{readCampaigns(raw)}catch{rejected=true}check(rejected,'invalid import rejected')}
state.view='saves';check(drawSaves().includes('Exporter mes campagnes'),'save UI');
const badCity={lordId:'gelt',name:bad,province:bad,type:'minor',rank:5,slots:999,done:['growth',bad,'growth']};
const cityData=sanitizeSaved(JSON.stringify({lordId:'gelt',cityPlans:[badCity,{...badCity,lordId:'invalid'}]}));
check(cityData.cityPlans.length===1&&cityData.cityPlans[0].rank<=3&&cityData.cityPlans[0].slots<=7,'city schema boundaries');
check(cityData.cityPlans[0].done.length===1,'city checkbox sanitization');
state.lordId='gelt';state.cityPlans=cityData.cityPlans;
check(snapshot().cityPlans[0].name===bad,'city in snapshot');
const roundCity=readCampaigns(encodeCampaigns([{name:'Ville test',data:snapshot()}]));
check(roundCity[0].data.cityPlans.length===1,'city export/import');
for(const id of new Set([...Object.keys(CA_CAMPAIGNS),...Object.keys(SHORT_VICTORY),...Object.keys(REWARD_CHARACTERS),...Object.keys(EXTRA_CA)])){
 check(LORDS.some(l=>l.id===id),'known campaign '+id);
 const l=LORDS.find(x=>x.id===id),refs=campaignReferences(l),ev=evidence(l);
 if(l.race==='lizards')check(refs.some(r=>r.scope==='race'&&r.points===0),'shared mechanic '+id);
 check(new Set(refs.map(r=>r.url)).size===refs.length,'duplicate official article '+id);
 for(const ref of refs)check(safeHref(ref.url)!=='#'&&ev.rows.filter(r=>r.url===ref.url).length===1,'official reference '+id);
 check(ev.rows.filter(r=>r.url.includes('community.creative-assembly.com')).slice(1).every(r=>r.points<=4),'publisher cap '+id);
}
for(const l of LORDS){
 const refs=campaignReferences(l);
 check(refs.length>0,'missing official context '+l.id);
 check(refs.every(x=>x.scope!=='race'||x.points===0),'shared reference scored '+l.id);
}
for(const l of LORDS)for(const v of relevantVideos(l)){
 check(safeHref(v.url)!=='#','video source');
 check(!!v.notes?.length===evidence(l).rows.some(r=>r.url===v.url),'video score provenance');
 for(const n of v.notes||[])check(Number.isInteger(n[0])&&n[0]>=0&&['army','province','skills','strategy'].includes(n[1])&&safeHref(v.url+'&t='+n[0]+'s')!=='#','timestamped video');
}
for(const id of Object.keys(VIDEO_CANDIDATES))check(LORDS.some(l=>l.id===id),'known video lord '+id);
for(const race of Object.keys(RACE_VIDEOS))check(Object.hasOwn(DB,race),'known video race '+race);
check(videoCoverage().direct>=7&&videoCoverage().direct+videoCoverage().shared<=LORDS.length&&videoCoverage().videos>=9,'verified video coverage');
for(const id of ['ikit','franz','bhashiva']){const l=LORDS.find(x=>x.id===id);check(relevantVideos(l).some(v=>v.notes?.length),'new analyzed transcript');check(videoAdvice(l,'army').includes('www.youtube.com'),'new visible video advice');}
state.lordId='gelt';state.enemy='balanced';state.skillChar='lord';state.spellLore='';
check(drawMagic2(lord()).includes('Searing Doom'),'Gelt spell guide');
const nk=LORDS.find(l=>l.id==='nkari'),testUnits=recommend(nk,18,2,'balanced').units;
const testPlan=deploymentPlan(nk,testUnits,'balanced');
check(testPlan.cards.length===sum(testUnits)+1&&testPlan.cards.every(c=>c.why),'deployment exact roster');
check(!deploymentPlan(nk,{},'balanced').cards.some(c=>c.role!=='command'),'empty roster only commander');

check(Object.values(SPELL_LORES).every(p=>safeHref(p.url)!=='#'),'spell URL allowlist');
check(Object.values(MIXED_SPELLS).every(p=>safeHref(p.url)!=='#'),'mixed spells URL allowlist');
check(Object.values(EXTRA_CHARACTERS).flat().every(c=>safeHref(c.source)!=='#'),'character URL allowlist');
const jadeIndex=charactersFor(lord()).findIndex(c=>c.name==='Sorcier de Jade');
const prev=state.spellLore;change({dataset:{control:'skillChar'},value:String(jadeIndex)});
change({dataset:{control:'spellLore'},value:'fire'});check(state.spellLore==='','foreign lore rejected');
change({dataset:{control:'spellLore'},value:'life'});check(state.spellLore==='life','valid lore selected');
const mockTitle={textContent:''},mockWhy={textContent:''},card={dataset:{slot:'1'},setAttribute(k,v){this[k]=v}};
const mockDialog={open:false,innerHTML:'',showModal(){this.open=true},close(){this.open=false},querySelectorAll(){return [card]}};
const oldQuery=document.querySelector;document.querySelector=s=>s==='#deployment-dialog'?mockDialog:s==='#deployment-unit-title'?mockTitle:s==='#deployment-unit-why'?mockWhy:oldQuery(s);
handleDeploymentAction('deployment-open',{});check(mockDialog.open&&mockDialog.innerHTML.includes('Déploiement détaillé'),'deployment opens');
handleDeploymentAction('deployment-unit',card);check(card['aria-pressed']==='true'&&mockTitle.textContent.includes(lord().name)&&mockWhy.textContent.length>0,'deployment card explanation');
const originalTitle=mockTitle.textContent;handleDeploymentAction('deployment-unit',{dataset:{slot:'<img>'}});check(mockTitle.textContent===originalTitle,'invalid slot rejected');
handleDeploymentAction('deployment-close',{});check(!mockDialog.open&&deploymentPreview===null,'deployment closes');
document.querySelector=oldQuery;
console.log(JSON.stringify({securityChecks:tests,funDistribution:distribution,examples:LORDS.filter(l=>['gelt','thorek','franz','tyrion','katarin','nagash','alberic','tretch'].includes(l.id)).map(l=>({lord:l.name,fun:l.fun}))}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(k){return this[k]??null},setItem(k,v){this[k]=v}}});
const html=fs.readFileSync('./index.html','utf8');
assert(html.includes('Content-Security-Policy'));assert(!html.includes('unsafe-inline'));assert(!html.includes('unsafe-eval'));assert(html.includes('connect-src \'none\''));assert(html.includes('name="referrer" content="no-referrer"'));
const version=html.match(/class="version">(v[\d.]+)</)?.[1];assert(version&&fs.readFileSync('./app.js','utf8').includes('· '+version+' ·')&&fs.readFileSync('./README.md','utf8').startsWith('# Forge & Front · '+version)&&[...html.matchAll(/\?v=([\d.]+)/g)].every(m=>'v'+m[1]===version),'version number');
const contents=files.map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
assert(!/(?:eval\s*\(|new\s+Function\s*\(|document\.write\s*\(|fetch\s*\(|new\s+WebSocket\s*\(|XMLHttpRequest\s*\(|navigator\.sendBeacon\s*\(|https?:\/\/[^\s]+@)/.test(contents),'dangerous sinks or embedded URI credentials');
assert(!/style="/.test(contents),'inline style');
assert(!/target="_blank" rel="noopener"/.test(contents),'missing noreferrer');
assert(!/(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[A-Z0-9]{16}|sk-[A-Za-z0-9_-]{25,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(contents+'\n'+html),'secret-like pattern');
assert.equal(fs.readFileSync('./DOCUMENTATION.md','utf8'),require('./registre.cjs'),'DOCUMENTATION.md : lancer node registre.cjs');
console.log('CSP, URL, XSS, state schema, dependency-free code and secret signature checks passed.');
// Comme dans un navigateur : un fichier après l’autre. Un fichier qui appelle du code chargé plus tard s’arrête ici.
{
 const vm=require('vm'),node=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},setAttribute(){},querySelector:()=>null,querySelectorAll:()=>[]});
 const page=vm.createContext({URL,console,navigator:{},location:{hash:''},requestAnimationFrame(){},document:{querySelector:node,querySelectorAll:()=>[],addEventListener(){}},window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){},removeItem(){}}});
 for(const f of files)try{vm.runInContext(fs.readFileSync('./'+f+'.js','utf8'),page)}catch(e){throw Error('chargement de '+f+'.js : '+e.message)}
 assert(vm.runInContext('LORDS.every(l=>ARMY_CHARS[l.id])',page),'personnages chargés dans l’ordre des fichiers');
}
// Finitions : liens, code sans bouton, styles sans page, textes et cibles trop petits.
{
 const css=['style.css','guide.css'].map(f=>fs.readFileSync('./'+f,'utf8')).join('\n').replace(/\/\*[\s\S]*?\*\//g,''),page=contents+html,bad=[];
 if(/https:\/\/(?:videogames|www)\.si\.com/.test(contents.replace(/web\.archive\.org\/web\/\d+\/https:\/\/\S+/g,'')))bad.push('lien mort : Sports Illustrated');
 const emitted=new Set([...page.matchAll(/data-action="([\w-]+)/g)].map(m=>m[1]));
 for(const [,a] of contents.matchAll(/\bact(?:ion)?==='([\w-]+)'/g))if(!emitted.has(a))bad.push('commande sans bouton : '+a);
 const controls=new Set([...page.matchAll(/data-control="(\w+)"|(?:field\(|memberPicker\(l,)'(\w+)'/g)].map(m=>m[1]||m[2]));
 const handler=contents.slice(contents.indexOf('function change(el)'),contents.indexOf('let keyboardSelection'));
 for(const [,k] of handler.matchAll(/key==='(\w+)'/g))if(!controls.has(k))bad.push('réglage sans champ : '+k);
 for(const [,k] of contents.matchAll(/\bb?\.?dataset\.(edit|check|unit)\b/g))bad.push('attribut jamais écrit : data-'+k);
 const prefixes=[...contents.matchAll(/([a-z][\w-]*-)'\+/g)].map(m=>m[1]),words=new Set(page.match(/[A-Za-z][\w-]*/g));
 for(const c of new Set([...css.replace(/\{[^{}]*\}/g,'{}').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1])))if(!words.has(c)&&!prefixes.some(p=>c.startsWith(p)))bad.push('style sans page : .'+c);
 // Le téléphone affiche 1rem = 15 px : .8rem y fait 12 px.
 for(const [,v,unit] of css.matchAll(/font(?:-size)?:[^;}(]*?([\d.]+)(rem|px)/g))if(v<(unit==='px'?12:.8))bad.push('texte sous 12 px : '+v+unit);
 if(!/<body><a class="skip" href="#app"/.test(html)||!/<main[^>]*id="app"[^>]*tabindex="-1"/.test(html))bad.push('lien « Aller au contenu »');
 if(/S à D/.test(fs.readFileSync('./README.md','utf8')))bad.push('README : notes S à D');
 assert(!bad.length,bad.length+' finition(s) :\n'+bad.join('\n'));
}
