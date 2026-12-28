/* Guide v2. One idea per tab: what to take first, details on demand. Presentation only, data lives in the other files. */
const PHASES_UI=[[10,'Début','Tours 1–20'],[35,'Milieu','Tours 21–55'],[90,'Fin','Tour 56 et +']];
const firstSentence=t=>{const m=String(t||'').match(/^.*?[.!?](?=\s|$)/);return (m?m[0]:String(t||'')).trim()};
const plain=t=>String(t||'').replace(/ ?Le modèle de race ci-dessous est un point de départ à ajuster\./g,'').trim();
const ROLE_SHORT={front:'Ligne',shock:'Choc',archer:'Tir en cloche',gun:'Tir direct',artillery:'Artillerie',mobile:'Flanc',monster:'Monstre',hero:'Héros',caster:'Magie'};

/* Shared pieces */
const inFrench=html=>'<!--fr-->'+html+'<!--/fr-->';
const nb=t=>esc(t).replace(/ ([?!:;»%]|tours?\b)/g,'\u00a0$1').replace(/« /g,'«\u00a0');
function gTitle(title,note=''){return '<div class="g-title"><h2>'+esc(title)+'</h2>'+(note?'<span>'+esc(note)+'</span>':'')+'</div>'}
function gTier(letter){return '<span class="grade '+letter+'" aria-label="Tier '+letter+'">'+letter+'</span>'}
function gThink(title,answer){
 return '<details class="g-think" data-fold="think"><summary><small>Réfléchis d’abord</small><strong>'+nb(title)+'</strong><span>Voir la réponse</span></summary><p>'+nb(answer)+'</p></details>';
}
function gPhase(){
 const now=stageOf(state.turn);
 return '<div class="g-seg" role="group" aria-label="Moment de la campagne">'+PHASES_UI.map(([turn,name,range],i)=>'<button type="button" data-phase-turn="'+turn+'" aria-pressed="'+(i===now)+'"><strong>'+name+'</strong><small>'+range+'</small></button>').join('')+'</div>';
}
function gEnemy(){
 const list=Object.entries(OPPONENTS).filter(([id])=>!['balanced','other'].includes(id)).map(([id,f])=>[id,f.name]).sort((a,b)=>a[1].localeCompare(b[1],'fr'));
 return field('enemy','Contre qui ?',select('enemy',[['balanced','N’importe qui'],...list],state.enemy));
}

/* Header and tabs */
function guideHeader(l){
 return '<section class="guide-head g-head faction-'+l.race+'">'+crest(l)+'<div class="g-who"><p>'+esc(getRace(l).name)+' · '+esc(l.faction)+'</p><h1>'+esc(l.name)+'</h1></div><button class="back" data-view="choose">Changer</button><p class="g-brief">'+esc(plain(l.desc))+'</p></section>';
}
function gLimit(l){
 const limit=plain(l.limit);
 return limit?'<details class="g-limit"><summary>À savoir sur cette campagne</summary><p>'+esc(limit)+'</p></details>':'';
}
const TAB_ART={army:'front',skills:'tiers',magic:'caster',chars:'hero',province:'province',tech:'book',faction:'map',strategy:'strategy'};
function guideTabs(l){
 return '<nav class="g-tabs" aria-label="Rubriques du guide">'+guideSections(l).map(([key,label])=>'<button type="button" class="g-tab" data-tab="'+key+'" aria-current="'+(state.tab===key?'page':'false')+'">'+art(TAB_ART[key])+'<span>'+label+'</span></button>').join('')+'</nav>';
}

