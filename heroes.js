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
 beasts:['Renfort de mêlée','renforce tes troupes au contact'],slaanesh:['Contrôle','ralentit la cible avant ta charge'],oracle:['Soin et dégâts','mélange un soin et des dégâts'],
 ruin:['Dégâts de zone','frappe les groupes ennemis'],plague:['Dégâts et invocation','frappe les groupes et invoque des rats pour bloquer'],dark:['Dégâts de zone','frappe les groupes ennemis'],hashut:['Dégâts de zone','frappe les groupes ennemis'],
 tzeentch:['Dégâts de zone','frappe les groupes ennemis'],deep:['Dégâts et invocation','frappe les groupes et invoque de l’aide'],death:['Dégâts ciblés','tue les personnages et les grandes cibles'],itza:['Dégâts de zone','ravage les groupes que ta ligne retient']};
// Héros sans domaine de magie.
const HERO_JOBS={
 'Thane':['Mêlée','bloque une menace dans ta ligne'],'Maître Ingénieur':['Soutien au tir','rend tes tireurs et tes canons plus efficaces'],'Maître des Runes':['Soutien runique','aide ta ligne avec ses runes, sans Vents de Magie'],
 'Prêtre-Guerrier':['Soutien de mêlée','aide ta ligne avec ses prières'],'Répurgateur':['Tueur de personnages','désigne un chef ennemi à tes tireurs'],'Ingénieur':['Soutien au tir','soutient tes tireurs et tes canons'],'Capitaine de l’Empire':['Mêlée','protège tes tireurs'],'Noble':['Mêlée','intercepte ce qui menace ta ligne'],
 'Gardien des Portes':['Tir et tenue de ligne','tient ta ligne et abat les cibles importantes'],'Chef':['Mêlée','aide ta ligne à tenir'],'Assassin':['Tueur de personnages','tue les seigneurs isolés'],'Maître de Meute':['Soutien des monstres','renforce tes monstres'],
 'Vétéran Scarifié Saurus':['Mêlée','bloque ou chasse les grosses menaces'],'Roi Revenant':['Mêlée','renforce un point de ta ligne'],'Isabella (avec Vlad)':['Soin','combat aux côtés de Vlad et relève tes morts'],
 'Faucheur de Sang':['Mêlée','renforce ton groupe d’assaut'],'Cultiste de Khorne':['Soutien de mêlée','accompagne ton groupe d’assaut'],'Cultiste':['Soutien de mêlée','accompagne ta ligne'],
 'Patriarche':['Soutien de mêlée','aide tes troupes à tenir'],'Héros Exalté':['Mêlée','bloque les grandes menaces'],'Chasseur':['Anti-grandes cibles','traque les grandes menaces'],'Châtelain Infernal':['Soutien au tir','protège et soutient tes tireurs'],
 'Grand Chef Orque Noir':['Mêlée','bloque l’ennemi au contact'],'Grand Chef gobelin':['Mêlée','mène tes Gobelins'],'Paladin':['Mêlée','bloque l’ennemi et mène tes charges'],'Chef Minotaure':['Mêlée','bloque les cibles au contact'],
 'Capitaine de Clairière':['Soutien au tir','soutient tes archers'],'Loup-garou écorcheur':['Mêlée mobile','va vite éliminer une menace'],'Noble Fimir':['Anti-grandes cibles','combat les grandes cibles et se régénère'],
 'Matriarche':['Soutien de mêlée','renforce tes unités au contact'],'Maître':['Mêlée','ancre ta ligne'],'Nécrotecte':['Soutien des constructions','soutient tes constructions'],'Artilleur revenant':['Soutien au tir','renforce tes armes à feu'],
 'Tueur de Dragons':['Anti-grandes cibles'],'Demoiselle d’honneur':['Tir mobile'],'Chef skink':['Soutien des Skinks'],'Banshee':['Blocage'],'Tourmenteur Mourngul':['Mêlée mobile'],'Pèlerin Noir':['Mêlée mobile'],
 'Héros Exalté de Slaanesh':['Mêlée'],'Héros Exalté de Khorne':['Mêlée'],'Héros Exalté de Nurgle':['Mêlée'],'Héros Exalté de Tzeentch':['Mêlée'],'Cogneur':['Mêlée'],'Taur’ruk Centaure-Taureau':['Mêlée mobile'],
 'Grand Chef gobelin de la Nuit':['Mêlée'],'Chef Homme-bête':['Soutien de mêlée'],'Tireur embusqué':['Tueur de personnages'],'Assassin khainite':['Tueur de personnages'],'Prince des Tombes':['Mêlée'],'Héraut des Tombes':['Garde du corps'],
 'Gotrek':['Anti-grandes cibles','abat les monstres et les seigneurs qui arrivent sur ta ligne'],'Félix':['Mêlée','combat à côté de Gotrek et tient contre l’infanterie']};
// Un héros peut changer de rôle selon l’armée : Drycha n’a pas d’archers.
const LORD_HERO_JOBS={drycha:{'Capitaine de Clairière':['Mêlée','se bat au contact, à côté de tes esprits']}};
// Seigneurs qui n’ont qu’un soin, malgré leur propre magie.
const SECOND_HEAL='Ton seigneur n’a qu’un soin parmi ses sorts : un vrai soigneur reste utile.';
const LEVEL3='Aucun héros sans une ville de niveau III';
/* Par race, en « Nom@domaine ». * : tous les seigneurs. m : milieu et fin.
   e : début ; none : raison d’une armée sans personnage au début ; note : une phrase de plus ; alt : remplaçant sans le DLC. */
const CHAR_PLANS={
 dwarfs:{'*':{e:['Thane'],m:['Maître Ingénieur','Maître des Runes'],note:'Les Nains n’ont pas de sorcier : prends deux héros aux rôles différents.'},thorek:{e:['Maître Ingénieur'],m:['Maître Ingénieur','Thane'],note:'Les Nains n’ont pas de sorcier, et Thorek apporte déjà les runes.'},ungrim:{m:['Thane','Maître des Runes']},malakai:{e:['Gotrek','Félix'],m:['Gotrek','Félix','Maître Ingénieur'],enote:'Tu commences avec Gotrek et Félix dans ton armée. Ensemble, ils gagnent chacun un bonus : ne les sépare pas.',note:'Gotrek et Félix sont à toi dès le départ, et ils gagnent un bonus ensemble. Le Maître Ingénieur s’ajoute pour tes tirs. Les Nains n’ont pas de sorcier.'}},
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
 'vampires|Isabella von Carstein':['héros unique','Héros unique, liée à Vlad.'],
 'malakai|Gotrek':['dès le départ','Avec toi dès le tour 1, dans l’armée de Malakai.'],
 'malakai|Félix':['dès le départ','Avec toi dès le tour 1, dans l’armée de Malakai.']
};
for(const race of ['dwarfs','empire','bretonnia','kislev','cathay'])for(const name of ['Gotrek','Félix'])HERO_ACCESS[race+'|'+name]=['mission, rang 15','Une mission s’ouvre quand le chef de ta faction atteint le rang 15. Elle donne Gotrek et Félix ensemble.'];
const heroAccess=(l,u)=>HERO_ACCESS[l.id+'|'+u?.name]||HERO_ACCESS[l.race+'|'+u?.name];
/* Équilibre d’une armée. Largeur : les régiments qui peuvent tenir un front (un monstre compte pour un demi). Exposés : tireurs et machines à protéger.
   HOLDING_SHOOTERS : les tireurs qui résistent au moins aussi bien que des Guerriers des Clans à boucliers, d’après points de vie, armure, défense, barrière et résistances du jeu 9.0.6 (méthode : DOCUMENTATION.md). */
