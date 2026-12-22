const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const files=['data','expansion','campaigns','fun','evidence','engine','app'];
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
check(h.includes('Pourquoi cette note ?')&&h.includes('Originalité de campagne'),'criteria visible');
console.log(JSON.stringify({securityChecks:tests,funDistribution:distribution,examples:LORDS.filter(l=>['gelt','thorek','franz','tyrion','katarin','nagash','alberic','tretch'].includes(l.id)).map(l=>({lord:l.name,fun:l.fun}))}));
`,{console,URL,document,window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}});
const html=fs.readFileSync('./index.html','utf8');
assert(html.includes('Content-Security-Policy'));assert(!html.includes('unsafe-inline'));assert(!html.includes('unsafe-eval'));assert(html.includes('connect-src \'none\''));assert(html.includes('name="referrer" content="no-referrer"'));
const contents=files.map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
assert(!/(?:eval\s*\(|new\s+Function\s*\(|document\.write\s*\(|fetch\s*\(|new\s+WebSocket\s*\(|XMLHttpRequest\s*\(|navigator\.sendBeacon\s*\(|https?:\/\/[^\s]+@)/.test(contents),'dangerous sinks or embedded URI credentials');
assert(!/style="/.test(contents),'inline style');
assert(!/target="_blank" rel="noopener"/.test(contents),'missing noreferrer');
assert(!/(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[A-Z0-9]{16}|sk-[A-Za-z0-9_-]{25,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(contents+'\n'+html),'secret-like pattern');
console.log('CSP, URL, XSS, state schema, dependency-free code and secret signature checks passed.');