/* Armée */
function unitRow(l,u,n,change=0){
 const access=recruitmentHint(l,u.id);
 return '<details class="g-row"><summary>'+art(u.role)+'<span class="g-main"><strong>'+(n?'<b>'+n+'×</b> ':'')+esc(u.name)+'</strong><small>'+esc(ROLE_SHORT[u.role])+' · recrutement '+ROMAN[u.tier]+packLabel(l,u)+'</small></span>'+gTier(gradeFor(l,u))+'</summary><div class="g-more"><p>'+esc(u.why)+'</p>'+
 (change?'<p>Contre cet adversaire : '+(change>0?'+':'−')+Math.abs(change)+'.</p>':'')+
 '<dl><dt>À revoir quand</dt><dd>'+esc(KEEP_RULE[u.role])+'</dd><dt>Où le recruter</dt><dd>'+access+'</dd>'+(u.en?'<dt>Nom anglais</dt><dd data-original>'+esc(u.en)+'</dd>':'')+'</dl></div></details>';
}
function gChanges(l,diff){
 return '<p class="g-changes">'+diff.map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id).name)+'</span>').join('')+'</p>';
}
function drawArmy2(l){
 const r=rec(),phase=stageOf(state.turn),enemy=OPPONENTS[state.enemy];
 const base=state.enemy==='balanced'?null:planFor(l,state.turn,'balanced').units,diff=base?diffBuild(base,r.units):[];
 const before=phase&&!base?diffBuild(planFor(l,PHASES_UI[phase-1][0],'balanced').units,r.units):[];
 const rows=Object.entries(r.units).sort(([a],[b])=>EMBLEMS.indexOf(getUnit(l,a).role)-EMBLEMS.indexOf(getUnit(l,b).role));
 const [ask,answer]=armyInsight(tacticProfile(l,r.units));
 const ranked=available(l,5,blocked(),state.noDlc).filter(u=>u.id!=='free'||l.id==='aranessa').map(u=>lordUnit(l,u));
 return '<div class="g-controls">'+gPhase()+gEnemy()+'</div>'+
 '<section class="box">'+gTitle('Ton armée',(sum(r.units)+1)+' / 20 avec '+l.name.replace(/^L(?=es? )/,'l'))+
 '<p class="g-lead">'+esc(plain(l.armyTip||l.tip))+'</p>'+roleBar(l,r.units)+
 (base?'<div class="g-note"><strong>Contre '+esc(enemy.name)+'</strong><p>'+esc(enemy.why)+'</p>'+(diff.length?gChanges(l,diff):'<p>Rien à changer : cette armée répond déjà à la menace.</p>')+'</div>':'')+
 (before.length?'<div class="g-note"><strong>Ce qui change depuis la phase précédente</strong>'+gChanges(l,before)+'</div>':'')+
 (r.unfilled.length?'<p class="warning">Le catalogue du guide ne permet pas de remplir les 20 emplacements à ce stade.</p>':'')+
 accessNote(l,r)+'<div class="g-list">'+rows.map(([id,n])=>unitRow(l,getUnit(l,id),n,diff.find(x=>x.id===id)?.n)).join('')+'</div></section>'+
 gLimit(l)+gThink(ask,answer)+
 '<section class="box">'+gTitle('Tier list des unités')+'<p class="g-legend"><b>S</b> exceptionnel · <b>A</b> très rentable · <b>B</b> bon · <b>C</b> situationnel. En doré : dans ton armée.</p><div class="g-tiers">'+
 ['S','A','B','C','D'].map(g=>{const us=ranked.filter(u=>gradeFor(l,u)===g).sort((a,b)=>a.tier-b.tier);return us.length?'<div class="g-tierline">'+gTier(g)+'<div>'+us.map(u=>'<button type="button" class="g-chip'+(r.units[u.id]?' on':'')+'" data-unit-info="'+u.id+'" aria-expanded="false">'+esc(u.name)+' <small>'+ROMAN[u.tier]+'</small></button>').join('')+'</div></div>':''}).join('')+'</div><div id="unit-info" aria-live="polite"></div></section>'+
 '<details class="g-fold" data-fold="dlc"><summary>Je n’ai pas tous les DLC</summary><p>Décoche ceux que tu n’as pas : les armées s’adaptent.</p>'+Object.entries(PACKS).map(([k,[name]])=>'<label class="toggle"><input type="checkbox" data-control="ffPack" value="'+k+'" '+(missingPacks.has(k)?'':'checked')+'> '+esc(name)+'</label>').join('')+'<label class="toggle"><input type="checkbox" data-control="noDlc" '+(state.noDlc?'checked':'')+'> Écarter toutes les unités DLC signalées</label></details>'+videoAdvice(l,'army');
}
const toLeader=l=>l.name.startsWith('Les ')?'aux '+l.name.slice(4):l.name.startsWith('Le ')?'au '+l.name.slice(3):'à '+l.name;
function showUnitInfo(b){
 const l=lord(),u=getUnit(l,b.dataset.unitInfo),box=document.querySelector('#unit-info');if(!u||!box)return;
 const open=b.getAttribute('aria-expanded')==='true';
 document.querySelectorAll('[data-unit-info]').forEach(x=>x.setAttribute('aria-expanded',String(x===b&&!open)));
 box.innerHTML=open?'':frenchView('<div class="g-note">'+gTier(gradeFor(l,u))+'<strong> '+esc(u.name)+'</strong><p>'+esc(u.why)+'</p><p class="note">'+esc(ROLE_SHORT[u.role])+' · recrutement '+ROMAN[u.tier]+packLabel(l,u)+' · '+recruitmentHint(l,u.id)+'</p></div>');
}

