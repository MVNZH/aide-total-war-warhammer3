"use strict";
// Small verified additions to the original character catalogue. Links support
// existence/role; tier letters below are editorial recommendations.
const ExtraChar=(name,role,why,skill,slug,dlc='')=>({...H(name,role,why,skill),source:'https://twdatabase.com/units/'+slug,dlc});
const EXTRA_CHARACTERS={
 empire:[
  ExtraChar('Ingénieur impérial','Héros — ingénieur','Soutient les formations de poudre et ajoute un personnage de tir.','Priorise les compétences de soutien aux armes de ton armée.','engineer','Thrones of Decay'),
  {...ExtraChar('Maître ingénieur impérial','Seigneur secondaire — ingénieur','Commande une autre armée spécialisée dans les tirs.','Soutien au tir avant les bonus personnels.','master-engineer','Thrones of Decay'),source:'https://twdatabase.com/dlc/thrones-of-decay-empire'},
  ExtraChar('Sorcier doré','Sorcier — Métal','Affaiblit les armures et bombarde les masses.','Searing Doom et Plague of Rust.','gold-wizard'),
  ExtraChar('Sorcier céleste','Sorcier — Cieux','Combine dégâts de zone et buffs de mêlée.','Wind Blast et Harmonic Convergence.','celestial-wizard'),
  ExtraChar('Sorcier gris','Sorcier — Ombres','Affaiblit les ennemis et punit les lignes denses.','Miasma et Penumbral Pendulum.','grey-wizard'),
  ExtraChar('Sorcier d’ambre','Sorcier — Bêtes','Renforce la ligne et apporte des dégâts de zone.','Flock of Doom et Wyssan’s Wildform.','amber-wizard'),
  ExtraChar('Sorcier d’améthyste','Sorcier — Mort','Permet de viser des personnages et d’affaiblir leur entourage.','Spirit Leech et Soulblight.','amethyst-wizard')
 ],
 dwarfs:[
  ExtraChar('Seigneur des runes','Seigneur secondaire — runes','Commandement et soutien runique sans Vents de magie conventionnels.','Runes de dégâts, ralentissement et protection selon son arbre.','runelord'),
  ExtraChar('Tueur de dragons','Héros de mêlée','Combattant spécialisé pour menacer les grandes cibles.','Survie et dégâts personnels.','dragon-slayer')
 ],
 skaven:[ExtraChar('Sorcier Eshin','Sorcier — Furtivité','Contrôle et repositionnement de groupes, notamment après la refonte de Skitterleap.','Black Whirlwind et Skitterleap.','eshin-sorcerer')],
 greenskins:[ExtraChar('Chaman gobelin de la nuit','Sorcier — Petite Waaagh!','Affaiblit les adversaires que les Gobelins peinent à affronter.','Itchy Nuisance et Curse of Da Bad Moon.','night-goblin-shaman')],
 kislev:[ExtraChar('Sorcière des forêts','Sorcier — Hag','Débuffs et contrôle pour protéger les formations de Kislev.','The Forbidden Fens et Curse of the Ancient Witch si domaine Hag.','hag-witch-hag')],
 elves:[ExtraChar('Grand mage de Vie','Seigneur secondaire — magie','Commande une autre armée autour des soins et du soutien.','Earth Blood et Regrowth.','archmage-life')],
 bretonnia:[ExtraChar('Prophétesse de la Vie','Seigneur secondaire — magie','Préserve les chevaliers chers en les soignant.','Earth Blood et Regrowth.','prophetess-life')],
 lizards:[ExtraChar('Slann Mage-Prêtre (Vie)','Seigneur secondaire — magie','Soutient les dinosaures coûteux et la ligne de Saurus.','Earth Blood et Regrowth.','slann-mage-priest-life')]
};
// Explicit judgments per race rather than assigning S to every generic hero.
// "S" means top priority for a fitting build, never universal availability.
const CHAR_GRADES={
 dwarfs:{'Seigneur nain':'A','Maître ingénieur':'S','Thane':'A','Forgerune':'A','Seigneur des runes':'A','Tueur de dragons':'B'},
 empire:{'Général de l’Empire':'A','Prêtre-guerrier':'A','Sorcier de jade':'S','Sorcier de lumière':'A','Sorcier flamboyant':'A','Capitaine impérial':'B','Ingénieur impérial':'S','Maître ingénieur impérial':'A','Sorcier doré':'A','Sorcier céleste':'A','Sorcier gris':'A','Sorcier d’ambre':'B','Sorcier d’améthyste':'A'},
 elves:{'Prince':'A','Noble':'A','Mage de Vie':'S','Mage de Feu':'A','Grand mage de Vie':'S'},
 cathay:{'Lord Magistrate':'A','Alchimiste':'S','Astromancien':'A','Seigneur Shugengan':'A'},
 skaven:{'Master Warlock':'S','Ingénieur technomage':'S','Prêtre de la peste':'S','Seigneur gris':'A','Sorcier Eshin':'B'},
 lizards:{'Saurus Old-Blood':'A','Vétéran Scarifié':'A','Seigneur Kroak':'S','Prêtre Skink':'A','Slann Mage-Prêtre (Vie)':'S'},
 vampires:{'Seigneur Vampire':'A','Nécromancien':'S','Roi Revenant':'A','Isabella (avec Vlad)':'S'},
 slaanesh:{'Héraut de Slaanesh':'A','Cultiste':'B','Alluress (Ombres)':'S','Alluress (Slaanesh)':'S'},
 khorne:{'Héraut de Khorne':'A','Bloodreaper':'S','Cultiste de Khorne':'A'},
 beastmen:{'Seigneur des bêtes':'A','Chaman Bray':'S','Gorebull':'A'},
 bretonnia:{'Seigneur bretonnien':'A','Paladin':'A','Damoiselle de la Vie':'S','Prophétesse de la Vie':'S'},
 chorfs:{'Sorcier-prophète':'S','Castellan infernal':'A','Sorcier démoniste':'S'},
 daemons:{'Héraut de Nurgle':'S','Héraut de Tzeentch':'S','Cultiste':'A'},
 darkelves:{'Dynaste':'A','Sorcière':'S','Matriarche':'A'},
 greenskins:{'Chef de guerre orque':'A','Chaman orque':'S','Chef orque noir':'A','Chaman gobelin de la nuit':'A'},
 kislev:{'Boyard':'A','Patriarche':'S','Damoiselle de givre':'S','Sorcière des forêts':'A'},
 norsca:{'Chef maraudeur':'A','Chaman-sorcier':'S','Skin Wolf Werekin':'A'},
 nurgle:{'Héraut de Nurgle':'A','Plagueridden':'S','Cultiste':'A'},
 ogres:{'Tyran':'A','Boucher':'S','Chasseur':'A'},
 tomb:{'Roi des tombes':'A','Prêtre liche':'S','Nécrotecte':'A'},
 tzeentch:{'Héraut de Tzeentch':'S','Iridescent Horror':'S','Cultiste':'A'},
 undead:{'Seigneur vampire':'A','Nécromancien':'S','Prêtre liche':'A'},
 coast:{'Amiral vampire':'A','Artilleur revenant':'S','Capitaine vampire':'S'},
 warriors:{'Seigneur du Chaos':'A','Héros exalté':'A','Sorcier du Chaos':'S'},
 wood:{'Seigneur sylvain':'A','Chanteuse de sorts':'S','Capitaine sylvain':'A'}
};
const CHAR_TIER_METHOD='https://guideannex.com/game/total-war-warhammer-3/mechanics/lords-vs-heroes/';
function characterRating(l,c,units){
 const roles=roleCount(l,units),shoot=(roles.archer||0)+(roles.gun||0)+(roles.artillery||0),name=c.name;
 let grade=CHAR_GRADES[l.race]?.[name]||c.grade||'A',why=c.why;
 if(['Maître ingénieur','Ingénieur impérial','Maître ingénieur impérial','Master Warlock','Ingénieur technomage','Artilleur revenant','Castellan infernal'].includes(name)){
  if(shoot>=5){grade='S';why+=' Particulièrement rentable avec '+shoot+' régiments de tir dans ce plan.'}
  else {grade='A';why+=' À privilégier quand ton armée aura davantage de tireurs.'}
 }
 if(l.id==='gelt'&&name==='Sorcier doré'){grade='B';why+=' Gelt couvre déjà ce domaine ; privilégie un rôle complémentaire.'}
 if(l.id==='ikit'&&name==='Ingénieur technomage'&&shoot>=5){grade='S'}
 if(l.id==='skarsnik'||l.id==='grom'){
  if(name==='Chaman gobelin de la nuit'){grade='S';why+=' Très adapté aux Gobelins et à leur besoin de soutien.'}
  if(name==='Chaman orque'||name==='Chef orque noir'){grade='B';why+=' Vérifie notamment les restrictions d’accès de ta campagne.'}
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
