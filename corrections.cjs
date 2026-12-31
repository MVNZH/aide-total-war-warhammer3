/* Recalcule, depuis les tables du jeu, les données que l’audit du 31/12/2026 a trouvées fausses :
   - bâtiments cycliques de Nurgle et niveaux de ville (recruit.js, RECRUIT.nurgle) ;
   - unités sans bâtiment pour Wulfrik et Throgg (recruit.js, RECRUIT_LORD) ;
   - seuils de gloire du Prince Démon (recruit.js, GLORY) ;
   - recherches exigées par une autre recherche (techplan.js) ;
   - bâtiments, promotions et Dons des Guerriers du Chaos (recruit.js, WARBANDS et RECRUIT_HEROES.warriors) ;
   - sceaux de la Pyramide Noire de Nagash (techplan.js, SEALS) ;
   - noms français de cinq personnages (clés de routes.js et recruit.js) ;
   - départ de chaque seigneur : villes, province, guerres et accords (effects.js, STARTS).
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

/* 5. Guerriers du Chaos : d’où vient chaque unité, du plus simple au plus long.
   « 2f.i » bâtiment de forteresse sombre et niveau, « 4j.i » étape du Jardin de Corruption, « s » sans bâtiment,
   « v.unité » changement d’armes, « d.unité.t » marque d’un dieu, « m7.unité.t » promotion au rang 7, « g4.i » Don du Chaos et son délai ; i et t sont des rangs dans PLACES. */