/* Compétences. Paths are stored as text: « Rang 12 · Name ×1 → Other ×1 à 3 si … » */
let skillNames;
function skillToken(raw){
 if(/^Mentor · 1 point/.test(raw.trim()))return {name:'Mentor',points:'3',rank:'30, 40, 50',cond:'si utile'};
 let s=raw.trim(),rank='',cond='';
 s=s.replace(/^Après (?:les|tes) quatre points[^·]*· /,'').replace(/^(?:Dès le rang|Rang) (\d+)(?: ou plus)? · /,(_,n)=>{rank=n;return ''});
 const m=s.match(/^(.*?)(?: ×(\d)(?: à (\d))?)?(?:,? (si|avec|quand|selon|contre|dès|uniquement|pour|en|après|au|face|sous|OU|ou) .*)?$/);
 skillNames??=new Set(Object.keys(FR_NAMES).concat(Object.values(RANK_FACTS).flatMap(f=>[...f.skills,...f.mounts].map(x=>x[0]))).map(x=>x.replace(/[’]/g,"'")));
 let name=m[1].replace(/ \(rang (\d+)\)/,(_,n)=>{rank=n;return ''}).trim();
 const known=skillNames.has(name.replace(/[’]/g,"'"));
 if(!known&&!m[2])return {text:raw.trim()};
 const rest=s.slice(s.indexOf(name)+name.length).replace(/^ ×\d(?: à \d)?/,'').replace(/ ?\(rang \d+\)/,'').trim();
 cond=rest.replace(/^si ton noyau reste composé de /,'si tu gardes : ').replace(/^si tu gardes : (.*)$/,(_,x)=>{const a=x.split(' ou ');return 'si tu gardes : '+a.slice(0,3).join(', ')+(a.length>3?'…':'')}).replace(/^(?:au total|après prérequis)$/,'');
 return {name,points:m[3]?m[2]+' à '+m[3]:m[2]||'1',rank,cond};
}
const SKILL_FILLER=/^(Reviens sur .* si nécessaire|1 point par compétence indiquée.*|Déduis les points déjà investis\.?|Priorité aux bonus de combat encore incomplets.*)$/;
function skillPath(text,main){
 if(SKILL_FILLER.test(text))return '';
 text=text.replace(/ ×(\d) et (?=[A-ZÉÈÀ])/g,' ×$1 → ').replace(/ ; (?=[A-Z][^;→]*? ×\d)/g,' → ');
 return text.split(' → ').map(skillToken).map(t=>t.text?'<li class="g-tip">'+esc(t.text)+'</li>':
 '<li class="'+(main?'main':'')+'"><span class="g-skill"><strong>'+esc(t.name)+'</strong>'+(FR_NAMES[t.name]?'<small data-original>'+esc(t.name)+'</small>':'')+'</span><span class="g-pts">'+(t.rank?'<em>rang '+t.rank+'</em>':'')+'<b>×'+esc(t.points)+'</b></span>'+(t.cond?'<small class="g-cond">'+esc(t.cond)+'</small>':'')+'</li>').join('');
}
const cleanWhy=t=>String(t||'').replace(/Le point initial ne compte pas dans les quatre\. ?/g,'').replace(/Mentor aide à former les héros intégrés et les autres seigneurs actifs\. ?/g,'').trim();
function memberPicker(l,id,rows){return '<div class="g-controls">'+field(id,'Personnage',select(id,rows,state.skillChar))+'</div>'}
function drawSkills2(l){
 const chars=charactersFor(l),c=chars[Number(state.skillChar)]||null,plan=skillPlanFor(l,c);
 const picker=memberPicker(l,'skillChar',[['lord',l.name],...chars.flatMap((h,i)=>h.name==='Aucun sorcier'?[]:[[String(i),h.name]])]);
 const magic=magicChoices(l).some(m=>m.id===state.skillChar);
 const toMagic=magic?'<button type="button" class="secondary" data-tab="magic">Voir ses '+(l.race==='dwarfs'?'runes':'sorts')+' →</button>':'';
 const p=tacticProfile(l,rec().units);
 const think=c?gThink('Ce personnage se bat-il dans ton armée, ou agit-il sur la carte ?','Une compétence de bataille sert peu si tu l’utilises surtout sur la carte de campagne. Choisis selon son vrai rôle.'):
 gThink('Quelle branche rouge prendre en premier ?','Celle qui touche le plus de régiments. Ton armée conseillée compte '+p.front+' unités de ligne et '+p.ranged+' de tir ou d’artillerie. Un bonus qui n’en touche que deux passe après une compétence personnelle ou de déplacement.');
 if(!plan){
  const parts=c.skill.split(/, puis | puis |, | ; /).map(x=>x.replace(/\.$/,'').trim()).filter(Boolean);
  return picker+'<section class="box">'+gTitle(c.name,'Priorités')+'<p class="g-lead">'+esc(firstSentence(c.why))+'</p><ol class="g-path">'+parts.map((x,i)=>'<li class="'+(i?'':'main')+'"><span class="g-skill"><strong>'+esc(x[0].toUpperCase()+x.slice(1))+'</strong></span></li>').join('')+'</ol><p class="note">Le guide n’a pas encore l’arbre nommé de ce personnage. Suis cet ordre de thèmes en jeu.</p>'+toMagic+'</section>'+think;
 }
 const alerts=plan.alerts.filter(a=>!/^Immortality/.test(a[1]));
 return picker+(plan.mounts.length?'<div class="g-mounts"><strong>Montures</strong>'+plan.mounts.map(m=>'<span><em>rang '+m[0]+'</em> '+esc(m[1])+'</span>').join('')+'</div>':'')+
 '<section class="box">'+gTitle('Ordre des compétences','De haut en bas')+'<div class="g-steps">'+plan.steps.map(([a,b,main,next,why])=>'<article><header>Niveaux<strong>'+a+'–'+b+'</strong></header><div><ol class="g-path">'+skillPath(main,true)+skillPath(next,false)+'</ol><p>'+esc(cleanWhy(why))+'</p></div></article>').join('')+'</div>'+
 (alerts.length?'<div class="g-note"><strong>Choix importants</strong>'+alerts.map(a=>'<p><b>'+esc(a[1])+'</b>'+(a[0]?' · rang '+a[0]:'')+' — '+esc(a[2])+'</p>').join('')+'</div>':'')+toMagic+'</section>'+think+
 '<details class="g-fold"><summary>Source de cet arbre</summary><p>Noms et rangs : TW Database 9.0.4. L’ordre est un conseil : vérifie les prérequis en jeu.</p><a class="highlight" href="'+safeHref(plan.url)+'" target="_blank" rel="noopener noreferrer">Ouvrir l’arbre complet ↗</a></details>'+(c?'':videoAdvice(l,'skills'));
}

