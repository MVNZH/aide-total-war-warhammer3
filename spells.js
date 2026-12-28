"use strict";
// Domain spell names and effects: TW Database patch 9.0.4 (game-data export).
// The order is an editorial recommendation, not an exact skill-node unlock schedule.
const Lore=(label,slug,spells)=>({label,url:'https://twdatabase.com/spells/'+slug,spells});
const SPELL_LORES={
 life:Lore('Vie','lore-of-life',[
  ['Earth Blood','Soigne plusieurs alliés proches : excellent lorsque ta ligne et tes unités coûteuses sont blessées.','heal'],
  ['Regrowth','Soin ciblé à réserver à un personnage, un monstre ou une unité de grande valeur.','heal'],
  ['The Dwellers Below','Dégâts de zone sur une masse ennemie immobilisée.','infantry'],
  ['Flesh to Stone','Protection supplémentaire pour la troupe qui doit absorber le choc.','hold']]),
 fire:Lore('Feu','lore-of-fire',[
  ['The Burning Head','Traverse une ligne d’infanterie peu protégée ; aligne bien la trajectoire.','infantry'],
  ['Piercing Bolts of Burning','Bombarde une cible regroupée et déjà fixée.','armor infantry'],
  ['Flame Storm','Vortex puissant sur de gros regroupements ; attention à sa trajectoire.','infantry'],
  ['Flaming Sword of Rhuin','Renforce les dégâts des troupes et tireurs au moment décisif.','support']]),
 light:Lore('Lumière','lore-of-light',[
  ['Net of Amyntok','Immobilise la menace pour concentrer les tirs ou éviter une charge.','fast large'],
  ["Pha's Protection",'Protège une troupe en difficulté ; utile à une ligne de tireurs.','hold'],
  ['Banishment','Dégâts de zone contre l’infanterie regroupée.','infantry'],
  ["Birona's Timewarp",'Soutient une charge et les combattants de mêlée.','support']]),
 metal:Lore('Métal','lore-of-metal',[
  ['Searing Doom','Bombardement abordable sur les régiments denses.','infantry armor'],
  ['Plague of Rust','Diminue l’armure de la cible : rentabilise les tirs non perforants.','armor'],
  ['Final Transmutation','Dégâts directs sur un groupe de cibles de grande valeur ; coûteux mais efficace sur des personnages et monstres proches.','large armor'],
  ['Glittering Robe','Renforce l’armure d’une troupe exposée.','hold']]),
 heavens:Lore('Cieux','lore-of-heavens',[
  ['Wind Blast','Balaye une ligne d’infanterie ; soigne l’orientation du sort.','infantry'],
  ['Harmonic Convergence','Renforce attaque et défense de mêlée d’une unité essentielle.','hold'],
  ['Comet of Casandora','Gros impact retardé sur des ennemis immobilisés.','infantry armor'],
  ['Curse of the Midnight Wind','Affaiblit armure et attaque pour aider les troupes et les tirs.','armor']]),
 shadows:Lore('Ombre','lore-of-shadows',[
  ["Melkoth's Mystifying Miasma",'Ralentit et blesse une unité ; excellent contre les menaces mobiles.','fast'],
  ['The Penumbral Pendulum','Frappe une ligne ennemie alignée.','infantry armor'],
  ['Pit of Shades','Vortex fixe sur une masse que la mêlée maintient en place.','infantry armor'],
  ["Okkam's Mindrazor",'Renforce les dégâts de mêlée, notamment sur une attaque de flanc bien préparée.','armor support']]),
 death:Lore('Mort','lore-of-death',[
  ['Spirit Leech','Dégâts ciblés sur un personnage ou une entité isolée.','large hero'],
  ['Soulblight','Réduit armure et dégâts ; combine avec tes propres troupes.','armor hold'],
  ['The Purple Sun of Xereus','Vortex coûteux réservé aux concentrations ennemies.','infantry'],
  ['Doom & Darkness','Réduit le commandement pour provoquer une rupture ; moins utile contre une armée qui ne fuit pas.','leadership']]),
 beasts:Lore('Bête','lore-of-beasts',[
  ['Flock of Doom','Dégâts directs économiques sur plusieurs régiments serrés.','infantry'],
  ["Wyssan's Wildform",'Renforce une troupe de mêlée qui tient le contact.','hold'],
  ['The Curse of Anraheir','Ralentit et affaiblit les ennemis lors d’une charge ou d’un engagement.','fast large'],
  ['Transformation of Kadon','Invoque un monstre temporaire pour créer une diversion.','support']]),
 vampires:Lore('Vampires','lore-of-vampires',[
  ['Invocation of Nehek','Soigne et restaure les morts-vivants ; protège en priorité les unités de valeur.','heal'],
  ['Raise Dead','Invoque des zombies pour retenir la menace ou bloquer une charge.','hold'],
  ['Wind of Death','Frappe le long d’une ligne dense ; aligne le sort et vérifie le coût.','infantry armor'],
  ["Vanhel's Danse Macabre",'Accélère et améliore la mêlée de l’unité que tu veux faire gagner.','support']]),
 dark:Lore('Magie Noire','lore-of-dark-magic',[
  ['Chillwind','Attaque rapide le long de la ligne ennemie.','infantry'],
  ['Word of Pain','Diminue les capacités de combat de la cible pour protéger la ligne.','hold'],
  ['Bladewind','Vortex à employer sur les regroupements ennemis.','infantry'],
  ['Soul Stealer','Dégâts de zone sur des ennemis proches et soin du lanceur ; intéressant pour un seigneur combattant.','large heal']]),
 high:Lore('Haute Magie','lore-of-high-magic',[
  ['Apotheosis','Soigne le personnage ou la grosse unité qui risque de tomber.','heal'],
  ['Hand of Glory','Améliore la mêlée et le rechargement ; utile aux tireurs.','support'],
  ['Fiery Convocation','Balaye une ligne profonde ; anticipe le délai du sort.','infantry'],
  ['Tempest','Freine et blesse les ennemis volants, facilite leur élimination par les tirs.','fast large']]),
 ruin:Lore('Ruine skaven','skaven-spells-of-ruin',[
  ['Warp Lightning','Bombardement économique sur les unités fixées.','infantry'],
  ['Howling Warpgale','Immobilise les volants pour sécuriser les équipes d’armes.','fast large'],
  ['Scorch','Attaque de zone le long d’une ligne.','infantry'],
  ['Flensing Ruin','Dégâts directs et affaiblissement d’armure sur les cibles utiles.','armor']]),
 plague:Lore('Peste skaven','skaven-spells-of-plague',[
  ['Vermintide','Invoque des rats des clans : une ligne temporaire pour protéger les tireurs.','hold'],
  ['Pestilent Birth','Invoque des moines de la peste pour fixer ou désorganiser.','hold'],
  ['Plague','Vortex sur une masse immobilisée.','infantry'],
  ['Wither','Réduit l’armure pour rentabiliser le tir concentré.','armor']]),
 nurgle:Lore('Nurgle','lore-of-nurgle',[
  ['Stream of Corruption','Souffle économique à travers les formations ennemies.','infantry'],
  ['Fleshy Abundance','Soigne les unités qui assurent l’endurance de l’armée.','heal'],
  ['Blight Boil','Bombarde les groupes denses fixés au contact.','infantry armor'],
  ['Rancid Visitations','Dégâts directs sur un personnage ou une grande entité.','large hero']]),
 slaanesh:Lore('Slaanesh','lore-of-slaanesh',[
  ['Acquiescence','Ralentit et réduit la défense de mêlée : excellent avant une charge de flanc.','fast hold'],
  ['Lash of Slaanesh','Souffle le long d’une formation pour rentabiliser les Vents.','infantry'],
  ['Slicing Shards','Bombardement puissant sur une cible fixée.','armor infantry'],
  ['Phantasmagoria','Empêche la cible de se repositionner et réduit son commandement.','fast']]),
 tzeentch:Lore('Tzeentch','lore-of-tzeentch',[
  ['Blue Fire of Tzeentch','Projectile pour viser une grande cible ou un personnage exposé.','large hero'],
  ['Pink Fire of Tzeentch','Souffle sur les lignes d’infanterie.','infantry'],
  ['Infernal Gateway','Vortex fixe pour les concentrations ennemies.','infantry armor'],
  ["Tzeentch's Firestorm",'Vortex mobile puissant mais imprévisible ; à utiliser loin de tes propres troupes.','infantry']]),
 hashut:Lore('Hashut','lore-of-hashut',[
  ['Burning Wrath','Projectile offensif utile dès que disponible.','infantry'],
  ['Ash Storm','Ralentit et rend la cible plus vulnérable au feu : combine avec tes tirs enflammés.','fast support'],
  ['Flames of Azgorh','Bombardement et zone pour une cible déjà fixée.','infantry armor'],
  ['Curse of Hashut','Dégâts directs contre un personnage gênant.','large hero']]),
 ice:Lore('Glace','lore-of-ice',[
  ['Ice Sheet','Ralentit les menaces pour prolonger le temps de tir de Kislev.','fast large'],
  ["Ice Maiden's Kiss",'Souffle contre la ligne ennemie.','infantry'],
  ['Heart of Winter','Zone de dégâts et ralentissement progressif : vise les combats statiques.','infantry'],
  ['Death Frost','Dégâts directs pour affaiblir une entité isolée.','large hero']]),
 tempest:Lore('Tempête','lore-of-tempest',[
  ['Hailstorm','Bombardement bon marché sur les unités regroupées.','infantry'],
  ['Gust of True Flight','Augmente la portée et la précision des tireurs.','support'],
  ['Biting Wind','Traverse une ligne d’infanterie.','infantry armor'],
  ['Blizzard','Vortex de zone pour défaire une masse immobilisée.','infantry']]),
 nehekhara:Lore('Nehekhara','lore-of-nehekhara',[
  ["Djaf's Incantation of Cursed Blades",'Renforce les dégâts des unités que tu emploies en mêlée.','armor'],
  ["Ptra's Incantation of Righteous Smiting",'Boost de tir très utile aux archers et unités à projectiles.','support'],
  ["Sakhmet's Incantation of the Skullstorm",'Vortex de dégâts lorsque les ennemis sont regroupés.','infantry'],
  ["Neru's Incantation of Protection",'Protection physique pour l’unité qui reçoit la charge.','hold']]),
 maw:Lore('La Gueule','lore-of-the-great-maw',[
  ['Bonecrusher','Dégâts sur les formations serrées.','infantry'],
  ['Trollguts','Soins précieux sur les Ogres et les monstres de grande valeur.','heal'],
  ['The Maw','Gros dégâts de zone sur des cibles fixées.','infantry armor'],
  ['Bullgorger','Renforce une charge et le combat de mêlée.','armor support']]),
 deep:Lore('Profondeurs','lore-of-the-deep',[
  ['Tidecall','Souffle sur une ligne ennemie pour un coût modéré.','infantry'],
  ['Denizens of the Deep','Invoque des Prométhéens pour retenir les ennemis loin des tireurs.','hold'],
  ["Vangheist's Revenge",'Frappe dévastatrice le long d’une ligne ; anticipe l’orientation.','infantry armor'],
  ["Kraken's Pull",'Zone de dégâts sur les concentrations adverses.','infantry']]),
 bigwaaagh:Lore('Grande Waaagh !','big-waaagh',[
  ["'Eadbutt",'Frappe une ligne d’infanterie avec un sort peu coûteux.','infantry'],
  ["'Ere We Go",'Améliore l’attaque de mêlée des Orques au bon moment.','support'],
  ['Foot of Gork','Impact massif sur une concentration ennemie immobilisée.','infantry armor'],
  ['Fists of Gork','Renforce la mêlée d’un combattant ou d’une unité importante.','hold']]),
 littlewaaagh:Lore('P’tite Waaagh','little-waaagh',[
  ['Itchy Nuisance','Affaiblit l’attaque et les dégâts ennemis : parfait pour une ligne fragile.','hold'],
  ["Gork'll Fix It",'Ralentit les charges ennemies.','fast large'],
  ['Curse of Da Bad Moon','Vortex à réserver aux groupes d’ennemis bien placés.','infantry'],
  ["Sneaky Stabbin'",'Renforce les dégâts de mêlée d’une unité qui contourne.','armor support']]),
 yin:Lore('Yin','lore-of-yin',[
  ['Storm of Shadows','Ralentit une charge pour préserver les tireurs.','fast large'],
  ['Blossom Wind','Balaye une ligne ennemie.','infantry'],
  ['Talons of Night','Vortex fixe sur les groupes immobilisés.','infantry armor'],
  ['Ancestral Warriors','Invoque une unité pour bloquer ou distraire une menace.','hold']]),
 yang:Lore('Yang','lore-of-yang',[
  ["Dragon's Breath",'Souffle sur des formations rapprochées.','infantry'],
  ['Jade Shield','Protège une unité importante en difficulté.','hold'],
  ['Wall of Wind & Fire','Attaque de zone le long d’une ligne.','infantry armor'],
  ['Might of Heaven & Earth','Renforce les dégâts de mêlée au moment décisif.','support']]),
 hag:Lore('Sorcière','lore-of-the-hag',[
  ['The Forbidden Fens','Ralentit les menaces et les charges.','fast'],
  ['Curse of the Ancient Witch','Réduit armure et protection contre les projectiles.','armor shield'],
  ['Cursed Cauldron','Bombardement coûteux à réserver aux groupes denses.','infantry'],
  ['Malediction of Madness','Affaiblit attaque et dégâts pour protéger une troupe menacée.','hold']]),
 undeath:Lore('Non-Mort','lore-of-undeath',[
  ['Breath of Darkness','Soigne et restaure les unités mortes-vivantes coûteuses.','heal'],
  ['The Abyssal Swarm','Vortex de dégâts sur une masse déjà fixée.','infantry'],
  ['The Dark Riders','Balaye une ligne ennemie.','infantry armor'],
  ['The Harbinger','Invoque un dragon zombie temporaire pour contrôler la bataille.','support']]),
 itza:Lore('Délivrance d’Itza','deliverance-of-itza',[
  ['Deliverance of Itza I','Dégâts de zone avec la version la moins onéreuse ; privilégie les groupes serrés.','infantry'],
  ['Deliverance of Itza II','Zone et puissance accrues pour des regroupements plus importants.','infantry'],
  ['Deliverance of Itza III','Version majeure à réserver aux concentrations qui justifient son coût.','infantry']]),
 stealth:Lore('Furtivité skaven','skaven-spells-of-stealth',[
  ['Black Whirlwind','Dégâts de zone sur un groupe déjà fixé.','infantry'],
  ['Skitterleap','Depuis le patch 9.0.6, téléporte le lanceur et des unités voisines : utile pour repositionner ou contourner.','support'],
  ['Brittle Bone','Affaiblit et ralentit les adversaires en mêlée.','fast hold'],
  ['Armour of Darkness','Protection contre les projectiles et les sorts ciblés via Shrouded en 9.0.6.','hold']]),
};
// Character variants are restricted to game-data-confirmed schools. Legendary mixed
// trees use explicit, verified spells only when we have their individual tree.
const CHAR_LORES={
 'Sorcier de Jade':['life'],'Sorcier Flamboyant':['fire'],'Sorcier Lumineux':['light'],
 'Sorcier d’Ambre':['beasts'],'Sorcier Céleste':['heavens'],'Sorcier d’Or':['metal'],'Sorcier Gris':['shadows'],'Sorcier d’Améthyste':['death'],
 'Mage (Vie)':['life'],'Archimage (Vie)':['life'],'Prophétesse (Vie)':['life'],'Prêtre-Mage Slann (Vie)':['life'],'Mage (Feu)':['fire'],'Alchimiste':['metal'],'Astromancien':['heavens'],'Seigneur Shugengan au Sang de Dragon':['yin','yang'],
 'Technomaître':['ruin'],'Technomage':['ruin'],'Prêtre de la Peste':['plague'],'Prophète Gris':['plague','ruin'],'Sorcier Eshin':['stealth'],
 'Prêtre skink':['heavens'],'Seigneur Kroak':['itza'],'Seigneur Vampire':['vampires'],'Seigneur Vampire':['vampires'],'Nécromancien':['vampires','undeath'],'Isabella (avec Vlad)':['vampires'],
 'Tentatrice (Ombres)':['shadows'],'Tentatrice (Slaanesh)':['slaanesh'],'Héraut de Slaanesh':['slaanesh','shadows'],'Chaman Bray':['beasts','shadows','death'],
 'Damoiselle (Vie)':['life'],'Sorcier-Prophète':['hashut','fire','metal','death'],'Sorcier Artisan démoniaque':['hashut','fire','metal','death'],
 'Héraut de Nurgle':['nurgle','death'],'Héraut de Tzeentch':['tzeentch','metal'],'Sorcière':['dark','fire','shadows','beasts','death'],
 'Chaman Orque':['bigwaaagh'],'Chaman Gobelin de la Nuit':['littlewaaagh'],'Demoiselle de Givre':['ice','tempest'],'Staraja vedma':['hag','beasts','shadows','death'],
 'Sorcier chaman':['fire','metal','death'],'Pouacre':['nurgle','death'],'Boucher':['maw','beasts','heavens','death'],
 'Prêtre Liche':['nehekhara','light','death','shadows','undeath'],'Horreur irisée':['tzeentch','metal'],
 'Capitaine de flotte vampire':['deep','vampires','death','undeath'],'Amiral de la flotte vampire':['deep','vampires','death','undeath'],
 'Sorcier du Chaos':['fire','metal','death','shadows'],'Enchanteur':['life','shadows']
};
const LORD_LORES={
 gelt:['metal'],elspeth:['death'],azhag:['death'],malekith:['dark'],ikit:['ruin'],skrolk:['plague'],vlad:['vampires'],isabella:['vampires'],kemmler:['vampires'],
 nkari:['slaanesh'],azazel:['slaanesh'],belakor:['shadows'],drycha:['shadows'],durthu:['beasts'],tehenhauin:['beasts'],
 fay:['life'],drazhoath:['hashut'],katarin:['ice'],ostankya:['hag'],kugath:['nurgle'],glottkin:['nurgle'],festus:['nurgle'],
 skrag:['maw'],settra:['nehekhara'],khatep:['nehekhara'],arkhan:['death'],wurrzag:['bigwaaagh'],
 changeling:['tzeentch'],vilitch:['tzeentch'],cylostra:['deep'],nagash:['undeath'],
 mannfred:['vampires','death']
};
// Mixed trees checked individually: only these confirmed nodes are recommended.
const Mixed=(slug,spells,why='')=>({url:'https://twdatabase.com/skill-planner/'+slug,spells,why});
const MIXED_SPELLS={
 teclis:Mixed('teclis',[['Flock of Doom','Dégâts économiques sur les regroupements.','infantry'],['Net of Amyntok','Immobilise les cibles pour les archers.','fast large'],['Regrowth','Soigne les entités de grande valeur.','heal'],['Soulblight','Réduit la protection et les dégâts ennemis.','armor']]),
 alarielle:Mixed('alarielle-the-radiant',[['Earth Blood','Soigne la ligne et les alliés regroupés.','heal'],["Pha's Protection",'Protège une troupe qui tient le contact.','hold'],['Banishment','Vortex sur une concentration ennemie.','infantry'],['Tempest','Freine les groupes volants.','fast']]),
 mazda:Mixed('lord-mazdamundi',[['Apotheosis','Soigne une unité importante.','heal'],['Net of Amyntok','Immobilise les menaces avant leur contact.','fast large'],['Comet of Casandora','Bombarde une cible immobilisée.','infantry armor'],['Curse of the Midnight Wind','Réduit armure et attaque de mêlée.','armor']]),
 morathi:Mixed('morathi',[["Melkoth's Mystifying Miasma",'Ralentit et blesse une cible.','fast'],['Soulblight','Affaiblit les ennemis avant le feu concentré.','armor'],['Pit of Shades','Vortex fixe sur les masses immobilisées.','infantry'],['Soul Stealer','Dégâts de zone et soin du lanceur.','heal large']]),
 thanquol:Mixed('thanquol',[['Warp Lightning','Bombardement économique sur un groupe.','infantry'],['Scorch','Attaque une ligne d’infanterie.','infantry'],['Plague','Vortex sur les groupes fixés au contact.','infantry armor'],['Flensing Ruin','Dégâts directs et réduction d’armure.','armor']]),
 miao:Mixed('miao-ying-the-storm-dragon',[['Earth Blood','Soigne les troupes regroupées.','heal'],['Storm of Shadows','Ralentit les menaces avant les tirs.','fast large'],['Regrowth','Soigne une unité de grande valeur.','heal'],['Talons of Night','Vortex sur un groupe ennemi immobilisé.','infantry']],'Ces sorts se lancent sous forme humaine selon l’arbre.'),
 zhao:Mixed('zhao-ming-the-iron-dragon',[['Plague of Rust','Diminue l’armure pour les tirs.','armor'],["Dragon's Breath",'Souffle sur les ennemis alignés.','infantry'],['Wall of Wind & Fire','Traverse les groupes sur une ligne.','infantry'],['Final Transmutation','Dégâts directs sur les groupes de cibles coûteuses.','large armor']],'Vérifie la forme du dragon requise par le sort.'),
 ghorst:Mixed('helman-ghorst',[['Invocation of Nehek','Soins et restauration des morts-vivants.','heal'],['Awaken from the Grave','Soutient ta ligne avec une invocation temporaire.','hold'],['Wind of Death','Frappe le long d’une ligne ennemie.','infantry armor'],["Vanhel's Danse Macabre",'Renforce une troupe de mêlée au moment décisif.','support']]),
 malagor:Mixed('malagor-the-dark-omen',[['Flock of Doom','Dégâts économiques sur les regroupements.','infantry'],['The Penumbral Pendulum','Balaye une ligne ennemie.','infantry armor'],['The Enfeebling Foe','Diminue la capacité de mêlée de l’adversaire.','hold'],['Doom & Darkness','Affaiblit le commandement pour accélérer une déroute.','leadership']]),
 astragoth:Mixed('astragoth-ironhand',[['Burning Wrath','Projectile offensif à utiliser contre des cibles bien alignées.','infantry'],['Ash Storm','Ralentit et augmente la vulnérabilité au feu.','fast'],['Flaming Sword of Rhuin','Renforce les dégâts de tes troupes.','support'],['Flame Storm','Vortex mobile pour les grandes concentrations.','infantry']]),
 archaon:Mixed('archaon-the-everchosen',[['Searing Doom','Bombardement économique sur les regroupements.','infantry'],['The Burning Head','Balaye une ligne peu protégée.','infantry'],['Spirit Leech','Affaiblit une entité isolée.','large hero'],['Transmutation of Lead','Affaiblit la mêlée ennemie pour protéger tes troupes.','hold']]),
 noctilus:Mixed('count-noctilus',[['Invocation of Nehek','Soigne les unités de valeur, en particulier les monstres.','heal'],['Drowned Dead','Fixe temporairement la menace avec une invocation.','hold'],['Pit of Shades','Zone de dégâts sur les concentrations adverses.','infantry'],['Wind of Death','Frappe le long des lignes ennemies.','infantry armor']]),
 sayl:Mixed('sayl-the-faithless',[['Wind Blast','Balaye les formations alignées.','infantry'],['The Penumbral Pendulum','Dégâts le long de la ligne ennemie.','armor infantry'],['The Enfeebling Foe','Protège tes troupes en affaiblissant la mêlée adverse.','hold'],["Okkam's Mindrazor",'Renforce les dégâts de l’unité qui doit gagner son engagement.','armor support']]),
 neferata:Mixed('neferata',[['Invocation of Nehek','Soigne les morts-vivants et restaure des pertes.','heal'],['Raise Dead','Invoque des zombies pour fixer une menace.','hold'],['Spirit Leech','Vise une entité isolée.','large hero'],['Wind of Death','Balaye une ligne dense d’ennemis.','infantry armor']]),
 yuan:Mixed('yuan-bo-the-jade-dragon',[['Jade Shield','Protège une unité importante.','hold'],['Net of Amyntok','Immobilise une menace pour les tirs.','fast large'],['Comet of Casandora','Bombarde des unités regroupées.','infantry armor'],['Talons of Night','Vortex sur une concentration ennemie.','infantry']],'Vérifie la forme du dragon requise par le sort.')
};
const SPELL_RUNE_URL='https://twdatabase.com/skill-planner/thorek-ironbrow';
const SPELL_SYSTEM_URL='https://guideannex.com/game/total-war-warhammer-3/mechanics/magic/';
function spellOptions(l,c){
 if(c?.name==='Nécromancien'&&l.race==='undead')return ['undeath','vampires'];
 if(c?.lores)return c.lores;
 return c?(Object.hasOwn(CHAR_LORES,c.name)?CHAR_LORES[c.name]:[]):(Object.hasOwn(LORD_LORES,l.id)?LORD_LORES[l.id]:[]);
}
function drawSpellGuide(l,c){
 if((!c&&l.id==='thorek')||['Maître des Runes','Seigneur des Runes'].includes(c?.name)){
  return '<div class="spell-guide spaced"><h3>Runes à privilégier</h3><div class="skill-row"><span class="level">Priorité</span><div><h3>Rune of Wrath &amp; Ruin</h3><p>Dégâts contre les groupes ennemis.</p></div></div><div class="skill-row"><span class="level">Ensuite</span><div><h3>Rune of Slowness</h3><p>Donne du temps aux tireurs en ralentissant une menace.</p></div></div><div class="skill-row"><span class="level">Protection</span><div><h3>Rune of Negation</h3><p>Protège une unité importante sous pression, si la rune figure dans son arbre.</p></div></div><p class="note">Les runes ne consomment pas les Vents de Magie. Vérifie les runes disponibles sur ce personnage. <a class="highlight" href="'+safeHref(c?.name==='Maître des Runes'?'https://twdatabase.com/units/runesmith':c?.name==='Seigneur des Runes'?'https://twdatabase.com/skill-planner/runelord':SPELL_RUNE_URL)+'" target="_blank" rel="noopener noreferrer">Fiche runique</a>.</p></div>';
 }
 if(c?.name==='Aucun sorcier')return '<p class="note spaced">Khorne : pas de sorcier conventionnel à recruter.</p>';
 const mixed=!c?MIXED_SPELLS[l.id]:null;
 if(mixed)return '<div class="spell-guide spaced"><h3>Sorts à privilégier · arbre individuel</h3>'+spellLesson(mixed.spells)+mixed.spells.map(([name,why],i)=>'<div class="skill-row"><span class="level">'+(['Priorité 1','Priorité 2','Ensuite'][i]||'Situationnel')+'</span><div><h3>'+esc(name)+'</h3><p>'+esc(why)+'</p></div></div>').join('')+'<p class="note">'+esc(mixed.why)+' Ordre indicatif dès déblocage, selon les prérequis. <a class="highlight" href="'+safeHref(mixed.url)+'" target="_blank" rel="noopener noreferrer">Arbre individuel vérifié (9.0.4)</a>.</p></div>';
 if(!c&&l.id==='kairos')return '<div class="spell-guide spaced"><h3>Sorts à privilégier · Fragments de sorcellerie</h3><p>Conserve en priorité un projectile efficace contre les grandes cibles, un sort de zone et une option de soin ou de contrôle. Les emplacements de fragments se débloquent par rang (5, 10, 15, 20 après les premiers) : choisis les sorts disponibles dans ton panneau plutôt qu’un arbre de domaine classique.</p><p class="note"><a class="highlight" href="https://twdatabase.com/skill-planner/kairos-fateweaver" target="_blank" rel="noopener noreferrer">Arbre de Kairos</a> · <a class="highlight" href="https://twdatabase.com/spells/lore-of-tzeentch" target="_blank" rel="noopener noreferrer">Sorts de Tzeentch à comparer</a>. Les choix de fragments précis restent à documenter.</p></div>';
 const options=spellOptions(l,c);
 if(!options.length){
  if(c&&/sorcier|mage|sorts|magie/i.test(c.role)&&c.name!=='Aucun sorcier')return '<p class="note spaced">Sorts précis non vérifiés pour ce personnage ; consulte son arbre.</p>';
  return '';
 }
 const chosen=options.includes(state.spellLore)?state.spellLore:options[0],p=SPELL_LORES[chosen],enemy=tacticalEnemy(state.enemy,state.strategyEnemyFocus);
 const current=enemy.tags.length?p.spells.find(s=>s[2].split(' ').some(t=>enemy.tags.includes(t))):null;
 const source='<a class="highlight" href="'+safeHref(p.url)+'" target="_blank" rel="noopener noreferrer">Fiche sorts (9.0.4)</a> · <a class="highlight" href="'+safeHref(SPELL_SYSTEM_URL)+'" target="_blank" rel="noopener noreferrer">Vents et surincantation</a>'+(chosen==='stealth'?' · <a class="highlight" href="'+safeHref(PATCH)+'" target="_blank" rel="noopener noreferrer">Correctifs 9.0.6</a>':'');
 return '<div class="spell-guide spaced"><h3>Sorts à privilégier · '+esc(p.label)+'</h3>'+(options.length>1?field('spellLore','Domaine (choisis celui présent dans ton arbre)',select('spellLore',options.map(k=>[k,SPELL_LORES[k].label]),chosen)):'')+
 '<p class="note">Ordre conseillé dès que les sorts sont débloqués ; ce n’est pas un rang de déblocage. Les seigneurs aux arbres particuliers peuvent n’avoir qu’une partie de ce domaine.</p>'+
 (current?'<div class="lesson spaced"><strong>Contre cet adversaire : '+esc(current[0])+'</strong><p>'+esc(current[1])+'</p></div>':'')+
 spellLesson(p.spells)+p.spells.map(([name,why],i)=>'<div class="skill-row"><span class="level">'+(['Priorité 1','Priorité 2','Ensuite'][i]||'Situationnel')+'</span><div><h3>'+esc(name)+'</h3><p>'+esc(why)+'</p></div></div>').join('')+
 '<p class="note">Améliore d’abord les sorts que tu utilises pour leur coût ou leur efficacité. Les sorciers partagent les mêmes Vents de Magie ; ne surincante que si le bénéfice vaut le coût. Noms anglais vérifiés au niveau du domaine, ordre éditorial ; les prérequis et le jeu font foi. '+source+'.</p></div>';
}
