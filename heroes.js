"use strict";
/* Personnages de l’armée conseillée, pour chaque seigneur. Choix du guide.
   Règle : un lanceur et un héros de mêlée ou de soutien. La magie du seigneur compte : on prend un autre domaine que le sien.
   Accès, niveaux et domaines : fichiers du jeu 9.0.6 (recruit.js, characters.js, spells.js). */
// Rôle de chaque domaine de magie, puis ce que le lanceur apporte.
const LORE_JOBS={
 life:['Soin','soigne tes unités les plus chères'],vampires:['Soin','soigne et relève tes morts'],nurgle:['Soin','soigne tes gros régiments'],maw:['Soin','soigne tes monstres et tes Ogres'],vcoast:['Soin','soigne et relève tes morts'],
 light:['Contrôle','retient l’ennemi sous tes coups'],ice:['Contrôle','ralentit l’ennemi pendant que tu tires'],
 shadows:['Affaiblissement','affaiblit la cible que tu veux abattre'],littlewaaagh:['Affaiblissement','affaiblit les ennemis trop solides pour tes Gobelins'],
 nehekhara:['Renfort magique','renforce tes régiments au bon moment'],wild:['Renfort magique','renforce tes troupes et affaiblit l’ennemi'],bigwaaagh:['Renfort magique','renforce tes Orques et frappe les groupes'],
 fire:['Dégâts de zone','brûle les groupes d’infanterie'],heavens:['Dégâts de zone','frappe les groupes ennemis'],tempest:['Dégâts de zone','frappe les groupes ennemis et renforce ta ligne'],metal:['Dégâts et anti-armure','perce les unités blindées'],
 ruin:['Dégâts de zone','frappe les groupes ennemis'],plague:['Dégâts et invocation','frappe les groupes et invoque des rats pour bloquer'],dark:['Dégâts de zone','frappe les groupes ennemis'],hashut:['Dégâts de zone','frappe les groupes ennemis'],
 tzeentch:['Dégâts de zone','frappe les groupes ennemis'],deep:['Dégâts et invocation','frappe les groupes et invoque de l’aide'],death:['Dégâts ciblés','tue les personnages et les grandes cibles'],itza:['Dégâts de zone','ravage les groupes que ta ligne retient']};
// Héros sans domaine de magie.
const HERO_JOBS={
 'Thane':['Mêlée','bloque une menace dans ta ligne'],'Maître Ingénieur':['Soutien au tir','rend tes tireurs et tes canons plus efficaces'],'Maître des Runes':['Soutien runique','aide ta ligne avec ses runes, sans Vents de Magie'],
 'Prêtre-Guerrier':['Soutien de mêlée','aide ta ligne avec ses prières'],'Répurgateur':['Tueur de personnages','désigne un chef ennemi à tes tireurs'],'Ingénieur impérial':['Soutien au tir','soutient tes tireurs et tes canons'],'Capitaine de l’Empire':['Mêlée','protège tes tireurs'],'Noble':['Mêlée','intercepte ce qui menace ta ligne'],
 'Gardien des Portes':['Tir et tenue de ligne','tient ta ligne et abat les cibles importantes'],'Chef':['Mêlée','aide ta ligne à tenir'],'Assassin':['Tueur de personnages','tue les seigneurs isolés'],'Maître de Meute':['Soutien des monstres','renforce tes monstres'],
 'Vétéran Scarifié Saurus':['Mêlée','bloque ou chasse les grosses menaces'],'Roi Revenant':['Mêlée','renforce un point de ta ligne'],'Isabella (avec Vlad)':['Soin','combat aux côtés de Vlad et relève tes morts'],
 'Faucheur de Sang':['Mêlée','renforce ton groupe d’assaut'],'Cultiste de Khorne':['Soutien de mêlée','accompagne ton groupe d’assaut'],'Cultiste':['Soutien de mêlée','accompagne ta ligne'],
 'Patriarche':['Soutien de mêlée','aide tes troupes à tenir'],'Héros Exalté':['Mêlée','bloque les grandes menaces'],'Chasseur':['Anti-grandes cibles','traque les grandes menaces'],'Châtelain Infernal':['Soutien au tir','protège et soutient tes tireurs'],
 'Grand Chef Orque Noir':['Mêlée','bloque l’ennemi au contact'],'Grand Chef gobelin':['Mêlée','mène tes Gobelins'],'Paladin':['Mêlée','bloque l’ennemi et mène tes charges'],'Chef Minotaure':['Mêlée','bloque les cibles au contact'],
 'Capitaine de Clairière':['Soutien au tir','soutient tes archers'],'Loup-garou écorcheur':['Mêlée mobile','va vite éliminer une menace'],'Noble Fimir':['Anti-grandes cibles','combat les grandes cibles et se régénère'],
 'Matriarche':['Soutien de mêlée','renforce tes unités au contact'],'Maître':['Mêlée','ancre ta ligne'],'Nécrotecte':['Soutien des constructions','soutient tes constructions'],'Artilleur revenant':['Soutien au tir','renforce tes armes à feu']};
