"use strict";
/* Tes seigneurs favoris : une barre de raccourcis à gauche, en haut sur téléphone.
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
function storeFavorites(list){
 try{localStorage.setItem(FAVORITES_KEY,JSON.stringify(list));favoriteNotice='';return true}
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
 if(id===state.lordId)state.view='guide';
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
function favoriteBar(){
 return readFavorites().map(f=>{
  const l=LORDS.find(l=>l.id===f.id),on=state.view==='guide'&&state.lordId===f.id;
  return '<button type="button" class="fav-link faction-'+l.race+'" data-favorite="'+l.id+'"'+(on?' aria-current="page"':'')+' title="'+esc(l.name)+' · '+phaseName[stageOf(f.turn)]+'">'+crest(l)+'<span>'+esc(l.name)+'</span></button>';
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
 if(b.dataset.favoriteToggle){toggleFavorite(b.dataset.favoriteToggle);render()}
});