/* Sorts */
const SPELL_KIND={heal:'Soin',infantry:'Contre l’infanterie',armor:'Contre les armures',large:'Contre les grands',hold:'Protection',fast:'Contrôle',support:'Soutien'};
const SPELL_RANK=['S','A','B','C'];
function spellCards(spells){
 return '<div class="g-list">'+spells.map(([name,why,tags],i)=>'<div class="g-row g-flat">'+gTier(SPELL_RANK[i]||'C')+'<span class="g-main"><strong>'+esc(name)+'</strong>'+(FR_NAMES[name]?'<small data-original>'+esc(name)+'</small>':'')+'<p>'+esc(why)+'</p></span><span class="g-kind">'+esc(SPELL_KIND[String(tags||'').split(' ')[0]]||'')+'</span></div>').join('')+'</div>';
}
const RUNES=[['Rune of Wrath & Ruin','Dégâts contre les groupes ennemis.','infantry'],['Rune of Slowness','Donne du temps aux tireurs en ralentissant une menace.','fast'],['Rune of Negation','Protège une unité importante sous pression, si la rune figure dans son arbre.','hold']];
function drawMagic2(l){
 const choices=magicChoices(l),sel=choices.find(x=>x.id===state.skillChar)||choices[0];
 if(!sel)return '<p class="box">Pas de magie pour cette faction.</p>';
 const c=sel.c,mixed=!c?MIXED_SPELLS[l.id]:null,runes=(!c&&l.id==='thorek')||['Forgerune','Seigneur des runes'].includes(c?.name),lores=spellOptions(l,c);
 const chosen=lores.includes(state.spellLore)?state.spellLore:lores[0],lore=SPELL_LORES[chosen];
 const spells=runes?RUNES:mixed?mixed.spells:lore?.spells,url=runes?SPELL_RUNE_URL:mixed?mixed.url:lore?.url;
 const picker='<div class="g-controls">'+field('magicUser','Lanceur',select('magicUser',choices.map(x=>[x.id,x.name]),sel.id))+(!mixed&&!runes&&lores.length>1?field('spellLore','Domaine',select('spellLore',lores.map(k=>[k,SPELL_LORES[k].label]),chosen)):'')+'</div>';
 if(!spells)return picker+drawSpellGuide(l,c);
 const enemy=OPPONENTS[state.enemy],best=enemy.tags.length?spells.find(s=>String(s[2]).split(' ').some(t=>enemy.tags.includes(t))):null;
 const tags=String(spells[0][2]).split(' ');
 const when=runes?'Lance-la quand l’ennemi est regroupé et déjà retenu par ta ligne. Les runes ne consomment pas les Vents de magie, mais elles ont un délai.':tags.includes('heal')?'Quand une unité de valeur est blessée et combat encore. Sur une unité presque intacte, une partie du soin est perdue.':tags.includes('infantry')?'Quand l’ennemi est regroupé et fixé au contact. S’il se disperse avant l’impact, la zone touche moins de cibles. Vérifie aussi le risque pour tes alliés.':'Quand la cible va rester au combat assez longtemps pour subir tout l’effet. Compare aussi avec le sort suivant : tes lanceurs partagent les mêmes Vents.';
 return picker+'<section class="box">'+gTitle(runes?'Runes à prendre':'Sorts à prendre',runes?'':mixed?'Arbre personnel':'Domaine · '+lore.label)+'<p class="g-legend">Du plus utile au plus situationnel.</p>'+spellCards(spells)+
 (best&&!runes?'<div class="g-note"><strong>Contre '+esc(enemy.name)+' : '+esc(best[0])+'</strong><p>'+esc(best[1])+'</p></div>':'')+
 '<button type="button" class="secondary" data-char="'+sel.id+'">Voir ses compétences →</button></section>'+gThink('Quand lancer ton premier sort ?',when)+
 '<details class="g-fold"><summary>Source de ces sorts</summary><p>Domaine : TW Database 9.0.4. L’ordre est un conseil éditorial.</p><a class="highlight" href="'+safeHref(url)+'" target="_blank" rel="noopener noreferrer">Fiche complète ↗</a></details>';
}

