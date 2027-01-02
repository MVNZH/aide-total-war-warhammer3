"use strict";
/* Tes favoris : une barre de raccourcis à gauche, en haut sur téléphone.
   D’abord les personnages du seigneur ouvert (leurs compétences, leurs sorts), puis tes seigneurs.
   Gardés dans ce navigateur seulement. Chaque favori retient sa phase, son adversaire, son onglet et sa campagne. */
const FAVORITES_KEY='forge-front-favoris-v1';
function readFavorites(){
 try{
  const list=JSON.parse(localStorage.getItem(FAVORITES_KEY)||'[]'),seen=new Set();
  return (Array.isArray(list)?list:[]).slice(0,500).filter(isRecord).filter(f=>LORDS.some(l=>l.id===f.id)&&!seen.has(f.id)&&seen.add(f.id)).map(f=>({
   id:f.id,turn:int(f.turn,1,999,10),enemy:typeof f.enemy==='string'&&Object.hasOwn(OPPONENTS,f.enemy)?f.enemy:'balanced',
   tab:TAB.some(t=>t[0]===f.tab)||f.tab==='magic'?f.tab:'army',save:typeof f.save==='string'?f.save.slice(0,80):null}));
 }catch{return []}
}
let favoriteNotice='';
function storeFavorites(list,key=FAVORITES_KEY){
 try{localStorage.setItem(key,JSON.stringify(list));favoriteNotice='';return true}
 catch{favoriteNotice='Favori non enregistré : ce navigateur bloque le stockage local ou il est plein.';return false}
}
const isFavorite=id=>readFavorites().some(f=>f.id===id);
const favoriteNow=()=>({id:state.lordId,turn:state.turn,enemy:state.enemy,tab:state.tab,save:activeSave});
function toggleFavorite(id){
 if(!LORDS.some(l=>l.id===id))return;
 const list=readFavorites(),fresh=id===state.lordId&&state.view==='guide'?favoriteNow():{id,turn:10,enemy:'balanced',tab:'army',save:null};
 storeFavorites(list.some(f=>f.id===id)?list.filter(f=>f.id!==id):[...list,fresh]);
}
// À chaque page du guide : le favori ouvert retient où tu en es.
function rememberFavorite(){
 if(state.view!=='guide')return;
 const list=readFavorites(),at=list.findIndex(f=>f.id===state.lordId),now=favoriteNow();
 if(at<0||JSON.stringify(list[at])===JSON.stringify(now))return;
 list[at]=now;storeFavorites(list);
}
// Passe à un autre seigneur. Un favori reprend sa campagne enregistrée, ou sa phase et son adversaire.
function enterLord(id){
 const f=readFavorites().find(f=>f.id===id),at=f?.save?campaigns.findIndex(c=>c.id===f.save&&c.data.lordId===id):-1;
 if(at>=0){restoreCampaign(at);return}
 activate(null);resetLord(id);
 if(f)Object.assign(state,{turn:f.turn,enemy:f.enemy,strategyEnemyFocus:'auto',formationChoice:'auto'});
}
function openFavorite(id){
 const f=readFavorites().find(f=>f.id===id);if(!f)return;
 // Déjà dans ce guide : le raccourci du seigneur ramène à son armée.
 if(id===state.lordId){if(state.view==='guide')state.tab='army';state.view='guide'}
 else{
  enterLord(id);state.view='guide';
  Object.assign(state,{skillChar:'lord',spellLore:'',tab:guideSections(lord()).some(([k])=>k===f.tab)?f.tab:'army'});
  if(state.tab==='magic')pickMember(magicChoices(lord())[0]?.id||'lord');
  persist();
 }
 render();scrollTop();
}
function favoriteStar(l){
 const on=isFavorite(l.id);
 return '<button type="button" class="fav-star" data-favorite-toggle="'+l.id+'" aria-pressed="'+on+'" aria-label="'+esc((on?'Retirer des favoris : ':'Ajouter aux favoris : ')+l.name)+'" title="'+(on?'Retirer des favoris':'Ajouter aux favoris')+'"><span aria-hidden="true">'+(on?'★':'☆')+'</span></button>';
}
/* Personnages favoris : [{id : seigneur, who : nom du personnage ou « lord », tab : skills ou magic}]. Le nom, pas la position : elle peut changer. */
const MEMBERS_KEY='forge-front-favoris-persos-v1',MEMBER_TABS=['skills','magic'];
const sameMember=(a,b)=>a.id===b.id&&a.who===b.who&&a.tab===b.tab;
function memberId(l,who,tab){
 const id=who==='lord'?'lord':String(charactersFor(l).findIndex(c=>c.name===who));
 return id==='-1'||tab==='magic'&&!magicChoices(l).some(m=>m.id===id)?null:id;
}
function validMembers(list){
  const kept=[];
  for(const m of (Array.isArray(list)?list:[]).slice(0,1000)){
   const l=isRecord(m)&&LORDS.find(l=>l.id===m.id);
   if(!l||typeof m.who!=='string'||!MEMBER_TABS.includes(m.tab)||memberId(l,m.who,m.tab)===null)continue;
   const clean={id:m.id,who:m.who,tab:m.tab};if(!kept.some(k=>sameMember(k,clean)))kept.push(clean);
  }
  return kept;
}
function readMembers(){try{return validMembers(JSON.parse(localStorage.getItem(MEMBERS_KEY)||'[]'))}catch{return []}}
/* Raccourcis du seigneur ouvert. Une partie enregistrée a les siens ; sans partie, ou si elle date d’avant la v2.19, ceux du seigneur. */
function shortcuts(){
 const own=activeItem()&&(state.shortcuts||activeItem().data.shortcuts);
 return own?validMembers(own.map(m=>({...m,id:state.lordId}))):readMembers().filter(m=>m.id===state.lordId);
}
// Le personnage affiché dans Compétences ou dans Sorts.
function shownMember(){
 const l=lord(),tab=state.tab;if(state.view!=='guide'||!MEMBER_TABS.includes(tab))return null;
 const choices=magicChoices(l),id=tab==='magic'?(choices.find(x=>x.id===state.skillChar)||choices[0])?.id:state.skillChar;
 if(id===undefined)return null;
 return {id:l.id,who:id==='lord'||!charactersFor(l)[id]?'lord':charactersFor(l)[id].name,tab};
}
const memberTab=(l,tab)=>tab==='skills'?'Compétences':l.race==='dwarfs'?'Runes':'Sorts';
const memberName=(l,who)=>who==='lord'?l.name:who;
function toggleMember(){
 const m=shownMember();if(!m)return;
 const list=shortcuts(),had=list.some(x=>sameMember(x,m)),next=had?list.filter(x=>!sameMember(x,m)):[...list,m];
 // Toujours gardé pour ce seigneur ; et dans sa partie, quand une partie est ouverte.
 storeFavorites([...readMembers().filter(x=>x.id!==m.id),...next],MEMBERS_KEY);
 if(activeItem()){state.shortcuts=next;persist()}
}
function openMember(at){
 const m=shortcuts()[at];if(!m)return;
 state.view='guide';state.tab=m.tab;pickMember(memberId(lord(),m.who,m.tab));
 persist();render();scrollTop();
}
function memberStar(){
 const m=shownMember();if(!m)return '';
 const on=shortcuts().some(x=>sameMember(x,m)),l=lord();
 return '<button type="button" class="fav-add" data-favorite-member="1" aria-pressed="'+on+'"><span aria-hidden="true">'+(on?'★':'☆')+'</span>'+(on?'Retirer des raccourcis':'Mettre en raccourci')+'<small>'+esc(memberName(l,m.who))+' · '+memberTab(l,m.tab)+'</small></button>';
}
function memberBar(){
 const l=lord(),now=shownMember();
 return shortcuts().map((m,at)=>{
  const c=m.who==='lord'?null:charactersFor(l).find(c=>c.name===m.who),name=memberName(l,m.who);
  return '<button type="button" class="fav-link" data-favorite-open="'+at+'"'+(now&&sameMember(now,m)?' aria-current="page"':'')+' title="'+esc(name)+' · '+memberTab(l,m.tab)+'">'+art(!c||chief(c)?'command':spellOptions(l,c).length?'caster':'hero')+'<span>'+esc(name)+'<small>'+memberTab(l,m.tab)+'</small></span></button>';
 }).join('');
}
function favoriteBar(){
 const members=memberBar(),shown=!!shownMember()&&shortcuts().some(m=>sameMember(m,shownMember()));
 return members+(members&&readFavorites().length?'<hr>':'')+readFavorites().map(f=>{
  const l=LORDS.find(l=>l.id===f.id),on=!shown&&state.view==='guide'&&state.lordId===f.id;
  return '<button type="button" class="fav-link faction-'+l.race+'" data-favorite="'+l.id+'"'+(on?' aria-current="page"':'')+' title="'+esc(l.name)+' · '+phaseName[stageOf(f.turn)]+'">'+crest(l)+'<span>'+esc(l.name)+'<small>Guide</small></span></button>';
 }).join('')+(favoriteNotice?'<p role="status">'+esc(favoriteNotice)+'</p>':'');
}
function paintFavorites(){
 rememberFavorite();
 const bar=$('#favoris'),html=favoriteBar();if(!bar)return;
 bar.innerHTML=html;bar.hidden=!html;document.body?.classList?.toggle('has-favorites',!!html);
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('button');if(!b?.dataset)return;
 if(b.dataset.favorite){openFavorite(b.dataset.favorite);return}
 if(b.dataset.favoriteOpen){openMember(Number(b.dataset.favoriteOpen));return}
 if(b.dataset.favoriteMember){toggleMember();render();return}
 if(b.dataset.favoriteToggle){toggleFavorite(b.dataset.favoriteToggle);render()}
});