const HOLDING_SHOOTERS=new Set('bugmans-rangers slayer-pirates amethyst-ironsides sisters lothern-sea-guard-shields sentinels-of-astaril spire-guard-of-tor-yvresse celestial tiger-warrior-stalkers stormfiends-ratling-cannons stormfiends-warpfire-projectors stormfiends-windlaunchers chameleon-stalkers sepulchral-stalkers devotees-of-slaanesh-crossbows blun fire blue pink exalted-pink-horrors-of-tzeentch black-ark-corsairs-handbows ice armoured-kossars-great-weapons ice-guard-swords maneaters-ogre-pistols great ex ushabti-great-bows pink-horrors-of-tzeentch'.split(' '));
const isExposed=u=>u.role==='artillery'||['archer','gun'].includes(u.role)&&!HOLDING_SHOOTERS.has(u.id);
const holdsLine=u=>['front','shock'].includes(u.role)||['archer','gun'].includes(u.role)&&HOLDING_SHOOTERS.has(u.id);
function armyBalance(l,units){
 let line=0,exposed=0;
 for(const [id,n] of Object.entries(units)){const u=getUnit(l,id);if(holdsLine(u))line+=n;else if(u.role==='monster')line+=n*.5;else if(isExposed(u))exposed+=n}
 return {line,exposed};
}
/* Place cédée à un personnage : chez les tireurs s’ils sont plus nombreux que la ligne qui les protège, sinon dans le régiment le plus nombreux. */
function cedeSlot(l,units){
 const {line,exposed}=armyBalance(l,units),rank=id=>GR[gradeFor(l,getUnit(l,id))]||0,all=Object.keys(units).filter(id=>units[id]>0&&!['hero','caster'].includes(getUnit(l,id).role));
 const shots=exposed>line?all.filter(id=>units[id]>1&&isExposed(getUnit(l,id))):[];
 const from=(shots.length?shots:all).sort((a,b)=>units[b]-units[a]||(shots.length?rank(a)-rank(b):0))[0];
 units[from]--;return from;
}
/* Remplit ARMY_CHARS et place ces personnages dans les armées. */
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
   const gave={};for(const id of chars){const from=cedeSlot(l,units);gave[from]=(gave[from]||0)+1;units[id]=1}
   l.builds[phase]=units;
   const magic=codes.some(c=>c.includes('@')),note=(phase?set.mnote||set.note:chars.length?set.enote||'Un seul personnage au début : garde ton or pour les régiments.':'')||'';
   plan.phases.push({why:chars.length?'':set.none,casts:magic?casts:'',note,gave});
  });
  if(set.alt){const swaps=ARMY_ALT[l.id]=[...(ARMY_ALT[l.id]||[0,0,0])];[1,2].forEach(i=>{swaps[i]={...(swaps[i]||{}),...plan.alt}})}
  ARMY_CHARS[l.id]=plan;
 }
}
applyArmyChars();
/* Tes armées suivantes. Choix du guide, par race (« * ») puis par seigneur.
   Deux armées : [2e, 3e]. units : 19 régiments à chaque phase, null quand l’armée n’a pas encore sa place ;
   les personnages prennent ensuite leur place selon cedeSlot, comme dans la première.
   chief, cast et hero : par ordre de préférence. On prend le premier que tu possèdes et qu’une autre armée n’utilise pas déjà. */
