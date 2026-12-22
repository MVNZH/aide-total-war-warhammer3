/* Documentation index. Scores do not estimate win rates or probability of correctness. */
const GUILD='https://warhammerguild.com/reviews/total-war-warhammer-3-legendary-lords-tier-list/';
const SEGA='https://support.sega.com/hc/en-gb/articles/21453293116561-Immortal-Empires-DLC-Ownership-Guide';
const PATCH='https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/16723';
const PLANNER='https://totalwarhammerplanner.com/';
const SCORE_DATE='22/12/2026';
function evidence(l){
 const rows=[
  {url:l.campaignUrl,title:'Guide Annex — '+l.name,kind:'Campagne · fiche individuelle',scope:'campaign',points:25,why:'Identité, mécaniques et contexte de campagne. Ne valide pas le build complet.'},
  {url:GUILD,title:'Warhammer Guild — classement 9.0.6',kind:'Campagne · avis communautaire',scope:'campaign',points:10,why:'Comparaison des seigneurs et races ; jugement éditorial, pas de taux de victoire.'},
  {url:'https://wh3.ninja/races/'+DB[l.race].slug,title:'WH3 Ninja — roster '+DB[l.race].name,kind:'Race · données de jeu 9.0.6',scope:'race',points:20,why:'Vérification des unités, ordre de recrutement indicatif et DLC ; le roster n’est pas une tier list.'}
 ];
 if(l.sega)rows.push({url:SEGA,title:'SEGA — accès aux DLC',kind:'Campagne · officiel, disponibilité',scope:'campaign',points:5,why:'Confirme la présence du seigneur dans le guide de propriété du contenu. Ne valide pas une stratégie.'});
 if(l.source&&l.source!==l.campaignUrl)rows.push({url:l.source,title:'Référence complémentaire — '+l.name,kind:'Campagne · guide/données',scope:'campaign',points:12,why:'Source complémentaire ciblée. Le poids dépend de sa distinction avec le guide principal.'});
 if(SKILLREFS[l.id])rows.push({url:SKILLREFS[l.id].url,title:'Arbre de compétences — '+l.name,kind:'Campagne · données de compétences',scope:'campaign',points:10,why:'Vérifie certains intitulés et effets de compétences ; pas tout l’ordre des points.'});
 const unique=rows.filter((r,i)=>rows.findIndex(x=>x.url===r.url)===i);
 // An additional source on the same publisher is not independent evidence.
 const domains=new Set();let subtotal=0;
 for(const r of unique){const host=new URL(r.url).hostname.replace(/^www\./,'');r.points=domains.has(host)?Math.min(r.points,4):r.points;domains.add(host);subtotal+=r.points;}
 const recent=8;
 const raw=subtotal+recent;
 const factor=l.template?(specialLimits[l.id]?0.68:0.82):1;
 const score=Math.min(89,Math.round(raw*factor));
 return {score,rows:unique,campaign:unique.filter(r=>r.scope==='campaign').length,race:unique.filter(r=>r.scope==='race').length,domains:domains.size,recent,raw,factor,level:score>=70?'high':score>=45?'medium':'low'};
}
function evidenceBadge(l){const e=evidence(l);return '<span class="reliability '+e.level+'" title="Indice de documentation : '+e.score+'/100 · '+e.rows.length+' références"><span class="score-dot"></span><strong>'+e.score+'/100</strong><span> · '+e.rows.length+' sources</span></span>'}
const VIDEO_CANDIDATES={
 gelt:{url:'https://www.youtube.com/watch?v=VMvh-I10edk',title:'SusaVile TW — les 10 premiers tours (patch 8.0, juin 2026)',status:'Transcription non disponible lors de la reprise ; conseils non revalidés.'},
 ikit:{url:'https://www.youtube.com/watch?v=waofTKNNq88',title:'SusaVile TW — les 10 premiers tours (patch 8.1, juillet 2026)',status:'Transcription non disponible ; contenu non vérifié.'},
 thorek:{url:'https://www.youtube.com/watch?v=RN5m2oeEoSU',title:'SusaVile TW — guide de campagne (juin 2023)',status:'Ancien patch, vidéo repérée ; contenu non vérifié.'}
};
function candidateVideo(l){const v=VIDEO_CANDIDATES[l.id];return v?'<h3 class="spaced">Vidéo à vérifier (hors score)</h3><p class="note"><a href="'+safeHref(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.title)+'</a> · '+esc(v.status)+'</p>':''}
function evidenceDetail(l){const e=evidence(l);return '<details class="evidence-detail"><summary>'+evidenceBadge(l)+'<span class="evidence-label">'+(l.template?'Base de race indicative':'Guide personnalisé')+' · Voir les sources</span></summary><div class="evidence-body"><p><strong>'+e.campaign+' références de campagne · '+e.race+' de race · '+e.domains+' domaines distincts.</strong></p><p class="note">Indice documentaire, pas une probabilité de réussite. Vérifié le '+SCORE_DATE+'. '+(l.template?'Les propositions de composition, compétences et bâtiments reposent principalement sur un modèle de race ; elles ne sont pas validées individuellement.':'Les compositions sont personnalisées, mais elles ne sont pas testées en jeu.')+'</p><progress class="score-progress '+e.level+'" max="100" value="'+e.score+'" aria-label="Indice documentaire"></progress><ul class="evidence-list">'+e.rows.map(r=>'<li><a href="'+safeHref(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a><small>'+esc(r.kind)+' · +'+r.points+' points</small><p>'+esc(r.why)+'</p></li>').join('')+'</ul><p class="note">+8 pts actualité du roster (9.0.6). '+(l.template?'Coefficient de prudence : ×'+e.factor+' en raison du modèle partagé'+(specialLimits[l.id]?' et des restrictions spécifiques':'')+'. ':'')+'Maximum 89 tant que les recommandations ne sont pas validées en jeu. Les références générales ci-dessous ne gonflent pas l’indice.</p>'+candidateVideo(l)+'<p class="note"><a href="'+PATCH+'" target="_blank" rel="noopener noreferrer">Patch officiel</a> · <a href="'+PLANNER+'" target="_blank" rel="noopener noreferrer">Planificateur de compétences</a> · <a href="https://twwstats.com/" target="_blank" rel="noopener noreferrer">Comparaison des statistiques</a></p></div></details>'}
