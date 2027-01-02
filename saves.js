/* Campaign snapshots, versioned and local only. Imports never overwrite existing slots. */
const SAVES_KEY='forge-front-campaigns-v1';
const MAX_SAVES=50, MAX_SAVE_BYTES=5000000;
let saveNotice='', activeSave=null;
function saveName(v){return typeof v==='string'?v.trim().slice(0,80):''}
function snapshot(){storeArmy();const {desk,lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}=state;return sanitizeSaved(JSON.stringify({shortcuts:shortcuts().map(({who,tab})=>({who,tab})),desk,lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}))}
function normalizeCampaign(x){
 if(!isRecord(x)||!saveName(own(x,'name'))||!isRecord(own(x,'data'))||!LORDS.some(l=>l.id===own(x.data,'lordId')))return null;
 const raw=JSON.stringify(x.data);if(raw.length>200000)return null;
 return {id:typeof x.id==='string'&&/^[a-z0-9-]{1,80}$/i.test(x.id)?x.id:newId(),name:saveName(x.name),data:sanitizeSaved(raw),updated:int(own(x,'updated'),0,8640000000000000,0)};
}
function readCampaigns(raw){
 if(typeof raw!=='string'||raw.length>MAX_SAVE_BYTES)throw Error('Fichier trop volumineux ou invalide.');
 let obj;try{obj=JSON.parse(raw)}catch{throw Error('Ce fichier n’est pas une sauvegarde lisible.')}
 if(!isRecord(obj)||obj.format!=='forge-front-campaigns'||obj.version!==1||!Array.isArray(obj.campaigns)||obj.campaigns.length>MAX_SAVES)throw Error('Format de sauvegarde non reconnu.');
 const seen=new Set();
 const result=obj.campaigns.map((x,i)=>{
  const c=normalizeCampaign(x);if(!c)return null;
  if(!x.id)c.id='legacy-'+i+'-'+c.updated;
  if(seen.has(c.id))throw Error('Identifiants en double.');
  seen.add(c.id);return c;
 });
 if(result.some(x=>!x))throw Error('Une campagne est invalide : aucun import effectué.');
 return result;
}
function encodeCampaigns(items){return JSON.stringify({format:'forge-front-campaigns',version:1,campaigns:items})}
let campaigns=[];let campaignStorageAvailable=true;
const SESSION_KEY=SAVES_KEY+'-active',BACKUP_KEY=SAVES_KEY+'-recovery';
function newId(){return globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)}
function activeItem(){return campaigns.find(x=>x.id===activeSave)}
function activate(id){activeSave=id;state.shortcuts=null;try{if(id)sessionStorage.setItem(SESSION_KEY,id);else sessionStorage.removeItem(SESSION_KEY)}catch{}}
function readLocal(){
 const raw=localStorage.getItem(SAVES_KEY);
 return raw===null?[]:readCampaigns(raw);
}
function initCampaigns(){
 try{campaigns=readLocal()}catch{campaignStorageAvailable=false;return}
 try{activate(sessionStorage.getItem(SESSION_KEY));if(activeItem())Object.assign(state,sanitizeSaved(JSON.stringify(activeItem().data)));else activate(null)}catch{}
}
function storeCampaigns(items){
 if(items.length>MAX_SAVES)throw Error('Limite de 50 campagnes atteinte.');
 const raw=encodeCampaigns(items);if(raw.length>MAX_SAVE_BYTES)throw Error('Limite de stockage atteinte.');
 localStorage.setItem(SAVES_KEY,raw);campaigns=items;campaignStorageAvailable=true;
}
function transaction(work){
 const run=()=>{
  const raw=localStorage.getItem(SAVES_KEY);
  let list=[];
  if(raw!==null)try{list=readCampaigns(raw)}catch{
   campaignStorageAvailable=false;
   const old=localStorage.getItem(BACKUP_KEY);
   if(old!==null&&old!==raw)throw Error('Sauvegarde illisible. Télécharge les deux originaux avant de continuer.');
   localStorage.setItem(BACKUP_KEY,raw);
  }
  work(list);
 };
 return globalThis.navigator?.locks?.request? navigator.locks.request(SAVES_KEY,run):run();
}
function saveCurrent(name){
 const n=saveName(name);if(!n)throw Error('Donne un nom à ta campagne.');
 const item={id:newId(),name:n,data:snapshot(),updated:Date.now()};
 return transaction(list=>{storeCampaigns([...list,item]);activate(item.id)});
}
function pauseSaving(){
 activate(null);saveNotice='Campagne modifiée ou supprimée ailleurs. Enregistre une copie ou reprends la version récente.';
}
function autosaveCampaign(){
 const id=activeSave;if(!id)return;
 const data=snapshot();
 function fail(){saveNotice='Échec de la sauvegarde automatique. Crée une copie ou exporte tes campagnes.';activate(null);refreshStatus()}
 try{return transaction(list=>{
  if(id!==activeSave)return;
  const item=list.find(x=>x.id===id);
  if(!item||item.updated!==activeItem()?.updated||item.data.lordId!==data.lordId){campaigns=list;pauseSaving();refreshStatus();return}
  item.data=data;item.updated=Math.max(Date.now(),item.updated+1);storeCampaigns(list);
 })?.catch(fail)}catch{fail()}
}
function saveStatus(){return activeItem()?'Campagne · '+activeItem().name+' · sauvegarde automatique':saveNotice||'Guide libre · aucune campagne active'}
function refreshStatus(){const node=document.querySelector('#save-status');if(node)node.textContent=saveStatus()}
window.addEventListener?.('storage',e=>{
 if(e.key!==SAVES_KEY&&e.key!==null)return;
 try{
  const list=readLocal();
  if(activeSave&&list.find(x=>x.id===activeSave)?.updated!==activeItem()?.updated)pauseSaving();
  campaigns=list;campaignStorageAvailable=true;
 }catch{campaignStorageAvailable=false;activate(null);saveNotice='Stockage illisible. Consulte Mes parties.'}
 if(state.view==='saves')keepTypedName();
 refreshStatus();
});
function recoveryButtons(){
 try{return [[BACKUP_KEY,'Copie de secours'],[SAVES_KEY,'Original illisible']].map(([key,title])=>
 (key===BACKUP_KEY||!campaignStorageAvailable)&&localStorage.getItem(key)!==null?'<button class="secondary" data-action="campaign-recover" data-kind="'+(key===BACKUP_KEY?'backup':'raw')+'">Télécharger · '+title+'</button>':'').join('')}catch{return ''}
}
function restoreCampaign(i){
 if(!Number.isInteger(i)||!campaigns[i])return;
 const data=sanitizeSaved(JSON.stringify(campaigns[i].data));Object.assign(state,data,{strategyEnemyFocus:'auto',strategyArmy:'recommended',view:'guide',tab:'army'});
 activate(campaigns[i].id);saveNotice="";
}
function drawSaves(){
 return '<section class="intro"><h1>Mes campagnes</h1><p>Garde un guide par campagne : seigneur, phase, adversaire et raccourcis vers tes personnages.</p></section>'+
 '<div class="box"><h2>Enregistrer la partie actuelle</h2><p class="small-text spaced">'+esc(lord().name)+' · '+phaseName[stageOf(state.turn)]+'</p><div class="field spaced"><label for="save-name">Nom de campagne</label><input id="save-name" maxlength="80" placeholder="Ma campagne '+esc(lord().name)+'"></div><div class="row-actions"><button class="secondary" data-action="campaign-save">Enregistrer une nouvelle copie</button></div><p class="note">'+(activeSave!==null&&activeItem()?'Sauvegarde automatique : '+esc(activeItem().name):'Aucune campagne active. Les copies restent indépendantes.')+'</p></div>'+
 '<div class="section-title"><h2>Campagnes enregistrées</h2><small>'+campaigns.length+'/'+MAX_SAVES+'</small></div>'+
 (campaigns.length?'<div class="grid">'+campaigns.map((c,i)=>'<div class="box"><h3>'+esc(c.name)+'</h3><p class="small-text">'+esc(LORDS.find(l=>l.id===c.data.lordId)?.name)+' · '+phaseName[stageOf(c.data.turn)]+'</p><p class="note">'+(c.id===activeSave?'Campagne active · ':'')+esc(new Date(c.updated).toLocaleDateString('fr-FR'))+'</p><div class="row-actions"><button class="secondary" data-action="campaign-open" data-id="'+c.id+'">Reprendre</button><button class="plain" data-action="campaign-remove" data-id="'+c.id+'">Supprimer</button></div></div>').join('')+'</div>':'<p class="empty">Aucune campagne enregistrée.</p>')+
 '<div class="box spaced"><h2>Sauvegarde portable</h2><div class="row-actions"><button class="secondary" data-action="campaign-export" '+(!campaigns.length?'disabled':'')+'>Exporter mes campagnes</button></div><div class="field spaced"><label for="campaign-import">Importer un fichier JSON (ajoute des copies)</label><input type="file" id="campaign-import" accept=".json,application/json"></div><p class="note">Les sauvegardes restent sur ce navigateur. Exporte-les pour changer d’appareil ou avant d’effacer tes données.</p>'+recoveryButtons()+'<p role="status"  class="note">'+esc(saveNotice||(!campaignStorageAvailable?'Stockage indisponible ou illisible.':'') )+'</p></div>';
}
// Les erreurs du navigateur sont en anglais : on les remplace par une phrase utile.
function saveError(e,max){
 if(e?.name==='QuotaExceededError')return 'le stockage de ce navigateur est plein.';
 if(e?.name&&e.name!=='Error')return 'ce navigateur bloque le stockage local. Autorise-le pour ce site, ou change de navigateur.';
 return String(e?.message||'erreur inconnue.').slice(0,max);
}
// Redessine la page sans perdre le nom déjà tapé.
function keepTypedName(){
 const name=$('#save-name')?.value;render();const field=$('#save-name');if(name&&field)field.value=name;
}
async function handleCampaignAction(b){
 const act=b.dataset.action;if(!act?.startsWith('campaign-'))return false;
 try{
  if(act==='campaign-save'){await saveCurrent($('#save-name').value);saveNotice='Campagne enregistrée.';$('#save-name').value=''}
  if(act==='campaign-open'){restoreCampaign(campaigns.findIndex(c=>c.id===b.dataset.id));scrollTop()}
  if(act==='campaign-remove'){
   const i=campaigns.findIndex(c=>c.id===b.dataset.id);if(!Number.isInteger(i)||!campaigns[i])return true;
   if(!window.confirm('Supprimer cette sauvegarde locale ?'))return true;
   const item=campaigns[i];
   await transaction(list=>{
    if(list.find(c=>c.id===item.id)?.updated!==item.updated)throw Error('La campagne a changé. Vérifie-la avant suppression.');
    storeCampaigns(list.filter(c=>c.id!==item.id));if(activeSave===item.id)activate(null);
   });
   saveNotice='Sauvegarde supprimée.';
  }
  if(act==='campaign-recover'){
   const raw=localStorage.getItem(b.dataset.kind==='backup'?BACKUP_KEY:SAVES_KEY);
   if(raw===null)return true;
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'text/plain'}));a.download='forge-front-recuperation.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  if(act==='campaign-export'){
   const url=URL.createObjectURL(new Blob([encodeCampaigns(campaigns)],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download='forge-front-campagnes.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);saveNotice='Fichier exporté.';
  }
 }catch(e){saveNotice='Opération non effectuée : '+saveError(e,160)}
 keepTypedName();return true;
}
async function importCampaignFile(el){
 try{
  const f=el.files?.[0];if(!f)return;if(f.size>MAX_SAVE_BYTES)throw Error('Fichier trop volumineux.');
  const items=readCampaigns(await f.text()).map(c=>({...c,id:newId()}));await transaction(list=>storeCampaigns([...list,...items]));saveNotice=items.length+(items.length>1?' campagnes importées':' campagne importée')+', sans écrasement.';
 }catch(e){saveNotice='Import refusé : '+saveError(e,150)}
 keepTypedName();
}
