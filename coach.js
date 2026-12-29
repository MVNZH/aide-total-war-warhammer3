"use strict";
const EMBLEMS=['command','front','shock','archer','gun','artillery','mobile','monster','hero','caster','province','map','book','tiers','strategy','fire'];
function art(role){return '<span aria-hidden="true" class="emblem art-'+EMBLEMS.indexOf(role)+'"></span>'}
function question(title,answer,more=''){
 return '<details class="reflection"><summary>'+esc(title)+'</summary><div>'+esc(answer)+more+'</div></details>';
}
function magicChoices(l){
 const rows=[{id:'lord',c:null,name:l.name},...charactersFor(l).map((c,i)=>({id:String(i),name:c.name,c}))];
 return rows.filter(x=>spellOptions(l,x.c).length||(!x.c&&(MIXED_SPELLS[l.id]||['kairos','thorek'].includes(l.id)))||['Maître des Runes','Seigneur des Runes'].includes(x.name));
}
function armyInsight(p){
 if(!p.total)return ['Aucun régiment à comparer','Ajoute quelques unités ou consulte la composition conseillée.'];
 if(p.ranged>p.melee)return ['Qui protège tes tireurs ?', 'Tu as '+p.ranged+' régiments de tir ou d’artillerie pour '+p.melee+' de mêlée. Si la ligne est débordée, une unité de réserve peut offrir plus de temps de tir qu’un tireur supplémentaire.'];
 if(p.gun>=2)return ['Tes tireurs voient-ils leur cible ?', 'Observe tes '+p.gun+' régiments de tir direct au début du combat. Si les alliés masquent leurs cibles, compare les résultats avec une ligne espacée avant de recruter davantage.'];
 if(p.mobile>=3)return ['Quand engager les flancs ?', 'Tes '+p.mobile+' unités de flanc peuvent isoler une cible. Si elles chargent trop tôt, la ligne opposée peut pivoter. Observe son orientation avant de les engager.'];
 if(!p.anti)return ['Qui arrête une grande cible ?', 'Aucune unité de cette sélection ne porte le repère « grande cible ». Vérifie les bonus réels de tes troupes et vois si plusieurs peuvent concentrer leurs dégâts sans exposer la ligne.'];
 if(!p.mobile)return ['Faut-il vraiment poursuivre ?', 'Ta composition ne compte pas de régiment de flanc. Une poursuite à pied peut ouvrir une brèche et priver le groupe du soutien de ses voisins.'];
 return ['Où garder une réserve ?', 'Repère la portion de ligne qui cède la première. Un renfort placé derrière elle peut corriger une brèche sans affaiblir une autre aile.'];
}
const ROLE_LESSONS={
 front:'Si la ligne tient déjà jusqu’à la fin des tirs, quel autre rôle pourrait profiter du budget ?',
 shock:'Une cible déjà occupée peut moins facilement se retourner contre une charge.',
 archer:'La portée ne suffit pas si le groupe est engagé avant ses premières volées.',
 gun:'Une ligne de vue obstruée peut annuler le gain d’un meilleur tireur.',
 artillery:'Qui peut intercepter une unité rapide pendant que les pièces tirent ?',
 mobile:'Une aile mobile isolée perd le soutien du centre. Vérifie son itinéraire de retour.',
 monster:'Un monstre isolé peut concentrer les tirs et les attaques anti-grandes cibles.',
 caster:'Quel effet manque à tes autres lanceurs, qui partagent les mêmes Vents ?',
 hero:'Compare son apport en bataille au rôle qu’il remplirait sur la carte de campagne.'
};
function guideSections(l){
 return TAB.flatMap(x=>x[0]==='skills'&&magicChoices(l).length?[x,['magic',l.race==='dwarfs'?'Runes':'Sorts']]:[x]);
}
function switchGuide(key){
 if(!guideSections(lord()).some(x=>x[0]===key))return;
 if(key==='skills')pickMember('lord');
 if(key==='magic'){
  state.tab='magic';
  if(!magicChoices(lord()).some(x=>x.id===state.skillChar)){pickMember(magicChoices(lord())[0]?.id||'lord')}
  render();
 }else setTab(key);
 scrollTop();
}

const KEEP_RULE={
 front:'Garde cette ligne tant que tes tireurs ont le temps de faire feu. Si elle rompt, renforce le secteur qui cède.',
 shock:'Si le choc échoue de face, attends le contact puis attaque de côté avant de recruter plus lourd.',
 archer:'Garde le tir en cloche si la ligne masque tes tirs directs. Face aux armures, compare la perforation.',
 gun:'Si le terrain bloque les tirs, dégage un couloir ou préfère un tir en cloche.',
 artillery:'Si tes pièces sont atteintes avant de tirer, ajoute une réserve avant une batterie supplémentaire.',
 mobile:'Si tu oublies les manœuvres, regroupe une aile et remplace les groupes difficiles à suivre.',
 monster:'Si les lances arrêtent tes charges, engage-les avec la ligne et décale le monstre.',
 hero:'Conserve-le si son soutien profite au noyau de ton armée.',
 caster:'Si les Vents manquent, garde les sorts qui changent le combat et évite les rôles en double.'
};
