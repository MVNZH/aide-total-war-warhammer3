// Réécrit DOCUMENTATION.md à partir des données du site : node registre.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');
const at=f=>path.join(__dirname,f),html=fs.readFileSync(at('index.html'),'utf8');
const code=[...html.matchAll(/<script src="([a-z]+\.js)/g)].map(m=>fs.readFileSync(at(m[1]),'utf8')).join('\n');
const app={innerHTML:''},box={URL,console,out:null,navigator:{},location:{hash:''},requestAnimationFrame(){},document:{querySelector:()=>app,querySelectorAll:()=>[],addEventListener(){}},window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:()=>null,setItem(){}}};
vm.runInNewContext(code+`
;out={date:SCORE_DATE,lords:LORDS.map(l=>{const e=evidence(l),t=trustScore(l);return {name:l.name,race:getRace(l).name,score:e.score,parts:t.parts.map(p=>p[1]),max:t.parts.map(p=>p[2]),
 official:campaignReferences(l).filter(r=>r.points>0).map(r=>[r.title||r.kind,r.url]),videos:relevantVideos(l).filter(v=>v.notes?.length).map(v=>[v.title,v.url,v.scope==='race'])}})}`,box);
const {date,lords}=box.out,cell=s=>String(s).replace(/\|/g,'/'),link=([t,u])=>'['+cell(t).replace(/[[\]]/g,'')+']('+u+')';
const text=`# Registre des sources par seigneur

Contrôle du ${date}, jeu 9.0.6. Fichier écrit par \`node registre.cjs\` à partir des données du site.

La note mesure la solidité des sources, pas la force du seigneur. Détail, dans l’ordre : unités et recrutement /${lords[0].max[0]}, faction, sorts et technologies /${lords[0].max[1]}, compétences et bâtiments /${lords[0].max[2]}, textes officiels /${lords[0].max[3]}, vidéos relues /${lords[0].max[4]}, guides écrits /${lords[0].max[5]}, test en partie /${lords[0].max[6]}. Personne n’a de point pour le test en partie : les conseils n’ont pas été joués.

| Seigneur | Race | Note | Détail | Textes officiels sur ce seigneur | Vidéos relues |
|---|---|---:|---|---|---|
${lords.map(l=>`| ${cell(l.name)} | ${cell(l.race)} | ${l.score} | ${l.parts.join(' · ')} | ${l.official.map(link).join(' · ')||'—'} | ${l.videos.map(v=>link(v)+(v[2]?' (race)':'')).join(' · ')||'—'} |`).join('\n')}
`;
if(require.main===module){fs.writeFileSync(at('DOCUMENTATION.md'),text);console.log(lords.length+' seigneurs')}
module.exports=text;
