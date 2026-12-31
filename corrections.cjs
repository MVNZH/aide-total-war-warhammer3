/* Recalcule, depuis les tables du jeu, les données que l’audit du 31/12/2026 a trouvées fausses :
   - bâtiments cycliques de Nurgle et niveaux de ville (recruit.js, RECRUIT.nurgle) ;
   - unités sans bâtiment pour Wulfrik et Throgg (recruit.js, RECRUIT_LORD) ;
   - seuils de gloire du Prince Démon (recruit.js, GLORY) ;
   - recherches exigées par une autre recherche (techplan.js).
   Lancer : node corrections.cjs <dossier WH3-Dump> <noms-français.json>
   Le JSON associe chaque clé de texte du jeu à son texte français. Il ne va pas dans le dépôt.
   Relancer le script ne change plus rien. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const [dump,frFile]=process.argv.slice(2);
if(!dump||!frFile)throw Error('node corrections.cjs <dossier WH3-Dump> <noms-français.json>');
const fr=JSON.parse(fs.readFileSync(frFile,'utf8'));
const tsv=file=>fs.readFileSync(file,'utf8').split(/\r?\n/).filter(Boolean).map(l=>l.split('\t'));
const table=name=>{const dir=path.join(dump,'db',name+'_tables');return fs.readdirSync(dir).filter(f=>f.endsWith('.tsv')).flatMap(f=>{const [head,...rows]=tsv(path.join(dir,f));return rows.filter(r=>r[0][0]!=='#').map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]??''])))})};
const loc=name=>new Map(tsv(path.join(dump,'text','db',name+'__.loc.tsv')).slice(2).map(r=>[r[0],r[1]||'']));
const low=s=>(s||'').replace(/’/g,"'").replace(/[\s\u00a0\u202f]+/g,' ').trim().toLowerCase();
const group=(rows,key)=>rows.reduce((m,r)=>m.set(r[key],[...(m.get(r[key])||[]),r]),new Map());
const english=new Map([...loc('land_units'),...loc('technologies')]),swaps=loc('ui_text_replacements');
const resolve=(s,texts,n=0)=>!s||n>4?s||'':/\{\{tr:/.test(s)?resolve(s.replace(/\{\{tr:([^}]+)\}\}/g,(m,k)=>texts('ui_text_replacements_localised_text_'+k)||texts(k)||''),texts,n+1):s;
const en=k=>resolve(english.get(k),k=>swaps.get(k)||english.get(k)),french=k=>resolve(fr[k],k=>fr[k]);

/* Le site tel qu’il est, pour retrouver l’identifiant de chaque unité. */
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([a-z]+)\.js/g)].map(m=>m[1]);
const app={innerHTML:''},box={console,URL,document:{querySelector:()=>app,querySelectorAll:()=>[],addEventListener(){}},window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}}};
vm.runInNewContext(names.map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')+'\n;globalThis.site={LORDS,DB,PLACES,RECRUIT_LORD,TECH_PASS,TECH_ROWS,TECH_PLANS}',box);
const {LORDS,DB,PLACES,RECRUIT_LORD,TECH_PASS,TECH_ROWS,TECH_PLANS}=box.site;
const lord=id=>LORDS.find(l=>l.id===id),compact=o=>JSON.stringify(o);
const mainUnits=new Map(table('main_units').map(r=>[r.unit,r]));
const unitName=key=>low(en('land_units_onscreen_name_'+(mainUnits.get(key)?.land_unit||key)));
const factions=new Map(table('factions').map(r=>[r.key,r])),leaders=[...new Set(table('frontend_faction_leaders').map(r=>r.faction))];
const factionOf=l=>leaders.find(k=>low(fr['factions_screen_name_'+k])===low(l.faction));
const cultures=new Map(table('cultures_subcultures').map(r=>[r.subculture,r.culture]));
const buildings=new Map(table('building_levels').map(r=>[r.level_name,r]));
const report=[];
const place=name=>{let i=PLACES.indexOf(name);if(i<0)i=PLACES.push(name)-1;return i};

/* 1. Nurgle : la plus petite ville, puis l’étape la plus tôt, qui remplit la réserve de chaque unité. */
const states=new Map(table('building_lifecycle_states').map(r=>[r.state_key,r])),pools=group(table('campaign_payload_unit_components'),Object.keys(table('campaign_payload_unit_components')[0]).find(k=>/payload/.test(k)));
const nurgle={};
for(const {building_level:chain,lifecycle_state:key} of table('building_levels_lifecycle_states_junctions')){
 if(!/^wh3_main_nur_[1-5]_1$/.test(chain))continue;
 const state=states.get(key),stage=Number(state.shadowed_building_level.split('_').pop()),level=Number(buildings.get(state.shadowed_building_level).primary_slot_building_building_level_requirement);
 const label=(k)=>{const found=Object.keys(fr).find(x=>x.startsWith('building_culture_variants_name_'+k+'wh')||x==='building_culture_variants_name_'+k);return french(found).replace(/'/g,'’')};
 const base=label(chain).replace(/ \([^)]*\)$/,''),step=label(state.shadowed_building_level).match(/\(([^)]*)\)$/)[1];
 for(const row of pools.get(state.entry_payload)||[]){
  const name=unitName(row.unit||row.unit_key||row.main_unit),found=DB.nurgle.units.find(u=>low(u.en)===name);
  if(!found)continue;
  const old=nurgle[found.id];
  if(!old||level<old.level||level===old.level&&stage<old.stage)nurgle[found.id]={level,stage,name:base+', étape '+stage+' ('+step+')'};
 }
}
const nurgleLine={};
for(const u of DB.nurgle.units)if(nurgle[u.id])nurgleLine[u.id]=nurgle[u.id].level+'.'+place(nurgle[u.id].name);
report.push('Nurgle : '+Object.keys(nurgleLine).length+' unités');

/* 2. Norsca : unités dont aucun bâtiment n’est ouvert à la faction. */
const chainSets=group(table('building_chain_availability_sets'),'building_chain'),availability=table('building_chain_availabilities'),allowed=group(table('building_units_allowed'),'unit');
for(const id of ['wulfrik','throgg']){
 const f=factionOf(lord(id)),sub=factions.get(f).subculture,open=new Set(availability.filter(r=>!r.campaign&&(!r.faction||r.faction===f)&&(!r.sub_culture||r.sub_culture===sub)&&(!r.culture||r.culture===cultures.get(sub))).map(r=>r.set_id));
 const own=RECRUIT_LORD[id];
 for(const u of ['chaos-spawn','chaos-warriors','chaos-warriors-great-weapons','chaos-warriors-halberds']){
  const keys=[...mainUnits.keys()].filter(k=>unitName(k)===low(DB.norsca.units.find(x=>x.id===u).en));
  const reachable=keys.some(k=>(allowed.get(k)||[]).some(r=>(!r.faction||r.faction===f)&&buildings.has(r.building)&&!r.building.includes('rogue')&&(chainSets.get(buildings.get(r.building).chain)||[]).some(s=>open.has(s.id))));
  if(!keys.length)throw Error('unité absente des tables : '+u);
  if(reachable)delete own[u];else own[u]='0';
  report.push(id+' '+u+' : '+(reachable?'recrutable':'aucun bâtiment'));
 }
}

/* 3. Prince Démon : points de gloire de chaque dieu qui ouvrent l’unité. */
const elements=table('campaign_operation_set_effect_bundle_elements'),[setKey,bundleKey]=Object.keys(elements[0]),bySet=group(elements,setKey),glory={},unknown=[];
for(const row of table('pooled_resource_threshold_operation_sets')){
 const god=row.key.match(/threshold_dae_(khorne|nurgle|slaanesh|tzeentch|undivided)/)?.[1];if(!god)continue;
 for(const e of bySet.get(row.operation_set_group)||[]){
  const key=e[bundleKey].match(/lock_recruitment_(.*)/)?.[1];if(!key)continue;
  const name=unitName(key),u=DB.daemons.units.find(u=>low(u.en)===name||low(u.en)+'s'===name||key.includes('exalted_flamer')&&u.id==='exalted-flamer-of-tzeentch');
  if(!u){unknown.push(key);continue}
  const points=Math.trunc(Number(row.lower_bound));(glory[u.id]??={})[god]=Math.min(points,glory[u.id][god]??Infinity);
 }
}
if(unknown.length)report.push('Gloire, unités hors du guide : '+[...new Set(unknown)].join(', '));
report.push('Gloire : '+Object.keys(glory).length+' unités');

/* 4. Technologies : une recherche exigée par une autre passe avant elle. */
const links=group(table('technology_node_links'),'child_key'),required=group(table('technology_required_technology_junctions'),'technology'),effects=group(table('technology_effects_junction'),'technology'),costs=group(table('resource_cost_pooled_resource_junctions'),'resource_cost'),nodeSets=table('technology_node_sets'),nodes=table('technology_nodes');
const techEn=k=>en('technologies_onscreen_name_'+k).trim(),number=v=>{const n=Number(v);return (n>0?'+':n<0?'−':'')+String(Math.abs(n)).replace('.',',')};
// Deux effets, plus la recherche ralentie et le coût en ressource s’il y en a un.
const effectText=node=>{const rows=effects.get(node.technology_key)||[],slow=rows.filter(e=>e.effect==='wh_main_effect_technology_research_points'&&Number(e.value)<0);
 const list=[...rows.filter(e=>!slow.includes(e)).slice(0,2),...slow].map(e=>{const text=french('effects_description_'+e.effect).replace(/\[\[[^\]]*\]\]/g,'');return text.replace(/%\+?n/g,number(e.value)).replace(/\s*%/g,'\u00a0%').replace(/\s+:\s+(?=[+−])/,' ').replace(/\s+:\s+/,'\u00a0: ').replace(/'/g,'’').replace(/ {2,}/g,' ').trim()}).filter(Boolean);
 const cost=(costs.get(node.resource_cost)||[])[0];
 if(cost){if(!cost.pooled_resource_factor.startsWith('canopic_jars'))throw Error('ressource sans nom : '+cost.pooled_resource_factor);list.push('Coût '+Math.abs(Number(cost.amount))+' jarres canopes')}
 return list.join(' · ')};
const itemName=x=>x[0]==='p'?TECH_PASS[x.slice(1)][0]:TECH_ROWS[x.slice(1)].split('~')[0];
const passFor=node=>{const k=node.technology_key,name=techEn(k),label=french('technologies_onscreen_name_'+k).trim().replace(/'/g,'’');let i=TECH_PASS.findIndex(r=>low(r[0])===low(name)&&low(r[1])===low(label));if(i<0)i=TECH_PASS.push([name,label,effectText(node)])-1;return 'p'+i};
for(const l of LORDS){
 const plan=TECH_PLANS[l.id];if(!plan)continue;
 const f=factionOf(l),sub=factions.get(f).subculture,sets=new Set(nodeSets.filter(s=>!s.campaign_key&&(s.faction_key===f||!s.faction_key&&(s.subculture===sub||!s.subculture&&s.culture===cultures.get(sub)))).map(s=>s.key));
 const own=nodes.filter(n=>sets.has(n.technology_node_set)&&(!n.faction_key||n.faction_key===f)&&!n.campaign_key),byKey=new Map(own.map(n=>[n.key,n])),byName=group(own.map(n=>({...n,name:low(techEn(n.technology_key))})),'name');
 const done=new Set(),added=[],steps=[[],[],[]],waiting=plan.slice(2,5).map(s=>[...s]),far=plan[5];
 const nodeOf=name=>{const c=byName.get(low(name))||[];return c.find(n=>required.has(n.technology_key))||c[0]};
 // Tout ce qui manque avant cette recherche, dans l’ordre ; les parents ne comptent que pour les recherches ajoutées.
 const missing=(name,seen,first=true)=>{
  const node=nodeOf(name);if(!node)return [];
  const have=n=>done.has(low(n))||seen.has(low(n)),needs=(required.get(node.technology_key)||[]).map(r=>techEn(r.required_technology));
  if(!first){const parents=[...new Set((links.get(node.key)||[]).map(r=>byKey.get(r.parent_key)).filter(Boolean).map(n=>techEn(n.technology_key)))],lack=parents.filter(p=>!have(p)),count=(Number(node.required_parents)||parents.length)-(parents.length-lack.length);if(count>0)needs.push(...lack.slice(0,count))}
  const list=[];
  for(const need of needs)if(!have(need)){list.push(...missing(need,seen,false));if(!have(need)){seen.add(low(need));list.push(need)}}
  return list;
 };
 const take=name=>{for(const s of waiting){const i=s.findIndex(x=>low(itemName(x))===low(name));if(i>=0)return s.splice(i,1)[0]}return passFor(nodeOf(name))};
 const late=new Set();
 waiting.forEach((s,at)=>{while(s.length){
  const x=s.shift(),list=missing(itemName(x),new Set());
  // Plus de huit recherches pour une seule : objectif lointain. Plus de trois : en fin de liste.
  if(list.length>8&&x[0]!=='p'){far.push(x+'.'+(list.length+1));added.push(itemName(x)+' en objectif lointain');continue}
  if(list.length>3&&!late.has(x)){late.add(x);waiting[2].push(x);continue}
  for(const name of list){const item=take(name);steps[at].push(item);done.add(low(name));added.push(itemName(item))}
  steps[at].push(x);done.add(low(itemName(x)));
 }});
 // Un passage payé en jarres canopes le dit toujours.
 for(const x of steps.flat())if(x[0]==='p'){const row=TECH_PASS[x.slice(1)],node=nodeOf(row[0]);if(node&&(costs.get(node.resource_cost)||[])[0]?.pooled_resource_factor.startsWith('canopic_jars')&&!row[2].includes('jarres canopes'))row[2]+=' · '+effectText(node).split(' · ').slice(2).join(' · ')}
 if(added.length){plan.splice(2,3,...steps);report.push(l.id+' : '+added.join(', ')+' → '+steps.map(s=>s.length).join('/'))}
}

/* Écriture : seules les lignes concernées changent. */
const edit=(file,changes)=>{let text=fs.readFileSync(file,'utf8');for(const [pattern,line] of changes){if(!pattern.test(text))throw Error('ligne introuvable dans '+file+' : '+pattern);text=text.replace(pattern,()=>line)}fs.writeFileSync(file,text)};
const recruit=fs.readFileSync('recruit.js','utf8'),hasNurgle=/^const RECRUIT=\{[\s\S]*?^"nurgle":.*$[\s\S]*?^\};/m.test(recruit)&&/^"nurgle":\{"nurg"/m.test(recruit),hasGlory=/^const GLORY=/m.test(recruit);
edit('recruit.js',[
 [/^const PLACES=.*$/m,'const PLACES='+compact(PLACES)+';'],
 hasNurgle?[/^"nurgle":\{"nurg".*$/m,'"nurgle":'+compact(nurgleLine)+',']:[/^const RECRUIT=\{$/m,'const RECRUIT={\n"nurgle":'+compact(nurgleLine)+','],
 ...['wulfrik','throgg'].map(id=>[new RegExp('^"'+id+'":\\{.*\\}(?=,?$)','m'),compact(id)+':'+compact(RECRUIT_LORD[id])]),
 hasGlory?[/^const GLORY=.*$/m,'const GLORY='+compact(glory)+';']:[/$(?![\s\S])/,'/* Prince Démon : gloire à atteindre pour ouvrir chaque unité, par dieu ; undivided = Chaos universel. */\nconst GLORY='+compact(glory)+';\n']
]);
edit('techplan.js',[
 [/^const TECH_PASS=\[[\s\S]*?^\];/m,'const TECH_PASS=[\n'+TECH_PASS.map(compact).join(',\n')+'\n];'],
 ...Object.entries(TECH_PLANS).map(([id,plan])=>[new RegExp('^"'+id+'":\\[.*\\](?=,?$)','m'),compact(id)+':'+compact(plan)])
]);
console.log(report.join('\n'));
