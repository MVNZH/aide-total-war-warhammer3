const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const files=['data','expansion','campaigns','fun','evidence','engine','units','progression','saves','battle','characters','spells','spellbook','roster','strategy','deployment','coach','desk','french','tech','techplan','routes','effects','faction','guide','app'];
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
check(clean.lordId==='gelt'&&clean.enemy==='balanced'&&clean.level==='beginner'&&clean.tier==='auto','bad state enum');
check(clean.turn===18&&clean.skillLevel===1&&!clean.noDlc,'bad state numbers');
check(clean.excluded.empire.length===1&&clean.excluded.empire[0]==='spears','invalid unit filter');
check(sum(clean.custom.gelt)===19&&Object.keys(clean.custom.gelt).length===1,'army sum');
check(clean.checks.gelt.length===1&&clean.checks.gelt[0]===0,'checkbox schema');
for(const raw of ['null','[]','{','{"__proto__":{"bad":true}}','"abc"','x'.repeat(200001)]){const out=sanitizeSaved(raw);check(!!out.custom&&!!out.excluded&&!({}).bad,'invalid raw');}
state.search=bad;check(!drawChooser().includes('<img'),'search injection');
state.lordId='gelt';state.search='';state.tab='army';state.view='guide';const h=drawGuide();
check(!h.includes(' style="'),'inline style removed');
check(funDetail(lord()).includes('Originalité de campagne')&&h.includes('Sources de ce guide'),'criteria and sources available');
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
const plan={version:1,terrain:bad,units:[{side:'ally',zone:'front-centre',role:'gun',count:2,name:bad,why:bad}],steps:[bad],uncertainties:[bad]};
battlePlan=parseBattle(JSON.stringify(plan));check(battlePlan.units[0].count===2,'battle parse');check(!drawBattle().includes('<img'),'battle XSS escaping');
for(const invalid of [{...plan,version:2},{...plan,units:[{...plan.units[0],zone:'<img>'}]},{...plan,units:[{...plan.units[0],count:21}]},{...plan,steps:[]},{...plan,terrain:'x'.repeat(201)}]){let rejected=false;try{parseBattle(JSON.stringify(invalid))}catch{rejected=true}check(rejected,'invalid battle rejected')}
const badCity={lordId:'gelt',name:bad,province:bad,type:'minor',rank:5,slots:999,done:['growth',bad,'growth']};
const cityData=sanitizeSaved(JSON.stringify({lordId:'gelt',cityPlans:[badCity,{...badCity,lordId:'invalid'}]}));
check(cityData.cityPlans.length===1&&cityData.cityPlans[0].rank<=3&&cityData.cityPlans[0].slots<=7,'city schema boundaries');
check(cityData.cityPlans[0].done.length===1,'city checkbox sanitization');
state.lordId='gelt';state.cityPlans=cityData.cityPlans;
check(!drawProvince(lord()).includes('<img'),'legacy city data not displayed');
check(snapshot().cityPlans[0].name===bad,'city in snapshot');
const roundCity=readCampaigns(encodeCampaigns([{name:'Ville test',data:snapshot()}]));
check(roundCity[0].data.cityPlans.length===1,'city export/import');
const badProvince=sanitizeSaved(JSON.stringify({provinceRole:'<img onerror=alert(1)>',provinceRank:77}));
check(badProvince.provinceRole==='capital'&&badProvince.provinceRank==='auto','province role and tier validation');
const wrongMinor=sanitizeSaved(JSON.stringify({provinceRole:'minor2',provinceRank:5}));
check(wrongMinor.provinceRole==='minor2'&&wrongMinor.provinceRank==='auto','secondary tier cap III');
state.provinceRole='minor3';state.provinceRank=3;
check(snapshot().provinceRole==='minor3'&&snapshot().provinceRank===3,'province preference saved');
const roundProvince=readCampaigns(encodeCampaigns([{name:'Province test',data:snapshot()}]));
check(roundProvince[0].data.provinceRole==='minor3'&&roundProvince[0].data.provinceRank===3,'province preferences round trip');
check(!drawProvince(lord()).includes('Ajouter la ville'),'removed add city UI');
check(!drawProvince(lord()).includes('data-city-check'),'removed construction tracking');
change({dataset:{control:'provinceRole'},value:'capital'});
change({dataset:{control:'provinceRank'},value:'5'});
check(state.provinceRole==='capital'&&state.provinceRank===5,'capital selection works');
change({dataset:{control:'provinceRole'},value:'minor1'});
check(state.provinceRole==='minor1'&&state.provinceRank==='auto','switch to secondary resets incompatible level');
change({dataset:{control:'provinceRank'},value:'2'});
check(state.provinceRank===2&&drawProvince(lord()).includes('Au niveau II, priorité'),'secondary rank selection works');
for(const [id,p] of Object.entries(PROGRESSION)){check(LORDS.some(l=>l.id===id)&&safeHref(p.url)!=='#','skill source');}
for(const p of Object.values(HERO_PROGRESSION))check(safeHref(p.url)!=='#','hero source');
for(const id of new Set([...Object.keys(CA_CAMPAIGNS),...Object.keys(SHORT_VICTORY),...Object.keys(REWARD_CHARACTERS),...Object.keys(EXTRA_CA)])){
 check(LORDS.some(l=>l.id===id),'known campaign '+id);
 const l=LORDS.find(x=>x.id===id),refs=campaignReferences(l),ev=evidence(l);
 check(!!victoryNote(l)===!!(SHORT_VICTORY[id]||REWARD_CHARACTERS[id]),'short victory scope '+id);
 if(SHORT_VICTORY[id]||REWARD_CHARACTERS[id])check(!officialNotes(l).includes(PATCH_905_PATH),'short victory separate '+id);
 if(l.race==='lizards')check(refs.some(r=>r.scope==='race'&&r.points===0),'shared mechanic '+id);
 check(new Set(refs.map(r=>r.url)).size===refs.length,'duplicate official article '+id);
 for(const ref of refs)check(safeHref(ref.url)!=='#'&&ev.rows.filter(r=>r.url===ref.url).length===1,'official reference '+id);
 check(ev.rows.filter(r=>r.url.includes('community.creative-assembly.com')).slice(1).every(r=>r.points<=4),'publisher cap '+id);
}
for(const l of LORDS){
 const refs=campaignReferences(l);
 check(refs.length>0,'missing official context '+l.id);
 check(refs.every(x=>x.scope!=='race'||x.points===0),'shared reference scored '+l.id);
 if(REWARD_CHARACTERS[l.id])check(victoryNote(l).includes('Personnage obtenu')&&!officialNotes(l).includes(REWARD_CHARACTERS[l.id]),'reward isolation '+l.id);
}
for(const [id,[rank,skill,why,choices]] of Object.entries(BUILD_SYNERGIES)){
 const l=LORDS.find(x=>x.id===id);
 check(synergyAdvice(l,null,rank-1).includes('À préparer')&&synergyAdvice(l,null,rank).includes('Option dès'),'skill threshold '+id);
 check(!synergyAdvice(l,{}),'empty composition '+id);
 for(const key of Object.keys(choices)){
  check(!!RECRUIT_FACTS[l.race].rows[key]&&synergyAdvice(l,{[key]:1}).includes('9.0.4'),'unit and building '+id+' '+key);
  check(!synergyAdvice(l,{[key]:0}),'excluded unit '+id+' '+key);
 }
}
for(const id of ['zhatan','grimgor']){
 const l=LORDS.find(x=>x.id===id);
 check(documentationCoverage(l).includes('de race uniquement'),'scope visible '+id);
}
check(!RECRUIT_FACTS.chorfs.rows.lab.some(x=>x.startsWith('Workshop')),'no goblin labourers via Workshop');
for(const l of LORDS)for(const v of relevantVideos(l)){
 check(safeHref(v.url)!=='#','video source');
 check(!!v.notes?.length===evidence(l).rows.some(r=>r.url===v.url),'video score provenance');
 for(const n of v.notes||[])check(Number.isInteger(n[0])&&n[0]>=0&&['army','province','skills','strategy'].includes(n[1])&&safeHref(v.url+'&t='+n[0]+'s')!=='#','timestamped video');
}
for(const id of Object.keys(VIDEO_CANDIDATES))check(LORDS.some(l=>l.id===id),'known video lord '+id);
for(const race of Object.keys(RACE_VIDEOS))check(Object.hasOwn(DB,race),'known video race '+race);
check(videoCoverage().direct>=7&&videoCoverage().direct+videoCoverage().shared<=LORDS.length&&videoCoverage().videos>=9,'verified video coverage');
for(const id of ['ikit','franz','bhashiva']){const l=LORDS.find(x=>x.id===id);check(relevantVideos(l).some(v=>v.notes?.length),'new analyzed transcript');check(videoAdvice(l,'army').includes('www.youtube.com'),'new visible video advice');}
state.lordId='franz';state.skillChar='lord';check(drawSkills(lord()).includes('Conseils de joueurs · sources vidéo'),'lord-specific skill video');
state.skillChar='0';check(!drawSkills(lord()).includes('Conseils de joueurs · sources vidéo'),'lord skill video excluded for heroes');
state.lordId='bhashiva';check(drawProvince(lord()).includes('Tiger Court')&&drawProvince(lord()).includes(BHASHIVA_OFFICIAL),'Bhashiva campaign province and official source');
state.lordId='gelt';state.enemy='balanced';state.skillChar='lord';state.spellLore='';
check(drawSpellGuide(lord(),null).includes('Searing Doom'),'Gelt spell guide');
const nk=LORDS.find(l=>l.id==='nkari'),testUnits=recommend(nk,18,2,'balanced').units;
const testPlan=deploymentPlan(nk,testUnits,'balanced');
check(testPlan.cards.length===sum(testUnits)+1&&testPlan.cards.every(c=>c.why),'deployment exact roster');
check(!deploymentPlan(nk,{},'balanced').cards.some(c=>c.role!=='command'),'empty roster only commander');
const maliciousUnit={slot:2,id:'test',name:bad,role:'front',zone:bad,col:1,why:bad};
check(!deploymentCard(maliciousUnit).includes('<img'),'deployment name escaping');
const maliciousPreview={...testPlan,cards:[maliciousUnit],rows:[{label:'Première ligne',cards:[maliciousUnit],lanes:[]}],left:[],right:[]};
const previewHtml=personalFormationExample(maliciousPreview,bad);
check(!previewHtml.includes('<img')&&previewHtml.includes('&lt;img'),'personal SVG source and unit escaping');
check(!previewHtml.includes('style="')&&!previewHtml.includes('<script'),'personal SVG no inline code');

check(!drawDeployment(nk,{...testPlan,rows:[{label:bad,cards:[maliciousUnit],lanes:[]}]}).includes('<img'),'deployment row escaping');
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
console.log('CSP, URL, XSS, state schema, dependency-free code and secret signature checks passed.');