// Un héros peut changer de rôle selon l’armée : Drycha n’a pas d’archers.
const LORD_HERO_JOBS={drycha:{'Capitaine de Clairière':['Mêlée','se bat au contact, à côté de tes esprits']}};
// Seigneurs qui n’ont qu’un soin, malgré leur propre magie.
const SECOND_HEAL='Ton seigneur n’a qu’un soin parmi ses sorts : un vrai soigneur reste utile.';
const LEVEL3='Aucun héros sans une ville de niveau III';
/* Par race, en « Nom@domaine ». * : tous les seigneurs. m : milieu et fin.
   e : début ; none : raison d’une armée sans personnage au début ; note : une phrase de plus ; alt : remplaçant sans le DLC. */
const CHAR_PLANS={
 dwarfs:{'*':{e:['Thane'],m:['Maître Ingénieur','Maître des Runes'],note:'Les Nains n’ont pas de sorcier : prends deux héros aux rôles différents.'},thorek:{e:['Maître Ingénieur'],m:['Maître Ingénieur','Thane'],note:'Les Nains n’ont pas de sorcier, et Thorek apporte déjà les runes.'},ungrim:{m:['Thane','Maître des Runes']},malakai:{e:['Maître Ingénieur']}},
 empire:{'*':{e:['Prêtre-Guerrier'],m:['Sorcier de Jade@life','Prêtre-Guerrier']},volkmar:{e:['Capitaine de l’Empire'],m:['Sorcier de Jade@life','Capitaine de l’Empire'],note:'Volkmar soutient déjà ta ligne avec ses prières : prends un combattant.'},wulfhart:{e:['Capitaine de l’Empire'],m:['Sorcier de Jade@life','Capitaine de l’Empire']},todbringer:{e:['Capitaine de l’Empire'],m:['Sorcier de Jade@life','Capitaine de l’Empire']}},
 elves:{'*':{e:['Noble'],m:['Mage (Vie)@life','Noble']},teclis:{note:SECOND_HEAL},alarielle:{m:['Mage (Feu)@fire','Noble']},eltharion:{m:['Mage (Feu)@fire','Noble']}},
 cathay:{'*':{none:LEVEL3+'.',m:['Alchimiste@metal','Gardien des Portes'],alt:{'Gardien des Portes':'Astromancien@heavens'},note:'Sans le DLC du Gardien des Portes, Cathay n’a pas de héros de mêlée : prends un second lanceur, d’un autre domaine.'},zhao:{m:['Astromancien@heavens','Gardien des Portes'],alt:{'Gardien des Portes':'Alchimiste@metal'}},bhashiva:{m:['Prêche-Griffe@life','Gardien des Portes'],alt:{'Gardien des Portes':'Astromancien@heavens'}}},
 skaven:{'*':{e:['Chef'],m:['Prêtre de la Peste@plague','Chef']},skrolk:{m:['Technomage@ruin','Chef']},tretch:{m:['Technomage@ruin','Chef']},thanquol:{m:['Technomage@ruin','Chef'],note:'Thanquol a déjà la Ruine et la Peste. Le Technomage vient surtout pour aider tes tireurs.'},snikch:{e:['Assassin'],m:['Technomage@ruin','Assassin']},throt:{m:['Prêtre de la Peste@plague','Maître de Meute']}},
 lizards:{'*':{e:['Vétéran Scarifié Saurus'],m:['Prêtre skink@heavens','Vétéran Scarifié Saurus']},gorrok:{m:['Seigneur Kroak@itza','Vétéran Scarifié Saurus'],note:'Kroak est unique. Tant que tu ne l’as pas, prends un Prêtre skink.'}},
 vampires:{'*':{e:['Roi Revenant'],m:['Vampire@shadows','Roi Revenant']},vlad:{e:['Isabella (avec Vlad)'],m:['Isabella (avec Vlad)','Roi Revenant'],note:'Isabella est unique et lance aussi des sorts : pas besoin d’un autre lanceur.'},ghorst:{m:['Nécromancien@vampires','Roi Revenant'],note:SECOND_HEAL},neferata:{m:['Nécromancien@vampires','Roi Revenant'],note:SECOND_HEAL}},
 slaanesh:{'*':{e:['Cultiste'],m:['Tentatrice (Ombres)@shadows','Cultiste']}},
 khorne:{'*':{e:['Faucheur de Sang'],m:['Faucheur de Sang','Cultiste de Khorne'],note:'Khorne n’a pas de sorcier : prends deux héros aux rôles différents.'}},
 kislev:{'*':{e:['Patriarche'],m:['Demoiselle de Givre@ice','Patriarche']},katarin:{m:['Demoiselle de Givre@tempest','Patriarche']},ostankya:{m:['Staraja vedma@shadows','Patriarche']}},
 nurgle:{'*':{e:['Cultiste'],m:['Pouacre@nurgle','Cultiste'],note:'Le Pouacre demande un gisement de gemmes ou d’or. Sans gisement, garde un régiment de plus.'},kugath:{m:['Pouacre@death','Cultiste']}},
 tzeentch:{'*':{e:['Cultiste'],m:['Horreur irisée@metal','Cultiste']}},
 daemons:{'*':{none:'Aucun héros avant 550 points de gloire.',m:['Pouacre@nurgle','Faucheur de Sang'],note:'Chacun demande 550 points de gloire de son dieu. Si un seul est ouvert, prends-le et garde un régiment de plus.'}},
 warriors:{'*':{e:['Héros Exalté'],m:['Sorcier du Chaos@shadows','Héros Exalté']},belakor:{m:['Sorcier du Chaos@fire','Héros Exalté']},valkia:{m:['Héros Exalté'],mnote:'Khorne refuse la magie, et Valkia combat déjà en première ligne : un seul héros suffit.'}},
 ogres:{'*':{e:['Boucher@maw'],m:['Boucher@maw','Chasseur']},skrag:{e:['Chasseur'],m:['Ventre-feu@fire','Chasseur']}},
 chorfs:{'*':{e:['Châtelain Infernal'],m:['Sorcier Artisan démoniaque@hashut','Châtelain Infernal']},astragoth:{m:['Sorcier Artisan démoniaque@metal','Châtelain Infernal']},drazhoath:{m:['Sorcier Artisan démoniaque@death','Châtelain Infernal']}},
 greenskins:{'*':{e:['Grand Chef Orque Noir'],m:['Chaman Orque@bigwaaagh','Grand Chef Orque Noir']},wurrzag:{m:['Chaman Gobelin de la Nuit@littlewaaagh','Grand Chef Orque Noir']},skarsnik:{e:['Grand Chef gobelin'],m:['Chaman Gobelin de la Nuit@littlewaaagh','Grand Chef gobelin']},grom:{e:['Grand Chef gobelin'],m:['Chaman Gobelin de la Nuit@littlewaaagh','Grand Chef gobelin']}},
 bretonnia:{'*':{e:['Paladin'],m:['Damoiselle (Vie)@life','Paladin']},fay:{m:['Damoiselle (Bête ou Cieux)@heavens','Paladin']}},
 beastmen:{'*':{e:['Chaman Bray@shadows'],m:['Chaman Bray@shadows','Chef Minotaure']},malagor:{e:['Chef Minotaure'],m:['Chaman Bray@wild','Chef Minotaure']}},
 wood:{'*':{e:['Capitaine de Clairière'],m:['Enchanteur@life','Capitaine de Clairière']},drycha:{m:['Hamadryade malveillante@life','Capitaine de Clairière']}},
 norsca:{'*':{none:LEVEL3+', à part le Noble Fimir (DLC de Sayl).',m:['Sorcier chaman@death','Loup-garou écorcheur']},sayl:{e:['Noble Fimir'],m:['Sorcier chaman@metal','Loup-garou écorcheur']}},
 darkelves:{'*':{none:LEVEL3+' ou une Arche noire de niveau II. Si tu as déjà cette Arche, prends une Matriarche.',m:['Sorcière@dark','Matriarche']},malekith:{m:['Sorcière@shadows','Matriarche']},morathi:{m:['Sorcière@fire','Matriarche']},malus:{e:['Maître'],m:['Sorcière@dark','Maître']}},
 tomb:{'*':{none:'Chaque héros demande une recherche payée en jarres canopes : tes régiments passent d’abord.',m:['Prêtre Liche@nehekhara','Nécrotecte']},settra:{m:['Prêtre Liche@light','Nécrotecte']},khatep:{m:['Prêtre Liche@light','Nécrotecte']}},
 coast:{'*':{none:LEVEL3+' ou un navire de niveau II. Si tu as déjà ce navire, prends un Artilleur revenant.',m:['Capitaine de flotte vampire@vcoast','Artilleur revenant']},noctilus:{m:['Capitaine de flotte vampire@deep','Artilleur revenant']}},
 undead:{'*':{e:['Roi Revenant'],m:['Prêtre Liche@nehekhara','Roi Revenant']}}
};
/* Héros qui ne viennent pas d’un bâtiment ordinaire : texte court, puis phrase complète. */
const HERO_ACCESS={
 'kislev|Demoiselle de Givre':['Cour de Givre','Cour de Givre : lance sa formation avant d’en avoir besoin.'],
 'nurgle|Pouacre':['camp de Cultistes','Camp de Cultistes, sur un gisement de gemmes ou d’or.'],
 'tomb|Prêtre Liche':['recherche','Recherche « Sacerdoce de Ptra », puis les autres Sacerdoces pour en avoir plus.'],
 'tomb|Nécrotecte':['recherche','Recherche « Apprentissage de Pehenna », puis les autres Apprentissages pour en avoir plus.'],
 'daemons|Faucheur de Sang':['gloire 550 Khorne','550 points de gloire de Khorne.'],
 'daemons|Pouacre':['gloire 550 Nurgle','550 points de gloire de Nurgle.'],
 'lizards|Seigneur Kroak':['héros unique','Héros unique, à obtenir pendant la campagne.'],
 'vampires|Isabella von Carstein':['héros unique','Héros unique, liée à Vlad.']
};
const heroAccess=(l,u)=>HERO_ACCESS[l.race+'|'+u?.name];
/* Remplit ARMY_CHARS et place ces personnages dans les armées. Une place prise vient toujours du régiment le plus nombreux. */
function applyArmyChars(){
 for(const l of LORDS){
  if(ARMY_CHARS[l.id])continue;
  const race=CHAR_PLANS[l.race],set={...race['*'],...race[l.id]},list=charactersFor(l),staff=extraStaff(l),plan={roles:{},names:{},text:{},phases:[],alt:{}};
  const unitId=name=>getRace(l).units.find(u=>['hero','caster'].includes(u.role)&&staffMatches(u,name))?.id||staff.find(u=>u.name===name)?.id;
  const pick=code=>{const [name,lore]=code.split('@'),c=list.find(c=>c.name===name),id=unitId(name);if(!c||!id)throw Error('personnage introuvable '+l.id+' '+name);
   const job=lore?LORE_JOBS[lore]:LORD_HERO_JOBS[l.id]?.[name]||HERO_JOBS[name];plan.roles[id]=[job[0]+(lore&&name!=='Seigneur Kroak'?' ('+SPELL_LORES[lore].label.replace(' (côte)','')+')':''),1,lore];plan.names[id]=name;plan.text[id]=name+' : '+job[1]+'.';return id};
  for(const [from,to] of Object.entries(set.alt||{}))plan.alt[pick(from)]=pick(to);
  const own=spellOptions(l,null),casts=own.length?'Ton seigneur lance déjà des sorts : '+own.map(k=>SPELL_LORES[k].label).join(' et ')+'. Ton lanceur apporte un autre domaine.':MIXED_SPELLS[l.id]?'Ton seigneur a déjà ses propres sorts.':'';
  [set.e||[],set.m,set.m].forEach((codes,phase)=>{
   const units={...l.builds[phase]},chars=codes.map(pick);let free=0;
   const line=id=>!['hero','caster'].includes(getUnit(l,id).role);
   for(const id of Object.keys(units))if(!line(id)){free+=units[id];delete units[id]}
   const most=()=>Object.keys(units).sort((a,b)=>units[b]-units[a])[0];
   if(free)units[most()]+=free;
   const gave={};for(const id of chars){const from=most();units[from]--;gave[from]=(gave[from]||0)+1;units[id]=1}
   l.builds[phase]=units;
   const magic=codes.some(c=>c.includes('@')),note=(phase?set.mnote||set.note:chars.length?'Un seul personnage au début : garde ton or pour les régiments.':'')||'';
   plan.phases.push({why:chars.length?'':set.none,casts:magic?casts:'',note,gave});
  });
  if(set.alt){const swaps=ARMY_ALT[l.id]=[...(ARMY_ALT[l.id]||[0,0,0])];[1,2].forEach(i=>{swaps[i]={...(swaps[i]||{}),...plan.alt}})}
  ARMY_CHARS[l.id]=plan;
 }
}
applyArmyChars();
/* Tes armées suivantes : une ligne par armée, [début, milieu, fin], null quand elle n’a pas encore sa place. Choix du guide.
   Des personnages différents dans chaque armée : chaque type de héros a un nombre de places limité. */