const HOLD='Une ville est exposée quand ton seigneur part, et ton revenu reste positif avec cette armée en plus.';
const SECOND_FRONT='Un deuxième front s’ouvre, et tes villes sont déjà gardées par la 2e armée.';
const NEXT_PLANS={
 dwarfs:{'*':[
  {job:'Tenir tes villes',chief:['Seigneur'],cast:[],hero:['Maître des Runes','Thane','Maître Ingénieur'],
   units:['warriors6 miners5 q6 grudge2','longbeards9 q5 thunder2 grudge3','iron6 longbeards3 q6 organ2 cannon2'],
   why:'Une ligne solide devant des arbalètes et des machines : elle attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Seigneur des Runes'],cast:[],hero:['Tueur de Dragons','Maître Ingénieur','Thane'],
   units:[null,'longbeards5 hammer4 thunder3 cannon4 grudge3','iron5 hammer5 flame3 cannon3 organ3'],
   why:'Les canons frappent de loin, puis les Marteliers entrent.'}],
  one:'Un seul héros : les Nains ont peu de types de héros et pas de sorcier.',
  thorgrim:[{units:['warriors6 miners5 q6 grudge2','longbeards9 q6 thunder2 grudge2','iron4 longbeards6 q5 organ2 cannon2']}],
  ungrim:[{},{chief:['Tueur de Démons','Seigneur'],units:[null,'longbeards6 slayer4 thunder3 cannon4 grudge2','iron6 giantSlayer4 flame3 cannon3 organ3'],why:'Les canons frappent de loin, puis les Tueurs entrent. Ils coûtent moins à recruter dans toute ta faction.'}],
  belegar:[{when:'Karak aux Huit Pics est repris : le malus d’entretien disparaît, et tu peux payer cette armée.'}],
  malakai:[{},{units:[null,'longbeards7 thunder2 cannon4 grudge3 gyrocopters-brimstone-guns3','iron7 thunder2 cannon3 flame-cannons2 organ3 gyrobombers2'],why:'Des machines, payées moins cher dans toute ta faction, derrière une ligne solide.'}]},
 empire:{'*':[
  {job:'Tenir tes villes',chief:['Général de l’Empire'],cast:['Sorcier Flamboyant@fire'],hero:['Capitaine de l’Empire','Prêtre-Guerrier'],
   units:['spears10 swords3 cross4 mortar2','halberds9 cross6 mortar2 knights2','halberds9 guns5 cannon2 helblaster1 reik2'],
   why:'Des régiments simples, faits pour attendre l’ennemi pendant que ton seigneur attaque.'},
  {job:'Prendre des villes',chief:['Maître Ingénieur','Général de l’Empire'],cast:['Sorcier Céleste@heavens'],hero:['Ingénieur','Répurgateur'],
   units:[null,'greatswords5 halberds5 cross3 cannon4 reik2','greatswords7 halberds3 guns3 cannon2 helblaster1 demi3'],
   why:'Les canons frappent de loin, puis les Joueurs d’Épée vont au contact.'}],
  gelt:[{},{},'Chaque sorcier demande une place : les Collèges de Magie en donnent, puis le Campus des Sorciers.'],
  volkmar:[{},{chief:['Archidiacre','Général de l’Empire']}],
  wulfhart:[{chief:['Général chasseur','Général de l’Empire']}],
  elspeth:[{units:['spears9 guns6 mortar3 knights1','halberds9 guns7 mortar3','halberds9 guns5 cannon3 helblaster2'],why:'Des Arquebusiers et des canons, payés moins cher dans toute ta faction, derrière des Hallebardiers.'}],
  todbringer:[{},{chief:['Sénéchal','Général de l’Empire']}]},
 elves:{'*':[
  {job:'Tenir tes villes',chief:['Prince'],cast:['Mage (Feu)@fire','Mage (Vie)@life'],hero:['Noble'],
   units:['spears11 archers5 bolt3','spears8 archers-light-armour5 seaguard3 bolt3','phoenix5 spears4 lothern-sea-guard-shields4 sisters2 bolt4'],
   why:'Beaucoup de tir derrière des lances : cette armée attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Princesse'],cast:['Mage (autres domaines)@light'],hero:['Demoiselle d’honneur','Noble'],
   units:[null,'white-lions-of-chrace5 spears5 archers-light-armour4 silver-helms-shields3 flamespyre-phoenix2','swordmaster6 phoenix4 sisters3 princes3 frostheart-phoenix2 dragon1'],
   why:'L’infanterie d’élite entre pendant que les phénix occupent les murs.'}],
  imrik:[{},{units:[null,'white-lions-of-chrace5 spears5 archers-light-armour4 silver-helms-shields3 flamespyre-phoenix2','swordmaster6 phoenix4 sisters3 princes3 sun-dragon2 moon-dragon1']}],
  aislinn:[{chief:['Amiral de Vaisseau-Dragon','Prince']}]},
 cathay:{'*':[
  {job:'Tenir tes villes',chief:['Seigneur Magistrat'],cast:['Astromancien@heavens','Alchimiste@metal'],hero:[],
   units:['peasants7 jade3 pbow6 cross3','jade8 cross6 cannon3 lancers2','guard5 jadehal3 cross7 cannon2 rocket2'],
   why:'Une ligne de Jade et beaucoup d’arbalètes : elle attend l’ennemi derrière tes murs.'},
  {job:'Prendre des villes',chief:['Général Céleste','Seigneur Magistrat'],cast:['Prêche-Griffe@beasts','Alchimiste@metal','Astromancien@heavens'],hero:[],
   units:[null,'jadehal7 ironhail4 cannon4 lancers4','guard6 crane5 rocket3 sentinel3 great-longma-riders2'],
   why:'L’artillerie et la poudre ouvrent la voie à l’infanterie.'}],
  one:'Un seul personnage : Cathay n’a qu’un type de héros de mêlée, le Gardien des Portes.',
  bhashiva:[{chief:['Guerrier tigre sawai','Seigneur Magistrat'],units:['peasants7 tiger-warriors4 pbow6 cross2','jadehal6 tiger-warriors4 cross6 cannon3','guard5 jadehal3 tiger-warriors3 cross5 cannon3'],why:'Des troupes de Cathay pour tenir, avec quelques Guerriers tigres, payés moins cher dans toute ta faction.'},
   {units:[null,'tiger-warriors7 tiger-warrior-stalkers3 cannon4 lancers5','iron-claw-tiger-warriors7 tiger-warriors3 cannon4 great-longma-riders5'],why:'Les canons frappent de loin, puis les Guerriers tigres et la cavalerie entrent.'},
   'Ta faction a un nombre limité de seigneurs et d’unités de Cathay : vérifie-le avant de recruter.']},
 skaven:{'*':[
  {job:'Tenir tes villes',chief:['Seigneur de Guerre'],cast:['Technomage@ruin','Prêtre de la Peste@plague'],hero:['Assassin','Chef'],
   units:['slave5 clan8 sling4 warp2','clan9 sling4 warp3 plague3','storm5 clan6 warp3 plague3 cannon2'],
   why:'Beaucoup de régiments bon marché devant, des armes à distance derrière.'},
  {job:'Prendre des villes',chief:['Prophète Gris'],cast:['Prêtre de la Peste@plague','Technomage@ruin'],hero:['Maître de Meute','Chef'],
   units:[null,'storm6 monks5 rats4 plague4','storm6 rats4 hell-pit-abomination2 cannon3 doom2 warp2'],
   why:'L’artillerie affaiblit les murs, puis les monstres entrent derrière les Vermines de Choc.'},
  'Chaque armée mange aussi de la nourriture : regarde ta jauge avant d’en lever une. Et un seigneur dont la loyauté tombe à 0 part avec la sienne.'],
  ikit:[{},{chief:['Technomaître','Prophète Gris'],units:[null,'storm7 ratling5 plague4 rats3','stormvermin-swords-shields7 ratling4 cannon3 doom3 jezzail2']  ,why:'L’artillerie ouvre la voie, et les Mitrailleuses Ratling vident les murs.'}],
  skrolk:[{chief:['Seigneur de Guerre']},{units:[null,'storm8 rats5 warp3 plague3','storm6 rats4 hell-pit-abomination2 cannon3 doom2 warp2']}],
  snikch:[{chief:['Expert Assassin','Seigneur de Guerre'],hero:['Chef'],units:['clan9 sling5 gutter-runner-slingers5','eshin-triads5 clan6 gutter-runners-poison3 gutter-runner-slingers5','eshin-triads6 clan5 gutter-runners-poison4 runners4'],why:'Des troupes d’Eshin en majorité : les autres coûtent bien plus à recruter chez toi.'},
   {job:'Frapper par surprise',chief:['Expert Assassin','Prophète Gris'],units:[null,'death-runners9 eshin-triads3 runners4 clan3','death-runners9 stormvermin-swords-shields2 runners5 jezzail3'],why:'Les Coureurs Mortels tuent vite. Évite les longs sièges avec cette armée.',when:'Un ennemi envoie des armées isolées, et tes villes sont déjà gardées par la 2e armée.'}],
  throt:[{hero:['Chef','Assassin']},{hero:['Assassin','Chef'],chief:['Prophète Gris'],units:[null,'storm9 rats3 plague4 warp3','storm8 rats2 hell-pit-abomination1 cannon4 doom2 warp2']}]},
 lizards:{'*':[
  {job:'Tenir tes villes',chief:['Sang Ancien Saurus'],cast:['Prêtre skink@beasts'],hero:['Chef skink'],
   units:['skink6 saurus-spears6 skirm5 cold2','spears7 skink4 cham4 basti2 cold-one-riders2','spears7 guard4 cham4 basti2 steg2'],
   why:'Des lances devant, des Skinks qui tirent derrière : elle attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Chef skink à crête rouge','Sang Ancien Saurus'],cast:['Oracle skink@oracle','Prêtre skink@heavens'],hero:['Vétéran Scarifié Saurus'],
   units:[null,'saurus7 krox4 basti4 feral-stegadon4','guard5 saurus5 steg3 carno3 ancient-stegadon2 basti1'],
   why:'Les monstres ouvrent la voie, les Saurus tiennent ce qui est pris.'}],
  kroq:[{},{chief:['Sang Ancien Saurus'],units:[null,'saurus9 krox4 basti3 feral-stegadon3','guard7 saurus4 steg4 krox3 basti1'],why:'Un seigneur Saurus garde ta réduction d’entretien. Les monstres ouvrent la voie, les Saurus tiennent.'}],
  tehenhauin:[{units:['skink11 skirm7 cold1','skink11 cham4 basti2 cold-one-riders2','skink9 cham4 steg3 red-crested-skinks3'],why:'Des Skinks, faciles à payer. Tes Saurus coûtent bien plus avant l’étape 1 de la prophétie.'},
   {units:[null,'red-crested-skinks8 krox5 basti3 feral-stegadon3','guard3 red-crested-skinks6 krox4 steg4 ancient-stegadon2'],why:'Les monstres ouvrent la voie, et les Skinks à crête rouge suivent.'}],
  nakai:[{job:'Protéger tes conquêtes',units:['saurus4 saurus-spears8 skirm5 cold2','spears8 saurus4 cham4 basti3','spears6 guard5 cham4 steg4'],why:'Des Saurus en ligne : elle garde le terrain pendant que Nakai avance.',when:'Un ennemi revient derrière la horde de Nakai, et tu as une place d’armée libre.'},
   {chief:['Ancien kroxigor','Sang Ancien Saurus'],when:'Un deuxième front s’ouvre, et tu as encore une place d’armée libre.'},
   'Le nombre de tes hordes est limité : des bâtiments de horde et des technologies donnent des places.'],
  oxyotl:[{units:['skink9 skirm7 cold1 saurus-spears2','skink8 spears3 cham3 skirm5','skink7 spears4 cham3 steg3 skirm2'],why:'Surtout des Skinks, payés moins cher dans toute ta faction.'}]},
 vampires:{'*':[
  {job:'Tenir tes villes',chief:['Maître Nécromancien'],cast:['Nécromancien@vampires','Vampire@shadows'],hero:['Banshee','Roi Revenant'],
   units:['zombie6 skel9 spear3 bats1','zombie5 spear8 grave4 bats2','zombie3 spear6 grave5 cairn-wraiths3 bats2'],
   why:'Des morts bon marché, relevés par la magie, qui usent l’ennemi.'},
  {job:'Prendre des villes',chief:['Seigneur de lignée'],cast:['Vampire@death'],hero:['Tourmenteur Mourngul','Roi Revenant'],
   units:[null,'gravegw7 ghoul4 grave3 horror3 vargh2','gravegw7 grave3 vargh4 terror2 varghulf3'],
   why:'La Garde des Cryptes frappe fort, et les monstres passent par-dessus les murs ou les portes.'}],
  ghorst:[{units:['skel11 spear7 bats1','skel6 spear8 grave3 bats2','skel5 spear8 grave4 cairn-wraiths2'],why:'Des Squelettes : leurs attaques empoisonnées valent pour toute ta faction.'}],
  isabella:[{},{units:[null,'gravegw8 ghoul5 grave2 horror1 vargh3','gravegw8 grave3 blood3 terror2 varghulf3']}]},
 slaanesh:{'*':[
  {job:'Tenir tes villes',chief:['Héraut de Slaanesh'],cast:['Tentatrice (Slaanesh)@slaanesh'],hero:['Héros Exalté de Slaanesh','Cultiste'],
   units:['marauder9 spears7 furies3','spears9 marauder3 chaos-warriors-of-slaanesh-hellscourges5 chariot2','chaos-warriors-of-slaanesh-hellscourges9 spears5 exalted3 soul2'],
   why:'La faction se bat surtout en courant : ici, une vraie ligne qui tient le terrain.'},
  {job:'Chasser les armées',chief:['Seigneur du Chaos de Slaanesh','Héraut de Slaanesh'],cast:['Sorcier du Chaos de Slaanesh@shadows','Tentatrice (Ombres)@shadows'],hero:['Pèlerin Noir','Cultiste'],
   units:[null,'daemon7 hell5 chariot4 seekers-of-slaanesh3','exalted6 seekers-of-slaanesh4 heart3 hellflayers3 exalted-seeker-chariot3'],
   why:'Tout va vite : elle rattrape les armées qui évitent ton seigneur.',when:'Un ennemi envoie des armées isolées chez toi, et la 2e armée garde déjà tes villes.'}],
  dechala:[{units:['marauder10 spears3 daemon4 furies2','devoted-marauders-of-slaanesh-hellscourges8 spears5 chaos-warriors-of-slaanesh-hellscourges4 chariot2','devoted-marauders-of-slaanesh-hellscourges7 chaos-warriors-of-slaanesh-hellscourges7 exalted3 soul2'],why:'Des Maraudeurs dévoués, payés moins cher dans toute ta faction : ils tiennent le terrain.'}]},
 khorne:{'*':[
  {job:'Tenir tes villes',chief:['Héraut de Khorne'],cast:[],hero:['Héros Exalté de Khorne','Cultiste de Khorne'],
   units:['warrior11 wardog5 blood3','warrior8 chaos-warriors-of-khorne-halberds6 wardog2 spawn3','chaos-warriors-of-khorne-halberds9 warrior5 skull3 spawn2'],
   why:'Des Guerriers du Chaos en armure, pour tenir le terrain que ton seigneur laisse derrière lui.'},
  {job:'Prendre des villes',chief:['Seigneur du Chaos de Khorne','Héraut de Khorne'],cast:[],hero:['Faucheur de Sang'],
   units:[null,'exalted5 chaos-warriors-of-khorne-dual-weapons6 gorebeast-chariots-of-khorne4 spawn4','chaos-warriors-of-khorne-dual-weapons6 minotaurs-of-khorne6 thirster2 skull3 spawn2'],
   why:'Tout va au contact d’un coup : la garnison n’a pas le temps de tirer.'}],
  one:'Un seul héros : Khorne a peu de types de héros et pas de sorcier.',
  skulltaker:[{},{units:[null,'exalted9 chaos-warriors-of-khorne-dual-weapons3 gorebeast-chariots-of-khorne4 spawn3','exalted9 minotaurs-of-khorne4 thirster3 skull3'],why:'Des Sanguinaires Exaltés, payés moins cher dans toute ta faction, avec des monstres.'}],
  arbaal:[{},{units:[null,'chaos-warriors-of-khorne-dual-weapons8 chaos-warriors-of-khorne-halberds4 gorebeast-chariots-of-khorne4 spawn3','chaos-warriors-of-khorne-dual-weapons8 minotaurs-of-khorne6 skullcrushers-of-khorne3 skull2'],why:'Pas de démons : tes autres troupes coûtent moins cher dans toute ta faction.'}]},
 kislev:{'*':[
  {job:'Tenir tes villes',chief:['Ataman'],cast:['Demoiselle de Givre@ice','Demoiselle de Givre@tempest'],hero:['Patriarche'],
   units:['ksp10 arm9','arm8 kos5 strel5 light-war-sleds1','tzar9 kos4 strel4 grom2'],
   why:'Des tireurs qui savent se battre au contact, pour attendre l’ennemi.'},
  {job:'Prendre des villes',chief:['Boyard'],cast:['Staraja vedma@death','Demoiselle de Givre@tempest','Demoiselle de Givre@ice'],hero:['Patriarche'],
   units:[null,'tzar-guard-great-weapons6 arm3 strel4 wing6','tzar-guard-great-weapons8 bear4 grom4 elem3'],
   why:'La Garde du Tsar entre avec ses armes lourdes, la cavalerie coupe les renforts.'}]},
 nurgle:{'*':[
  {job:'Tenir tes villes',chief:['Héraut de Nurgle'],cast:['Pouacre@death','Pouacre@nurgle'],hero:['Héros Exalté de Nurgle','Cultiste'],
   units:['nurg12 toad4 for3','plague10 ex2 nurg4 toad3','ex9 plague5 soul3 beast2'],
   why:'Une ligne très lente et très dure à tuer : elle use l’ennemi.'},
  {job:'Prendre des villes',chief:['Seigneur du Chaos de Nurgle','Héraut de Nurgle'],cast:['Sorcier du Chaos de Nurgle@nurgle','Pouacre@nurgle'],hero:['Cultiste'],
   units:[null,'for7 chaos-warriors-of-nurgle-great-weapons5 fly3 spawn4','chaos-warriors-of-nurgle-great-weapons7 for5 plague-drones-of-nurgle-deaths-heads3 unclean3 soul1'],
   why:'Les Guerriers aux armes lourdes et les Déchus frappent, les mouches passent par-dessus les murs.'},
  'Tes unités viennent de bâtiments cycliques : regarde l’étape de chacun avant de lever une armée.']},
 tzeentch:{'*':[
  {job:'Tenir tes villes',chief:['Héraut de Tzeentch'],cast:['Horreur irisée@tzeentch'],hero:['Héros Exalté de Tzeentch','Cultiste'],
   units:['blue11 pink3 for5','pink9 for7 blue3','ex6 pink4 chaos-warriors-of-tzeentch-halberds7 soul2'],
   why:'Beaucoup de tir magique derrière une ligne simple : elle attend l’ennemi.'},
  {job:'Chasser les armées',chief:['Seigneur du Chaos de Tzeentch','Héraut de Tzeentch'],cast:['Sorcier du Chaos de Tzeentch@metal','Horreur irisée@metal'],hero:['Cultiste'],
   units:[null,'for5 scream7 flam3 fury4','for3 chaos-knights-of-tzeentch7 scream4 burning-chariot-of-tzeentch3 exalted-flamer-of-tzeentch2'],
   why:'Surtout des unités volantes ou rapides : elles rattrapent ce qui évite ton seigneur.',when:'Un ennemi envoie des armées isolées chez toi, et la 2e armée est déjà en place.'}],
  changeling:[{job:'Protéger tes cultes',when:'Des ennemis approchent de tes cultes les plus utiles, et ton revenu reste positif avec cette armée en plus.'},{when:'Tu agis dans deux régions éloignées, et la 2e armée est déjà en place.'},'Tu n’occupes pas de villes : laisse ces armées cachées dans une région où tu as un culte.']},
 daemons:{'*':[
  {job:'Tenir tes villes',chief:['Héraut de Nurgle'],cast:['Horreur irisée@metal'],hero:['Héros Exalté de Khorne','Faucheur de Sang'],
   units:['nurg11 blue3 devoted-marauders-of-slaanesh5','plague8 forsaken-of-tzeentch4 pink4 beast-of-nurgle3','exalted-plaguebearers-of-nurgle6 exalted-pink-horrors-of-tzeentch5 plague5 soul-grinder-of-nurgle3'],
   why:'Des démons de Nurgle devant, des Horreurs derrière : elle attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Hérauts de Khorne et de Slaanesh'],cast:['Tentatrice@shadows'],hero:['Héros Exalté de Tzeentch','Faucheur de Sang'],
   units:[null,'blood7 daemon6 forsaken-of-nurgle3 hounds3','exalt7 exalted-daemonettes-of-slaanesh5 thirst2 skullcannon3 heartseekers-of-slaanesh2'],
   why:'Les démons de Khorne et de Slaanesh frappent vite, avant que la garnison ne tire longtemps.'},
  'Chaque unité et chaque héros demande la gloire de son dieu : vérifie-la avant de lever l’armée.']},
 warriors:{'*':[
  {job:'Tenir tes villes',chief:['Seigneur du Chaos'],cast:['Sorcier du Chaos@fire','Sorcier du Chaos@metal'],hero:['Héros Exalté'],
   units:['mar13 great3 dog3','war9 halb4 gw2 chaos-trolls-armoured4','war8 halb5 chaos-trolls-armoured4 chaos-giant2'],
   why:'Des troupes du Chaos universel, simples à réunir, pour tenir le terrain.'},
  {job:'Prendre des villes',chief:['Seigneur Sorcier du Chaos','Seigneur du Chaos'],cast:['Sorcier du Chaos@death'],hero:['Héros Exalté'],
   units:[null,'gw8 halb3 knight4 troll4','chgw7 chhal5 chaos-giant4 chaos-spawn3'],
   why:'Les armes lourdes entrent, les monstres occupent la garnison.'},
  'Garde un seul dieu par armée. Celles-ci restent au Chaos universel, comme leur chef.'],
  belakor:[{units:['mar13 great4 dog2','war9 halb5 gw1 chaos-trolls-armoured4','war8 halb5 chaos-trolls-armoured4 chaos-giant2']}],
  valkia:[{cast:[],hero:['Héros Exalté de Khorne','Héros Exalté']},{chief:['Sanguinorateur','Seigneur du Chaos'],cast:[],units:[null,'chaos-warriors-of-khorne-dual-weapons7 chaos-warriors-of-khorne-halberds5 chaos-knights-of-khorne4 spawn-of-khorne3','chosen-of-khorne-dual-weapons7 chaos-warriors-of-khorne-halberds6 skullcrushers-of-khorne4 soul-grinder-of-khorne2'],why:'Des Guerriers de Khorne et des chevaliers qui vont droit au contact.'},'Garde un seul dieu par armée : le Chaos universel dans la 2e, Khorne dans la 3e.'],
  one:'Un seul héros : Khorne refuse la magie.'},
 ogres:{'*':[
  {job:'Garder ton territoire',chief:['Tyran'],cast:['Ventre-feu@fire','Boucher@heavens'],hero:['Cogneur','Chasseur'],
   units:['gnob9 bull4 trap5 scrap1','bull8 gnob5 lead3 scrap3','iron8 bull3 lead4 blast2 scrap2'],
   why:'Des Gnoblars bon marché, des Buffles et du tir, pour garder tes villes et tes camps.',when:'Une ville ou un camp est exposé quand ton seigneur part, et ton revenu reste positif avec cette armée en plus.'},
  {job:'Prendre des villes',chief:['Désosseur'],cast:['Boucher@death'],hero:['Chasseur'],
   units:[null,'iron4 dual6 maneaters4 mournfang-cavalry5','iron3 maneaters-great-weapons6 crushers-ironfists4 stone4 blast2'],
   why:'Des Ogres d’élite et une cavalerie lourde qui vont droit au contact.'},
  'Chaque armée mange de la viande : garde un camp près d’elle. Les armées des camps ne comptent pas dans cette hausse.']},
 chorfs:{'*':[
  {job:'Tenir tes villes',chief:['Superviseur'],cast:['Sorcier Artisan démoniaque@fire','Sorcier Artisan démoniaque@metal'],hero:['Taur’ruk Centaure-Taureau'],
   units:['orc9 hob5 hb5','hob8 orc6 hb5','hob7 orc4 hb5 guard1 magma2'],
   why:'Surtout des Orques et des hobgobelins : tes Nains du Chaos restent pour les deux autres armées.'},
  {job:'Prendre des villes',chief:['Sorcier-Prophète'],cast:['Sorcier Artisan démoniaque@death','Sorcier Artisan démoniaque@hashut'],hero:['Châtelain Infernal'],
   units:[null,'war4 infernal-guard-great-weapons6 magma5 orc4','infernal-guard-great-weapons6 guard5 dread3 magma2 bull3'],
   why:'Les machines frappent de loin, puis la Garde Infernale entre.'},
  'Tes meilleures unités ont un plafond, partagé entre toutes tes armées : monte-le à la Forge de l’enfer.']},
 greenskins:{'*':[
  {job:'Tenir tes villes',chief:['Chef de Guerre orque'],cast:['Chaman Gobelin de la Nuit@littlewaaagh','Chaman Orque@bigwaaagh'],hero:['Grand Chef gobelin','Grand Chef Orque Noir'],
   units:['gob10 boy2 arch6 rock1','boy8 gob3 arch5 rock3','big8 boy3 arch4 troll2 doom2'],
   why:'Beaucoup de Gobelins et de Boyz bon marché, avec du tir derrière.'},
  {job:'Prendre des villes',chief:['Grand Chaman Orque sauvage','Chef de Guerre orque'],cast:['Sorcière Troll d’Eau Géante@death','Chaman Orque@bigwaaagh','Chaman Gobelin de la Nuit@littlewaaagh'],hero:['Grand Chef Orque Noir'],
   units:[null,'big6 black5 troll4 rock4','big7 black5 spider3 giant2 doom2'],
   why:'L’artillerie frappe de loin, puis les Orques Noirs entrent.'}],
  grimgor:[{hero:['Grand Chef gobelin']},{units:[null,'big8 black6 troll1 rock4','black8 big5 spider2 giant2 doom2'],why:'Des Orques Noirs et des Kosto, payés moins cher dans toute ta faction.'}],
  wurrzag:[{units:['savage6 gob5 arch7 rock1','savage9 gob3 arch4 rock3','savage8 big4 arch4 troll1 doom2'],why:'Des Orques sauvages, payés moins cher dans toute ta faction, avec du tir derrière.'}],
  skarsnik:[{chief:['Chef de Guerre gobelin de la Nuit','Grand Chaman Gobelin'],cast:['Chaman Orque@bigwaaagh','Chaman Gobelin de la Nuit@littlewaaagh'],hero:['Grand Chef gobelin de la Nuit','Grand Chef gobelin'],units:['gob5 goblins-spears7 arch6 rock1','night-goblins8 gob2 night-goblin-archers6 rock3','night-goblins9 night-goblin-archers5 troll3 doom2'],why:'Des Gobelins, payés moins cher dans toute ta faction, avec du tir derrière.'},
   {chief:['Grand Chaman Gobelin'],cast:['Sorcière Troll d’Eau Géante@death','Chaman Gobelin de la Nuit@littlewaaagh'],hero:['Grand Chef gobelin'],units:[null,'night5 squig7 troll4 rock3','night6 squig5 spider3 giant2 doom3'],why:'Les squigs et les monstres entrent pendant que les Fanatiques fauchent la ligne ennemie.'},'Avant la prise de Karak aux Huit Pics, tu n’as pas d’unités orques : ces armées n’en demandent pas.'],
  grom:[{hero:['Grand Chef Orque Noir','Grand Chef gobelin']},{hero:['Grand Chef gobelin de la Nuit','Grand Chef Orque Noir']}]},
 bretonnia:{'*':[
  {job:'Tenir tes villes',chief:['Prophétesse (Vie)'],cast:['Damoiselle (Bête ou Cieux)@heavens','Damoiselle (Vie)@life'],hero:['Paladin'],
   units:['spears9 men-at-arms5 bow5','men-at-arms-shields7 men-at-arms-polearms4 peasant-bowmen-fire-arrows6 treb2','spears9 men-at-arms-polearms3 peasant-bowmen-fire-arrows5 treb2'],
   why:'Des paysans, faciles à payer, derrière tes murs. Les chevaliers restent avec ton seigneur.'},
  {job:'Prendre des villes',chief:['Seigneur'],cast:['Damoiselle (Bête ou Cieux)@beasts'],hero:['Paladin'],
   units:[null,'pil7 quest5 err4 treb3','foot-squires5 quest7 pil3 blessed-field-trebuchets4'],
   why:'Les trébuchets ouvrent la voie, puis les chevaliers et les Pèlerins de bataille entrent.',when:'Un deuxième front s’ouvre, et ce seigneur a prononcé son vœu : sans lui, l’entretien de ses chevaliers est bien plus lourd.'},
  'Le nombre de paysans est partagé entre toutes tes armées : regarde le compteur en haut de l’écran.']},
 beastmen:{'*':[
  {job:'Protéger tes hardes',chief:['Seigneur des Bêtes'],cast:['Chaman Bray@death'],hero:['Chef Homme-bête','Chef Minotaure'],
   units:['ungor5 gor8 raiders4 razor2','ungor8 raiders6 giant2 razor3','ungor6 raiders6 gor4 giant3'],
   why:'Des Ungors et leurs tireurs, faciles à réunir, pour garder le terrain pendant que ton seigneur avance.',when:'Un ennemi revient derrière ton seigneur, et tu as une place d’armée libre.'},
  {job:'Raser des villes',chief:['Minotaure (seigneur)','Grand-Chaman Bray'],cast:['Chaman Bray@beasts'],hero:['Chef Minotaure'],
   units:[null,'best7 minotaurs6 giant3 chaosSpawn3','best6 minotaurs6 giant2 chaosSpawn3 cygor2'],
   why:'Les Minotaures et les géants entrent, les Bestigors suivent.',when:'Une deuxième région est prête à être rasée, et tu as encore une place d’armée libre.'},
  'Tes unités ont aussi un plafond, partagé entre toutes tes armées : l’effroi l’augmente.'],
  malagor:[{hero:['Chef Homme-bête','Chef Minotaure']},{cast:['Chaman Bray@beasts','Chaman Bray@shadows']}]},
 wood:{'*':[
  {job:'Tenir tes villes',chief:['Seigneur Sylvain'],cast:['Enchanteur@shadows'],hero:['Tireur embusqué'],
   units:['et5 eternal-guard-shields6 glade8','eternal-guard-shields7 glade-guard-hagbane-tips8 dry4','eternal-guard-shields9 star7 treeman3'],
   why:'Une ligne de Gardes éternels et beaucoup d’archers : elle attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Ancien Homme-Arbre'],cast:['Enchanteur@beasts'],hero:['Capitaine de Clairière'],
   units:[null,'ward8 wildwood-rangers5 dry4 glade2','wildwood-rangers8 ward5 treeman3 kin3'],
   why:'Les Danseurs de Guerre et les Rangers entrent vite, avant de perdre trop de monde.'}],
  drycha:[{chief:['Ancien Homme-Arbre'],cast:['Hamadryade malveillante@shadows'],units:['dry9 giant-spiders5 ward5','dry6 kin4 giant-spiders4 giant-wolves5','dry9 kin3 treeman3 giant-wolves4'],why:'Des Dryades et des bêtes, pour tenir ta forêt sans payer d’elfes plus cher.'},
   {chief:['Homme-Arbre Vénérable','Ancien Homme-Arbre'],cast:['Hamadryade malveillante@beasts'],units:[null,'kin10 dry2 great-hawks5 great-eagle2','kin9 treeman3 great-hawks4 dragon3'],why:'Les Lémures ouvrent la voie, les faucons s’occupent des tireurs.'}]},
 norsca:{'*':[
  {job:'Tenir tes villes',chief:['Chef de tribu Maraudeur'],cast:['Sorcier chaman@fire'],hero:['Noble Fimir','Loup-garou écorcheur'],
   units:['mar12 hunt5 bers2','mar7 spear7 hunt5','champ7 spear5 hunt4 norscan-giant3'],
   why:'Beaucoup de Maraudeurs et de javelots, pour garder tes terres à moindre prix.'},
  {job:'Prendre des villes',chief:['Grand Sorcier chaman','Chef de tribu Maraudeur'],cast:['Sorcier chaman@metal','Sorcier chaman@death'],hero:['Loup-garou écorcheur'],
   units:[null,'marauder-champions-great-weapons7 bers5 norscan-giant4 troll3','marauder-champions-great-weapons8 fimir5 norscan-giant2 feral-mammoth4'],
   why:'Les géants ouvrent la voie, les Champions entrent.'}],
  throgg:[{},{units:[null,'marauder-champions-great-weapons6 troll7 norscan-giant4 bers2','marauder-champions-great-weapons6 troll6 fimir3 feral-mammoth4'],why:'Des Trolls, payés moins cher dans toute ta faction, avec des Champions derrière.'}],
  sayl:[{},{chief:['Grand Sorcier chaman','Chef de tribu Maraudeur'],cast:['Sorcier chaman@death']}]},
 darkelves:{'*':[
  {job:'Tenir tes villes',chief:['Despote'],cast:['Sorcière@fire','Sorcière@dark'],hero:['Assassin khainite','Matriarche'],
   units:['bleak8 darkshards9 spear2','bleak7 darkshards7 spear2 bolt3','bleak5 darkshards7 guard4 bolt3'],
   why:'Des Tristelames devant, beaucoup d’arbalètes derrière : elle attend l’ennemi.'},
  {job:'Prendre des villes',chief:['Sorcière Suprême','Despote'],cast:['Sorcière@death'],hero:['Maître','Matriarche'],
   units:[null,'cors9 bleak4 darkshards3 scourgerunner-chariots3','exec8 cors4 hydra4 darkshards3'],
   why:'L’infanterie de choc entre pendant que les Sombretraits tirent sur les murs.'},
  'Un nouveau seigneur a une loyauté : à 0, il part avec son armée.'],
  malekith:[{why:'Des Tristelames et des Sombretraits, payés moins cher dans toute ta faction : elle attend l’ennemi.'}],
  malus:[{},{hero:['Matriarche']}],
  rakarth:[{},{chief:['Grand maître des Bêtes','Despote']}]},
 tomb:{'*':[
  {job:'Tenir tes villes',chief:['Roi des Tombes'],cast:['Prêtre Liche@shadows'],hero:['Prince des Tombes'],
   units:['skel12 spear4 bow3','skel9 spear7 bow3','skel9 spear7 bow3'],
   why:'Surtout des Guerriers et des Lanciers Squelettes : ils n’ont pas de limite de nombre.',when:'Tu as une place d’armée libre, et une ville est exposée quand ton seigneur part.'},
  {job:'Chasser les armées',chief:['Grand Prêtre Liche','Roi des Tombes'],cast:['Prêtre Liche@death'],hero:['Héraut des Tombes','Prince des Tombes'],
   units:[null,'skel7 skeleton-horsemen3 chariot4 skeleton-archer-chariots2 scorp3','skel6 chariot4 necropolis-knights4 scorp3 skeleton-archer-chariots2'],
   why:'Des chars et des bêtes rapides : elle rattrape ce qui évite ton seigneur.',when:'Tu as encore une place d’armée libre, et des armées ennemies circulent chez toi.'},
  'Chaque dynastie étudiée ajoute une armée. Tes autres unités ont un plafond, partagé entre toutes tes armées.']},
 coast:{'*':[
  {job:'Tenir tes villes',chief:['Amiral de la flotte vampire'],cast:['Capitaine de flotte vampire@deep','Capitaine de flotte vampire@vcoast'],hero:['Tourmenteur Mourngul'],
   units:['deck11 gun6 bloated-corpse2','deck8 pole2 gun7 mort2','pole8 hand5 gun3 mort3'],
   why:'Des pirates bon marché devant, beaucoup de tir derrière.'},
  {job:'Prendre des villes',chief:['Amiral de la flotte vampire'],cast:['Capitaine de flotte vampire@death'],hero:['Artilleur revenant'],
   units:[null,'animated-hulks6 prom6 pole2 carr5','depth7 prom5 carr5 animated-hulks2'],
   why:'Les Caronades frappent de loin, puis les monstres entrent.'},
  'Ces amiraux ont une loyauté : à 0, le seigneur part avec son armée.'],
  noctilus:[{cast:['Capitaine de flotte vampire@vcoast']}]},
 undead:{'*':[
  {job:'Tenir tes villes',chief:['Maître Nécromancien'],cast:['Nécromancien@vampires'],hero:['Banshee'],
   units:['zom8 skel8 bow3','skel9 spear6 bow4','skel7 tomb-guard-halberds5 bow5 spear2'],
   why:'Des Squelettes et des Zombies relevés par la magie, pour garder la Terre des Morts.'},
  {job:'Prendre des villes',chief:['Seigneur Vampire'],cast:['Vampire@shadows'],hero:['Prince des Tombes'],
   units:[null,'grave-guard-great-weapons7 crypt-horrors5 mournguls3 carronades4','grave-guard-great-weapons7 crypt-horrors4 terrorgheist2 varghulf3 carronades3'],
   why:'Les Caronades frappent de loin, puis les monstres et la Garde des Cryptes entrent.'},
  'Garde assez d’énergie nécromancienne : une armée de plus sans énergie ne grandit pas.']}
};
/* Ce qui reste vrai loin du seigneur, et ce qui ne vaut que dans son armée : numéros des lignes de LORD_EFFECTS (faction, son armée). */
const NEXT_KEEP={thorek:[0,0],gelt:[1,2],franz:[1,0],tyrion:[0,0],miao:[0,0],ikit:[1,0],gorrok:[1,0],vlad:[2,0],nkari:[,0],skarbrand:[3,0],katarin:[0,0],zhao:[1,0],kugath:[0,0],kairos:[3],kostaltyn:[0],boris:[3,0],ostankya:[1,1],yuan:[0,0],bhashiva:[0,0],skulltaker:[0,0],arbaal:[0,0],tamurkhan:[0,1],epidemius:[1,0],changeling:[0],dechala:[0,0],masque:[2,0],belakor:[0],skrag:[1,0],golgfag:[1,0],drazhoath:[1,0],zhatan:[0],archaon:[,1],kholek:[,0],sigvald:[,0],valkia:[2],vilitch:[0],volkmar:[1,0],wulfhart:[0,0],elspeth:[0],todbringer:[0,0],thorgrim:[0,0],ungrim:[1,0],belegar:[4,0],grombrindal:[1,0],malakai:[0,0],mannfred:[,0],kemmler:[0,1],isabella:[0,0],ghorst:[0,0],neferata:[,1],grimgor:[0,0],azhag:[2,1],wurrzag:[0,0],skarsnik:[0,0],grom:[0,0],gorbad:[0,0],louen:[1,0],alberic:[2,1],fay:[0],repanse:[1],khazrak:[1,0],malagor:[1],morghur:[2],taurox:[,0],orion:[0,0],durthu:[,0],drycha:[0,0],sisters:[0,0],wulfrik:[0,0],throgg:[0,0],sayl:[1,0],teclis:[0,1],alarielle:[,0],alith:[2,0],eltharion:[0,1],imrik:[0,0],aislinn:[,0],malekith:[0,0],hellebron:[,0],malus:[,0],lokhir:[,0],rakarth:[,0],mazda:[,0],kroq:[0,0],tehenhauin:[1,0],nakai:[1,0],tiktaqto:[0,0],oxyotl:[0,2],queek:[0,1],skrolk:[,0],snikch:[2,0],throt:[1,0],tretch:[0,2],thanquol:[0],settra:[,2],khalida:[2,0],khatep:[2,0],arkhan:[1,0],harkon:[0,1],noctilus:[,0],aranessa:[,0],cylostra:[2,1]};
// Pas de hausse d’entretien par armée en plus : fichiers du jeu 9.0.6.
const NO_ARMY_TAX=l=>['tomb','beastmen','bretonnia','chorfs','khorne','warriors'].includes(l.race)||['nakai','bhashiva'].includes(l.id);
function nextPlan(l){
 const race=NEXT_PLANS[l.race],own=race[l.id]||[];
 const keep=(NEXT_KEEP[l.id]||[]).map((i,scope)=>LORD_EFFECTS[l.id][scope][i]),say=e=>e.slice(1).replace(/~(.*)$/,' ($1)');
 return {armies:race['*'].slice(0,2).map((a,i)=>({when:i?SECOND_FRONT:HOLD,...a,...own[i]})),one:race.one||'',
  tip:own[2]||race['*'][2]||'',stays:keep[0]?say(keep[0]):'',lost:keep[1]?say(keep[1]):''};
}
const recipeOf=text=>Object.fromEntries(text.split(' ').map(x=>{const [,id,n]=x.match(/^(.+?)(\d+)$/);return [id,Number(n)]}));
/* Chaque armée suivante passe par le même calcul que la première : niveau, DLC et adversaire comptent aussi. */
function nextArmies(l){
 const plan=nextPlan(l),phase=stageOf(state.turn),first=rec().units,list=charactersFor(l),staff=extraStaff(l),known=ARMY_CHARS[l.id];
 const who=name=>list.find(c=>c.name===name),packs=name=>charDlc(l,who(name)),owned=name=>!packs(name)||!state.noDlc&&!charPacks(who(name)).every(k=>missingPacks.has(k));
 const idOf=name=>getRace(l).units.find(u=>['hero','caster'].includes(u.role)&&staffMatches(u,name))?.id||staff.find(u=>u.name===name)?.id;
 const isChar=id=>['hero','caster'].includes(getUnit(l,id).role);
 const used=Object.keys(first).filter(isChar).map(id=>(known.names?.[id]||getUnit(l,id).name)+'@'+(known.roles?.[id]?.[2]||''));
 // Un héros sans bâtiment connu (Cour de Givre, recherche, gloire…) n’est pas promis au début.
 const ready=code=>{const [name,lore]=code.split('@'),paths=who(name)&&heroPaths(l,name);
  return who(name)&&idOf(name)&&(!lore||spellOptions(l,who(name)).includes(lore))&&getUnit(l,idOf(name)).tier<=[2,3,5][phase]&&(phase>0||!!paths?.length)};
 const key=code=>code.includes('@')?code:code+'@',choose=codes=>codes.find(c=>!used.includes(key(c)))||codes[0];
 return plan.armies.filter(a=>a.units[phase]).map(a=>{
  const notes=[],groups=(phase?[a.cast,a.hero]:[[...a.cast,...a.hero]]).map(g=>g.filter(ready));
  const chars=groups.map(g=>{
   const code=choose(g.filter(c=>owned(c.split('@')[0])));if(!code)return null;
   const [name,lore]=code.split('@'),free=choose(g.filter(c=>!packs(c.split('@')[0])))?.split('@')[0]||'';
   if(used.includes(key(code)))notes.push('Type de héros déjà pris ('+name+') : prévois une place de plus.');
   used.push(key(code));
   return {id:idOf(name),name,lore,dlc:packs(name),other:packs(name)?free:'',role:lore?LORE_JOBS[lore][0]+' ('+SPELL_LORES[lore].label+')':(LORD_HERO_JOBS[l.id]?.[name]||HERO_JOBS[name])[0]};
  }).filter(Boolean);
  if(phase&&chars.length<2)notes.unshift(plan.one);
  if(!phase&&!chars.length)notes.unshift('Pas de personnage au début : tes héros arrivent plus tard, et ton or sert d’abord aux régiments.');
  const units=recipeOf(a.units[phase]);
  chars.forEach(()=>cedeSlot(l,units));
  const recipe={...units,...Object.fromEntries(chars.map(c=>[c.id,1]))};
  const r=planFor({...l,builds:l.builds.map(()=>recipe),staffIds:chars.map(c=>c.id)},state.turn,state.enemy);
  const chiefs=a.chief.filter(who),lead=chiefs.find(owned);
  return {job:a.job,why:a.why,when:a.when,note:notes.join(' '),chief:lead,dlc:packs(lead),other:packs(lead)?chiefs.find(n=>!packs(n)):'',chars,units:r.units,unfilled:r.unfilled,fresh:Object.keys(r.units).filter(id=>!first[id]),rich:richArmy(l,r.units)};
 });
}