/* Personnages */
function charRows(l,rows){
 return '<div class="g-list">'+rows.map(({c,index,grade,why})=>'<button type="button" class="g-row g-flat" data-char="'+index+'">'+art(chief(c)?'command':spellOptions(l,c).length?'caster':'hero')+'<span class="g-main"><strong>'+esc(c.name)+'</strong><small>'+esc(c.role.replace(/^Seigneur secondaire(?: — )?/,'Seigneur ').trim())+(c.dlc?' · DLC '+esc(c.dlc):'')+'</small><p>'+esc(plain(why.replace(' À recruter pour commander une autre armée, pas comme héros de celle-ci.','')))+'</p></span>'+gTier(grade)+'</button>').join('')+'</div>';
}
function charGroup(l,title,note,rows){
 if(!rows.length)return '';
 const top=rows.filter(x=>x.grade!=='B'),rest=rows.filter(x=>x.grade==='B');
 return '<section class="box">'+gTitle(title,note)+(top.length?charRows(l,top):'')+(rest.length?top.length?'<details class="g-fold" data-fold="'+esc(title)+'"><summary>Situationnels ('+rest.length+')</summary>'+charRows(l,rest)+'</details>':charRows(l,rest):'')+'</section>';
}
function drawChars2(l){
 const rows=characterTierRows(l,charactersFor(l),rec().units),lords=rows.filter(x=>chief(x.c)),heroes=rows.filter(x=>!chief(x.c));
 return '<p class="g-legend"><b>S</b> à prendre en priorité · <b>A</b> très bon · <b>B</b> situationnel. Touche un personnage pour voir ses compétences.</p>'+
 charGroup(l,'Héros pour ton armée','',heroes)+charGroup(l,'Seigneurs pour une 2ᵉ armée','',lords)+
 gThink('Que manque-t-il à ton armée : un combattant, un soutien ou un lanceur ?','Prends un héros qui comble un manque plutôt qu’un deuxième du même rôle. '+ROLE_LESSONS.caster.replace('Quel effet manque à tes autres lanceurs, qui partagent les mêmes Vents ?','Deux lanceurs partagent les mêmes Vents de magie : en ajouter un ne double pas tes sorts.'));
}

