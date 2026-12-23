/* Campaign snapshots, versioned and local only. Imports never overwrite existing slots. */
const SAVES_KEY='forge-front-campaigns-v1';
const MAX_SAVES=50, MAX_SAVE_BYTES=5000000;
let saveNotice='', activeSave=null;
function saveName(v){return typeof v==='string'?v.trim().slice(0,80):''}
function snapshot(){const {lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}=state;return sanitizeSaved(JSON.stringify({lordId,level,turn,tier,enemy,noDlc,excluded,custom,checks,skillLevel,cityPlans,provinceRole,provinceRank,strategyArmy,strategyTerrain,strategyEnemyFocus,formationChoice,strategyFronts,strategyEconomy,strategyReadiness}))}
function normalizeCampaign(x){
 if(!isRecord(x)||!saveName(own(x,'name'))||!isRecord(own(x,'data'))||!LORDS.some(l=>l.id===own(x.data,'lordId')))return null;
 const raw=JSON.stringify(x.data);if(raw.length>200000)return null;
 return {name:saveName(x.name),data:sanitizeSaved(raw),updated:int(own(x,'updated'),0,8640000000000000,0)};
}
function readCampaigns(raw){
 if(typeof raw!=='string'||raw.length>MAX_SAVE_BYTES)throw Error('Fichier trop volumineux ou invalide.');
 const obj=JSON.parse(raw);
 if(!isRecord(obj)||obj.format!=='forge-front-campaigns'||obj.version!==1||!Array.isArray(obj.campaigns)||obj.campaigns.length>MAX_SAVES)throw Error('Format de sauvegarde non reconnu.');
 const result=obj.campaigns.map(normalizeCampaign);
 if(result.some(x=>!x))throw Error('Une campagne est invalide : aucun import effectué.');
 return result;
}
function encodeCampaigns(items){return JSON.stringify({format:'forge-front-campaigns',version:1,campaigns:items})}
let campaigns=[];let campaignStorageAvailable=true;
function initCampaigns(){try{const raw=localStorage.getItem(SAVES_KEY);if(raw!==null)campaigns=readCampaigns(raw)}catch{campaignStorageAvailable=false}}
function storeCampaigns(items){
 if(items.length>MAX_SAVES)throw Error('Limite de 50 campagnes atteinte.');
 const raw=encodeCampaigns(items);if(raw.length>MAX_SAVE_BYTES)throw Error('Limite de stockage atteinte.');
 localStorage.setItem(SAVES_KEY,raw);campaigns=items;campaignStorageAvailable=true;
}
function saveCurrent(name){
 const n=saveName(name);if(!n)throw Error('Donne un nom à ta campagne.');
 const item={name:n,data:snapshot(),updated:Date.now()};
 storeCampaigns([...campaigns,item]);activeSave=campaigns.length-1;
}
function autosaveCampaign(){
 if(activeSave===null||!campaigns[activeSave])return;
 try{const items=campaigns.slice();items[activeSave]={...items[activeSave],data:snapshot(),updated:Date.now()};storeCampaigns(items)}catch{saveNotice='Échec de la sauvegarde automatique : exporte tes campagnes.'}
}
function restoreCampaign(i){
 if(!Number.isInteger(i)||!campaigns[i])return;
 const data=sanitizeSaved(JSON.stringify(campaigns[i].data));Object.assign(state,data,{view:'guide',tab:'home',spellLore:'',skillChar:'lord',editor:false,role:'all',onlyAvailable:false});
 activeSave=i;persist();
}
function drawSaves(){
 return '<section class="intro"><h1>Mes campagnes</h1><p>Retrouve tes parties sur ce navigateur ou transfère-les sur un autre appareil avec un fichier JSON.</p></section>'+
 '<div class="box"><h2>Enregistrer la partie actuelle</h2><p class="small-text spaced">'+esc(lord().name)+' · Tour '+state.turn+'</p><div class="field spaced"><label for="save-name">Nom de campagne</label><input id="save-name" maxlength="80" placeholder="Ma campagne '+esc(lord().name)+'"></div><div class="row-actions"><button class="secondary" data-action="campaign-save">Enregistrer une nouvelle copie</button></div><p class="note">'+(activeSave!==null&&campaigns[activeSave]?'Sauvegarde automatique : '+esc(campaigns[activeSave].name):'Aucune campagne active. Les copies restent indépendantes.')+'</p></div>'+
 '<div class="section-title"><h2>Campagnes enregistrées</h2><small>'+campaigns.length+'/'+MAX_SAVES+'</small></div>'+
 (campaigns.length?'<div class="grid">'+campaigns.map((c,i)=>'<div class="box"><h3>'+esc(c.name)+'</h3><p class="small-text">'+esc(LORDS.find(l=>l.id===c.data.lordId)?.name)+' · Tour '+c.data.turn+'</p><p class="note">'+(i===activeSave?'Campagne active · ':'')+esc(new Date(c.updated).toLocaleDateString('fr-FR'))+'</p><div class="row-actions"><button class="secondary" data-action="campaign-open" data-index="'+i+'">Reprendre</button><button class="plain" data-action="campaign-remove" data-index="'+i+'">Supprimer</button></div></div>').join('')+'</div>':'<p class="empty">Aucune campagne enregistrée.</p>')+
 '<div class="box spaced"><h2>Sauvegarde portable</h2><div class="row-actions"><button class="secondary" data-action="campaign-export" '+(!campaigns.length?'disabled':'')+'>Exporter mes campagnes</button></div><div class="field spaced"><label for="campaign-import">Importer un fichier JSON (ajoute des copies)</label><input type="file" id="campaign-import" accept=".json,application/json"></div><p class="note">Aucun compte, aucune transmission. Attention : effacer les données du site ou utiliser un autre navigateur efface ou sépare les sauvegardes. Exporte régulièrement tes campagnes.</p><p role="status" class="note">'+esc(saveNotice||(!campaignStorageAvailable?'Stockage indisponible ou illisible.':'') )+'</p></div>';
}
async function handleCampaignAction(b){
 const act=b.dataset.action;if(!act?.startsWith('campaign-'))return false;
 try{
  if(act==='campaign-save'){saveCurrent($('#save-name').value);saveNotice='Campagne enregistrée.'}
  if(act==='campaign-open'){restoreCampaign(Number(b.dataset.index));scrollTop()}
  if(act==='campaign-remove'){
   const i=Number(b.dataset.index);if(!Number.isInteger(i)||!campaigns[i])return true;
   if(!window.confirm('Supprimer cette sauvegarde locale ?'))return true;
   storeCampaigns(campaigns.filter((_,idx)=>idx!==i));if(activeSave===i)activeSave=null;else if(activeSave!==null&&activeSave>i)activeSave--;
   saveNotice='Sauvegarde supprimée.';
  }
  if(act==='campaign-export'){
   const url=URL.createObjectURL(new Blob([encodeCampaigns(campaigns)],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download='forge-front-campagnes.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);saveNotice='Fichier exporté.';
  }
 }catch(e){saveNotice='Opération non effectuée : '+String(e.message).slice(0,160)}
 render();return true;
}
async function importCampaignFile(el){
 try{
  const f=el.files?.[0];if(!f)return;if(f.size>MAX_SAVE_BYTES)throw Error('Fichier trop volumineux.');
  const items=readCampaigns(await f.text());storeCampaigns([...campaigns,...items]);saveNotice=items.length+' campagne(s) importée(s), sans écrasement.';
 }catch(e){saveNotice='Import refusé : '+String(e.message).slice(0,150)}
 render();
}
