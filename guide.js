/* Guide v2. One idea per tab: what to take first, details on demand. Presentation only, data lives in the other files. */
const PHASES_UI=[[10,'Début','Tours 1–20'],[35,'Milieu','Tours 21–55'],[90,'Fin','Tour 56 et +']];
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
 return '<section class="guide-head g-head faction-'+l.race+'">'+crest(l)+'<div class="g-who"><p>'+esc(getRace(l).name)+' · '+esc(l.faction)+'</p><h1>'+esc(l.name)+'</h1></div>'+favoriteStar(l)+'<button class="back" data-view="choose">Changer</button><p class="g-brief">'+esc(plain(l.desc))+'</p></section>';
}
/* What a newcomer must know about this campaign. Indexes point to NOTES_SHARED. */
const NOTES_SHARED=["Une unité n’est recrutable que si le cycle de son bâtiment en a mis en réserve.", "Tu lèves des bandes simples sur place, puis tu les transformes en unités plus fortes grâce à leur expérience.", "Tes meilleures unités sont plafonnées. La Forge de l’enfer relève ces plafonds contre des armements.", "Recruter et entretenir est gratuit, mais le nombre d’armées et d’unités est plafonné. L’Arche des Âmes Damnées demande un rituel : la Grande Incantation de Tahoth."];
const CAMPAIGN_NOTES={
 "changeling":"Il ne gouverne pas de villes : ses bâtiments sont des cultes cachés chez les autres.",
 "daemon-prince":"Chaque unité demande une gloire précise, écrite sur sa ligne. Les premiers paliers sont bas : essaie plusieurs dieux. Ensuite, choisis : un seul dieu, ou le Chaos universel. Le choix est définitif.",
 "kugath":0,
 "tamurkhan":0,
 "epidemius":0,
 "archaon":1,
 "belakor":1,
 "kholek":1,
 "sigvald":1,
 "azazel":1,
 "festus":1,
 "vilitch":1,
 "glottkin":1,
 "valkia":"Pas de sorcier : Khorne refuse la magie. Tu lèves des bandes simples sur place, puis tu les transformes en unités plus fortes grâce à leur expérience.",
 "astragoth":2,
 "drazhoath":2,
 "zhatan":2,
 "elspeth":"Les unités d’Améthyste viennent de l’École Impériale d’Artillerie, pas d’un bâtiment ordinaire : vois l’onglet Faction.",
 "isabella":"Vlad l’accompagne comme héros : tu le trouves dans l’onglet Personnages.",
 "ghorst":"Ses bonus vont d’abord aux zombies : garde-en une grande masse, même en fin de partie.",
 "skarsnik":"Les Orques restent verrouillés tant que tu n’as pas pris Karak aux Huit Pics : l’armée conseillée s’en passe.",
 "drycha":"Elle s’appuie sur les esprits et les bêtes de la forêt, appelés sur place. Les Elfes passent au second plan.",
 "nakai":"Tu construis dans ta horde, jamais dans les villes de ton vassal.",
 "ostankya":"Elle n’a ni la Cour ni l’Orthodoxie : sa hutte et ses maléfices les remplacent.",
 "settra":3,
 "khalida":3,
 "khatep":3,
 "arkhan":3,
 "nagash":"Ses troupes et ses héros se débloquent au fil de sa campagne. S’il te manque une unité conseillée, prends la suivante dans la tier list."
};
function gLimit(l){
 const x=CAMPAIGN_NOTES[l.id],note=typeof x==='number'?NOTES_SHARED[x]:x;
 return note?'<details class="g-limit"><summary>À savoir sur cette campagne</summary><p>'+nb(note)+'</p></details>':'';
}
const TAB_ART={army:'front',skills:'tiers',magic:'caster',chars:'hero',province:'province',tech:'book',faction:'map',strategy:'strategy'};
function guideTabs(l){
 return '<nav class="g-tabs" aria-label="Rubriques du guide">'+guideSections(l).map(([key,label])=>'<button type="button" class="g-tab" data-tab="'+key+'" aria-current="'+(state.tab===key?'page':'false')+'">'+art(TAB_ART[key])+'<span>'+label+'</span></button>').join('')+'</nav>';
}

/* Armée */
function unitStatChips(l,u){
 const s=unitStats(l,u);if(!s)return '';
 const chip=(label,value)=>'<span>'+label+' <b>'+value+'</b></span>';
 return '<p class="g-stats">'+[
  chip('Armure',s[0]),chip('Attaque',s[1]),chip('Défense',s[2]),chip('Dégâts',s[3]+(s[4]?' (dont '+s[4]+' perforants)':'')),
  s[5]?chip('Contre les grandes cibles','+'+s[5]):'',s[6]?chip('Contre l’infanterie','+'+s[6]):'',chip('Charge',s[7]),chip('Vitesse',s[8]),
  s[9]?chip('Portée',s[9]+' m')+chip('Tir',s[10]+(s[11]?' (dont '+s[11]+' perforants)':'')):''].join('')+'</p>';
}
const favourNote=(l,u)=>favourOf(l,u)?'<p class="g-favour">★ '+(-favourOf(l,u))+' % d’entretien en moins '+(favourOf(l,u)<=-20?': sa note monte d’un cran avec ton seigneur.':'avec ton seigneur.')+'</p>':'';
/* Without a DLC: the same army is computed again without that pack, and the row tells what takes the free places. */
const foreignPacks=(l,u)=>u.dlc&&!ownsPack(l,u)?u.packs:[];
function planWithout(l,packs){
 const gone=new Set([...missingPacks,...packs]);
 return recommend(l,state.turn,autoTier(state.turn),state.enemy,[...getRace(l).units,...extraStaff(l)].filter(u=>u.packs?.length&&u.packs.every(k=>gone.has(k))).map(u=>u.id),state.noDlc,stageOf(state.turn),'intermediate');
}
function dlcFallback(l,r,u){
 const packs=foreignPacks(l,u);if(!packs.length)return '';
 const other=planWithout(l,packs),to={},put=(id,n)=>{if(n>0&&id!==u.id)to[id]=(to[id]||0)+n};
 for(const s of other.sub){const before=r.sub.find(x=>x.from===s.from);if(s.from===u.id||before?.to[u.id])for(const [id,n] of Object.entries(s.to))put(id,n-(before?.to[id]||0))}
 // Units bent toward this enemy: without the DLC, the ones they replaced stay.
 for(const a of r.adjustments)if(a.to===u.id&&!foreignPacks(l,getUnit(l,a.from)).some(k=>packs.includes(k)))put(a.from,1);
 if(!Object.keys(to).length)for(const x of diffBuild(r.units,other.units))put(x.id,x.n);
 let left=r.units[u.id];const parts=[],first=Object.keys(to)[0],total=sum(to);if(first&&total<left)to[first]+=left-total;
 for(const [id,n] of Object.entries(to)){const k=Math.min(n,left);if(k)parts.push(k+'× '+getUnit(l,id).name);left-=k}
 return parts.length?'<small class="g-alt"><b>Sans ce DLC :</b> '+esc(parts.join(', '))+'</small>':'';
}
function dlcBox(l){
 if(state.noDlc)return '<div class="g-dlc"><p><strong>Armée sans DLC</strong> Seules les unités du jeu de base'+(LORD_PACK[l.id]?' et du DLC de ton seigneur':'')+' sont proposées.</p><label class="toggle"><input type="checkbox" data-control="noDlc" checked> Écarter les unités DLC</label></div>';
 const full=recommend(l,state.turn,autoTier(state.turn),state.enemy,[],false,stageOf(state.turn),'intermediate').units,packs=[...new Set(Object.keys(full).flatMap(id=>foreignPacks(l,getUnit(l,id))))];
 return packs.length?'<div class="g-dlc"><p><strong>Tu as '+(packs.length>1?'ces DLC':'ce DLC')+' ?</strong> Décoche ce qui te manque : l’armée s’adapte.</p>'+packs.map(k=>'<label class="toggle"><input type="checkbox" data-control="ffPack" value="'+k+'" '+(missingPacks.has(k)?'':'checked')+'> '+esc(PACKS[k])+'</label>').join('')+'</div>':'';
}
/* Un personnage garde partout la note de l’onglet Personnages. */
function rowGrade(l,u){
 if(!['hero','caster'].includes(u.role))return gradeFor(l,u);
 return characterTierRows(l,charactersFor(l),rec().units).find(x=>staffMatches(u,x.c.name))?.grade||gradeFor(l,u);
}
/* A character shows what he is for and how many to bring, once his lord has been worked out (ARMY_CHARS). */
const charRole=(l,u)=>{const r=ARMY_CHARS[l.id]?.roles[u.id];return r?r[0]+' · '+r[1]+' par armée':ROLE_SHORT[u.role]};
function charNote(l,phase,units=l.builds[phase]){
 const plan=ARMY_CHARS[l.id];if(!plan)return '';
 const {why,place,casts,note,gave}=plan.phases[phase],o=phase===2&&plan.option;
 if(!place){
  const text=t=>t?'<p>'+nb(esc(t))+'</p>':'';
  const lines=Object.keys(units).map(id=>plan.text[id]).filter(Boolean);
  if(!lines.length)return '<div class="g-note"><strong>Pas encore de personnage</strong>'+text(why)+'</div>';
  return '<div class="g-note"><strong>Pourquoi ces personnages</strong>'+text(casts)+'<ul>'+lines.map(x=>'<li>'+nb(esc(x))+'</li>').join('')+'</ul>'+text(note)+
   text((lines.length>1?'Ils prennent':'Il prend')+' la place de '+Object.entries(gave).map(([id,n])=>n+' × '+getUnit(l,id).name).join(' et de ')+'.')+'</div>';
 }
 return '<div class="g-note"><strong>Pourquoi ces personnages</strong><p>'+nb(why)+'</p><p>'+nb(place)+'</p>'+(o?'<p><b>Variante, une fois le '+esc(o.when)+' construit.</b> '+nb(o.why)+'</p>':'')+'</div>';
}
function unitRow(l,u,n,change=0,fallback=''){
 const access=recruitmentHint(l,u.id);
 return '<details class="g-row"><summary>'+art(u.role)+'<span class="g-main"><strong>'+(n?'<b>'+n+'×</b> ':'')+esc(u.name)+'</strong><small>'+esc(charRole(l,u))+' · '+needLabel(l,u)+packLabel(l,u)+'</small>'+fallback+'</span>'+gTier(rowGrade(l,u))+'</summary><div class="g-more"><p>'+esc(u.why)+'</p>'+favourNote(l,u)+unitStatChips(l,u)+
 (change?'<p>Contre cet adversaire : '+(change>0?'+':'−')+Math.abs(change)+'.</p>':'')+
 '<dl><dt>À revoir quand</dt><dd>'+esc(KEEP_RULE[u.role])+'</dd><dt>Où le recruter</dt><dd>'+access+'</dd>'+(u.en?'<dt>Nom anglais</dt><dd data-original>'+esc(u.en)+'</dd>':'')+'</dl></div></details>';
}
function gChanges(l,diff){
 return '<p class="g-changes">'+diff.map(x=>'<span class="change '+(x.n<0?'remove':'')+'">'+(x.n>0?'+':'−')+Math.abs(x.n)+' '+esc(getUnit(l,x.id).name)+'</span>').join('')+'</p>';
}
/* The advice for this phase, limited to the units of the army on screen. */
const NUMBER_WORDS=['','','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
function armyTip(l,phase,units){
 const said=ARMY_TIPS[l.id][phase].split(/(?<=[.!?]) (?=[^a-z])/).filter(s=>[...s.matchAll(/\[([^\]|]+)/g)].every(m=>units[m[1]])&&[...s.matchAll(/\{\+?([^}]+)\}/g)].every(m=>units[m[1]]>1));
 const text=said.join(' ').replace(/\{(\+?)([^}]+)\}/g,(_,cap,id)=>{const w=NUMBER_WORDS[units[id]];return cap?w[0].toUpperCase()+w.slice(1):w}).replace(/\[([^\]|]+)\|?([^\]]*)\]/g,(_,id,name)=>name||getUnit(l,id).name.replace(/ \(.*/,''));
 if(text.length>=40)return text;
 const p=tacticProfile(l,units);
 return p.ranged>=p.strike?'Laisse ta ligne retenir l’ennemi pendant que tes tireurs l’usent. Garde une unité en réserve pour eux.':'Fixe l’ennemi avec ta ligne, puis frappe de côté avec tes unités de choc, toutes en même temps.';
}
/* What you will face, and what answers it. */
const MIX_LABELS=[['large','Grandes cibles'],['armor','Blindées'],['missile','Tireurs'],['artillery','Artillerie']];
function counterReason(u,mix){
 const has=t=>u.tags.includes(t),why=[];
 if(has('large')&&mix.large>=35)why.push('fait mal aux grandes cibles');
 if(has('infantry')&&mix.large<=60)why.push('découpe leur infanterie');
 if(has('armor')&&mix.armor>=30)why.push('perce les armures');
 if(u.role==='front'&&has('shield')&&mix.missile>=30)why.push('encaisse leurs tirs');
 if(['mobile','monster'].includes(u.role)&&has('artillery')&&mix.artillery>=7)why.push('atteint leur artillerie');
 const text=why.slice(0,2).join(' et ')||'solide dans tous les cas';
 return text[0].toUpperCase()+text.slice(1);
}
/* One line per threat of this enemy: who answers it in the army on screen, or what is missing. */
const THREATS=[
 ['large',35,'Grandes cibles',u=>u.tags.includes('large'),'aucune unité spécialisée'],
 ['armor',30,'Blindées',u=>u.tags.includes('armor'),'aucune unité qui perce les armures'],
 ['foot',35,'Infanterie',u=>u.tags.includes('infantry'),'aucune unité spécialisée'],
 ['missile',30,'Tireurs',u=>u.role==='front'&&u.tags.includes('shield')||['mobile','monster'].includes(u.role)&&u.tags.includes('fast'),'ni bouclier en ligne, ni unité rapide'],
 ['artillery',7,'Artillerie',u=>['mobile','monster'].includes(u.role)&&u.tags.includes('artillery'),'aucune unité faite pour aller la chercher']];