/* Bâtiments */
function buildingPlan(l){
 const facts=RECRUIT_FACTS[l.race]?.rows||{},seen=new Set(),out=[];
 l.builds.forEach((_,phase)=>{
  const groups=new Map(),other=[];
  for(const id of Object.keys(planFor(l,PHASES_UI[phase][0],'balanced').units)){
   if(seen.has(id))continue;seen.add(id);
   const hint=recruitmentHint(l,id),known=facts[id]&&!/[.]/.test(hint.replace(/&#39;/g,''))&&hint.length<130;
   if(!known){other.push([getUnit(l,id),hint]);continue}
   const key=hint.split(' / ')[0];if(!groups.has(key))groups.set(key,{alt:hint.split(' / ').slice(1),units:[]});groups.get(key).units.push(getUnit(l,id));
  }
  out.push({groups:[...groups],other});
 });
 return out;
}
function drawProvince2(l){
 const special=specialProvince(l),plan=buildingPlan(l);
 const steps=special?special.steps.map(([t,w],i)=>[PHASES_UI[i][1],t,w]):provinceTimeline(l,'capital').map(row=>{
  const rank=row.min;let title=row.title,why=row.why;
  if(l.race==='empire'){const s=empireStep(l,rank),cut=s.indexOf('. ');title=cut>0?s.slice(0,cut):s;why=cut>0?s.slice(cut+2):''}
  else{const u=rank>1?recruitmentPriority(l,rank):null;if(u){title='Débloque : '+u.name;why=u.why}}
  return ['Niv. '+ROMAN[row.min]+(row.max>row.min?'–'+ROMAN[row.max]:''),title,l.race==='empire'?why:firstSentence(why)];
 });
 const minor=special?[]:['minor1','minor2','minor3'].map(role=>{const row=provinceTimeline(l,role)[0];return [PROVINCE_TITLES[role],row.why]});
 const p=plan[stageOf(state.turn)];
 const unlocks=!p||!p.groups.length&&!p.other.length?'<p>Rien de nouveau à cette phase : garde tes chaînes actuelles.</p>':'<div class="g-unlocks">'+p.groups.map(([name,g])=>{const [b,n]=name.split(' · ');return '<div><strong>'+b+'</strong>'+(n?'<em>'+(/^\d/.test(n)?'rang ':'')+n+'</em>':'')+'<p>→ '+g.units.map(u=>esc(u.name)).join(', ')+'</p></div>'}).join('')+
  (p.other.length?'<details><summary>'+p.other.length+' accès particulier'+(p.other.length>1?'s':'')+'</summary>'+p.other.map(([u,h])=>'<p><b>'+esc(u.name)+'</b> — '+h+'</p>').join('')+'</details>':'')+'</div>';
 const caveat=PROVINCE_CAVEATS[l.race];
 return '<section class="box">'+gTitle('Quel bâtiment pour quelle unité')+gPhase()+'<p class="g-legend">Pour les nouvelles unités de ton armée à cette phase.</p>'+unlocks+'</section>'+
 '<section class="box">'+gTitle(special?special.title:'Ta capitale','Dans cet ordre')+(special?'<p class="g-lead">'+esc(special.intro)+'</p>':'')+'<div class="g-steps">'+steps.map(([k,t,w])=>'<article><header><strong>'+k+'</strong></header><div><h3>'+esc(t)+'</h3><p>'+esc(w)+'</p></div></article>').join('')+'</div></section>'+
 (minor.length?'<section class="box">'+gTitle('Tes villes secondaires')+'<div class="g-three">'+minor.map(([t,w])=>'<div><h3>'+esc(t)+'</h3><p>'+esc(firstSentence(w))+'</p></div>').join('')+'</div></section>':'')+
 gThink('Faut-il une deuxième caserne ?','Seulement si tes renforts perdent trop de tours en route. Sinon, elle bloque un emplacement et de l’argent qui rapporteraient plus ailleurs.')+
 (caveat?'<details class="g-fold"><summary>Particularité de la race</summary><p>'+esc(caveat)+'</p></details>':'')+videoAdvice(l,'province');
}

/* Technologies */
function techCard(id,units=[]){
 const [en,fr,before,cost,lock,effects]=TECH_ROWS[id].split('~'),n=Number(before);
 return '<li class="g-tech"><div class="g-main"><div class="g-techhead"><strong>'+esc(fr)+'</strong><em>'+(n?n+' avant':'Accès direct')+'</em></div><small data-original>'+esc(en)+'</small><p>'+nb(effects)+'</p>'+
 (units.length?'<p class="g-for">Pour '+units.map(esc).join(', ')+'</p>':'')+(cost?'<em class="pay">'+esc(cost)+'</em>':'')+(lock?'<p class="g-lock">'+esc(lock)+'</p>':'')+'</div></li>';
}
const techList=items=>inFrench('<ol class="g-techs">'+items.join('')+'</ol>');
const NO_TECH={
 daemons:['Pas d’arbre de technologies','Le Prince Démon progresse avec la gloire démoniaque. Chaque palier joue le rôle d’une technologie : il débloque des unités, des pouvoirs et des morceaux d’armure.'],
 undead:['La Pyramide noire remplace les technologies','Tu y actives des sceaux au lieu de lancer une recherche. Bâtis des nécropoles pour obtenir des sceaux renforcés, et commence par ceux qui touchent tes unités les plus nombreuses.']
};
function drawTech2(l){
 const plan=LORD_TECHS[l.id],none=NO_TECH[l.race];
 if(!plan)return '<section class="box">'+gTitle(none[0])+'<p class="g-lead">'+nb(none[1])+'</p><button type="button" class="secondary" data-tab="faction">Voir les mécaniques de faction →</button></section>'+gThink('Que débloquer en premier ?','Ce qui sert à chaque tour, avant ce qui sert à une seule bataille. Un petit bonus de revenu pris tôt rapporte pendant toute la campagne.');
 const [all,army,own]=plan,unitNames=ids=>ids.map(id=>getUnit(l,id)?.name).filter(Boolean);
 const paid=[...all,...army.map(x=>x[0]),...own].some(id=>TECH_ROWS[id].split('~')[3]);
 return '<section class="box">'+gTitle('Pour toute ta faction','De la plus proche à la plus lointaine')+techList(all.map(id=>techCard(id)))+'</section>'+
 '<section class="box">'+gTitle('Pour ton armée','Selon l’armée conseillée')+techList(army.map(([id,units])=>techCard(id,unitNames(units))))+'</section>'+
 (own.length?'<section class="box">'+gTitle('Réservées '+toLeader(l))+techList(own.map(id=>techCard(id)))+'</section>':'')+
 gThink('Croissance ou combat : par quoi commencer ?','Au début, la croissance et le revenu : pris tôt, ils rapportent pendant toute la campagne. Dès que deux armées se battent, regarde ce qui te freine. Trop de pertes ? Le renouvellement. Trop de dépenses ? L’entretien. Une bataille perdue de peu ? La technologie de ton unité la plus nombreuse.')+
 '<details class="g-fold"><summary>Lire ces cartes</summary><p><b>3 avant</b> : il faut trois technologies pour l’atteindre. '+(paid?'<b>Encadré doré</b> : elle coûte aussi cette ressource de ta faction. ':'')+'Suis la branche qui y mène, sans t’éparpiller.</p><p>Effets, coûts et prérequis : fichiers du jeu 9.0.6. Le choix et les noms français sont des conseils du guide : fie-toi au nom anglais et à l’infobulle.</p></details>';
}

/* Faction */
const ROSE='<svg class="g-rose" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="38"/><path class="thin" d="M0-33 6-6 33 0 6 6 0 33-6 6-33 0-6-6Z" transform="rotate(45)scale(.8)"/><path d="M0-44 8-8 44 0 8 8 0 44-8 8-44 0-8-8Z"/><circle class="core" r="6"/></svg>';
function boardView(b,open){
 const rows=b.rows.map(([label,note,effect,tone,en])=>'<li class="'+(tone||'')+'"><b>'+esc(label)+'</b><div>'+(note?'<strong>'+nb(note)+'</strong>':'')+'<p>'+nb(effect)+'</p>'+(en?'<small data-original>'+esc(en)+'</small>':'')+'</div></li>').join('');
 return '<details class="g-scale-box" data-fold="'+esc(b.title)+'"'+(open?' open':'')+'><summary>'+nb(b.title)+'</summary>'+(b.note?'<p class="g-legend">'+nb(b.note)+'</p>':'')+(b.compass?'<div class="g-compass">'+ROSE+'<ul>'+rows+'</ul></div>':'<ul class="g-scale">'+rows+'</ul>')+'</details>';
}
function mechCard([title,en,what,todo],board,open,wide){
 return '<article class="g-mech'+(wide?' wide':'')+'"><h3>'+nb(title)+'</h3><small data-original>'+esc(en)+'</small><p>'+nb(what)+'</p><p class="g-do"><b>À faire</b> '+nb(todo)+'</p>'+(board?boardView(board,open):'')+'</article>';
}
/* Starting bonuses and drawbacks: sign, label, then who or when (effects.js). */
function fxList(title,rows){
 return '<div class="g-fxbox"><h3>'+nb(title)+'</h3>'+(rows.length?'<ul class="g-fx">'+rows.map(r=>{const bad=r[0]==='-',[label,who]=r.slice(1).split('~');return '<li class="'+(bad?'down':'up')+'"><i role="img" aria-label="'+(bad?'Malus':'Bonus')+'"></i><p><b>'+nb(label)+'</b>'+(who?'<span>'+nb(who)+'</span>':'')+'</p></li>'}).join('')+'</ul>':'<p class="g-legend">Aucun bonus ni malus passif. Tout passe par les mécaniques plus bas.</p>')+'</div>';
}
function startEffects(l){
 const [faction,army,skills]=LORD_EFFECTS[l.id],race=RACE_EFFECTS[l.race],isSkill=r=>r[0]==='*',all=[...skills,...race.filter(isSkill)];
 return inFrench('<section class="box" id="effets">'+gTitle('Bonus et malus','Actifs dès le premier tour')+
 '<div class="g-fxs">'+fxList('Toute ta faction',faction)+(army.length?fxList(l.name+' et '+(l.name.startsWith('Les ')?'leur':'son')+' armée',army):'')+fxList('Commun · '+getRace(l).name,race.filter(r=>!isSkill(r)))+'</div>'+
 (all.length?'<p class="g-legend g-skillnames"><b>Capacités de bataille</b> (noms du jeu en anglais) : '+all.map(r=>{const [name,who]=r.slice(1).split('~');return '<span data-original>'+esc(name)+'</span>'+(who?' ('+nb(who)+')':'')}).join(' · ')+'.</p>':'')+'</section>');
}
function drawFaction2(l){
 const {own,race}=mechanicCards(l),boards=factionBoards(l),ask=FACTION_ASK[l.id]||FACTION_ASK[l.race];
 const boardFor=title=>boards.find(b=>b.on===title);
 const direction=LORD_CAMPAIGN[l.id]||(RACE_CAMPAIGN[l.race]||[]).join(' ');
 const first=boards[0]&&[...own,...race].map(c=>boardFor(c[0])).find(Boolean);
 // A lone last card takes the full width.
 const cards=list=>{const plain=list.filter(c=>!boardFor(c[0])),alone=plain.length%2?plain[plain.length-1]:null;return inFrench('<div class="g-mechs">'+list.map(c=>{const b=boardFor(c[0]);return mechCard(c,b,b===first,!!b||c===alone)}).join('')+'</div>')};
 return startEffects(l)+(own.length?'<section class="box">'+gTitle('Propre '+toLeader(l))+cards(own)+'</section>':'')+
 '<section class="box">'+gTitle(getRace(l).name,own.length?'Commun à la faction':'Ce qui la rend unique')+(MECHANICS_OWN_RULES.has(l.id)?'<p class="g-legend">Cette campagne a ses propres règles : une mécanique commune peut y manquer.</p>':'')+cards(race)+'</section>'+
 (ask?inFrench(gThink(ask[0],ask[1])):'')+
 '<section class="box">'+gTitle('Ton cap')+'<p>'+esc(direction)+'</p></section>'+gLimit(l)+officialNotes(l).replace('class="fold"','class="g-fold"')+
 '<details class="g-fold"><summary>Source de cette page</summary><p>Règles et chiffres : aide intégrée et tables du jeu 9.0.6. Les conseils sont ceux du guide. Les noms français sont indicatifs.</p></details>';
}

/* Bataille */
function drawStrategy2(l){
 const r=rec(),t=currentTactics(l,r.units),f=t.ranks.selected,plan=deploymentPlan(l,r.units,state.enemy,f.id,t.ranks.terrain,state.strategyEnemyFocus),enemy=OPPONENTS[state.enemy];
 const best=t.ranks.choices.slice(0,4);
 return '<div class="g-controls g-pair">'+gEnemy()+field('strategyTerrain','Terrain',select('strategyTerrain',Object.entries(TERRAINS).map(([id,x])=>[id,x.name]),state.strategyTerrain))+'</div>'+
 '<section class="box" id="placement">'+gTitle('Ta formation',['','Facile','Moyen','Exigeant'][f.formation.level])+
 '<div class="g-formations" role="group" aria-label="Formations">'+best.map(x=>'<button type="button" data-formation-pick="'+x.id+'" aria-pressed="'+(x.id===f.id)+'">'+gTier(x.grade)+esc(x.formation.name)+'</button>').join('')+'</div>'+
 '<p class="g-lead">'+esc(f.formation.why)+'</p><div class="g-board"><div>'+studyMap(plan,0)+'</div><ol class="g-orders">'+f.formation.steps.map((s,i)=>'<li><strong>'+['Place','Engage','Conclus'][i]+'</strong><p>'+esc(s)+'</p></li>').join('')+'</ol></div>'+
 '<button type="button" class="secondary deploy-open" data-action="deployment-open" aria-haspopup="dialog">Voir la carte unité par unité</button><dialog class="deployment-dialog" id="deployment-dialog" aria-labelledby="deployment-title"></dialog>'+
 (state.enemy==='balanced'?'':'<div class="g-note"><strong>Contre '+esc(enemy.name)+'</strong><p>'+esc(enemy.tip)+'</p></div>')+(state.strategyTerrain==='unknown'?'':'<div class="g-note"><strong>'+esc(TERRAINS[state.strategyTerrain].name)+'</strong><p>'+esc(TERRAINS[state.strategyTerrain].tip)+'</p></div>')+'</section>'+
 gThink('Qu’est-ce qui peut faire échouer ce plan ?',f.formation.risk)+
 '<button type="button" class="g-link" data-view="strategy">Apprendre les principes dans l’Académie →</button>'+videoAdvice(l,'strategy');
}

function drawGuide2(l){
 const tabs={army:drawArmy2,skills:drawSkills2,magic:drawMagic2,chars:drawChars2,province:drawProvince2,tech:drawTech2,faction:drawFaction2,strategy:drawStrategy2};
 return '<div class="g">'+guideHeader(l)+guideTabs(l)+tabs[state.tab](l)+'<footer class="g-sources">'+evidenceDetail(l).replace(/<summary>.*?<\/summary>/,'<summary>Sources de ce guide</summary>')+'</footer></div>';
}

/* Académie */
function lessonCard(x){return '<details class="g-lesson"><summary><span class="g-main"><strong>'+esc(x.name)+'</strong><p>'+esc(x.why)+'</p></span><em>'+learningLabel(x.level)+'</em></summary><div class="g-more"><p><b>Comment faire.</b> '+esc(x.body)+'</p>'+strategyRefs(x.sources)+'</div></details>'}
function drawAcademy(){
 const tab=GENERAL_STRATEGY_SECTIONS.some(([k])=>k===state.strategySection)?state.strategySection:'campaign';
 const body={
  campaign:()=>'<section class="box">'+gTitle('Gagner la campagne','7 réflexes')+CAMPAIGN_LESSONS.map(lessonCard).join('')+'</section>',
  learning:()=>'<section class="box">'+gTitle('Gagner tes batailles','Du plus simple au plus dur')+BATTLE_LESSONS.slice().sort((a,b)=>a.level-b.level).map(lessonCard).join('')+'</section><section class="box">'+gTitle('Lire le terrain')+'<div class="g-three">'+Object.entries(TERRAINS).filter(([id])=>id!=='unknown').map(([,t])=>'<div><h3>'+esc(t.name)+'</h3><p>'+esc(t.tip)+'</p></div>').join('')+'</div></section>',
  battle:()=>'<section class="box">'+gTitle('Les 12 formations','Touche pour voir le schéma')+Object.entries(FORMATION_LIBRARY).sort((a,b)=>a[1].level-b[1].level).map(([id,t])=>'<details class="g-lesson"><summary><span class="g-main"><strong>'+esc(t.name)+'</strong><p>'+esc(t.why)+'</p></span><em>'+learningLabel(t.level)+'</em></summary><div class="g-more g-board"><div>'+formationExample(id)+'</div><div><ol class="g-orders">'+t.steps.map((s,i)=>'<li><strong>'+['Place','Engage','Conclus'][i]+'</strong><p>'+esc(s)+'</p></li>').join('')+'</ol><p class="note"><b>Il te faut :</b> '+esc(t.requires)+'</p><p class="note"><b>Attention :</b> '+esc(t.risk)+'</p></div></div></details>').join('')+'</section>'
 }[tab]();
 return '<div class="g"><section class="intro"><h1>Académie</h1><p>Les réflexes qui marchent avec tous les seigneurs.</p></section><div class="g-seg" role="group" aria-label="Thèmes">'+GENERAL_STRATEGY_SECTIONS.map(([k,label])=>'<button type="button" data-action="general-strategy" data-section="'+k+'" aria-pressed="'+(tab===k)+'"><strong>'+label+'</strong></button>').join('')+'</div>'+body+'</div>';
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-phase-turn],[data-unit-info],[data-formation-pick]');if(!b)return;
 if(b.dataset.unitInfo){showUnitInfo(b);return}
 if(b.dataset.phaseTurn){state.turn=Number(b.dataset.phaseTurn);state.tier='auto';state.formationChoice='auto'}
 else state.formationChoice=b.dataset.formationPick;
 persist();render();
});
