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
function drawOverview(l){
 const r=rec(),all=available(l,tier(),blocked(),state.noDlc),phase=stageOf(state.turn);
 const magic=magicChoices(l),best=all.filter(u=>gradeFor(l,u)==='S').length;
 const shortcuts=[
 ['army','front','Armée',(sum(r.units)+1)+' / 20 · Composition et placement'],
 ['tiers','tiers','Unités',best===1?'1 unité de rang S accessible':best?best+' unités de rang S accessibles':'Comparer les rangs et rôles'],
 ['province','province','Bâtiments',specialProvince(l)?.title||'Capitale et villes secondaires'],
 ['skills','book','Compétences','Arbres et montures'],
 ['chars','hero','Personnages','Seigneurs, héros et spécialistes'],
 ['strategy','strategy','Tactiques','Campagne et formations 2D'],
 ...(magic.length?[['magic','caster',l.race==='dwarfs'?'Runes':'Sorts','Effets et choix des cibles']]:[]),
 ['battle','map','Assistant','Analyser une bataille']];
 const tips=[['Ma prochaine conquête sera-t-elle défendable ?', 'Compare le temps nécessaire pour revenir défendre ta province au gain de la conquête. '+(LORD_CAMPAIGN[l.id]||RACE_CAMPAIGN[l.race][1])],
 ['Qu’est-ce qui limite mon armée ?', armyInsight(tacticProfile(l,r.units))[1]],
 ['Que va changer ma prochaine amélioration ?', 'Compare le nombre de régiments qui en profiteront au coût de leur remplacement. Une unité vétérane qui remplit déjà son rôle peut rester utile. '+l.tip]];
 return drawDesk(l)+'<section class="study-home"><div class="section-title"><h2>Pour approfondir</h2><span class="note">'+phaseName[phase]+'</span></div><div class="portals">'+shortcuts.map(([tab,icon,name,hint])=>'<button class="portal" data-tab="'+tab+'">'+art(icon)+'<span><strong>'+esc(name)+'</strong><small>'+esc(hint)+'</small></span></button>').join('')+'</div><div class="study-bottom"><div><h3>Jouer '+esc(l.name)+'</h3><p>'+esc(l.tip)+'</p></div>'+question(...tips[phase])+'</div></section>';
}
function drawMagic(l){
 const choices=magicChoices(l),sel=choices.find(x=>x.id===state.skillChar)||choices[0];
 if(!sel)return '<p class="box">Aucun domaine documenté dans ce guide pour ce groupe de personnages.</p>';
 return '<section class="box">'+field('magicUser','Personnage',select('magicUser',choices.map(x=>[x.id,x.name]),sel.id))+drawSpellGuide(l,sel.c)+'<button class="secondary spaced" data-char="'+sel.id+'">Voir ses compétences</button></section>';
}
function spellLesson(spells){
 const tags=String(spells[0][2]||'').split(' ');
 const how=tags.includes('heal')?'Une unité de valeur qui combat encore peut profiter du soin. Sur une unité presque intacte, une partie de l’effet serait perdue.':
 tags.includes('infantry')?'Si les régiments se dispersent avant l’impact, la zone touche moins de cibles. Compare un groupe en mouvement à un groupe déjà fixé au contact et vérifie le risque pour tes alliés.':
 tags.includes('fast')?'Ralentir une cible est surtout utile si tes tireurs peuvent profiter du délai. Vérifie leur portée et leur ligne de vue.':
 'Compare le bénéfice immédiat à celui du sort suivant. Si la cible quitte le combat avant la fin de l’effet, tu perds une partie de sa valeur.';
 return question('Quand garder mes Vents de Magie ?',how+' Plusieurs lanceurs partagent la même réserve. '+spells[0][0]+' et '+spells[1][0]+' répondent-ils au même besoin ?');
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
function armyProfile(l,units,label){
 const p=tacticProfile(l,units),magic=!!(spellOptions(l,null).length||MIXED_SPELLS[l.id]||l.id==='kairos');
 const metrics=[['Ligne',p.front],['Tir',p.ranged],['Flanc',p.mobile],['Contre les grands',p.anti],['Choc et monstres',p.shock+p.monster],['Lanceurs',p.caster+Number(magic)]];
 const [title,why]=armyInsight(p);
 const artilleryTip=p.artillery?question('Mes pièces sont-elles protégées ?',p.front<=2?'Tu as peu d’unités de ligne. Si tes pièces sont attaquées, quelle unité peut intervenir sans exposer le reste de l’armée ? Une position près d’un obstacle peut réduire le nombre de côtés à surveiller.':'La première ligne couvre surtout l’avant. Si une unité rapide passe derrière, compare le temps nécessaire à ta réserve pour la rejoindre au temps qu’elle mettra à atteindre tes pièces.'):'';

 return '<section class="profile-box"><div class="box-head"><h3>Profil de l’armée</h3><small>'+esc(label)+'</small></div><div class="meters">'+metrics.map(([k,n])=>'<div><span>'+k+'</span><b>'+n+'</b><progress value="'+n+'" max="'+(p.total+1)+'">'+n+'</progress></div>').join('')+'</div>'+'<p class="note">Microgestion estimée · '+(p.mobile+p.caster+Number(magic)>=6?'élevée — alterne les ordres entre les ailes et les sorts':p.mobile+p.caster+Number(magic)>=3?'modérée — regroupe les unités mobiles':'limitée — surveille surtout le premier contact')+'</p>'+question(title,why)+artilleryTip+'<details class="how"><summary>Comment lire ce profil ?</summary><p>Chaque barre compte les unités concernées sur '+(p.total+1)+' emplacements occupés. Les catégories se recoupent. Le tir inclut l’artillerie, le flanc compte les unités mobiles. « Contre les grands » indique les réponses possibles du guide, sans garantir un bonus anti-large. Les lanceurs incluent le seigneur si sa magie est documentée. Ces effectifs ne mesurent ni les dégâts ni la résistance.</p></details></section>';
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
function illustratedRoster(l,units){
 const rows=Object.entries(units).sort(([a],[b])=>EMBLEMS.indexOf(getUnit(l,a).role)-EMBLEMS.indexOf(getUnit(l,b).role));
 function tile(u,n){
  return '<details class="troop"><summary>'+art(u?u.role:'command')+'<span><strong>'+n+' × '+esc(u?u.name:leaderName(l))+'</strong><small>'+(u?esc(ROLE[u.role].label)+' · Niv. '+ROMAN[u.tier]+packLabel(l,u):state.desk.index?'Commandant':'Seigneur légendaire')+'</small><small>'+esc(u?u.why:state.desk.index?charactersFor(l)[Number(force().leader)]?.why:l.desc)+'</small><span class="read-why">Évolution et détails</span></span>'+(u?grade(l,u):'')+'</summary><div>'+(u?altBox(l,u):'')+'<p>'+(u?esc(KEEP_RULE[u.role])+'</p><p>Recrutement possible · '+recruitmentHint(l,u.id)+ (viaRaiseDead(l,u.id)||alternativeHint(l,u.id)?'':' (rang de chaîne, 9.0.4, variante à vérifier)')+unitReference(l,u.id):esc(state.desk.index?charactersFor(l)[Number(force().leader)]?.skill:l.tip))+'</p><p>'+esc(u?ROLE_LESSONS[u.role]:state.desk.index?force().name:l.desc)+'</p></div></details>';
 }
 return '<div class="troops">'+tile(null,1)+rows.map(([id,n])=>tile(getUnit(l,id),n)).join('')+'</div>';
}
function cityChoice(l,role,rank){
 const focus=provinceFocus(l)[rank<3?0:rank===3?1:2];
 const why=role==='capital'?'Si tu peux déjà recruter les troupes utiles ailleurs à proximité, une seconde caserne mobilise un emplacement et du capital. Compare ce coût aux tours de déplacement économisés. Besoin à vérifier ici : '+focus+'.':
 role==='minor1'?'La croissance aide tant que les colonies ont encore des paliers utiles à atteindre. Quand les ressources de construction manquent davantage que la population, le revenu peut passer devant.':
 role==='minor2'?'Compare le coût de la construction au revenu supplémentaire par tour. Une amélioration peu rentable peut attendre si tu dois bientôt financer une armée.':
 'Combien de tours prendraient tes renforts ? Sur un passage menacé, une défense qui gagne ce délai peut valoir plus qu’un revenu supplémentaire.';
 return question('Dans quel cas changer de priorité ?',why);
}
function skillChoice(l,c){
 const p=tacticProfile(l,rec().units);
 if(c)return question('Pourquoi spécialiser ce personnage ?',characterRating(l,c,rec().units).why+' '+(spellOptions(l,c).length?'Compare ses sorts aux effets déjà disponibles avant de dépenser des points.':'Une compétence de bataille sert peu si tu utilises surtout ce personnage sur la carte de campagne.'));
 return question('Comment départager deux branches ?', 'La composition conseillée comprend '+p.front+' unités de ligne et '+p.ranged+' de tir ou d’artillerie. Vérifie les noms exacts des bénéficiaires d’un bonus rouge. S’il en touche peu, compare-le à une compétence personnelle ou de déplacement qui servirait à chaque tour.');
}
function guideSections(l){
 return TAB.flatMap(x=>x[0]==='skills'&&magicChoices(l).length?[x,['magic',l.race==='dwarfs'?'Runes':'Sorts']]:[x]);
}
function guideNav(l){
 const sections=guideSections(l);
 return '<nav class="tabs" aria-label="Sections du guide">'+sections.map(([key,label])=>'<button class="tab '+(state.tab===key?'active':'')+'" data-tab="'+key+'" aria-current="'+(state.tab===key?'page':'false')+'">'+label+'</button>').join('')+'</nav><div class="guide-picker"><button class="secondary" data-tab="home">Sommaire</button><select aria-label="Rubrique du guide" id="guide-section">'+options(sections,state.tab)+'</select></div>';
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
function matchupAdvice(l,r,enemy){
 const guns=l.id==='gelt'&&r.units.rocket&&r.units.helblaster;
 const note=l.id==='gelt'&&r.units.rocket===3?'<p class="note spaced">Troisième batterie facultative pour les rangs serrés. Si tu as déjà le Feu d’enfer, garde-le pour couvrir une trouée.</p>':guns?'<p class="note spaced">Les roquettes dispersent les rangs serrés. Le Feu d’enfer exige un couloir de tir dégagé. '+(r.units.rocket===2?'Réserve la troisième batterie aux masses d’infanterie.':'Concentre les tirs directs sur une grande cible à la fois.')+'</p>':'';
 if(state.enemy==='balanced'&&state.strategyEnemyFocus==='auto')return note;
 const base=deskPlan(l,{...force(),enemy:'balanced',strategyEnemyFocus:'auto'},state.desk.index);
 const changes=diffBuild(base.units,r.units);
 const names=changes.map(({id,n})=>(n>0?'+':'')+n+' '+getUnit(l,id).name).join(' · ');
 const match=Object.keys(r.units).map(id=>getUnit(l,id)).filter(u=>fit(u,enemy)).sort((a,b)=>fit(b,enemy)-fit(a,enemy))[0];
 const reason=changes.length?'Écart avec le plan polyvalent.':match?'La composition couvre déjà une partie de la menace.':'Garde cette base et ajuste le placement avant de recruter.';
 return note+'<div class="lesson spaced"><strong>'+esc(enemy.name)+' · '+esc(names||'Composition conservée')+'</strong><p>'+esc(enemy.why)+'</p><p>'+esc(reason)+' '+esc(enemy.tip||'')+'</p>'+
 changes.filter(x=>x.n>0).map(x=>'<p>'+esc(getUnit(l,x.id).name)+' — '+esc(getUnit(l,x.id).why)+'</p>').join('')+
 (!changes.length&&match?'<p>'+esc(match.name)+' — '+esc(match.why)+'</p>':'')+'</div>';
}