function enemyAnswers(l,units,mix){
 const share={...mix,foot:100-mix.large},mine=Object.entries(units).map(([id,n])=>({u:getUnit(l,id),n})).filter(({u})=>!['hero','caster'].includes(u.role));
 return THREATS.filter(([k,min])=>share[k]>=min).map(([key,,label,fits,none])=>{
  const us=mine.filter(({u})=>fits(u)).sort((a,b)=>b.n-a.n||(GR[gradeFor(l,b.u)]||0)-(GR[gradeFor(l,a.u)]||0)),ids=us.map(x=>x.u.id),rest=us.slice(3).reduce((n,x)=>n+x.n,0);
  let text=us.slice(0,3).map(x=>x.n+' × '+x.u.name).join(', ')+(rest?' et '+rest+(rest>1?' autres':' autre'):'');
  if(!us.length){
   const open=available(l,autoTier(state.turn),blocked(),state.noDlc).filter(u=>!['hero','caster'].includes(u.role)&&fits(u)&&gloryFits(l,u,stageOf(state.turn))).sort((a,b)=>enemyScore(l,b,mix)-enemyScore(l,a,mix))[0];
   text=none+(open?'. Tu peux déjà recruter : '+open.name:', et aucune à recruter à ce stade');
  }
  return {key,label,share:share[key],ids,fits,ok:us.length>0,thin:us.length>0&&share[key]>=40&&us.reduce((n,x)=>n+x.n,0)<=2,text};
 });
}
/* Why this unit takes the place of that one, against this enemy: what it does better here. */
function swapReason(l,from,to,mix){
 const better=(t,ok=true)=>ok&&to.tags.includes(t)&&!from.tags.includes(t),light=['mobile','monster'].includes(to.role),why=[];
 if(better('large'))why.push('fait plus de dégâts aux grandes cibles ('+mix.large+' % de ses unités)');
 if(better('armor'))why.push('perce les armures ('+mix.armor+' % de ses unités sont blindées)');
 if(better('infantry'))why.push('fait plus de dégâts à l’infanterie');
 if(better('shield',to.role==='front'))why.push('a un bouclier contre ses tirs');
 if(better('artillery',light))why.push('va chercher son artillerie');
 if(why.length)return why.slice(0,2).join(' et ');
 // Nothing new, but the unit that leaves has a strength this enemy makes useless.
 const idle=(t,ok=true)=>ok&&from.tags.includes(t)&&!to.tags.includes(t),lost=
  idle('large')?'le bonus contre les grandes cibles sert peu ici ('+mix.large+' % de ses unités)':
  idle('armor')?'percer les armures sert peu ici ('+mix.armor+' % de ses unités sont blindées)':
  idle('shield',from.role==='front')?'un bouclier sert peu ici ('+mix.missile+' % de tireurs)':
  idle('artillery',['mobile','monster'].includes(from.role))?'il a peu d’artillerie à aller chercher ('+mix.artillery+' %)':
  idle('infantry')?'le bonus contre l’infanterie sert peu ici ('+mix.large+' % de grandes cibles)':'';
 return lost&&lost+((GR[gradeFor(l,to)]||0)>(GR[gradeFor(l,from)]||0)?', et la nouvelle unité est mieux notée':'');
}
function swapList(l,adjustments,mix){
 const pairs=new Map();for(const a of adjustments){const k=a.from+'>'+a.to;pairs.set(k,{...a,n:(pairs.get(k)?.n||0)+1})}
 return '<ul class="g-swaps">'+[...pairs.values()].map(({from,to,n})=>{const a=getUnit(l,from),b=getUnit(l,to);return '<li><span class="change">+'+n+' '+esc(b.name)+'</span> <span class="change remove">−'+n+' '+esc(a.name)+'</span><small>'+nb('Pourquoi : '+swapReason(l,a,b,mix)+'.')+'</small></li>'}).join('')+'</ul>';
}
function counterUnits(l,mix){
 const count={},pool=available(l,5,blocked(),state.noDlc).filter(u=>!['hero','caster'].includes(u.role)&&(u.role!=='artillery'||u.tags.includes('armor')||mix.large<50));
 return pool.map(u=>({u,score:enemyScore(l,u,mix)})).sort((a,b)=>b.score-a.score||a.u.tier-b.u.tier).filter(({u})=>{
  const group=u.role==='artillery'?'artillery':SWAP_GROUP[u.role],base=u.en.replace(/ \(.*/,'');
  if(count[group]>=({front:2,fire:2,shock:2}[group]||1)||count[base])return false;
  count[group]=(count[group]||0)+1;count[base]=1;return true;
 }).slice(0,6).map(x=>x.u);
}
function enemyBox(l,enemy,r){
 const mix=enemy.mix,answers=enemyAnswers(l,r.units,mix),gaps=answers.filter(x=>!x.ok||x.thin),skip=[mix.large<=25?'des lances contre les grandes cibles':'',mix.armor<=16?'des armes perforantes':'',mix.missile<=10?'des boucliers contre les tirs':''].filter(Boolean);
 return '<div class="g-note g-enemy"><strong>Adversaire · '+esc(enemy.name)+'</strong><p>'+esc(enemy.why)+'</p>'+
 '<div class="g-mix">'+MIX_LABELS.map(([k,label])=>'<label>'+label+'<progress max="100" value="'+mix[k]+'"></progress><b>'+mix[k]+' %</b></label>').join('')+'</div>'+
 '<p>'+esc(enemy.tip)+'</p>'+(skip.length?'<p>Peu utile ici : '+skip.join(', ')+'.</p>':'')+
 (r.adjustments.length?'<strong>Ce que tu changes</strong>'+swapList(l,r.adjustments,mix):'<strong>Rien à changer</strong><p>'+nb(gaps.length?'Aucun échange entre unités du même rôle ne ferait nettement mieux à ce stade. Regarde quand même ce qui est noté « À surveiller » ou « Un peu juste ».':'Ton armée a déjà une réponse à chaque menace.')+'</p>')+
 '<strong>Qui fait quoi dans ton armée</strong><ul class="g-swaps">'+answers.map(x=>'<li><b>'+x.label+' · '+x.share+' %</b><small>'+(!x.ok?'À surveiller : ':x.thin?'Un peu juste : ':'')+nb(x.text)+(x.ok?'':'.')+'</small></li>').join('')+'</ul>'+
 '<strong>Tes meilleures réponses</strong><ul class="g-answers">'+counterUnits(l,mix).map(u=>'<li>'+gTier(gradeFor(l,u))+'<span><b>'+esc(u.name)+'</b> <small>'+esc(needLabel(l,u))+' · '+esc(counterReason(u,mix))+'</small></span></li>').join('')+'</ul>'+
 '<small class="note">Parts calculées sur toutes les unités de cette faction. Son armée du moment peut être différente : regarde-la avant d’engager.</small></div>';
}
/* Tier list: every unit this lord can field, filtered by role. */
const TIER_ROLES=[['all','Toutes'],['front','Ligne'],['shock','Choc'],['fire','Tir'],['artillery','Artillerie'],['mobile','Flanc'],['monster','Monstres'],['chars','Héros']];
const tierRoleOf=u=>u.role==='archer'||u.role==='gun'?'fire':u.role==='hero'||u.role==='caster'?'chars':u.role;
let tierRole='all';
function tierListBody(l){
 const mine=rec().units,all=available(l,5,blocked(),state.noDlc),roles=TIER_ROLES.filter(([k])=>k==='all'||all.some(u=>tierRoleOf(u)===k));
 if(!roles.some(([k])=>k===tierRole))tierRole='all';
 const shown=all.filter(u=>tierRole==='all'||tierRoleOf(u)===tierRole),fav=shown.some(u=>favourOf(l,u));
 const lines=grades=>[...grades].map(g=>{
  const us=shown.filter(u=>gradeFor(l,u)===g).sort((a,b)=>EMBLEMS.indexOf(a.role)-EMBLEMS.indexOf(b.role)||a.tier-b.tier||a.name.localeCompare(b.name,'fr'));
  return us.length?'<div class="g-tierline">'+gTier(g)+'<div>'+us.map(u=>'<button type="button" class="g-chip'+(mine[u.id]?' on':'')+'" data-unit-info="'+u.id+'" aria-expanded="false">'+(favourOf(l,u)?'<span aria-label="Moins chère">★</span> ':'')+esc(u.name)+' <small>'+ROMAN[u.tier]+'</small></button>').join('')+'</div></div>':'';
 }).join('');
 return '<div class="g-filter" role="group" aria-label="Filtrer par rôle">'+roles.map(([k,label])=>'<button type="button" data-tier-role="'+k+'" aria-pressed="'+(k===tierRole)+'">'+label+' <small>'+(k==='all'?all.length:all.filter(u=>tierRoleOf(u)===k).length)+'</small></button>').join('')+'</div>'+
 '<p class="g-legend"><b>S</b> exceptionnel · <b>A</b> très rentable · <b>B</b> bon · <b>C</b> situationnel. Chiffre romain : '+(hasPlaces(l)?'niveau '+(l.race==='beastmen'||l.id==='nakai'?'de la horde':'de ville')+' à atteindre':'rang de la troupe')+'. En doré : dans ton armée.'+(fav?' <b>★</b> : moins chère avec ton seigneur.':'')+' Touche une unité pour voir son rôle et ses chiffres.</p><div class="g-tiers">'+
 (shown.length>60?lines('SA')+'<details class="g-fold"><summary>Voir les '+shown.filter(u=>!'SA'.includes(gradeFor(l,u))).length+' autres unités (B, C et D)</summary><div class="g-tiers">'+lines('BCD')+'</div></details>':lines('SABCD'))+'</div>';
}
function showTierRole(b){
 const box=document.querySelector('#tier-list');if(!box)return;
 tierRole=b.dataset.tierRole;box.innerHTML=frenchView(tierListBody(lord()));
 box.querySelector('[data-tier-role="'+tierRole+'"]')?.focus();
}
/* Daemon Prince: his late army once he serves a single god. */
function gloryPaths(l,phase){
 if(l.race!=='daemons'||phase<2)return '';
 const open=new Set(available(l,5,blocked(),state.noDlc).map(u=>u.id));
 return '<details class="g-fold" data-fold="Un seul dieu"><summary>Tu sers un seul dieu ? Son armée de fin</summary><div class="g-three">'+Object.entries(GLORY_ARMIES).map(([god,a])=>{
  const units={};for(const [id,n] of Object.entries(a.units)){const to=open.has(id)?id:DLC_ALT.daemons[id]?.find(x=>open.has(x))||id;units[to]=(units[to]||0)+n}
  return '<div><h3>'+GLORY_GODS[god]+'</h3><p>'+nb(a.why)+'</p><ul>'+Object.entries(units).map(([id,n])=>{const u=getUnit(l,id);return '<li><b>'+n+'×</b> '+esc(u.name)+(GLORY[id]?' <small>gloire '+points(GLORY[id][god])+'</small>':'')+'</li>'}).join('')+'</ul></div>'}).join('')+'</div></details>';
}
/* Tes armées suivantes : composition complète, prix, puis la même en plus forte. */
const goldRound=n=>points(Math.round(n/50)*50);
function armyList(l,units,fresh=[]){
 const rows=Object.entries(units).map(([id,n])=>[getUnit(l,id),n]).sort(([a,x],[b,y])=>EMBLEMS.indexOf(a.role)-EMBLEMS.indexOf(b.role)||y-x);
 return '<ul class="g-comp">'+rows.map(([u,n])=>{const person=['hero','caster'].includes(u.role);return '<li'+(fresh.includes(u.id)?' class="new"':'')+'>'+(person?'':gTier(gradeFor(l,u)))+'<span><b>'+n+'×</b> '+esc(u.name)+(hasPlaces(l)&&!person?' <small>'+ROMAN[u.tier]+'</small>':'')+(isCapped(l,u.id)?' <small>limité</small>':'')+'</span></li>'}).join('')+'</ul>';
}
function armyPrice(l,mine,first,tenir){
 if(mine===null)return l.race==='undead'?'Ses régiments sont simples exprès : les meilleurs ont une limite de nombre, et ta première armée les prend déjà.':'Tes régiments ne coûtent pas d’entretien : c’est leur limite de nombre qui compte. Cette armée laisse donc les meilleurs à la première.';
 const gap=(mine-first)/first,cost='environ '+goldRound(mine)+' or d’entretien par tour, contre '+goldRound(first)+' pour la première';
 if(gap<-.05)return 'Moins chère exprès : '+cost+'. '+(tenir?'Elle tient tes villes, et ton or va à l’armée qui avance.':'Tu peux ainsi la lever plus tôt.');
 return gap>.05?'Plus chère que la première : '+cost+'. Attends d’avoir ce revenu.':'À peu près au même prix : '+cost+'.';
}
function richBox(l,a,i){
 if(!a.rich.swaps.length)return '<p class="g-legend">'+nb('Rien de mieux à ce stade, dans les mêmes rôles : ses régiments sont déjà les bons.')+'</p>';
 const caps=FREE_UPKEEP(l),forge=l.race==='chorfs',to=upkeepOf(l,a.rich.units),from=upkeepOf(l,a.units),capped=a.rich.swaps.some(s=>isCapped(l,s.to));
 return '<details class="g-rich" data-fold="Plus forte '+(i+2)+'"><summary>'+(caps?'Si tes limites le permettent':'Si ton revenu le permet')+'</summary><p>'+nb((caps||forge||capped?'Remplace dans cet ordre, autant que tes limites d’unités le permettent. ':'Remplace dans cet ordre, du régiment le plus faible au moins urgent. ')+(caps?'':'Entretien : '+goldRound(from)+' → '+goldRound(to)+' or par tour.'))+'</p><ol class="g-upgrades">'+a.rich.swaps.map(s=>{const x=getUnit(l,s.from),y=getUnit(l,s.to);return '<li><span>'+s.n+'× '+esc(x.name)+'</span> <b><span aria-label="devient">→</span> '+esc(y.name)+'</b> '+gTier(gradeFor(l,y))+(hasPlaces(l)?' <small>'+needLabel(l,y)+'</small>':'')+(isCapped(l,y.id)?' <small>· limité</small>':'')+'</li>'}).join('')+'</ol><h4>L’armée complète</h4>'+armyList(l,a.rich.units,a.rich.swaps.map(s=>s.to))+'</details>';
}
function nextArmiesBox(l){
 const armies=nextArmies(l),plan=nextPlan(l),me=upper(leader(l)),first=upkeepOf(l,rec().units);
 const without=x=>x.dlc?'<small class="g-next-dlc">Sans le DLC '+esc(x.dlc.split(' · ').pop())+' : '+esc(x.other||'garde un régiment de plus')+'</small>':'';
 return '<details class="g-fold g-next" data-fold="Tes armées suivantes"><summary>Tes armées suivantes</summary><p>'+nb(me+(me.startsWith('Les ')?' restent':' reste')+' dans la première. Voici les autres en entier. En doré : ce qui n’est pas dans la première.')+'</p>'+
 armies.map((a,i)=>'<section><h3>'+(i+2)+'e armée · '+esc(a.job)+'</h3><dl><dt>Chef</dt><dd>'+esc(a.chief)+without(a)+'</dd>'+
  a.chars.map(c=>'<dt>'+(getUnit(l,c.id).role==='caster'?'Sorcier':'Héros')+'</dt><dd>'+esc(c.name)+' <small>'+esc(c.role)+'</small>'+without(c)+'</dd>').join('')+
  (a.note?'<dt>À savoir</dt><dd>'+nb(a.note)+'</dd>':'')+'<dt>Quand</dt><dd>'+nb(a.when)+'</dd><dt>Pourquoi</dt><dd>'+nb(a.why)+'</dd><dt>Son prix</dt><dd>'+nb(armyPrice(l,upkeepOf(l,a.units),first,!i))+'</dd></dl><h4>Ses '+sum(a.units)+' unités, avec son chef en plus</h4>'+armyList(l,a.units,a.fresh)+richBox(l,a,i)+'</section>').join('')+
 (armies.length<2?'<p>La 3e armée attend le milieu de campagne.</p>':'')+
 (plan.stays?'<p class="g-legend"><strong>Reste vrai ici :</strong> '+nb(plan.stays)+'.</p>':'')+(plan.lost?'<p class="g-legend"><strong>Seulement dans la première armée :</strong> '+nb(plan.lost)+'.</p>':'')+
 '<p class="g-legend">'+nb([plan.tip,NO_ARMY_TAX(l)?'Dans ta faction, lever une armée de plus n’alourdit pas l’entretien des autres.':'Chaque armée de plus augmente l’entretien de toutes les autres : +1 % en facile et normale, +2 % en difficile, +4 % au-dessus.',first===null?'':'Les prix viennent des fichiers du jeu, sans tes bonus ni ceux de la difficulté, et sans les personnages.'].filter(Boolean).join(' '))+'</p></details>';
}
function drawArmy2(l){
 const r=rec(),phase=stageOf(state.turn),enemy=OPPONENTS[state.enemy];
 const base=state.enemy==='balanced'?null:planFor(l,state.turn,'balanced').units,diff=base?diffBuild(base,r.units):[];
 const before=phase&&!base?diffBuild(planFor(l,PHASES_UI[phase-1][0],'balanced').units,r.units):[];
 const rows=Object.entries(r.units).sort(([a],[b])=>EMBLEMS.indexOf(getUnit(l,a).role)-EMBLEMS.indexOf(getUnit(l,b).role)||r.units[b]-r.units[a]);
 const [ask,answer]=armyInsight(tacticProfile(l,r.units)),packs=racePacks(l);
 return '<div class="g-controls">'+gPhase()+gEnemy()+'</div>'+
 '<section class="box">'+gTitle('Ton armée',(sum(r.units)+1)+' / 20 avec '+leader(l))+
 '<p class="g-lead">'+nb(armyTip(l,phase,r.units))+'</p>'+(hasPlaces(l)?'<p class="g-legend">Tout se recrute '+(l.race==='beastmen'||l.id==='nakai'?'avec une horde':l.race==='ogres'?'avec un camp ou une ville':'dans une ville')+' de niveau '+ROMAN[r.tier]+' au plus'+(l.race==='daemons'?', une fois la gloire atteinte':l.id==='tamurkhan'&&Object.keys(r.units).some(id=>SPECIAL_ACCESS.nurgle[id])?', sauf les unités de tes chefs':'')+'.</p>':'')+roleBar(l,r.units)+
 (base?enemyBox(l,enemy,r):'')+
 (before.length?'<div class="g-note"><strong>Ce qui change depuis la phase précédente</strong>'+gChanges(l,before)+'</div>':'')+
 (r.unfilled.length?'<p class="warning">Avec ces réglages, le guide ne peut pas remplir les 20 emplacements à ce stade.</p>':'')+
 dlcBox(l)+'<div class="g-list">'+rows.map(([id,n])=>unitRow(l,getUnit(l,id),n,diff.find(x=>x.id===id)?.n,dlcFallback(l,r,getUnit(l,id)))).join('')+'</div>'+charNote(l,phase,r.units)+'</section>'+nextArmiesBox(l)+
 gloryPaths(l,phase)+gLimit(l)+gThink(ask,answer)+
 '<section class="box">'+gTitle('Tier list des unités')+'<div id="tier-list">'+tierListBody(l)+'</div></section>'+
 '<details class="g-fold" data-fold="dlc"><summary>Mes DLC</summary><p>Décoche ceux que tu n’as pas : les armées, les bâtiments et la tier list s’adaptent, pour tous tes seigneurs.</p>'+packs.map(k=>'<label class="toggle"><input type="checkbox" data-control="ffPack" value="'+k+'" '+(missingPacks.has(k)?'':'checked')+'> '+esc(PACKS[k])+'</label>').join('')+'<label class="toggle"><input type="checkbox" data-control="noDlc" '+(state.noDlc?'checked':'')+'> Écarter toutes les unités DLC'+(LORD_PACK[l.id]?', sauf celles du DLC de ton seigneur':'')+'</label></details>'+videoAdvice(l,'army');
}
const hasPlaces=l=>!!RECRUIT[l.race];
// Dans une phrase : le nom sans son surnom après la virgule, avec l’article que demande un titre.
const LEADER_ARTICLE=[[/^(Les?) /,''],[/^Empereur /,'l’'],[/^(Fée|Haute Reine|Tsarine) /,'la '],[/^Sœurs /,'les '],[/^(Prince|Seigneur|Roy|Comte|Maître) /,'le ']];
const leader=l=>{const n=l.name.replace(/(, | – | \().*/,''),a=LEADER_ARTICLE.find(([r])=>r.test(n));return !a?n:a[1]?a[1]+n:n[0].toLowerCase()+n.slice(1)};
const toLeader=l=>{const n=leader(l);return n.startsWith('les ')?'aux '+n.slice(4):n.startsWith('le ')?'au '+n.slice(3):'à '+n};
const upper=s=>s[0].toUpperCase()+s.slice(1);
/* Comparer deux unités : les chiffres du jeu côte à côte, puis quand prendre l’une ou l’autre. */
const COMPARE_ROWS=[['Armure',0],['Attaque',1],['Défense',2],['Dégâts',3],['dont perforants',4],['Contre les grandes cibles',5],['Contre l’infanterie',6],['Charge',7],['Vitesse',8],['Portée',9],['Tir',10],['dont perforants',11]];
const COMPARE_REASONS=[[4,8,'l’ennemi est bien blindé'],[5,8,'l’ennemi a de la cavalerie ou des monstres'],[6,8,'l’ennemi aligne surtout de l’infanterie'],[0,20,'ton unité va encaisser beaucoup de coups'],[2,8,'tu dois tenir une ligne'],[9,20,'tu veux frapper de plus loin'],[7,12,'tu charges sur le côté'],[8,10,'tu veux contourner vite'],[1,8,'tu veux toucher plus souvent']];
const compareReasons=(a,b)=>COMPARE_REASONS.filter(([i,gap])=>(a[i]||0)-(b[i]||0)>=gap).slice(0,2).map(x=>x[2]);
const comparable=l=>available(l,5,blocked(),state.noDlc).filter(u=>!['hero','caster'].includes(u.role)&&unitStats(l,u));
function comparePicker(l,u){
 const all=comparable(l).filter(x=>x.id!==u.id).sort((a,b)=>a.name.localeCompare(b.name,'fr')),near=all.filter(x=>tierRoleOf(x)===tierRoleOf(u)),far=all.filter(x=>!near.includes(x));
 if(!comparable(l).some(x=>x.id===u.id)||!all.length)return '';
 const group=(label,list)=>list.length?'<optgroup label="'+label+'">'+list.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</optgroup>':'';
 return '<div class="field"><label for="unit-compare">Comparer avec</label><select id="unit-compare" data-first-unit="'+u.id+'"><option value="">Choisis une unité</option>'+group('Même rôle',near)+group('Autres rôles',far)+'</select></div><div id="unit-comparison" aria-live="polite"></div>';
}
function compareUnits(l,a,b){
 const x=unitStats(l,a),y=unitStats(l,b),cell=(v,w)=>'<td'+(v>w?' class="g-best"':'')+'>'+(v||'–')+(v>w?' <span aria-label="meilleur">▲</span>':'')+'</td>';
 const take=(u,why)=>why.length?'<p><strong>Prends '+esc(u.name)+' si</strong> '+why.join(', ou si ')+'.</p>':'';
 const text=take(a,compareReasons(x,y))+take(b,compareReasons(y,x));
 return '<table class="g-compare"><thead><tr><th scope="col">Chiffres</th><th scope="col">'+esc(a.name)+'</th><th scope="col">'+esc(b.name)+'</th></tr></thead><tbody><tr><th scope="row">Note</th><td>'+gradeFor(l,a)+'</td><td>'+gradeFor(l,b)+'</td></tr><tr><th scope="row">À partir de</th><td>'+needLabel(l,a)+'</td><td>'+needLabel(l,b)+'</td></tr>'+
 COMPARE_ROWS.filter(([,i])=>x[i]||y[i]).map(([label,i])=>'<tr><th scope="row">'+label+'</th>'+cell(x[i]||0,y[i]||0)+cell(y[i]||0,x[i]||0)+'</tr>').join('')+'</tbody></table>'+
 (text||'<p>Leurs chiffres sont proches : choisis selon la note et le niveau demandé.</p>')+'<p class="note">Chiffres par combattant. Les points de vie et le nombre de soldats n’y sont pas : ne compare pas un monstre seul à un régiment.</p>';
}
function showComparison(el){
 const l=lord(),a=getUnit(l,el.dataset.firstUnit),b=getUnit(l,el.value),box=document.querySelector('#unit-comparison');
 if(box)box.innerHTML=a&&b?frenchView(compareUnits(l,a,b)):'';
}
function showUnitInfo(b){
 const l=lord(),u=getUnit(l,b.dataset.unitInfo),line=b.closest('.g-tierline');if(!u||!line)return;
 const open=b.getAttribute('aria-expanded')==='true';
 document.querySelectorAll('[data-unit-info]').forEach(x=>x.setAttribute('aria-expanded',String(x===b&&!open)));
 document.querySelector('#unit-info')?.remove();
 if(open)return;
 // The card opens right under the line of the unit that was touched, not at the bottom of a long list.
 line.insertAdjacentHTML('afterend',frenchView('<div id="unit-info" class="g-note" aria-live="polite"><strong>'+gTier(gradeFor(l,u))+' '+esc(u.name)+'</strong><p>'+esc(u.why)+'</p>'+favourNote(l,u)+unitStatChips(l,u)+'<p class="note">'+esc(ROLE_SHORT[u.role])+' · '+needLabel(l,u)+packLabel(l,u)+'</p><p class="note">'+recruitmentHint(l,u.id)+'</p>'+(u.en?'<p class="note" data-original>'+esc(u.en)+'</p>':'')+comparePicker(l,u)+'</div>'));
}

/* Compétences */
const mountLine=m=>m?.length?'<div class="g-mounts"><strong>Montures</strong>'+m.map(x=>'<span>'+(x[0]>1?'<em>rang '+x[0]+'</em> ':'')+esc(x[1])+'</span>').join('')+'</div>':'';
function memberPicker(l,id,rows){return '<div class="g-controls">'+field(id,'Personnage',select(id,rows,state.skillChar))+memberStar()+'</div>'}
/* One numbered route through the real tree: each step stays in one line, so the player knows where to click. */
const LINES={
 c:['Ligne de campagne','Campagne','Aller plus loin, recruter et payer moins.'],
 a:['Ligne de tes troupes','Troupes','Toute ton armée en profite.'],
 s:['Ligne de combat','Combat','Pour tenir et frapper au contact.'],
 m:['Ligne de magie','Magie','Ses sorts, et de quoi les lancer plus souvent.'],
 r:['Ligne de tir','Tir','Ses tirs : plus de portée, de munitions ou de dégâts.'],
 u:['Ligne personnelle','Personnel','Des bonus que les autres personnages n’ont pas.'],
 t:['Montures et bonus à part','Bonus','À prendre dès que son rang le permet.'],
 h:['Actions de héros','Actions','Utile surtout s’il agit sur la carte.']};
const rankSpan=(a,z)=>a===z?String(a):a+'–'+z;
function lineCells(pattern,had,now){
 let col=0;
 const total=pattern.split('.').reduce((n,x)=>n+Number(x),0),taken=[...now.keys()].map(x=>x+1).sort((a,b)=>a-b);
 const cell=(c,first)=>{const gap=first&&c?' gap':'';return now.has(c)?'<i class="on'+gap+'">'+now.get(c)+'</i>':'<i class="'+(had.has(c)?'had':'')+gap+'"></i>'};
 return '<div class="g-cells" role="img" aria-label="Case'+(taken.length>1?'s ':' ')+taken.join(', ')+' sur '+total+'">'+pattern.split('.').map(n=>Array.from({length:Number(n)},(_,i)=>cell(col++,!i)).join('')).join('')+'</div>';
}
function routeItem([id,points,col=0,good=0,after=0,rank=0,excludes=''],number,kind){
 const [en,fr,effect]=ROUTE_SKILLS[id],tags=[];
 if(rank)tags.push('Dès le rang '+rank);
 if(after)tags.push('Après '+after+' point'+(after>1?'s':'')+' dans cette ligne');
 else if(good===2)tags.push('Point libre, en attendant le rang suivant');
 else if(!good&&kind!=='t'&&kind!=='h')tags.push(col?'Pour ouvrir la suite':'Ouvre la ligne');
 return '<li class="'+(good===1?'main':'')+'"><i>'+number+'</i><div><p class="g-rname"><span><strong>'+esc(fr||en)+'</strong>'+(fr?' <small data-original>'+esc(en)+'</small>':'')+'</span>'+(points>1?'<b>'+points+' points</b>':'')+'</p>'+(effect?'<p>'+nb(effect)+'</p>':'')+
 (tags.length?'<p class="g-rtags">'+tags.map(t=>'<span>'+t+'</span>').join('')+'</p>':'')+(excludes?'<p class="g-lock">Un seul choix : exclut '+esc(excludes)+'.</p>':'')+'</div></li>';
}
function routeView([rows,steps],l,dwarf){
 let number=0;const had=rows.map(()=>new Set()),seen=new Set(),told=new Set();
 const cards=steps.map(([row,from,to,items])=>{
  const [kind,first,,pattern]=rows[row],now=new Map(),start=number+1,back=seen.has(row);seen.add(row);
  const why=items.some(x=>ROUTE_SKILLS[x[0]][0]==='Lightning Strike'&&x[1]>2)?'Objectif : ouvrir la bataille éclair.':told.has(kind)?'':kind==='m'&&dwarf?'Ses runes, et de quoi les lancer plus souvent.':LINES[kind][2];told.add(kind);
  const list=items.map(x=>{number++;now.set(x[2]||0,number);return routeItem(x,number,kind)}).join('');
  const label=kind==='m'&&dwarf?'Ligne des runes':LINES[kind][0];
  const html='<article class="g-line l-'+kind+'"><header><span>Rang'+(from===to?' ':'s ')+'<b>'+rankSpan(from,to)+'</b></span><h3>'+label+'</h3><p>'+(kind==='t'?'Cherche l’icône par son nom.':(back?'La même ligne, ':'')+'celle qui commence par <b>'+esc(first)+'</b>.')+'</p>'+lineCells(pattern,had[row],now)+'</header><div>'+(why?'<p class="g-legend">'+why+'</p>':'')+'<ol class="g-route" start="'+start+'">'+list+'</ol></div></article>';
  for(const c of now.keys())had[row].add(c);
  return [from,html];
 });
 const near=cards.filter(c=>c[0]<=20).map(c=>c[1]),far=cards.filter(c=>c[0]>20).map(c=>c[1]);
 return inFrench('<ol class="g-routesum">'+steps.filter(s=>s[1]<=20).map(s=>'<li class="l-'+rows[s[0]][0]+'"><b>'+rankSpan(s[1],s[2])+'</b> '+(rows[s[0]][0]==='m'&&dwarf?'Runes':LINES[rows[s[0]][0]][1])+'</li>').join('')+'</ol><div class="g-lines">'+near.join('')+'</div>'+
 (far.length?'<details class="g-fold" data-fold="Rangs suivants"><summary>Rangs '+cards.find(c=>c[0]>20)[0]+' à '+steps[steps.length-1][2]+'</summary><div class="g-lines">'+far.join('')+'</div></details>':''));
}
function drawSkills2(l){
 const chars=charactersFor(l),c=chars[Number(state.skillChar)]||null,tree=treeOf(l,c);
 const picker=memberPicker(l,'skillChar',[['lord',l.name],...chars.flatMap((h,i)=>h.name==='Aucun sorcier'?[]:[[String(i),h.name]])]);
 const magic=magicChoices(l).some(m=>m.id===state.skillChar),dwarf=l.race==='dwarfs';
 const toMagic=magic?'<button type="button" class="secondary" data-tab="magic">Voir ses '+(dwarf?'runes':'sorts')+' →</button>':'';
 const p=tacticProfile(l,rec().units);
 const think=c?gThink('Ce personnage se bat-il dans ton armée, ou agit-il sur la carte ?','Une compétence de bataille sert peu si tu l’utilises surtout sur la carte de campagne. Choisis selon son vrai rôle.'):
 gThink('Et si ton armée change ?','Dans la ligne de tes troupes, prends la compétence qui touche le plus de régiments. Ton armée conseillée compte '+p.front+' unités de ligne et '+p.ranged+' de tir ou d’artillerie. Un bonus qui n’en touche que deux passe après une compétence personnelle ou de déplacement.');
 const routes=c?CHAR_ROUTES[l.race+'|'+c.name]:[['',...LORD_ROUTES[l.id]]];
 const lead=c?'<p class="g-lead">'+nb(characterRating(l,c,rec().units).why)+'</p>':'',mounts=mountLine(c?(c.mounts?.length?c.mounts:HERO_MOUNTS[l.race]?.[c.name]):tree?.[1]);
 if(!routes)return picker+mounts+'<section class="box">'+gTitle(c.name,'Rien à choisir')+lead+'<p>Les données du jeu ne lui donnent aucun arbre de compétences : tu n’as pas de points à placer.</p>'+toMagic+'</section>'+think;
 const lores=c&&routes[0][1].some(r=>r[0]==='m')&&spellOptions(l,c).length>1;
 const help='<p class="g-legend">1 point par rang. Suis les numéros : ils indiquent la compétence et sa case dans la ligne. <b>Encadré doré</b> : l’objectif. Le reste sert à y arriver.</p>'+(lores?'<p class="g-legend">Il existe dans plusieurs domaines de magie : les cases ne bougent pas, seuls les sorts changent.</p>':'');
 const body=routes.length>1?routes.map(([name,...r],i)=>'<details class="g-fold g-variant" data-fold="'+esc(name)+'"'+(i?'':' open')+'><summary>'+esc(name)+'</summary>'+routeView(r,l,dwarf)+'</details>').join(''):routeView(routes[0].slice(1),l,dwarf);
 return picker+mounts+'<section class="box">'+gTitle('Où mettre tes points',c?c.name:'')+lead+help+body+toMagic+'</section>'+(c?'':itemsBox(l))+think+
 '<details class="g-fold"><summary>Source de ce parcours</summary><p>Lignes, cases, rangs, prérequis et effets : arbres du jeu 9.0.6. L’ordre est un conseil du guide, calculé pour l’armée conseillée. S’il te reste des points déjà placés ailleurs, continue à partir de la prochaine case libre.</p>'+(tree?'<a class="highlight" href="'+safeHref(treeUrl(tree))+'" target="_blank" rel="noopener noreferrer">Voir l’arbre complet sur TW Database ↗</a>':'<a class="highlight" href="'+safeHref(CHAR_DATA)+'" target="_blank" rel="noopener noreferrer">Données du jeu ↗</a>')+'</details>'+(c?'':videoAdvice(l,'skills'));
}

/* Tes objets : ceux que les quêtes donnent, puis de quoi remplir les emplacements libres. */
function itemsBox(l){
 const own=LORD_ITEMS[l.id],item=(name,meta,fx)=>'<li><b>'+nb(quoted(name))+'</b> <small>'+nb(meta)+'</small><p>'+nb(fx)+'</p></li>';
 if(!own)return '<section class="box" id="objets">'+gTitle('Ses objets')+'<p>'+nb('Le '+l.name+' n’a pas d’objet de quête : ce sont ses dons démoniaques qui l’équipent.')+'</p><button type="button" class="g-link" data-tab="faction">Voir les dons dans Faction →</button></section>';
 const dwarf=l.race==='dwarfs',style=itemStyle(l),advice=ITEM_ADVICE[style],free=freeSlots(l),set=ITEM_SETS[l.id],who=upper(leader(l)),many=who.startsWith('Les ');
 const arcane=casts(l)&&!ownItem(l,'Objet cabalistique').length;
 return '<section class="box" id="objets">'+gTitle(many?'Leurs objets':'Ses objets','Avis du guide')+
 '<h3>'+(many?'Leurs':'Ses')+' objets de quête</h3><p class="g-legend">'+nb('La quête s’ouvre au rang indiqué. Fais-les dans cet ordre.')+'</p><ul class="g-items g-quest-items">'+own.map(x=>item(x[3],x[1]+' · rang '+x[0]+' · '+questWord(x),x[4])).join('')+'</ul>'+
 (set?'<p class="g-note">'+nb('Ensemble complet'+(set[1].length?', avec '+set[1].map(quoted).join(' et '):'')+' : '+set[0]+'.')+'</p>':'')+
 (dwarf?'<h3>Le reste vient de la Forge</h3><p>'+nb(free.length?'Emplacements libres : '+free.join(', ').toLowerCase()+'.':'Ses quatre emplacements sont pris : forge des runes pour lui, et des objets pour tes héros.')+'</p><button type="button" class="g-link" data-tab="faction">Quoi forger pour '+esc(leader(l))+' →</button>':
 (free.length||arcane?'<h3>Pour les emplacements libres</h3><p class="g-legend">'+nb('Choisis pour son rôle : '+(many?advice.label.replace(/^il /,'ils ').replace('se bat','se battent').replace('tire','tirent'):advice.label)+'. Toutes les factions peuvent trouver ces objets après une bataille. Si tu as un objet propre à ta faction avec les mêmes effets, en plus fort, prends-le.')+'</p><ul class="g-scale">'+free.map(slot=>'<li><b>'+slot+'</b><div><ul class="g-items">'+advice[slot].map(n=>item(n,COMMON_ITEMS[n][1],COMMON_ITEMS[n][2])).join('')+'</ul></div></li>').join('')+
  (arcane?'<li><b>Objet cabalistique</b><div><p>'+nb('Dans cet ordre : Vents de Magie par tour, sorts moins chers, risque de fiasco réduit.')+'</p></div></li>':'')+'</ul>':'<p>'+nb('Tous ses emplacements sont pris par ses quêtes. Donne les objets trouvés à tes héros.')+'</p>'))+
 (dwarf?'':'<details class="g-fold"><summary>Et pour tes héros ?</summary><p>'+nb('Un héros qui se bat : d’abord un talisman de résistance ultime, puis une arme. '+(l.race==='khorne'?'':'Un sorcier : d’abord de quoi survivre, puis un objet cabalistique. ')+'Un héros qui agit surtout sur la carte : garde-lui les objets dont personne ne veut.')+'</p></details>')+
 '<p class="g-legend">'+nb('Rangs et effets : fichiers du jeu 9.0.6. Les noms entre « » sont en anglais, car le guide n’a pas le fichier français des objets : retrouve-les par l’emplacement et les effets. Un pouvoir peut avoir une condition ou un temps de recharge : lis son infobulle.')+'</p></section>';
}

/* Sorts */
/* Each spell has its own grade: a lore can hold several S, for infantry as well as for large targets. */
const spellScore=(s,mix)=>{const v={S:4,A:3,B:2,C:1,'-':0},large=mix.large/100;return v[s[0]]*(1-large)+v[s[1]]*large};
function spellBest(names,enemy){
 return names.filter(n=>/zone|cible|projectile/.test(SPELLBOOK[n][3])).filter(n=>spellScore(SPELLBOOK[n],enemy.mix)>=1.9).sort((a,b)=>spellScore(SPELLBOOK[b],enemy.mix)-spellScore(SPELLBOOK[a],enemy.mix)||SPELLBOOK[a][4]-SPELLBOOK[b][4]).slice(0,2);
}
const spellUse=(label,letter)=>'SAB'.includes(letter)?'<span class="g-use '+letter+'">'+label+' <b>'+letter+'</b></span>':'';
function spellCards(names,best=[]){
 return '<div class="g-list">'+names.map(n=>{
  const s=SPELLBOOK[n];
  return '<div class="g-row g-flat g-spell'+(best.includes(n)?' on':'')+'">'+gTier(spellTop(s))+'<span class="g-main"><strong>'+esc(n)+'</strong>'+(FR_NAMES[n]?'<small data-original>'+esc(n)+'</small>':'')+'<p>'+esc(s[5])+'</p><span class="g-uses">'+spellUse('Infanterie',s[0])+spellUse('Grandes cibles',s[1])+(best.includes(n)?'<span class="g-use target">Contre ton adversaire</span>':'')+'</span></span><span class="g-kind">'+SPELL_KINDS[s[3]]+(s[4]?'<b>'+s[4]+' Vents</b>':'')+'</span></div>';
 }).join('')+'</div>';
}
const RUNES=[
 ['Rune of Wrath & Ruin','S','Dégâts sur un groupe ennemi serré. À lancer quand ta ligne le retient.','Zone'],
 ['Rune of Slowness','S','Vitesse −45 % et charge −40 %. Casse une charge et laisse tirer tes arquebusiers plus longtemps.','Affaiblit'],
 ['Rune of Negation','A','Toutes les résistances +40 % sur une unité que tout le monde attaque.','Renfort'],
 ['Rune of Oath & Steel','A','Armure +30 pour les alliés proches. À lancer juste avant le choc.','Renfort'],
 ['Rune of Breaking','B','Dégâts +25 % sur une unité. Pour les Marteliers ou les Tueurs au bon moment.','Renfort'],
 ['Rune of Speed','B','Vitesse +45 % et attaque en hausse. Pour rattraper un ennemi ou quitter une zone de tir.','Renfort']];
const runeCards=()=>'<div class="g-list">'+RUNES.map(([name,letter,why,kind])=>'<div class="g-row g-flat g-spell">'+gTier(letter)+'<span class="g-main"><strong>'+esc(name)+'</strong>'+(FR_NAMES[name]?'<small data-original>'+esc(name)+'</small>':'')+'<p>'+esc(why)+'</p></span><span class="g-kind">'+kind+'</span></div>').join('')+'</div>';
function drawMagic2(l){
 const choices=magicChoices(l),sel=choices.find(x=>x.id===state.skillChar)||choices[0];
 if(!sel)return '<p class="box">Pas de magie pour cette faction.</p>';
 const c=sel.c,mixed=!c?MIXED_SPELLS[l.id]:null,runes=(!c&&l.id==='thorek')||['Maître des Runes','Seigneur des Runes'].includes(c?.name),lores=spellOptions(l,c);
 const chosen=lores.includes(state.spellLore)?state.spellLore:lores[0],lore=SPELL_LORES[chosen],enemy=OPPONENTS[state.enemy];
 const names=runes?null:(mixed||lore)?.spells.map(s=>s[0]),url=runes?SPELL_RUNE_URL:mixed?mixed.url:lore?.url;
 const picker='<div class="g-controls">'+field('magicUser','Lanceur',select('magicUser',choices.map(x=>[x.id,x.name]),sel.id))+(!mixed&&!runes&&lores.length>1?field('spellLore','Domaine',select('spellLore',lores.map(k=>[k,SPELL_LORES[k].label]),chosen)):'')+(runes?'':gEnemy())+memberStar()+'</div>';
 const best=!runes&&enemy.mix?spellBest(names,enemy):[],heals=names?.some(n=>SPELLBOOK[n][3]==='soin');
 const when=runes?'Lance-la quand l’ennemi est regroupé et déjà retenu par ta ligne. Les runes ne consomment pas les Vents de Magie, mais elles ont un délai.':
 'Attends que la cible ne bouge plus : un sort de zone rate une troupe qui marche. Vise le milieu du paquet, pas le bord, et regarde où sont tes alliés.'+(heals?' Pour un soin, attends que l’unité soit bien entamée : sur une unité presque intacte, une partie est perdue.':'');
 return picker+'<section class="box">'+gTitle(runes?'Runes à prendre':'Sorts à prendre',runes?'':mixed?'Arbre personnel':'Domaine · '+lore.label)+
 '<p class="g-legend">'+(runes?'Les meilleures en premier.':'<b>S</b> à prendre en premier · <b>A</b> très bon · <b>B</b> correct · <b>C</b> situationnel. Plusieurs sorts peuvent être S : un contre l’infanterie, un contre les grandes cibles, un soin.')+'</p>'+
 (!runes&&enemy.mix?'<div class="g-note"><strong>Adversaire · '+esc(enemy.name)+'</strong><p>'+enemy.mix.large+' % de grandes cibles dans leurs unités. '+(best.length?'Garde tes Vents pour <b>'+esc(best[0])+'</b>'+(best[1]?', puis <b>'+esc(best[1])+'</b>':'')+'.':'Ici, aucun sort de dégâts ne les gêne vraiment : garde tes Vents pour <b>'+esc(names.find(n=>!/zone|cible|projectile/.test(SPELLBOOK[n][3]))||names[0])+'</b>.')+'</p></div>':'')+
 (runes?runeCards():spellCards(names,best))+(mixed?.why?'<p class="note">'+esc(mixed.why)+'</p>':'')+
 '<button type="button" class="secondary" data-char="'+sel.id+'">Voir ses compétences →</button></section>'+gThink('Quand lancer ton premier sort ?',when)+
 '<details class="g-fold"><summary>D’où viennent ces notes ?</summary><p>Liste des sorts, coûts et effets : tables du jeu 9.0.6. Les notes sont celles du guide : elles comparent les dégâts, la zone, le coût et ce que le jeu indique comme cible. Un sort de zone fixe vaut S si l’ennemi est bloqué dedans, beaucoup moins sinon.</p><a class="highlight" href="'+safeHref(url)+'" target="_blank" rel="noopener noreferrer">Fiche complète ↗</a></details>';
}

/* Personnages */
const heroPlace=(l,c)=>{const p=chief(c)?null:heroPaths(l,c.name);return p?.length?'<small class="g-where">'+esc(p.map(placeText).join(' ou '))+'</small>':heroAccess(l,c)?'<small class="g-where">'+nb(heroAccess(l,c)[1])+'</small>':''};
function charRows(l,rows){
 return '<div class="g-list">'+rows.map(({c,index,grade,why})=>'<button type="button" class="g-row g-flat" data-char="'+index+'">'+art(chief(c)?'command':spellOptions(l,c).length?'caster':'hero')+'<span class="g-main"><strong>'+esc(c.name)+'</strong>'+(c.en&&c.en!==c.name?'<small data-original>'+esc(c.en)+'</small>':'')+'<small>'+esc(c.role.replace(/^Seigneur secondaire(?: — )?/,'Seigneur · ').replace(/ · $/,'').trim())+(charDlc(l,c)?' · DLC '+esc(charDlc(l,c)):'')+'</small>'+heroPlace(l,c)+'<p>'+nb(plain(why.replace(' À recruter pour commander une autre armée, pas comme héros de celle-ci.','')))+'</p></span>'+gTier(grade)+'</button>').join('')+'</div>';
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
 gThink('Que manque-t-il à ton armée : un combattant, un soutien ou un lanceur ?','Prends un héros qui comble un manque plutôt qu’un deuxième du même rôle. '+ROLE_LESSONS.caster.replace('Quel effet manque à tes autres lanceurs, qui partagent les mêmes Vents ?','Deux lanceurs partagent les mêmes Vents de Magie : en ajouter un ne double pas tes sorts.'));
}

/* Bâtiments */
/* Every unit of the three advised armies, under the building that gives it and the level that building needs. */
function buildingPlan(l){
 const levels=[1,2,3,4,5].map(()=>new Map()),other=new Map(),seen=new Set();
 l.builds.forEach((_,phase)=>{
  for(const id of Object.keys(planFor(l,PHASES_UI[phase][0],'balanced').units)){
   if(seen.has(id))continue;seen.add(id);
   const u=getUnit(l,id),band=warbandAccess(l,id)?.find(x=>x.level),path=band?[band.level,band.kind,band.name]:recruitPaths(l,id)?.find(p=>p[0]===u.tier&&p[1]!=='s');
   const [map,key]=path?[levels[path[0]-1],JSON.stringify(path)]:[other,recruitmentHint(l,id)];
   if(!map.has(key))map.set(key,[]);map.get(key).push(u);
  }
 });
 // Warriors of Chaos: a promoted unit first needs the building of the unit it starts from.
 if(l.race==='warriors')for(const id of [...seen]){
  const base=warbandRoot(l,id),x=warbandAccess(l,base)?.[0];if(seen.has(base)||!x)continue;seen.add(base);
  const [map,key]=x.level?[levels[x.level-1],JSON.stringify([x.level,x.kind,x.name])]:[other,recruitmentHint(l,base)];
  if(!map.has(key))map.set(key,[]);map.get(key).push({...getUnit(l,base),base:true});
 }
 return {levels,other};
}
const groundOf=l=>l.race==='warriors'?['Tes forteresses sombres, niveau par niveau','forteresse sombre']:l.race==='beastmen'||l.id==='nakai'?['Ta horde, niveau par niveau','horde']:l.race==='ogres'?['Tes camps et tes villes, niveau par niveau','ville ou ton camp']:l.id==='aislinn'?['Tes villes et ton vaisseau-dragon, niveau par niveau','ville ou ton vaisseau']:l.id==='changeling'?['Tes cultes, niveau par niveau','ville infiltrée']:l.race==='chorfs'?['Tes tours, niveau par niveau','tour']:['Ta capitale, niveau par niveau','ville'];
function drawProvince2(l){
 const special=specialProvince(l),{levels,other}=buildingPlan(l),[title,ground]=groundOf(l),known=levels.some(m=>m.size);
 const units=us=>us.map(u=>esc(u.name)+(u.base?' (à promouvoir)':['hero','caster'].includes(u.role)?' (héros)':'')).join(', ');
 const minor=special?[]:MINOR_CITIES;
 const caveat=PROVINCE_CAVEATS[l.race];
 return (known?'<section class="box">'+gTitle(title,'Pour tes trois armées conseillées')+'<p class="g-legend">Construis ces bâtiments dès que ta '+ground+' atteint le niveau. Entre deux, monte la croissance, puis les revenus.'+(l.race==='nurgle'?' Tu ne construis que l’étape 1 : les suivantes viennent seules.':l.id==='glottkin'?' Au Jardin de la Corruption, c’est le niveau du jardin qui compte. Tu ne construis que l’étape 1 : les suivantes viennent seules.':'')+'</p><div class="g-steps">'+levels.map((m,i)=>'<article><header><strong>Niv. '+ROMAN[i+1]+'</strong></header><div>'+
  (m.size?'<div class="g-unlocks">'+[...m].map(([key,us])=>{const p=JSON.parse(key);return '<div><strong>'+esc(p[2]||(p[1]==='f'?'La forteresse elle-même':'Bâtiment principal'))+'</strong>'+(p[1]&&!['h','k','f'].includes(p[1])?'<em>'+PLACE_KIND[p[1]]+'</em>':'')+'<p>→ '+units(us)+'</p></div>'}).join('')+'</div>':'<p>Rien d’obligatoire pour ces armées : croissance ou revenus.</p>')+'</div></article>').join('')+'</div></section>':'')+
 (other.size?'<section class="box">'+gTitle(l.race==='warriors'?'Par promotion ou par Don du Chaos':known?'Sans bâtiment':'D’où viennent tes unités')+'<div class="g-three g-origin">'+[...other].map(([hint,us])=>'<div><h3>'+units(us)+'</h3><p>'+hint+'</p></div>').join('')+'</div></section>':'')+
 (special?'<section class="box">'+gTitle(special.title,'Dans cet ordre')+'<p class="g-lead">'+nb(special.intro)+'</p><div class="g-steps">'+special.steps.map(([t,w],i)=>'<article><header><strong>'+PHASES_UI[i][1]+'</strong></header><div><h3>'+esc(t)+'</h3><p>'+nb(w)+'</p></div></article>').join('')+'</div></section>':'')+
 (minor.length?'<section class="box">'+gTitle('Tes villes secondaires')+(caveat?'<p class="g-lead">'+nb(caveat)+'</p>':'')+'<div class="g-three">'+minor.map(([t,w])=>'<div><h3>'+esc(t)+'</h3><p>'+nb(w)+'</p></div>').join('')+'</div></section>':'')+
 (['warriors','tomb'].includes(l.race)||l.id==='changeling'?'':gThink('Faut-il une deuxième caserne ?','Seulement si tes renforts perdent trop de tours en route. Sinon, elle bloque un emplacement et de l’argent qui rapporteraient plus ailleurs.'))+
 '<details class="g-fold"><summary>Source de cette page</summary><p>'+(known?'Bâtiments, niveaux et unités : tables du jeu 9.0.6, pour la faction de ce seigneur. Le niveau est celui que la ville, la horde ou le camp doit atteindre pour construire.':'Règles : aide intégrée du jeu.')+' L’ordre des priorités est un conseil du guide.</p></details>'+videoAdvice(l,'province');
}

/* Technologies: a single numbered queue, economy and army marked, with the steps in between. */
const TECH_KIND={e:'Économie',a:'Armée'};
function techCard(id,kind,number,units,own){
 const [en,fr,,cost,lock,effects]=TECH_ROWS[id].split('~'),building=TECH_BUILDINGS[id];
 return '<li class="g-tech k-'+kind+'"><i>'+number+'</i><div class="g-main"><div class="g-techhead"><strong>'+esc(fr)+'</strong><em>'+TECH_KIND[kind]+'</em></div><small data-original>'+esc(en)+'</small><p>'+nb(effects)+'</p>'+
 (units.length?'<p class="g-for">Pour '+units.map(esc).join(', ')+'</p>':'')+(own?'<p class="g-for">Réservée '+own+'</p>':'')+(cost?'<em class="pay">'+esc(cost)+'</em>':'')+(building?'<p class="g-lock">Demande le bâtiment « '+esc(building)+' »</p>':lock?'<p class="g-lock">'+esc(lock)+'</p>':'')+'</div></li>';
}
const techPass=(row,number)=>'<li class="g-pass"><i>'+number+'</i><p><strong>'+esc(row[1]||row[0])+'</strong>'+(row[1]?' <small data-original>'+esc(row[0])+'</small>':'')+(row[2]?'<span>'+nb(row[2])+'</span>':'')+'</p></li>';
const NO_TECH={
 daemons:['Pas d’arbre de technologies','Le Prince Démon progresse avec la gloire démoniaque. Chaque palier joue le rôle d’une technologie : il débloque des unités, des pouvoirs et des morceaux d’armure.'],
 undead:['La Pyramide Noire remplace les technologies','Pas de recherche : tu renforces des sceaux, un par un, à partir de celui qui est déjà actif. Commence par l’entretien de Nagash et une nécropole de plus, puis tes squelettes, puis tes gardes.']
};
/* Nagash: same numbered queue, made of seals. Order is advice; names, effects, links and gates come from the game tables. */
function sealList(rows,start){
 let number=start;
 return inFrench('<ol class="g-techs" start="'+(start+1)+'">'+rows.map(x=>{
  const first=number+1,many=x.count||1;number+=many;
  const lock=x.gate?'<span>Il faut déjà '+x.gate+' sceaux renforcés.</span>':'';
  if(x.kind==='p')return '<li class="g-pass"><i>'+first+'</i><p><strong>'+esc(x.fr)+(many>1?' × '+many:'')+'</strong> <small data-original>'+esc(x.en)+'</small>'+lock+'<span>'+(many>1||x.gate?'Vers « '+esc(x.group)+' » · ':'')+nb(x.effect)+'</span></p></li>';
  return '<li class="g-tech k-'+x.kind+'"><i>'+first+'</i><div class="g-main"><div class="g-techhead"><strong>'+esc(x.fr)+'</strong><em>'+esc(x.group)+'</em></div><small data-original>'+esc(x.en)+'</small><p>'+nb(x.effect)+'</p></div></li>';
 }).join('')+'</ol>');
}
function drawSeals(none){
 const size=SEALS.steps.map(s=>s.reduce((n,x)=>n+(x.count||1),0)),[lowest,...rest]=SEALS.necropolis,last=rest.pop();
 return '<section class="box g-verdict">'+gTitle(none[0])+'<p class="g-lead">'+nb(none[1])+'</p><ol class="g-routesum"><li class="k-e"><b>1</b> Nagash et squelettes · '+size[0]+'</li><li class="k-a"><b>2</b> Tireurs, gardes, Ushabti · '+size[1]+'</li><li class="k-x"><b>3</b> Vers les Morghast · '+size[2]+'</li></ol>'+
 '<p class="g-note"><strong>Une nécropole seule ne donne aucun sceau.</strong> '+nb('Lance le Rituel de la Non-Mort dans sa province : il te faut plus de la moitié de ses villes.')+'</p></section>'+
 '<section class="box">'+gTitle('D’où viennent tes sceaux')+'<div class="g-three"><div><h3>Nécropoles</h3><p>'+nb('Après le Rituel de la Non-Mort : '+lowest+' sceaux au niveau 1, puis '+rest.join(', ')+' et '+last+' au niveau 5.')+'</p></div>'+
 '<div><h3>Fenêtre Nécromancie</h3><p>'+nb('Augmente tes capacités d’unités. Un sceau à 100 d’énergie dépensée, puis 200 de plus, puis 300…')+'</p></div>'+
 '<div><h3>Livres et Mortarques</h3><p>'+nb(SEALS.book+' sceaux par Livre de Nagash récupéré. '+SEALS.mortarch.join(' ou ')+' par Mortarque soumis, selon lequel.')+'</p></div></div></section>'+
 '<section class="box">'+gTitle('1. Jusqu’au premier portail','Dans l’ordre des numéros')+'<p class="g-legend"><b>Carte</b> : un sceau conseillé. <b>Ligne fine</b> : un passage obligé pour l’atteindre. Chacun coûte un sceau.</p>'+sealList(SEALS.steps[0],0)+'</section>'+
 '<section class="box">'+gTitle('2. L’armée du milieu de partie')+sealList(SEALS.steps[1],size[0])+'</section>'+
 '<details class="g-fold" data-fold="Sceaux tardifs"><summary>3. Plus tard · '+size[2]+' sceaux</summary>'+sealList(SEALS.steps[2],size[0]+size[1])+'</details>'+
 gThink('Faut-il ouvrir « L’Appel de la tombe » de chaque unité ?','Non. Ce sceau permet de la relever sur la carte, mais tes bâtiments peuvent aussi la recruter. Prends-le pour l’unité dont tu perds le plus de monde, ou quand il est sur ton chemin.')+
 '<details class="g-fold"><summary>Lire ces cartes</summary><p>Dans le Menu des sceaux du jeu, survole une catégorie, par exemple « Gardes » : ses sceaux s’allument sur la Pyramide. Tu peux reprendre un sceau et le placer ailleurs, contre de la Magie Noire.</p><p>Effets, liens et portails ('+SEALS.gates.slice(0,-1).join(', ')+' et '+SEALS.gates.at(-1)+' sceaux) : fichiers du jeu 9.0.6, sur '+SEALS.total+' sceaux en tout. L’ordre est un avis du guide, pas encore essayé en partie : il suit le chemin le plus court vers les unités de tes armées conseillées.</p></details>';
}
function drawTech2(l){
 const plan=LORD_TECHS[l.id],none=NO_TECH[l.race];
 if(l.race==='undead')return drawSeals(none);
 if(!plan)return '<section class="box">'+gTitle(none[0])+'<p class="g-lead">'+nb(none[1])+'</p><button type="button" class="secondary" data-tab="faction">Voir les mécaniques de faction →</button></section>'+gThink('Que débloquer en premier ?','Ce qui sert à chaque tour, avant ce qui sert à une seule bataille. Un petit bonus de revenu pris tôt rapporte pendant toute la campagne.');
 const [first,why,...rest]=TECH_PLANS[l.id],steps=rest.slice(0,3),far=rest[3],army=new Map(plan[1]),own=new Set(plan[2]),used=new Set(l.builds.flatMap((_,i)=>Object.keys(planFor(l,PHASES_UI[i][0],'balanced').units))),unitNames=ids=>(ids||[]).filter(id=>used.has(id)).map(id=>getUnit(l,id)?.name).filter(Boolean);
 const eco=first==='e',titles=eco?['L’économie d’abord','Puis ton armée','Plus tard']:['Ton armée d’abord','Puis l’économie','Plus tard'];
 let number=0;
 const lists=steps.map(step=>{const start=number+1;return inFrench('<ol class="g-techs" start="'+start+'">'+step.map(x=>{number++;const id=Number(x.slice(1));return x[0]==='p'?techPass(TECH_PASS[id],number):techCard(id,x[0],number,unitNames(army.get(id)),own.has(id)?toLeader(l):'')}).join('')+'</ol>')});
 const paid=steps.flat().some(x=>x[0]!=='p'&&TECH_ROWS[x.slice(1)].split('~')[3]);
 return '<section class="box g-verdict">'+gTitle(eco?'Commence par l’économie':'Commence par ton armée')+'<p class="g-lead">'+nb(TECH_WHY[why])+'</p><ol class="g-routesum">'+titles.map((t,i)=>'<li class="k-'+(i>1?'x':(i===0)===eco?'e':'a')+'"><b>'+(i+1)+'</b> '+(i>1?'Le reste':(i===0)===eco?'Économie':'Armée')+' · '+steps[i].length+'</li>').join('')+'</ol>'+
 '<p class="g-note"><strong>'+(eco?'Un voisin plus fort t’attaque ?':'Tu manques d’or pour recruter ?')+'</strong> Passe tout de suite à l’étape 2, puis reviens finir l’étape 1.</p></section>'+
 '<section class="box">'+gTitle('1. '+titles[0],'Dans l’ordre des numéros')+'<p class="g-legend"><b>Carte</b> : une technologie conseillée. <b>Ligne fine</b> : un passage obligé pour l’atteindre.</p>'+lists[0]+'</section>'+
 '<section class="box">'+gTitle('2. '+titles[1])+lists[1]+'</section>'+
 '<details class="g-fold" data-fold="Technologies tardives"><summary>3. Plus tard · '+steps[2].length+' recherches</summary>'+lists[2]+(far.length?'<p class="note">Encore plus loin : '+far.map(x=>{const [id,n]=x.slice(1).split('.');return esc(TECH_ROWS[id].split('~')[1])+' ('+n+' recherches)'}).join(', ')+'.</p>':'')+'</details>'+
 gThink('Quand passer de l’économie à l’armée ?','Regarde ce qui te freine. Tu gagnes tes batailles mais tu ne peux pas payer une deuxième armée : reste sur l’économie. Tu as l’or mais tu perds des batailles de peu : prends la technologie de ton unité la plus nombreuse.')+
 '<details class="g-fold"><summary>Lire ces cartes</summary><p>Si tu as déjà recherché une technologie de la liste, passe au numéro suivant. '+(paid?'<b>Encadré doré</b> : elle coûte aussi cette ressource de ta faction. ':'')+'Certaines technologies de fin de liste demandent un bâtiment ou une condition : la carte le dit.</p><p>Effets, coûts et prérequis : fichiers du jeu 9.0.6. L’ordre est un conseil du guide : il suit le chemin le plus court vers chaque technologie.</p></details>';
}

/* Faction */
const ROSE='<svg class="g-rose" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="38"/><path class="thin" d="M0-33 6-6 33 0 6 6 0 33-6 6-33 0-6-6Z" transform="rotate(45)scale(.8)"/><path d="M0-44 8-8 44 0 8 8 0 44-8 8-44 0-8-8Z"/><circle class="core" r="6"/></svg>';
const forgePrice=n=>n>=1000?'1 000':String(n);
/* Forge: item, slot and effect always come from the forge list itself. */
const forgeItem=(name,effect,meta)=>'<li><b>'+nb(name)+'</b> <small>'+nb(meta)+'</small><p>'+nb(effect)+'</p></li>';
const forgeRow=name=>{const [slot,[cost,,effect,n]]=FORGE_ITEMS.get(name);return forgeItem(name,effect,forgePrice(cost)+' Sermandor'+(n?' les '+n:''))};
const forgeRows=names=>'<ul class="g-items">'+names.map(forgeRow).join('')+'</ul>';
const quoted=name=>'« '+name+' »',questWord=x=>x[2]?'bataille de quête':'mission';
/* One role, slot by slot. `l`: the lord himself, whose personal items already fill some slots. */
function forgeKit(kit,l){
 return '<ul class="g-scale">'+BASE_SLOTS.map(slot=>{
  const own=l&&ownItem(l,slot)[0];
  if(!own)return '<li class="good"><b>'+slot+'</b><div>'+forgeRows(kit[slot])+'</div></li>';
  const wait=kit[slot].filter(n=>FORGE_ITEMS.get(n)[1][0]<=30);
  return '<li><b>'+slot+'</b><div><strong>'+nb('Garde la place : '+quoted(own[3])+' arrive au rang '+own[0])+'</strong>'+(wait.length?'<p>En attendant, pas plus de 30 Sermandor :</p>'+forgeRows(wait):'<p>En attendant, mets un objet trouvé après une bataille.</p>')+'</div></li>';
 }).join('')+'<li class="mid"><b>Runes</b><div><strong>3 par personnage</strong>'+forgeRows(kit.runes)+'</div></li></ul>';
}
/* La Forge : ton seigneur, tes héros, ton ennemi, tes régiments, puis l’ordre des dépenses. */
function forgeView(l,open){
 const style=FORGE_STYLE[l.id]||'melee',free=freeSlots(l),step=(title,body,shown)=>'<details class="g-forge-part" data-fold="'+esc('Forge · '+title)+'"'+(shown?' open':'')+'><summary>'+nb(title)+'</summary>'+body+'</details>';
 return '<div class="g-forge-plan"><h4>Quoi forger, et pour qui</h4><p class="g-legend">'+nb('Avis du guide. Dans chaque emplacement, les objets vont du moins cher au plus cher : prends le premier que tu peux payer.'+(l.id==='thorek'?' Thorek paie les runes moitié prix.':''))+'</p>'+
 step('Pour '+leader(l),'<p>'+nb(free.length?'Ses quêtes laissent libre'+(free.length>1?'s':'')+' : '+free.join(', ').toLowerCase()+'. C’est là que ton Sermandor sert le plus.':'Ses quatre objets viennent de ses quêtes. Ne forge pour lui que des runes, et garde le reste pour tes héros.')+'</p>'+forgeKit(FORGE_KITS[style],l),open)+
 step('Pour tes héros',Object.entries(FORGE_KITS).map(([,k])=>'<details class="g-forge-kit" data-fold="'+esc('Forge · '+k.label)+'"><summary>'+nb(k.label)+' <small>'+nb(k.who)+'</small></summary>'+forgeKit(k)+'</details>').join(''))+
 step('Selon ton ennemi','<ul class="g-scale">'+FORGE_FOES.map(([foe,names])=>'<li><b>'+nb(foe)+'</b><div>'+forgeRows(names)+'</div></li>').join('')+'</ul>')+
 step('Pour tes régiments','<ul class="g-scale">'+FORGE_TROOPS.map(([who,names])=>'<li><b>'+nb(who)+'</b><div>'+forgeRows(names)+'</div></li>').join('')+'</ul>')+
 step('Dans quel ordre dépenser','<ol class="g-forge-order">'+['Un objet à 30 dans chaque emplacement vide de '+leader(l)+'.','La technologie en Sermandor qui débloque ta route : elle aide toute la faction.','Les objets à 200 de '+leader(l)+', puis ceux du héros qui le suit.','Les runes : une fabrication à 300 en donne trois, donc de quoi équiper trois personnages ou trois régiments.','Les objets à 1 000, un seul à la fois. Recycle ce qu’ils remplacent.'].map(x=>'<li>'+nb(x)+'</li>').join('')+'</ol>')+'</div>';
}
function forgeList(){
 return '<details class="g-scale-box g-forge" data-fold="Tous les objets de la forge"><summary>Tout ce que tu peux forger · '+FORGE_ITEMS.size+' objets</summary><p class="g-legend">Les noms sont ceux affichés dans la forge. <b>Pouvoir</b> : lis son infobulle en jeu, il peut avoir une condition ou un temps de recharge.</p>'+
 FORGE.map(([title,,rows])=>'<details><summary>'+nb(title)+' <small>'+rows.length+'</small></summary><ul class="g-items">'+rows.map(([cost,name,effect,n])=>forgeItem(name,effect,forgePrice(cost)+' Sermandor'+(n?' les '+n:''))).join('')+'</ul></details>').join('')+'</details>';
}
function boardView(b,open){
 const rows=b.rows.map(([label,note,effect,tone,en])=>'<li class="'+(tone||'')+'"><b>'+esc(label)+'</b><div>'+(note?'<strong>'+nb(note)+'</strong>':'')+'<p>'+nb(effect)+'</p>'+(en?'<small data-original>'+esc(en)+'</small>':'')+'</div></li>').join('');
 return '<details class="g-scale-box" data-fold="'+esc(b.title)+'"'+(open?' open':'')+'><summary>'+nb(b.title)+'</summary>'+(b.note?'<p class="g-legend">'+nb(b.note)+'</p>':'')+(b.compass?'<div class="g-compass">'+ROSE+'<ul>'+rows+'</ul></div>':'<ul class="g-scale">'+rows+'</ul>')+'</details>';
}
function mechCard([title,en,what,todo],board,open,wide){
 return '<article class="g-mech'+(wide?' wide':'')+'"><h3>'+nb(title)+'</h3><small data-original>'+esc(en)+'</small><p>'+nb(what)+'</p><p class="g-do"><b>À faire</b> '+nb(todo)+'</p>'+(!board?'':board.forge?forgeView(lord(),open)+forgeList():boardView(board,open))+'</article>';
}
/* Starting bonuses and drawbacks: sign, label, then who or when (effects.js). */
function fxList(title,rows){
 return '<div class="g-fxbox"><h3>'+nb(title)+'</h3>'+(rows.length?'<ul class="g-fx">'+rows.map(r=>{const bad=r[0]==='-',[label,who]=r.slice(1).split('~');return '<li class="'+(bad?'down':'up')+'"><i role="img" aria-label="'+(bad?'Malus':'Bonus')+'"></i><p><b>'+nb(label)+'</b>'+(who?'<span>'+nb(who)+'</span>':'')+'</p></li>'}).join('')+'</ul>':'<p class="g-legend">Aucun bonus ni malus passif. Tout passe par les mécaniques plus bas.</p>')+'</div>';
}
function startEffects(l){
 const [faction,army,skills]=LORD_EFFECTS[l.id],race=RACE_EFFECTS[l.race],isSkill=r=>r[0]==='*',all=[...skills,...race.filter(isSkill)];
 return inFrench('<section class="box" id="effets">'+gTitle('Bonus et malus','Actifs dès le premier tour')+
 '<div class="g-fxs">'+fxList('Toute ta faction',faction)+(army.length?fxList(upper(leader(l))+' et '+(leader(l).startsWith('les ')?'leur':'son')+' armée',army):'')+fxList('Commun · '+getRace(l).name,race.filter(r=>!isSkill(r)))+'</div>'+
 (all.length?'<p class="g-legend g-skillnames"><b>Capacités de bataille</b> : '+all.map(r=>{const [name,who]=r.slice(1).split('~');return '<span data-original'+(FR_NAMES[name]?' title="'+esc(name)+'"':'')+'>'+esc(FR_NAMES[name]||name)+'</span>'+(who?' ('+nb(who)+')':'')}).join(' · ')+'.</p>':'')+'</section>');
}
/* Ton départ : ce que disent les tables du jeu, rien de deviné. */
function startBox(l){
 const s=STARTS[l.id],row=(label,list)=>list.length?'<dt>'+label+'</dt><dd>'+list.map(esc).join(' · ')+'</dd>':'';
 return '<section class="box g-start">'+gTitle('Ton départ','Empires immortels · tour 1')+'<dl>'+row('En guerre avec',s.war)+
 (s.cities.length?row(s.cities.length>1?'Tes villes':'Ta ville',s.cities):'<dt>Ta ville</dt><dd>Les tables du jeu n’indiquent pas de ville de départ. Regarde la carte au tour 1.</dd>')+
 row('Allié',s.ally)+row('Pacte de non-agression',s.pact)+row('Commerce',s.trade)+'</dl>'+
 s.provinces.map(([name,rest])=>'<h3>Province · '+esc(name)+'</h3>'+(rest.length?'<ul>'+rest.map(([city,owner,war])=>'<li><strong>'+esc(city)+'</strong> <span>'+(owner?esc(owner)+(war?' · déjà en guerre':''):'sans propriétaire')+'</span></li>').join('')+'</ul>':'<p>Tu tiens déjà toute la province.</p>')).join('')+
 '<p class="g-legend">Tables de départ du jeu '+GAME_CHECKED+'. Un événement du premier tour peut encore changer une guerre ou une ville.</p></section>';
}
function drawFaction2(l){
 const {own,race}=mechanicCards(l),boards=factionBoards(l),ask=FACTION_ASK[l.id]||FACTION_ASK[l.race];
 const boardFor=title=>boards.find(b=>b.on===title);
 const direction=LORD_CAMPAIGN[l.id]||RACE_CAMPAIGN[l.race];
 const first=boards[0]&&[...own,...race].map(c=>boardFor(c[0])).find(Boolean);
 // A lone last card takes the full width.
 const cards=list=>{const plain=list.filter(c=>!boardFor(c[0])),alone=plain.length%2?plain[plain.length-1]:null;return inFrench('<div class="g-mechs">'+list.map(c=>{const b=boardFor(c[0]);return mechCard(c,b,b===first,!!b||c===alone)}).join('')+'</div>')};
 return startBox(l)+victoryBox(l)+playerBox(l)+startEffects(l)+(own.length?'<section class="box">'+gTitle('Propre '+toLeader(l))+cards(own)+'</section>':'')+
 '<section class="box">'+gTitle(getRace(l).name,own.length?'Commun à la faction':'Ce qui la rend unique')+(MECHANICS_OWN_RULES.has(l.id)?'<p class="g-legend">Cette campagne a ses propres règles : une mécanique commune peut y manquer.</p>':'')+cards(race)+'</section>'+
 (ask?inFrench(gThink(ask[0],ask[1])):'')+
 '<section class="box">'+gTitle('Ton cap')+'<p>'+esc(direction)+'</p></section>'+gLimit(l)+officialNotes(l).replace('class="fold"','class="g-fold"')+
 '<details class="g-fold"><summary>Source de cette page</summary><p>Règles et chiffres : aide intégrée et tables du jeu 9.0.6. Les conseils sont ceux du guide.</p></details>';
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
 (state.enemy==='balanced'?'':'<div class="g-note"><strong>Adversaire · '+esc(enemy.name)+'</strong><p>'+esc(enemy.tip)+'</p></div>')+(state.strategyTerrain==='unknown'?'':'<div class="g-note"><strong>'+esc(TERRAINS[state.strategyTerrain].name)+'</strong><p>'+esc(TERRAINS[state.strategyTerrain].tip)+'</p></div>')+'</section>'+
 gThink('Qu’est-ce qui peut faire échouer ce plan ?',f.formation.risk)+'<details class="g-fold"><summary>D’où vient cette formation ?</summary>'+proofNote(f.formation)+'</details>'+
 '<button type="button" class="g-link" data-view="strategy">Apprendre les principes dans l’Académie →</button>'+videoAdvice(l,'strategy');
}

function staleNote(l){
 return updatesFor(l,state.tab).map(u=>'<div class="warning g-stale"><strong>Le patch '+esc(u.version)+' a touché cette page.</strong> '+esc(u.note)+' Le guide est vérifié avec le jeu '+GAME_CHECKED+' : fie-toi d’abord à ce que tu vois en jeu.</div>').join('');
}
function drawGuide2(l){
 const tabs={army:drawArmy2,skills:drawSkills2,magic:drawMagic2,chars:drawChars2,province:drawProvince2,tech:drawTech2,faction:drawFaction2,strategy:drawStrategy2};
 return '<div class="g">'+guideHeader(l)+guideTabs(l)+staleNote(l)+tabs[state.tab](l)+'<footer class="g-sources"><p class="g-legend">Vérifié avec le jeu '+GAME_CHECKED+'.</p>'+evidenceDetail(l).replace(/<summary>.*?<\/summary>/,'<summary>Sources de ce guide '+evidenceBadge(l).replace('Sources ','')+'</summary>')+funFold(l)+'</footer></div>';
}

/* Académie */
function lessonCard(x){return '<details class="g-lesson"><summary><span class="g-main"><strong>'+esc(x.name)+'</strong><p>'+esc(x.why)+'</p></span><em>'+learningLabel(x.level)+'</em></summary><div class="g-more"><p><b>Comment faire.</b> '+esc(x.body)+'</p>'+strategyRefs(x.sources)+'</div></details>'}
function drawAcademy(){
 const tab=GENERAL_STRATEGY_SECTIONS.some(([k])=>k===state.strategySection)?state.strategySection:'campaign';
 const body={
  campaign:()=>'<section class="box">'+gTitle('Gagner la campagne','7 réflexes')+CAMPAIGN_LESSONS.map(lessonCard).join('')+'</section>',
  learning:()=>'<section class="box">'+gTitle('Gagner tes batailles','Du plus simple au plus dur')+BATTLE_LESSONS.slice().sort((a,b)=>a.level-b.level).map(lessonCard).join('')+'</section><section class="box">'+gTitle('Prendre et défendre une ville','Avis du guide')+'<p class="note">Ces conseils viennent de guides de 2022 et n’ont pas été testés en jeu. Le patch 9.1, annoncé pour février 2027, change les sièges.</p>'+SIEGE_LESSONS.map(lessonCard).join('')+'</section><section class="box">'+gTitle('Lire le terrain')+'<div class="g-three">'+Object.entries(TERRAINS).filter(([id])=>id!=='unknown').map(([,t])=>'<div><h3>'+esc(t.name)+'</h3><p>'+esc(t.tip)+'</p></div>').join('')+'</div></section>',
  battle:()=>'<section class="box">'+gTitle('Les 12 formations','Touche pour voir le schéma')+'<p class="note">Chaque carte dit d’où vient la formation : '+Object.values(PROOF).map(x=>'« '+x+' »').join(', ')+'. Aucune n’a été testée en jeu par ce guide.</p>'+Object.entries(FORMATION_LIBRARY).sort((a,b)=>a[1].level-b[1].level).map(([id,t])=>'<details class="g-lesson"><summary><span class="g-main"><strong>'+esc(t.name)+'</strong><p>'+esc(t.why)+'</p></span><em>'+learningLabel(t.level)+'</em></summary><div class="g-more g-board"><div>'+formationExample(id)+'</div><div><ol class="g-orders">'+t.steps.map((s,i)=>'<li><strong>'+['Place','Engage','Conclus'][i]+'</strong><p>'+esc(s)+'</p></li>').join('')+'</ol><p class="note"><b>Il te faut :</b> '+esc(t.requires)+'</p><p class="note"><b>Attention :</b> '+esc(t.risk)+'</p>'+proofNote(t)+'</div></div></details>').join('')+'</section>'
 }[tab]();
 return '<div class="g"><section class="intro"><h1>Académie</h1><p>Les réflexes qui marchent avec tous les seigneurs.</p></section><div class="g-seg" role="group" aria-label="Thèmes">'+GENERAL_STRATEGY_SECTIONS.map(([k,label])=>'<button type="button" data-action="general-strategy" data-section="'+k+'" aria-pressed="'+(tab===k)+'"><strong>'+label+'</strong></button>').join('')+'</div>'+body+'</div>';
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-phase-turn],[data-unit-info],[data-tier-role],[data-formation-pick]');if(!b)return;
 if(b.dataset.unitInfo){showUnitInfo(b);return}
 if(b.dataset.tierRole){showTierRole(b);return}
 if(b.dataset.phaseTurn){state.turn=Number(b.dataset.phaseTurn);state.tier='auto';state.formationChoice='auto'}
 else state.formationChoice=b.dataset.formationPick;
 persist();render();
});