const NEXT_ARMIES={
 gelt:{
  intro:'Gelt reste dans la première. Les étiquettes montrent ce qui change par rapport à elle.',
  places:'Le bonus de Gelt (+5 en Vents de Magie par sorcier) vaut aussi ici. Chaque sorcier demande une place : les Collèges de Magie en donnent, puis le Campus des Sorciers.',
  armies:[
   {job:'Tenir tes villes',chief:['Général de l’Empire'],cast:'Sorcier Flamboyant@fire',hero:['Capitaine de l’Empire'],
    units:[{spears:8,cross:7,mortar:2,knights:1},{halberds:7,cross:6,mortar:2,knights:2},{halberds:7,guns:5,cannon:2,helblaster:1,reik:2}],
    why:'Des régiments moins chers, faits pour attendre l’ennemi pendant que Gelt attaque.',
    when:'Une ville est exposée quand Gelt part, et ton revenu reste positif avec cette armée en plus.'},
   {job:'Prendre des villes',chief:['Maître Ingénieur impérial','Général de l’Empire'],cast:'Sorcier Céleste@heavens',hero:['Ingénieur impérial','Répurgateur'],
    units:[null,{greatswords:4,halberds:4,cross:3,cannon:4,reik:2},{greatswords:5,halberds:3,guns:3,cannon:2,helblaster:1,demi:3}],
    why:'Les canons frappent de loin, puis les Joueurs d’Épée vont au contact.',
    when:'Un deuxième front s’ouvre, et tes villes sont déjà gardées par la 2e armée.'}]}
};
/* Chaque armée suivante passe par le même calcul que la première : niveau, DLC et adversaire comptent aussi. */
function nextArmies(l){
 const plan=NEXT_ARMIES[l.id],phase=stageOf(state.turn);if(!plan)return [];
 const first=rec().units,list=charactersFor(l),staff=extraStaff(l);
 const packs=name=>charDlc(l,list.find(c=>c.name===name)),owned=name=>!packs(name)||!state.noDlc&&!charPacks(list.find(c=>c.name===name)).every(k=>missingPacks.has(k));
 const spare=(names,name)=>packs(name)?names.find(n=>!packs(n)):'';
 return plan.armies.filter(a=>a.units[phase]).map(a=>{
  const hero=a.hero.find(owned),chars=[a.cast,phase?hero:null].filter(Boolean).map(code=>{
   const [name,lore]=code.split('@'),id=getRace(l).units.find(u=>['hero','caster'].includes(u.role)&&staffMatches(u,name))?.id||staff.find(u=>u.name===name).id;
   return {id,name,dlc:packs(name),other:name===hero?spare(a.hero,name):'',role:lore?LORE_JOBS[lore][0]+' ('+SPELL_LORES[lore].label+')':HERO_JOBS[name][0]};
  });
  const recipe={...a.units[phase],...Object.fromEntries(chars.map(c=>[c.id,1]))};
  const r=planFor({...l,builds:l.builds.map(()=>recipe),staffIds:chars.map(c=>c.id)},state.turn,state.enemy);
  const chief=a.chief.find(owned);
  return {job:a.job,why:a.why,when:a.when,chief,dlc:packs(chief),other:spare(a.chief,chief),chars,units:r.units,unfilled:r.unfilled,diff:diffBuild(first,r.units)};
 });
}