const woc=LORDS.filter(l=>l.race==='warriors'),nice=t=>french(t).trim().replace(/'/g,'’');
const buildingName=k=>{const found=Object.keys(fr).find(x=>x==='building_culture_variants_name_'+k)||Object.keys(fr).find(x=>x.startsWith('building_culture_variants_name_'+k+'wh'));return nice(found)};
const members=group(table('campaign_group_members'),'group'),criteria=group(table('campaign_group_member_criteria_factions'),'member'),giftSets=table('faction_initiative_sets');
const inFeature=(feature,f)=>(members.get(feature)||[]).some(m=>(criteria.get(m.id)||[]).some(c=>c.faction===f));
const setItems=group(table('initiative_set_items'),'set'),giftPay=table('campaign_payload_to_initiative_junctions'),promotions=table('unit_upgrade_to_unit_groups'),promotionTech=group(table('unit_upgrade_to_tech_requirements'),'unit_upgrade');
const unitGroups=table('unit_to_unit_group_junctions'),poolRows=table('mercenary_pool_to_groups_junctions'),poolUnits=new Map(table('mercenary_unit_groups').map(r=>[r.key,r]));
const unitSets=group(table('unit_set_to_unit_junctions'),'unit_set'),capacity=new Map(),addCapacity=(effect,unit)=>capacity.set(effect,[...(capacity.get(effect)||[]),unit]);
const CAP='mercenary_province_pool_capacity_mod',valuesOf=r=>Object.values(r);
for(const r of table('effect_bonus_value_unit_record_junctions'))if(valuesOf(r).includes(CAP))addCapacity(r.effect,valuesOf(r).find(v=>mainUnits.has(v)));
for(const r of table('effect_bonus_value_ids_unit_sets'))if(valuesOf(r).includes(CAP))for(const u of unitSets.get(valuesOf(r).find(v=>unitSets.has(v)))||[])addCapacity(r.effect,u.unit_record||valuesOf(u).find(v=>mainUnits.has(v)));
const effectRows=table('building_effects_junction'),fortress=new Map(),heroPlaces={champion:[],wizard:[]};
const settlementLevel=k=>Number(buildings.get(k).primary_slot_building_building_level_requirement)||Number(k.split('_').pop());
for(const r of effectRows){
 const main=/^wh3_dlc20_settlement_woc_dark_fortress_[1-5]$/.test(r.building),own=/^wh3_dlc20_woc_dark_fortress_/.test(r.building),altar=/^wh3_dlc20_woc_chaos_altar_(recruit|replenishment)_1$/.test(r.building);
 const hero=r.effect.match(/^wh_main_effect_agent_enable_recruitment_(champion|wizard)_chaos$/)?.[1];
 if(hero&&(own||altar))heroPlaces[hero].push([altar?1:0,settlementLevel(r.building),r.building]);
 if(!main&&!own||!(Number(r.value)>0))continue;
 for(const unit of capacity.get(r.effect)||[]){const level=settlementLevel(r.building),old=fortress.get(unit);if(!old||level<old[0])fortress.set(unit,[level,main?'':buildingName(r.building)])}
}
const garden=new Map();
for(const {building_level:chain,lifecycle_state:key} of table('building_levels_lifecycle_states_junctions')){
 if(!/^wh3_dlc29_woc_nurgle_garden_cyclical/.test(chain))continue;
 const state=states.get(key),at=state.shadowed_building_level,stage=Number(at.split('_').pop()),level=settlementLevel(at),name=buildingName(chain).replace(/ \([^)]*\)$/,'')+', étape '+stage+' ('+buildingName(at).match(/\(([^)]*)\)$/)[1].replace(/^./,c=>c.toUpperCase())+')';
 for(const row of pools.get(state.entry_payload)||[]){const old=garden.get(row.unit);if(!old||level<old[0]||level===old[0]&&stage<old[2])garden.set(row.unit,[level,name,stage])}
}
const spare=DB.warriors.units,orderOf=id=>spare.findIndex(u=>u.id===id),idOfUnit=key=>{const name=unitName(key);return spare.find(u=>low(u.en)===name)?.id},warbands={};
for(const l of woc){
 const f=factionOf(l),sub=factions.get(f).subculture,mine=new Set(spare.filter(u=>!u.only||u.only.includes(l.id)).map(u=>u.id));
 const sets=new Set(nodeSets.filter(s=>!s.campaign_key&&(s.faction_key===f||!s.faction_key&&(s.subculture===sub||!s.subculture&&s.culture===cultures.get(sub)))).map(s=>s.key)),techs=new Set(nodes.filter(n=>sets.has(n.technology_node_set)&&(!n.faction_key||n.faction_key===f)&&!n.campaign_key).map(n=>n.technology_key));
 const open=(r,test)=>test.test(r.pool)&&(r.faction_requirement===f||!r.faction_requirement&&r.subculture_requirement===sub);
 const found={},put=(id,code)=>{if(id&&mine.has(id))(found[id]??=[]).push(code)},level=new Map();
 const techCode=list=>[...new Set(list.map(t=>nice('technologies_onscreen_name_'+t)))].map(t=>'.'+place(t)).join('');
 for(const r of poolRows)if(open(r,/^wh3_dlc20_chs_province_pool$/)){
  const g=poolUnits.get(r.group),id=idOfUnit(g.unit_record),b=fortress.get(g.unit_record);
  if(!id||found[id])continue;
  if(b)put(id,b[0]+'f.'+(b[1]?place(b[1]):''));else if(Number(g.max_count)>0)put(id,'s');
 }
 if(l.id==='glottkin')for(const [unit,[n,name]] of garden)if(!found[idOfUnit(unit)])put(idOfUnit(unit),n+'j.'+place(name));
 for(const {initiative_set,campaign_lookup} of giftSets)if(inFeature(campaign_lookup,f))for(const {item} of setItems.get(initiative_set)||[])for(const pay of giftPay.filter(p=>p.initiative===item))for(const row of pools.get(pay.payload)||[]){
  const id=idOfUnit(row.unit),code='g'+pay.refresh_time+'.'+place(nice('initiatives_localised_name_'+item));if(!found[id]?.includes(code))put(id,code);
 }
 // Promotions, du plus petit total de rangs au plus grand. Une unité déjà donnée par un bâtiment garde ce bâtiment en premier.
 const inGroup=new Map();for(const r of unitGroups){const id=idOfUnit(r.unit);if(id&&mine.has(id)&&!inGroup.get(r.unit_group)?.includes(id))inGroup.set(r.unit_group,[...(inGroup.get(r.unit_group)||[]),id])}
 const cost={};for(const id of Object.keys(found))cost[id]=0;
 for(let turn=0;turn<12;turn++){
  let changed=false;
  for(const p of promotions){
   const from=(inGroup.get(p.base_unit_group)||[]).filter(id=>id in cost).sort((a,b)=>cost[a]-cost[b]||orderOf(a)-orderOf(b))[0];if(!from)continue;
   const need=(promotionTech.get(p.upgrade_key)||[]).map(r=>r.technology),usable=need.filter(t=>techs.has(t));if(need.length&&!usable.length)continue;
   const swap=p.base_unit_group===p.target_unit_group,mark=p.resource_cost.endsWith('_marking'),rank=Number(p.required_rank),total=cost[from]+rank+(swap?0.1:mark?0.2:0.3);
   for(const id of inGroup.get(p.target_unit_group)||[]){
    if(id===from||cost[id]<=total)continue;
    cost[id]=total;level.set(id,(swap?'v.':mark?'d.':'m'+rank+'.')+from+techCode(usable));changed=true;
   }
  }
  if(!changed)break;
 }
 // Chemin de promotion d’une unité qui vient aussi d’un Don.
 for(const p of promotions){
  const need=(promotionTech.get(p.upgrade_key)||[]).map(r=>r.technology),usable=need.filter(t=>techs.has(t)),rank=Number(p.required_rank);if(need.length&&!usable.length||p.base_unit_group===p.target_unit_group||p.resource_cost.endsWith('_marking'))continue;
  const from=(inGroup.get(p.base_unit_group)||[]).filter(id=>id in cost).sort((a,b)=>cost[a]-cost[b]||orderOf(a)-orderOf(b))[0];
  if(from)for(const id of inGroup.get(p.target_unit_group)||[])if(id!==from&&found[id]&&!level.has(id)&&!/[fsj]/.test(found[id][0]))level.set(id,'m'+rank+'.'+from+techCode(usable));
 }
 for(const [id,code] of level)(found[id]??=[]).push(code);
 const row=warbands[l.id]={};for(const u of spare)if(found[u.id])row[u.id]=found[u.id].join('/');
 const none=[...mine].filter(id=>!row[id]);if(none.length)report.push(l.id+', origine absente des tables : '+none.join(', '));
}
// Ce que la plupart des seigneurs partagent va sous « * ».
const shared={};for(const u of spare){const count={};for(const l of woc){const c=warbands[l.id][u.id];if(c)count[c]=(count[c]||0)+1}const best=Object.entries(count).sort((a,b)=>b[1]-a[1])[0];if(best)shared[u.id]=best[0]}
const bands={'*':shared};for(const l of woc){const own={};for(const u of spare){const c=warbands[l.id][u.id]||'';if(c!==(shared[u.id]||'')&&(!u.only||u.only.includes(l.id)))own[u.id]=c}if(Object.keys(own).length)bands[l.id]=own}
report.push('Guerriers du Chaos : '+Object.keys(shared).length+' unités sur '+spare.length);
const heroCode=list=>list.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).filter((x,i,all)=>all.findIndex(y=>y[0]===x[0])===i).map(([altar,n,k])=>n+(altar?'u':'f')+'.'+place(buildingName(k))).join('/');
const bandText='{\n'+Object.entries(bands).map(([k,v])=>compact(k)+':'+compact(v)).join(',\n')+'\n}';
const wocHeroes={'Héros Exalté':heroCode(heroPlaces.champion),'Sorcier du Chaos':heroCode(heroPlaces.wizard)};

