"use strict";
// Small verified additions to the original character catalogue. Links support
// existence/role; tier letters below are editorial recommendations.
const ExtraChar=(name,role,why,skill,slug,dlc='')=>({...H(name,role,why,skill),source:'https://twdatabase.com/units/'+slug,dlc});
const EXTRA_CHARACTERS={
 empire:[
  ExtraChar('Ingénieur impérial','Héros — ingénieur','Soutient les formations de poudre et ajoute un personnage de tir.','Priorise les compétences de soutien aux armes de ton armée.','engineer','Thrones of Decay'),
  {...ExtraChar('Maître Ingénieur impérial','Seigneur secondaire — ingénieur','Commande une autre armée spécialisée dans les tirs.','Soutien au tir avant les bonus personnels.','master-engineer','Thrones of Decay'),source:'https://twdatabase.com/dlc/thrones-of-decay-empire'},
  ExtraChar('Sorcier d’Or','Sorcier — Métal','Affaiblit les armures et bombarde les masses.','Searing Doom et Plague of Rust.','gold-wizard'),
  ExtraChar('Sorcier Céleste','Sorcier — Cieux','Combine dégâts de zone et bonus de mêlée.','Wind Blast et Harmonic Convergence.','celestial-wizard'),
  ExtraChar('Sorcier Gris','Sorcier — Ombre','Affaiblit les ennemis et punit les lignes denses.','Miasma et Penumbral Pendulum.','grey-wizard'),
  ExtraChar('Sorcier d’Ambre','Sorcier — Bête','Renforce la ligne et apporte des dégâts de zone.','Flock of Doom et Wyssan’s Wildform.','amber-wizard'),
  ExtraChar('Sorcier d’Améthyste','Sorcier — Mort','Permet de viser des personnages et d’affaiblir leur entourage.','Spirit Leech et Soulblight.','amethyst-wizard')
 ],
 dwarfs:[
  ExtraChar('Seigneur des Runes','Seigneur secondaire — runes','Commandement et soutien runique sans Vents de Magie conventionnels.','Runes de dégâts, ralentissement et protection selon son arbre.','runelord'),
  ExtraChar('Tueur de Dragons','Héros de mêlée','Combattant spécialisé pour menacer les grandes cibles.','Survie et dégâts personnels.','dragon-slayer')
 ],
 skaven:[ExtraChar('Sorcier Eshin','Sorcier — Furtivité','Contrôle et repositionnement de groupes, notamment après la refonte de Skitterleap.','Black Whirlwind et Skitterleap.','eshin-sorcerer')],
 greenskins:[ExtraChar('Chaman Gobelin de la Nuit','Sorcier — Petite Waaagh!','Affaiblit les adversaires que les Gobelins peinent à affronter.','Itchy Nuisance et Curse of Da Bad Moon.','night-goblin-shaman')],
 kislev:[ExtraChar('Staraja vedma','Sorcier — Hag','Débuffs et contrôle pour protéger les formations de Kislev.','The Forbidden Fens et Curse of the Ancient Witch si domaine Hag.','hag-witch-hag')],
 elves:[ExtraChar('Archimage (Vie)','Seigneur secondaire — magie','Commande une autre armée autour des soins et du soutien.','Earth Blood et Regrowth.','archmage-life')],
 bretonnia:[ExtraChar('Prophétesse (Vie)','Seigneur secondaire — magie','Préserve les chevaliers chers en les soignant.','Earth Blood et Regrowth.','prophetess-life')],
 lizards:[ExtraChar('Prêtre-Mage Slann (Vie)','Seigneur secondaire — magie','Soutient les dinosaures coûteux et la ligne de Saurus.','Earth Blood et Regrowth.','slann-mage-priest-life')]
};
// Explicit judgments per race rather than assigning S to every generic hero.
// "S" means top priority for a fitting build, never universal availability.
const CHAR_GRADES={
 dwarfs:{'Seigneur nain':'A','Maître Ingénieur':'S','Thane':'A','Maître des Runes':'A','Seigneur des Runes':'A','Tueur de Dragons':'B'},
 empire:{'Général de l’Empire':'A','Prêtre-Guerrier':'A','Sorcier de Jade':'S','Sorcier Lumineux':'A','Sorcier Flamboyant':'A','Capitaine de l’Empire':'B','Ingénieur impérial':'S','Maître Ingénieur impérial':'A','Sorcier d’Or':'A','Sorcier Céleste':'A','Sorcier Gris':'A','Sorcier d’Ambre':'B','Sorcier d’Améthyste':'A'},
 elves:{'Prince':'A','Noble':'A','Mage (Vie)':'S','Mage (Feu)':'A','Archimage (Vie)':'S'},
 cathay:{'Seigneur Magistrat':'A','Alchimiste':'S','Astromancien':'A','Seigneur Shugengan au Sang de Dragon':'A'},
 skaven:{'Technomaître':'S','Technomage':'S','Prêtre de la Peste':'S','Prophète Gris':'A','Sorcier Eshin':'B'},
 lizards:{'Sang Ancien Saurus':'A','Vétéran Scarifié Saurus':'A','Seigneur Kroak':'S','Prêtre skink':'A','Prêtre-Mage Slann (Vie)':'S'},
 vampires:{'Seigneur Vampire':'A','Nécromancien':'S','Roi Revenant':'A','Isabella (avec Vlad)':'S'},
 slaanesh:{'Héraut de Slaanesh':'A','Cultiste':'B','Tentatrice (Ombres)':'S','Tentatrice (Slaanesh)':'S'},
 khorne:{'Héraut de Khorne':'A','Faucheur de Sang':'S','Cultiste de Khorne':'A'},
 beastmen:{'Seigneur des Bêtes':'A','Chaman Bray':'S','Chef Minotaure':'A'},
 bretonnia:{'Seigneur bretonnien':'A','Paladin':'A','Damoiselle (Vie)':'S','Prophétesse (Vie)':'S'},
 chorfs:{'Sorcier-Prophète':'S','Châtelain Infernal':'A','Sorcier Artisan démoniaque':'S'},
 daemons:{'Héraut de Nurgle':'S','Héraut de Tzeentch':'S','Cultiste':'A'},
 darkelves:{'Despote':'A','Sorcière':'S','Matriarche':'A'},
 greenskins:{'Chef de Guerre orque':'A','Chaman Orque':'S','Grand Chef Orque Noir':'A','Chaman Gobelin de la Nuit':'A'},
 kislev:{'Boyard':'A','Patriarche':'S','Demoiselle de Givre':'S','Staraja vedma':'A'},
 norsca:{'Chef de tribu Maraudeur':'A','Sorcier chaman':'S','Loup-garou écorcheur':'A'},
 nurgle:{'Héraut de Nurgle':'A','Pouacre':'S','Cultiste':'A'},
 ogres:{'Tyran':'A','Boucher':'S','Chasseur':'A'},
 tomb:{'Roi des Tombes':'A','Prêtre Liche':'S','Nécrotecte':'A'},
 tzeentch:{'Héraut de Tzeentch':'S','Horreur irisée':'S','Cultiste':'A'},
 undead:{'Seigneur Vampire':'A','Nécromancien':'S','Prêtre Liche':'A'},
 coast:{'Amiral de la flotte vampire':'A','Artilleur revenant':'S','Capitaine de flotte vampire':'S'},
 warriors:{'Seigneur du Chaos':'A','Héros Exalté':'A','Sorcier du Chaos':'S'},
 wood:{'Seigneur Sylvain':'A','Enchanteur':'S','Capitaine de Clairière':'A'}
};
const CHAR_TIER_METHOD='https://guideannex.com/game/total-war-warhammer-3/mechanics/lords-vs-heroes/';
function characterRating(l,c,units){
 const roles=roleCount(l,units),shoot=(roles.archer||0)+(roles.gun||0)+(roles.artillery||0),name=c.name;
 let grade=CHAR_GRADES[l.race]?.[name]||c.grade||'A',why=c.why;
 if(['Maître Ingénieur','Ingénieur impérial','Maître Ingénieur impérial','Technomaître','Technomage','Artilleur revenant','Châtelain Infernal'].includes(name)){
  if(shoot>=5){grade='S';why+=' Particulièrement rentable avec '+shoot+' régiments de tir dans ce plan.'}
  else {grade='A';why+=' À privilégier quand ton armée aura davantage de tireurs.'}
 }
 if(l.id==='gelt'&&name==='Sorcier d’Or'){grade='B';why+=' Gelt couvre déjà ce domaine ; privilégie un rôle complémentaire.'}
 if(l.id==='ikit'&&name==='Technomage'&&shoot>=5){grade='S'}
 if(l.id==='skarsnik'||l.id==='grom'){
  if(name==='Chaman Gobelin de la Nuit'){grade='S';why+=' Très adapté aux Gobelins et à leur besoin de soutien.'}
  if(name==='Chaman Orque'||name==='Grand Chef Orque Noir'){grade='B';why+=' Vérifie notamment les restrictions d’accès de ta campagne.'}
 }
 if(l.id==='valkia'&&name==='Sorcier du Chaos')grade='B';
 if(c.notes?.[l.id]){grade=c.notes[l.id][0];why+=' '+c.notes[l.id][1]}
 if(state.noDlc&&charDlc(l,c)){grade='B';why+=' DLC signalé : non prioritaire avec ton filtre actuel.'}
 if(name==='Seigneur Kroak')why+=' Unique, à obtenir par la campagne ; ne peut pas être recruté en série.';
 if(name==='Isabella (avec Vlad)')why+=' Uniquement dans la configuration de campagne correspondante.';
 if(c.role.includes('Seigneur secondaire'))why+=' À recruter pour commander une autre armée, pas comme héros de celle-ci.';
 return {grade,why};
}
function characterTierRows(l,chars,units){
 return chars.map((c,index)=>({c,index,...characterRating(l,c,units)})).filter(x=>x.c.name!=='Aucun sorcier').sort((a,b)=>['S','A','B'].indexOf(a.grade)-['S','A','B'].indexOf(b.grade));
}
function drawCharacterTiers(l,chars){
 const rows=characterTierRows(l,chars,rec().units);
 return '<div class="section-title"><h2>Personnages · tier list</h2></div><p class="note">S : priorité pour ce build · A : très bon · B : situationnel. Tous les types sont comparés selon leur apport à la campagne, pas leur duel en mêlée.</p><div class="box spaced"><div class="box-head"><div><h3>'+esc(l.name)+'</h3><p class="small-text">Seigneur de campagne déjà choisi</p></div><button class="secondary char-skill-button" data-char="lord">Compétences</button></div><p class="small-text">'+esc(l.tip)+'</p></div><div class="tiers spaced">'+['S','A','B'].map(g=>{
  const list=rows.filter(x=>x.grade===g);
  return list.length?'<div class="tier-row"><span class="tier-rank '+g+'">'+g+'</span><div class="tier-content">'+list.map(({c,index,why})=>'<div class="tier-asset char-tier-asset"><div class="unit-title">'+esc(c.name)+'<small>'+esc(c.role)+(charDlc(l,c)?' · DLC '+esc(charDlc(l,c)):'')+'</small><p class="tier-why">'+esc(why)+'</p>'+(c.source?'<a class="note highlight" href="'+safeHref(c.source)+'" target="_blank" rel="noopener noreferrer">Fiche personnage</a>':'')+'</div><button class="secondary char-skill-button" data-char="'+index+'" aria-label="Compétences de '+esc(c.name)+'">Compétences</button></div>').join('')+'</div></div>':'';
 }).join('')+'</div>'+(l.race==='khorne'?'<p class="note spaced">Khorne n’a pas de sorcier conventionnel : privilégie le soutien de mêlée.</p>':'')+'<details class="evidence-detail spaced"><summary>Comment sont évalués les personnages ?</summary><div class="evidence-body"><p class="note">Sélection non exhaustive, notes éditoriales d’après le rôle, la synergie du seigneur et la composition recommandée. S ne signifie ni obligatoire, ni accessible sans DLC ou quête. Les deux types de seigneurs et héros diffèrent : un seigneur secondaire dirige une nouvelle armée. Plusieurs sorciers partagent la réserve de magie.</p><p class="note"><a href="'+safeHref(CHAR_TIER_METHOD)+'" target="_blank" rel="noopener noreferrer">Guide de recrutement des personnages</a> · <a href="'+safeHref('https://wh3.ninja/races/'+getRace(l).slug)+'" target="_blank" rel="noopener noreferrer">Données de la race</a>. Pas de taux de victoire ni de validation en jeu.</p></div></details>';
}