/* Entretien d’une armée, avant tout bonus. null : la faction n’en paie pas, ou le jeu n’a pas une seule valeur sûre. */
const FREE_UPKEEP=l=>['tomb','beastmen','undead'].includes(l.race);
const isCapped=(l,id)=>!!UPKEEP[l.race].get(id)?.[1];
const upkeepOf=(l,units)=>FREE_UPKEEP(l)?null:Object.entries(units).reduce((n,[id,c])=>n+c*(UPKEEP[l.race].get(id)?.[0]||0),0);
/* La même armée avec de meilleurs régiments : même rôle, note au moins égale, entretien plus haut. Un char ou un monstre seul ne remplace jamais un régiment : la ligne reste une ligne. Rien qui demande un DLC écarté ou une ville plus haute que la phase. Les unités d’améthyste et les unités à limite restent à la première armée, sauf dans les factions où presque tout est limité. */
const RICH_MAX={monster:3,artillery:4};
function richArmy(l,units){
 const solo=id=>!!UPKEEP[l.race].get(id)?.[2],pool=available(l,autoTier(state.turn),blocked(),state.noDlc).filter(u=>!['hero','caster'].includes(u.role)&&gloryFits(l,u,stageOf(state.turn))&&!u.id.startsWith('amethyst')&&(FREE_UPKEEP(l)||!isCapped(l,u.id)));
 const price=id=>UPKEEP[l.race].get(id)?.[0]||0,rank=u=>GR[gradeFor(l,u)]||0,group=u=>SWAP_GROUP[u.role]||u.role,free=FREE_UPKEEP(l),reach=u=>unitStats(l,u)?.[9]||0;
 const out={...units},swaps=[];
 const worth=(a,b)=>(rank(b)-rank(a))*1.5+(b.tier-a.tier)+(free?0:(price(b.id)-price(a.id))/150);
 const weakest=Object.keys(units).map(id=>getUnit(l,id)).filter(u=>!['hero','caster'].includes(u.role)).sort((a,b)=>rank(a)*2+a.tier-rank(b)*2-b.tier);
 for(const from of weakest){
  let left=out[from.id];
  const better=pool.filter(u=>u.id!==from.id&&group(u)===group(from)&&(!solo(u.id)||solo(from.id))&&rank(u)>=rank(from)&&u.tier>=from.tier&&(free||price(u.id)>price(from.id)*1.1)&&(group(u)!=='fire'||reach(u)>=reach(from)*.6)&&worth(from,u)>=1)
   .sort((a,b)=>worth(from,b)-worth(from,a)+(out[b.id]?.5:0)-(out[a.id]?.5:0));
  for(const to of better){
   const n=Math.min(left,(RICH_MAX[to.role]||(to.tier===5?3:7))-(out[to.id]||0));
   if(n<1)continue;
   out[to.id]=(out[to.id]||0)+n;out[from.id]-=n;left-=n;swaps.push({from:from.id,to:to.id,n});
   if(!out[from.id])delete out[from.id];
   if(!left)break;
  }
 }
 return {units:out,swaps};
}