/* 6. Nagash : chemin réel dans la Pyramide Noire. Les objectifs et leur ordre sont un avis ; coûts, liens, portails, noms et effets viennent des tables. */
const SEAL_GOALS=[
 [['nagash_early_2','e'],['nagash_early_5','e'],['skeleton_2','a'],['skeleton_10','a'],['transit_11','p']],
 [['guns_1','a'],['guards_6','a'],['guards_4','a'],['construct_monstrous_9','a']],
 [['nagash_mid_2','e'],['nagash_mid_3','a'],['nagash_mid_8','e'],['guards_8','a'],['guns_5','a'],['construct_monstrous_5','a'],['nagash_mid_6','a'],['morghasts_5','a'],['morghasts_1','a']]
];
const sealPrefix='wh3_dlc29_black_pyramid_',sealEffect='wh3_dlc29_effect_initiative_set_point_increase_black_pyramid';
const sealGraph=table('ui_graphs').find(r=>r.key==='black_pyramid'),sealNodes=new Map(table('ui_graph_nodes').filter(r=>r.graph==='black_pyramid').map(r=>[r.key,r]));
const sealOf=new Map(table('initiative_to_ui_graph_node_junctions').filter(r=>r.initiative.startsWith(sealPrefix)).map(r=>[r.ui_graph_node,r.initiative])),nodeOf=new Map([...sealOf].map(([n,k])=>[k.slice(sealPrefix.length),n]));
const initiatives=new Map(table('initiatives').map(r=>[r.key,r])),sealEffects=group(table('campaign_effect_list_effect_junctions'),'effect_list'),sealGates=new Map(table('ui_graph_node_unlock_thresholds').map(r=>[r.ui_graph_node,Number(r.unlock_threshold)]));
const sealLinks=new Map([...sealNodes.keys()].map(k=>[k,new Set()]));for(const {child_node:a,parent_node:b} of table('ui_graph_node_links'))if(sealNodes.has(a)&&sealNodes.has(b)){sealLinks.get(a).add(b);sealLinks.get(b).add(a)}
if([...sealOf].some(([n,k])=>n!==sealGraph.origin_node&&initiatives.get(k).point_cost!=='1'))throw Error('un sceau ne coûte plus 1');
const englishSeals=loc('initiatives'),sealName=k=>[resolve(englishSeals.get('initiatives_localised_name_'+k),x=>englishSeals.get(x)),french('initiatives_localised_name_'+k).replace(/'/g,'’')];
const signed=(v,percent)=>(v<0?'−':'+')+Math.abs(v)+(percent?' %':'');
const sealText=({effect,scope,value})=>{
 let text=french('effects_description_'+effect);if(!text||/HIDDEN/.test(text))return '';
 text=text.replace(/\[\[.*?\]\]/g,'').replace(/[\s\u00a0]+/g,' ').trim();
 const opens=text.match(/^L'Appel de la [Tt]ombe Déverrouillage du recrutement : ?(.*)$/);
 if(opens)return 'Ouvre à l’Appel de la tombe : '+french('effects_description_'+effect).replace(/\[\[.*?\]\]/g,'').split(/recrutement\s*:/)[1].split('\n').map(x=>x.trim()).filter(Boolean).filter((x,i,all)=>all.indexOf(x)===i).join(', ').replace(/'/g,'’');
 text=text.replace(/ ?: ?%\+?n(%?)/g,(m,p)=>' '+signed(Number(value),p)).replace(/%\+?n(%?)/g,(m,p)=>signed(Number(value),p));
 const who=/nagash/.test(scope)&&!/unseen/.test(scope)&&!/ pour /.test(text)?french('campaign_effect_scopes_localised_text_'+scope).trim():'';
 return (text+(who?' '+who:'')).replace(/\bde Énergie/g,'d’Énergie').replace(/ dun /g,' d’un ').replace(/'/g,'’').replace(/ ,/g,',');
};
const sealActive=new Set([sealGraph.origin_node]),sealGroup=n=>sealNodes.get(n).cluster?french('ui_graph_node_clusters_localised_title_'+sealNodes.get(n).cluster).replace(/'/g,'’'):'';
// Plus court chemin depuis tout ce qui est déjà actif ; un portail demande son nombre de sceaux AVANT lui, le départ gratuit non compté.
const sealPath=goal=>{const seen=new Set(sealActive),queue=[...sealActive].sort().map(n=>[n,[]]);while(queue.length){const [n,way]=queue.shift();if(n===goal)return way;for(const y of [...sealLinks.get(n)].sort()){if(seen.has(y)||sealActive.size-1+way.length<(sealGates.get(y)||0))continue;seen.add(y);queue.push([y,[...way,y]])}}throw Error('sceau hors d’atteinte : '+goal)};
const sealSteps=SEAL_GOALS.map(goals=>{
 const out=[];
 for(const [key,kind] of goals){
  const goal=nodeOf.get(key);if(!goal)throw Error('sceau inconnu : '+key);
  if(sealActive.has(goal))continue;
  for(const n of sealPath(goal)){
   sealActive.add(n);
   const k=sealOf.get(n),[en,fr]=sealName(k),effect=(sealEffects.get(initiatives.get(k).effects)||[]).filter(e=>e.effect!=='wh3_dlc29_black_pyramid_lock_dummy').map(sealText).filter(Boolean).join(' · '),last=out[out.length-1];
   const wanted=goals.find(g=>nodeOf.get(g[0])===n),row={kind:wanted?wanted[1]:'p',en,fr,group:sealGroup(n)||sealGroup(goal)||'Portail I',effect};
   if(sealGates.has(n))row.gate=sealGates.get(n);
   if(last&&last.fr===fr&&last.effect===effect&&last.kind==='p'&&row.kind==='p'){last.count=(last.count||1)+1;last.group=row.group}else out.push(row);
  }
 }
 return out;
});
const sealGift=(name,pattern,key)=>[...new Set(table(name).filter(r=>r.effect_key===sealEffect&&pattern.test(r[key])).map(r=>Number(r.value)))].sort((a,b)=>a-b);
const necropolis=table('building_effects_junction').filter(r=>r.effect===sealEffect&&/^wh3_dlc29_nag_settlement_necropolis_\d$/.test(r.building)).sort((a,b)=>a.building.localeCompare(b.building));
if(necropolis.some(r=>r.context_requirement!=='LandOfTheDeadDevastated'))throw Error('la condition des sceaux de nécropole a changé');
const seals={necropolis:necropolis.map(r=>Number(r.value)),book:sealGift('effect_bundles_to_effects_junctions',/books_of_nagash_nagash_reward_/,'effect_bundle_key')[0],mortarch:sealGift('effect_bundles_to_effects_junctions',/payload_mortarch_/,'effect_bundle_key'),gates:[...new Set(sealGates.values())].sort((a,b)=>a-b),total:sealOf.size-1,steps:sealSteps};
report.push('Sceaux de Nagash : '+sealSteps.map(s=>s.reduce((n,x)=>n+(x.count||1),0)).join(' + ')+' sur '+seals.total);
const sealBlock='const SEALS={"necropolis":'+compact(seals.necropolis)+',"book":'+seals.book+',"mortarch":'+compact(seals.mortarch)+',"gates":'+compact(seals.gates)+',"total":'+seals.total+',"steps":[\n'+sealSteps.map(s=>'[\n'+s.map(compact).join(',\n')+'\n]').join(',\n')+'\n]};';

/* Écriture : seules les lignes concernées changent. */
const edit=(file,changes)=>{let text=fs.readFileSync(file,'utf8');for(const [pattern,line] of changes){if(!pattern.test(text))throw Error('ligne introuvable dans '+file+' : '+pattern);text=text.replace(pattern,()=>line)}fs.writeFileSync(file,text)};
const recruit=fs.readFileSync('recruit.js','utf8'),hasBands=/^const WARBANDS=/m.test(recruit),heroLine=recruit.match(/^"warriors":(\{"Héros Exalté".*\})(?=,?$)/m)?.[1],
 hasNurgle=/^const RECRUIT=\{[\s\S]*?^"nurgle":.*$[\s\S]*?^\};/m.test(recruit)&&/^"nurgle":\{"nurg"/m.test(recruit),hasGlory=/^const GLORY=/m.test(recruit);
edit('recruit.js',[
 [/^const PLACES=.*$/m,'const PLACES='+compact(PLACES)+';'],
 hasNurgle?[/^"nurgle":\{"nurg".*$/m,'"nurgle":'+compact(nurgleLine)+',']:[/^const RECRUIT=\{$/m,'const RECRUIT={\n"nurgle":'+compact(nurgleLine)+','],
 ...['wulfrik','throgg'].map(id=>[new RegExp('^"'+id+'":\\{.*\\}(?=,?$)','m'),compact(id)+':'+compact(RECRUIT_LORD[id])]),
 [/^"warriors":\{"Héros Exalté".*\}(?=,?$)/m,'"warriors":'+compact({...JSON.parse(heroLine),...wocHeroes})],
 hasGlory?[/^const GLORY=.*$/m,'const GLORY='+compact(glory)+';']:[/$(?![\s\S])/,'/* Prince Démon : gloire à atteindre pour ouvrir chaque unité, par dieu ; undivided = Chaos universel. */\nconst GLORY='+compact(glory)+';\n'],
 hasBands?[/^const WARBANDS=\{[\s\S]*?^\};/m,'const WARBANDS='+bandText+';']:[/$(?![\s\S])/,'/* Guerriers du Chaos : origine de chaque unité, « * » pour tous puis les écarts par seigneur. Codes expliqués dans corrections.cjs. */\nconst WARBANDS='+bandText+';\n']
]);
const hasSeals=/^const SEALS=/m.test(fs.readFileSync('techplan.js','utf8'));
edit('techplan.js',[
 hasSeals?[/^const SEALS=\{[\s\S]*?^\]\};/m,sealBlock]:[/$(?![\s\S])/,'/* Nagash : sceaux de la Pyramide Noire. e ou a = conseillé, p = passage ; gate = sceaux à renforcer avant ; count = sceaux identiques à la suite. */\n'+sealBlock+'\n'],
 [/^const TECH_PASS=\[[\s\S]*?^\];/m,'const TECH_PASS=[\n'+TECH_PASS.map(compact).join(',\n')+'\n];'],
 ...Object.entries(TECH_PLANS).map(([id,plan])=>[new RegExp('^"'+id+'":\\[.*\\](?=,?$)','m'),compact(id)+':'+compact(plan)])
]);
/* Noms de personnages : la clé suit le nom français du jeu. [race, ancien nom du site, unité du jeu]. */
for(const [race,old,unit] of [['dwarfs','Seigneur nain','wh_main_dwf_cha_lord_0'],['bretonnia','Seigneur bretonnien','wh_main_brt_cha_lord_0'],['empire','Ingénieur impérial','wh3_dlc25_emp_cha_engineer'],['empire','Maître Ingénieur impérial','wh3_dlc25_emp_cha_master_engineer'],['cathay','Guerrier tigre Sawai','wh3_cp1_cth_cha_sawai']]){
 const name=french('land_units_onscreen_name_'+unit).replace(/'/g,'’');if(!name)throw Error('nom français absent : '+unit);
 const routes=fs.readFileSync('routes.js','utf8').replace('\n"'+race+'|'+old+'":',()=>'\n"'+race+'|'+name+'":');
 if(!routes.includes('\n"'+race+'|'+name+'":'))throw Error('personnage introuvable dans routes.js : '+race+' '+name);
 fs.writeFileSync('routes.js',routes);
 fs.writeFileSync('recruit.js',fs.readFileSync('recruit.js','utf8').replace(new RegExp('^("'+race+'":\\{.*)"'+old+'":','m'),(m,before)=>before+'"'+name+'":'));
}
/* Départ dans Empires immortels. La faction du site est retrouvée par son nom français. */
{
 const campaign='wh3_main_combi',text=k=>(french(k)||'').replace(/'/g,'’').replace(/[\u00a0\u202f\s]+/g,' ').trim();
 const factions=table('start_pos_factions').filter(f=>f.campaign===campaign),regions=table('start_pos_regions').filter(r=>r.campaign===campaign),deals=table('start_pos_diplomacy');
 const byId=new Map(factions.map(f=>[f.ID,f])),place=new Map(table('region_to_province_junctions').map(r=>[r.region,r.province]));
 const need=(k,what)=>{const n=text(k);if(!n)throw Error('nom français absent : '+what);return n};
 const factionName=f=>need('factions_screen_name_'+f.faction,f.faction),regionName=r=>need('regions_onscreen_'+r.region,r.region);
 const starts=LORDS.map(l=>{
  const found=factions.filter(f=>f.playable==='true'&&low(text('factions_screen_name_'+f.faction))===low(l.faction));if(found.length!==1)throw Error('faction de départ introuvable : '+l.id);
  const me=found[0],mine=regions.filter(r=>r.owning_faction===me.ID),links=deals.map(d=>d.faction1===me.ID?[d,byId.get(d.faction2)]:d.faction2===me.ID?[d,byId.get(d.faction1)]:[]).filter(x=>x[1]);
  const pick=test=>links.filter(([d])=>test(d)).map(x=>factionName(x[1])),war=links.filter(([d])=>d.stance==='war').map(x=>x[1].ID);
  const provinces=[...new Set(mine.map(r=>place.get(r.region)))].map(p=>[need('provinces_onscreen_'+p,p),regions.filter(r=>place.get(r.region)===p&&!mine.includes(r)).map(r=>{const o=byId.get(r.owning_faction);return [regionName(r),o?factionName(o):'',o&&war.includes(o.ID)?1:0]})]);
  return compact(l.id)+':'+compact({cities:mine.map(regionName),provinces,war:pick(d=>d.stance==='war'),ally:pick(d=>/allies/.test(d.stance)),pact:pick(d=>d.non_aggression_pact==='true'),trade:pick(d=>d.grants_trade_agreement==='true')});
 });
 const block='const STARTS={\n'+starts.join(',\n')+'\n};',has=/^const STARTS=/m.test(fs.readFileSync('effects.js','utf8'));
 edit('effects.js',[has?[/^const STARTS=\{[\s\S]*?^\};/m,block]:[/$(?![\s\S])/,'/* Départ de chaque seigneur, tables start_pos du jeu. provinces : [nom, [[ville, propriétaire, 1 si en guerre avec toi]]]. */\n'+block+'\n']]);
 report.push('Départs : '+starts.length+' seigneurs');
}
console.log(report.join('\n'));
