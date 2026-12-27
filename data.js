/* Forge & Front v0.2 — données éditoriales et roster indicatif, voir Sources. */
const U=(id,name,en,role,tier,grade,tags,why,dlc=false)=>({id,name,en,role,tier,grade,tags:tags.split(' '),why,dlc});
const H=(name,role,why,skill)=>({name,role,why,skill});
const R=(name,slug,icon,style,units,characters,buildings,tech,formation)=>({name,slug,icon,style,units,characters,buildings,tech,formation});
const DB={
dwarfs:R('Nains','dwarfs','⛏','Défense & tir',[
U('miners','Mineurs','Miners','front',1,'C','cheap hold','Bouche les trous à petit prix, mais à remplacer par des guerriers.'),
U('warriors','Guerriers nains','Dwarf Warriors','front',1,'B','hold shield','Une ligne bon marché qui laisse les tireurs travailler.'),
U('longbeards','Longues-barbes','Longbeards','front',3,'A','hold shield','Meilleure tenue de ligne quand le budget le permet.'),
U('q','Arbalétriers','Quarrellers','archer',2,'S','infantry range','Excellente portée et tir en cloche ; particulièrement intéressants avec Thorek.'),
U('thunder','Arquebusiers','Thunderers','gun',2,'A','armor large','Perforation d’armure ; doivent avoir un couloir de tir dégagé.'),
U('iron','Brise-fer','Ironbreakers','front',4,'S','hold shield infantry','Une ligne très résistante ; leurs charges explosives punissent les approches.'),
U('hammer','Marteliers','Hammerers','shock',3,'A','armor infantry','Dégâts perforants face à une infanterie lourde déjà engagée.'),
U('flame','Dracs de fer','Irondrakes','gun',2,'A','infantry','Excellent contre des groupes denses, mais très sensible à la ligne de vue.'),
U('troll','Dracs de fer (torpilles)','Irondrakes (Trollhammer Torpedoes)','gun',3,'S','large armor','Spécialistes des grosses cibles blindées.'),
U('grudge','Catapultes des rancunes','Grudge Throwers','artillery',2,'A','infantry range','Force l’ennemi à avancer et élimine les formations serrées.'),
U('cannon','Canons','Cannons','artillery',3,'A','large armor range','Précis sur les grosses cibles, moins rentables contre la masse.'),
U('organ','Canons-orgues','Organ Guns','artillery',4,'S','armor infantry','Puissance de feu à portée moyenne ; place-les avec une vue dégagée.'),
U('gyro','Gyrocoptères','Gyrocopters','mobile',2,'B','fast artillery','Une des rares réponses mobiles aux menaces distantes.'),
U('thane','Thane','Thane','hero',2,'A','hold hero','Un personnage de mêlée pour fixer les ennemis.'),
U('eng','Maître ingénieur','Master Engineer','hero',2,'S','support hero range','Amplifie la valeur de nombreuses unités de tir.'),
U('rune','Forgerune','Runesmith','caster',2,'A','support hero hold','Soutient la ligne avec des runes ; il ne fonctionne pas comme un sorcier ordinaire.')
],[
H('Seigneur nain','Seigneur secondaire','Solide pour commander une armée de ligne et de tir.','Ligne rouge (tirs), déplacements, défense personnelle.'),
H('Maître ingénieur','Héros recommandé','Améliore les performances de l’armée de tir ; excellent si elle comporte beaucoup de tireurs.','Soutien au tir et munitions selon les compétences disponibles.'),
H('Thane','Héros de mêlée','Fixe une menace dans un couloir sans multiplier les unités de ligne.','Défense, résistance, protection des tireurs.'),
H('Forgerune','Soutien runique','Des effets de soutien utiles sans utiliser des Vents de magie conventionnels.','Runes adaptées à l’ennemi et soutien à l’armée.')
],[['Capitale','Priorité à la croissance, puis monter les bâtiments nécessaires aux meilleurs tireurs.'],['Province de recrutement','Casernes puis chaîne des tireurs et de l’artillerie ; concentrer l’investissement militaire.'],['Villes secondaires','Revenu puis croissance/contrôle si nécessaire ; garnison sur les frontières menacées.'],['Forge','Fabriquer en priorité les runes utiles aux héros actifs et à la ligne.']],['Revenus et croissance','Arbalétriers / artillerie selon la composition','Défense et unités d’élite'],'gun'),
empire:R('Empire','the-empire','♜','Armes combinées',[
U('spears','Lanciers (boucliers)','Spearmen (Shields)','front',1,'B','hold shield large','Protègent les tireurs avec un faible coût d’entretien.'),
U('swords','Épéistes','Swordsmen','front',1,'B','hold infantry shield','Infanterie de début de campagne, à remplacer si le budget suit.'),
U('cross','Arbalétriers','Crossbowmen','archer',2,'A','infantry range','Tir en cloche simple à placer, efficace sur l’infanterie légère.'),
U('guns','Arquebusiers','Handgunners','gun',2,'A','armor large','Dégâts perforants très utiles face aux monstres et armures.'),
U('halberds','Hallebardiers','Halberdiers','front',2,'A','hold large armor','Arrêtent la cavalerie et les monstres, mais sans boucliers.'),
U('greatswords','Joueurs d’épée','Greatswords','shock',3,'A','armor infantry','Percée de la ligne adverse blindée plutôt que simple protection.'),
U('knights','Chevaliers de l’Empire','Empire Knights','mobile',2,'B','fast artillery infantry','Interception, protection des flancs et charges arrière.'),
U('reik','Reiksguard','Reiksguard','mobile',3,'A','fast infantry artillery','Cavalerie de choc résistante, synergique avec Franz.'),
U('demi','Demi-griffons (hallebardes)','Demigryph Knights (Halberds)','mobile',4,'S','fast large armor','Intercepte les monstres et la cavalerie lourde.'),
U('mortar','Mortiers','Mortars','artillery',2,'B','infantry range','Économiques contre l’infanterie serrée ; éviter les tirs amis.'),
U('cannon','Grands canons','Great Cannons','artillery',3,'A','large armor range','Précision contre monstres et artillerie ennemie.'),
U('rocket','Batteries Tonnerre de feu','Helstorm Rocket Battery','artillery',4,'S','infantry range','Bombarde les rangs serrés à longue portée. Change de cible avant le contact avec tes troupes.'),
U('helblaster','Canons Feu d’enfer','Helblaster Volley Guns','artillery',4,'A','armor large','Tir direct perforant. Place-les face à une trouée pour frapper les cibles blindées en approche.'),
U('tank','Tank à vapeur','Steam Tank','front',5,'S','hold armor large','Point d’ancrage mobile et résistant, coûteux.'),
U('priest','Prêtre-guerrier','Warrior Priest','hero',2,'A','hold hero support','Buffs de combat et ligne de mêlée.'),
U('life','Sorcier de jade','Jade Wizard','caster',2,'S','support heal hero','Soins particulièrement rentables sur les unités de forte valeur.'),
U('light','Sorcier de lumière','Light Wizard','caster',2,'A','hold support hero large','Contrôle pour donner du temps aux tireurs.'),
U('fire','Sorcier flamboyant','Bright Wizard','caster',2,'A','infantry hero','Dégâts de zone pour éliminer les masses.'),
U('captain','Capitaine impérial','Empire Captain','hero',2,'B','hold hero','Soutien de mêlée et protection du centre.'),
U('pistol','Pistoliers','Pistoliers','mobile',1,'B','fast artillery','Harcèlement et détournement des menaces rapides.')
],[
H('Général de l’Empire','Seigneur secondaire','Polyvalent et robuste, excellent pour une première armée complémentaire.','Mouvement et ligne rouge adaptée aux unités.'),
H('Prêtre-guerrier','Héros recommandé','Renforce la ligne et absorbe une partie de la pression au corps à corps.','Soutien à la mêlée, défense.'),
H('Sorcier de jade','Sorcier — Vie','Soigne notamment les monstres, véhicules et personnages coûteux.','Soins efficaces puis réduction des coûts et réserve de magie.'),
H('Sorcier de lumière','Sorcier — Lumière','Contrôle utile pour immobiliser des cibles avant un tir concentré.','Contrôle, durée/coût des sorts, réserve.')
],[['Capitale','Croissance pour atteindre le niveau des artilleries et cavaleries choisies.'],['Province de recrutement','Casernes, chaîne de tireurs puis artillerie ; un centre militaire suffit au début.'],['Villes secondaires','Bâtiments économiques et contrôle ; fortifier une ville frontalière exposée.'],['Héros','Débloquer un héros de soutien et la capacité du sorcier adapté, sans négliger l’entretien.']],['Économie et croissance','Tireurs / infanterie de première ligne','Artillerie et cavalerie choisies'],'gun'),
elves:R('Hauts Elfes','high-elves','✧','Tir & polyvalence',[
U('spears','Lanciers','Spearmen','front',1,'A','hold large shield','Ligne économique anti-large, idéale devant les archers.'),
U('archers','Archers','Archers','archer',1,'A','infantry range','Dégâts efficaces et placement facile dès le début.'),
U('riders','Patrouilleurs ellyriens','Ellyrian Reavers','mobile',2,'B','fast artillery','Chassent les tireurs et protègent les ailes.'),
U('seaguard','Gardes maritimes de Lothern','Lothern Sea Guard','archer',2,'A','range large hold','Flexibilité pour tenir et tirer, mais plus coûteux que des archers.'),
U('bolt','Balistes Serre d’Aigle','Eagle Claw Bolt Throwers','artillery',2,'B','range large infantry','Incitent l’ennemi à avancer et gèrent plusieurs types de cibles.'),
U('sisters','Sœurs d’Avelorn','Sisters of Avelorn','archer',3,'S','armor infantry range','Excellents dégâts magiques et perforants, si DLC accessible.',true),
U('swordmaster','Maîtres des épées de Hoeth','Swordmasters of Hoeth','shock',3,'A','armor infantry','Spécialistes des mêlées contre l’infanterie blindée.'),
U('phoenix','Gardes Phénix','Phoenix Guard','front',3,'S','hold large armor','Frontline d’élite particulièrement efficace contre les grandes cibles.'),
U('princes','Princes Dragons','Dragon Princes','mobile',4,'A','fast infantry armor','Puissantes charges et mobilité.'),
U('dragon','Dragon stellaire','Star Dragon','monster',5,'S','fast armor infantry large','Très forte pression mobile, mais coût élevé.'),
U('noble','Noble','Noble','hero',2,'A','hold hero','Héros de mêlée pour fixer et perturber.'),
U('mage','Mage de Vie','Mage (Life)','caster',2,'S','heal hero support','Préserve les unités chères et les monstres.')
],[
H('Prince','Seigneur secondaire','Commandant de mêlée polyvalent avec de bonnes options de progression.','Mobilité et amélioration des unités utilisées.'),
H('Noble','Héros recommandé','Libère des unités de ligne en interceptant du danger.','Défense, monture et bonus d’armée.'),
H('Mage de Vie','Sorcier — Vie','Rentabilise les soins sur les unités à forte valeur.','Soins, réduction du coût des sorts et réserve.'),
H('Mage de Feu','Alternative','Plus simple pour détruire une masse d’infanterie.','Sorts de zone et gestion des Vents.')
],[['Capitale','Croissance puis chaînes des troupes élites que tu veux réellement recruter.'],['Province militaire','Construis le recrutement de lanciers/archers puis les options spécialisées.'],['Province économique','Privilégie la richesse, ports et commerce lorsque disponibles.'],['Héros','Débloque un mage et conserve des revenus pour l’entretenir.']],['Revenus / commerce','Bonus de tir et tenue de ligne','Infanterie et cavalerie élites'],'archer'),
cathay:R('Grand Cathay','grand-cathay','龍','Défense & harmonie',[
U('peasants','Paysans lanciers','Peasant Long Spearmen','front',1,'B','hold large','Première protection peu coûteuse.'),
U('pbow','Archers paysans','Peasant Archers','archer',1,'B','infantry range','Complètent les lanciers à faible coût.'),
U('jade','Guerriers de Jade','Jade Warriors','front',2,'A','hold shield','Ligne défensive fiable.'),
U('jadehal','Guerriers de Jade (hallebardes)','Jade Warriors (Halberds)','front',2,'A','hold large armor','Protègent les tireurs contre monstres et cavalerie.'),
U('cross','Arbalétriers de Jade','Jade Warrior Crossbows','archer',2,'S','infantry range','Très bons tireurs de milieu de partie.'),
U('ironhail','Fusiliers grêle de fer','Iron Hail Gunners','gun',2,'A','armor large','Tir perforant à courte portée ; besoin de couloirs.'),
U('lancers','Lanciers de Jade','Jade Lancers','mobile',2,'B','fast artillery','Protègent les ailes et poursuivent l’artillerie.'),
U('cannon','Grands canons','Grand Cannons','artillery',2,'A','large armor range','Réponses contre les grandes cibles.'),
U('guard','Gardes célestes','Celestial Dragon Guard','front',3,'S','hold large armor','Tenue de ligne d’élite.'),
U('celestial','Arbalétriers célestes','Celestial Dragon Crossbows','archer',3,'S','armor infantry range','Tir d’élite polyvalent.'),
U('crane','Fusils-grues','Crane Gunners','gun',3,'A','armor range large','Éliminent les menaces prioritaires derrière une ouverture.'),
U('rocket','Batteries de roquettes','Fire Rain Rocket Battery','artillery',4,'S','infantry range','Fortes contre les formations serrées.'),
U('sentinel','Sentinelle de terre cuite','Terracotta Sentinel','monster',4,'S','hold armor large','Ancre monstrueuse à soutenir.'),
U('alchemist','Alchimiste','Alchemist','caster',2,'A','armor hero support','Magie du Métal complémentaire du dragon.'),
U('astromancer','Astromancien','Astromancer','caster',2,'A','infantry hero support','Magie céleste et soutien.')
],[
H('Lord Magistrate','Seigneur secondaire','Soutien économique ou de commandement selon tes besoins.','Ligne rouge et mobilité.'),
H('Alchimiste','Héros sorcier — Métal','Débuffs et dégâts adaptés aux armures.','Sorts de réduction d’armure et coûts magiques.'),
H('Astromancien','Héros sorcier — Cieux','Sorts de zone utiles si les ennemis sont fixés.','Sorts offensifs et soutien à la troupe.'),
H('Seigneur Shugengan','Alternative','Sorciers de seigneur comme solution de commandement magique.','Sorts principaux, puis bonus d’armée.')
],[['Capitale','Croissance et économie, puis accès aux unités de Jade et célestes.'],['Province militaire','Chaînes de la meilleure ligne défensive et des tirs complémentaires.'],['Frontière','Protéger les passages vers le Grand Bastion, renforcer les garnisons utiles.'],['Harmonie','Conserver la complémentarité Yin/Yang en bataille.']],['Croissance / revenus','Harmonie et troupes de Jade','Branches militaires selon l’armée'],'archer'),
skaven:R('Skavens','skaven','♟','Tirs & embuscades',[
U('slave','Esclaves skavens','Skavenslaves','front',1,'C','cheap hold','Sacrifiables pour ralentir l’ennemi.'),
U('clan','Guerriers des clans','Clanrats','front',1,'B','hold cheap','Protection économique des armes, éviter de trop investir en mêlée.'),
U('spear','Guerriers des clans (lances)','Clanrat Spears','front',1,'B','hold large cheap','Protège les équipes contre les grosses cibles.'),
U('sling','Coureurs nocturnes','Night Runners','archer',2,'B','fast infantry','Harcèlement à faible coût.'),
U('ratling','Mittra-rats','Ratling Guns','gun',2,'S','infantry armor range','Dégâts soutenus ; couloirs indispensables. DLC.',true),
U('jezzail','Jezzails à malepierre','Warplock Jezzails','gun',3,'S','large armor range','Longue portée contre seigneurs et monstres. DLC.',true),
U('warp','Lance-feu','Warpfire Throwers','gun',2,'A','infantry armor','Combustion de groupes rapprochés.'),
U('plague','Catapultes de la peste','Plagueclaw Catapults','artillery',3,'S','infantry range','Éliminent l’infanterie en masse et obligent l’ennemi à avancer.'),
U('cannon','Canons à malefoudre','Warp Lightning Cannons','artillery',3,'A','large armor range','Contre les monstres et cibles blindées.'),
U('storm','Vermines de choc (hallebardes)','Stormvermin (Halberds)','front',3,'A','hold large armor','Écran solide contre cavalerie et grandes unités.'),
U('doom','Roues infernales','Doomwheel','mobile',5,'A','fast armor infantry','Perturbent les formations et les tireurs.'),
U('engi','Ingénieur technomage','Warlock Engineer','caster',2,'S','hero support range','Buffs de tir et magie de ruine.'),
U('priest','Prêtre de la peste','Plague Priest','caster',2,'S','hero hold infantry','Invocations qui fixent temporairement l’ennemi.')
],[
H('Master Warlock','Seigneur secondaire','Bon choix pour une autre armée de machines et équipes de tir.','Magie de ruine et bonus de tir.'),
H('Ingénieur technomage','Héros recommandé','Amplifie la puissance du réseau de tir.','Soutien des armes et sorts de ruine.'),
H('Prêtre de la peste','Sorcier — Peste','Les invocations procurent une ligne jetable sans immobiliser les canons.','Invocations, puis dégâts de zone.'),
H('Seigneur gris','Alternative','Magie et commandement pour une composition différente.','Sorts utiles à la composition.')
],[['Capitale','Utiliser la nourriture avec prudence et monter le centre de recrutement.'],['Recrutement','Chaîne des armes spéciales et artillerie dès que l’économie le permet.'],['Province économique','Équilibrer nourriture, revenu et contrôle ; les sous-cités sont un complément.'],['Atelier d’Ikit','Prioriser les améliorations des équipes réellement présentes.']],['Nourriture et économie','Équipes d’armes et artillerie','Bonus d’embuscade et de soutien'],'gun'),
lizards:R('Hommes-lézards','lizardmen','◈','Infanterie & monstres',[
U('skink','Cohortes de Skinks','Skink Cohort','front',1,'B','cheap hold','Première ligne légère ou soutien, moins résistante que les Saurus.'),
U('skirm','Tirailleurs Skinks','Skink Skirmishers','archer',1,'B','fast infantry range','Harcèlement, repli derrière les Saurus.'),
U('cold','Sang-froid sauvages','Feral Cold Ones','mobile',1,'B','fast artillery','Menace mobile tôt, à contrôler.'),
U('saurus','Guerriers Saurus (boucliers)','Saurus Warriors (Shields)','front',2,'S','hold shield infantry','Frontline très fiable et particulièrement adaptée à Gor-Rok.'),
U('spears','Lanciers Saurus (boucliers)','Saurus Spears (Shields)','front',2,'A','hold shield large','Contre les charges de monstres ou de cavalerie.'),
U('cham','Skinks caméléons','Chameleon Skinks','archer',2,'A','fast infantry range','Harcèlement mobile et choix de cibles.'),
U('guard','Gardes des Temples','Temple Guard','front',3,'S','hold armor large','Infanterie d’élite anti-large.'),
U('krox','Kroxigors','Kroxigor','monster',3,'A','armor infantry','Muscle pour percer une ligne hostile.'),
U('basti','Bastiladon (machine solaire)','Bastiladon (Solar Engine)','artillery',3,'A','armor range','Soutien longue portée blindé.'),
U('steg','Stégadon','Stegadon','monster',4,'S','armor large range','Monstre de grande valeur polyvalent.'),
U('carno','Carnosaure sauvage','Feral Carnosaur','monster',4,'S','fast large armor','Chasse les grandes cibles.'),
U('kroak','Seigneur Kroak','Lord Kroak','caster',1,'S','infantry hero support','Excellent contre des groupes denses : fixe les ennemis avec les Saurus et protège Kroak.'),
U('scar','Vétéran Scarifié Saurus','Saurus Scar-Veteran','hero',2,'A','hold large hero','Intercepte les monstres et renforce la mêlée.'),
U('priest','Prêtre Skink (Cieux)','Skink Priest (Heavens)','caster',2,'A','infantry hero support','Magie de zone sur une ligne déjà fixée.')
],[
H('Saurus Old-Blood','Seigneur secondaire','Commandant de mêlée pertinent pour les Saurus.','Ligne rouge des Saurus et résistance.'),
H('Vétéran Scarifié','Héros recommandé','Fixe ou chasse les grosses menaces.','Défense, monture, dégâts anti-large selon besoin.'),
H('Seigneur Kroak','Héros légendaire (Gor-Rok)','Sorts de zone extrêmement puissants sur les masses immobilisées ; protège-le.','Sorts principaux et survivabilité.'),
H('Prêtre Skink','Sorcier — Cieux','Dégâts de zone et soutien mobile.','Sorts de zone, coût et monture.')
],[['Capitale','Croissance puis chaîne militaire Saurus et monstres.'],['Province de recrutement','Centre militaire avec infanterie fiable avant d’investir dans les monstres.'],['Villes secondaires','Revenus et connexion des provinces, garde les passages protégés.'],['Héros','Améliorer le soutien aux Saurus ; protéger Kroak s’il accompagne l’armée.']],['Économie et croissance','Bonus Saurus','Monstres et mobilité'],'melee'),
vampires:R('Comtes Vampires','vampire-counts','☾','Attrition & magie',[
U('zombie','Zombies','Zombies','front',1,'B','cheap hold','Tiennent et se font soigner à faible coût ; peu de dégâts.'),
U('skel','Guerriers squelettes','Skeleton Warriors','front',1,'B','cheap hold','Écran économique pour personnages et unités de choc.'),
U('spear','Lanciers squelettes','Skeleton Spearmen','front',1,'B','hold large cheap','Freinent les grosses menaces.'),
U('bats','Chauves-souris géantes','Fell Bats','mobile',1,'B','fast artillery','Neutralisent des tireurs ou artilleries non protégés.'),
U('ghoul','Goules des cryptes','Crypt Ghouls','shock',2,'B','infantry','Dégâts contre l’infanterie légère.'),
U('grave','Gardes des cryptes','Grave Guard','front',2,'A','hold infantry','Une ligne plus sérieuse pour soutenir les personnages.'),
U('gravegw','Gardes des cryptes (armes lourdes)','Grave Guard (Great Weapons)','shock',2,'S','armor infantry','Dégâts perforants contre l’infanterie lourde.'),
U('horror','Horreurs des cryptes','Crypt Horrors','monster',2,'A','armor infantry','Force de frappe et synergie avec les soins.'),
U('black','Chevaliers noirs','Black Knights','mobile',3,'A','fast artillery infantry','Percée ou pression sur les tireurs.'),
U('vargh','Vargheists','Vargheists','mobile',3,'A','fast armor artillery','Attaque rapide des points faibles.'),
U('blood','Chevaliers de sang','Blood Knights','mobile',4,'S','fast large armor','Cavalerie d’élite, puissante contre gros adversaires.'),
U('terror','Terrorgheist','Terrorgheist','monster',5,'S','fast large','Menace mobile contre les grosses cibles.'),
U('isabella','Isabella von Carstein','Isabella von Carstein','caster',1,'S','heal hero support','Compagne de Vlad : soutien et magie des Vampires, particulièrement utile à ses côtés.'),
U('necro','Nécromancien','Necromancer','caster',2,'S','hero heal support','Restauration et soutien des morts-vivants.'),
U('wight','Roi Revenant','Wight King','hero',2,'A','hero hold armor','Fixe les menaces près de la masse de troupes.')
],[
H('Seigneur Vampire','Seigneur secondaire','Combine commandement de mêlée et accès à la magie.','Magie des Vampires, résistance puis bonus d’armée.'),
H('Nécromancien','Sorcier recommandé','Soins et invocations pour tenir plus longtemps.','Invocation de Nehek, soutien et réduction des coûts.'),
H('Roi Revenant','Héros de mêlée','Renforce un point de la ligne sans dépenser les Vents.','Résistance et mêlée.'),
H('Isabella (avec Vlad)','Héros légendaire','Vlad et Isabella bénéficient d’une synergie de campagne propre.','Soutien, survie puis magie selon son rôle.')
],[['Capitale','Croissance puis recrutement des Gardes des cryptes, cavalerie et héros.'],['Villes secondaires','Revenu et contrôle de la corruption ; évite d’étendre ton front trop vite.'],['Recrutement','Réserve de ressources pour relever des morts et remplacer les pertes.'],['Héros','Obtenir les personnages de soutien avant de multiplier les unités d’élite.']],['Économie / soutien des morts-vivants','Bonus d’infanterie','Cavalerie et monstres'],'melee'),
slaanesh:R('Slaanesh','slaanesh','◇','Vitesse & flancs',[
U('marauder','Maraudeurs dévoués','Devoted Marauders of Slaanesh','front',1,'B','hold cheap','Base mortelle pour fixer l’ennemi avant la manœuvre.'),
U('spears','Maraudeurs dévoués (lances)','Devoted Marauders of Slaanesh (Spears)','front',1,'A','hold large','Écran anti-large, permet aux unités rapides de choisir leurs combats.'),
U('daemon','Démonettes','Daemonettes of Slaanesh','shock',1,'A','armor infantry fast','Très bons dégâts perforants, fragiles si seules face au tir.'),
U('hell','Hellstriders','Hellstriders of Slaanesh','mobile',1,'A','fast large artillery','Pression précoce sur les flancs et tireurs.'),
U('furies','Furies du Chaos','Chaos Furies (Slaanesh)','mobile',1,'B','fast artillery','Désorganisent l’artillerie non protégée.'),
U('chariot','Chars de Slaanesh','Seeker Chariots','mobile',2,'A','fast infantry','Charges sur l’infanterie légère ou déjà fixée.'),
U('exalted','Démonettes exaltées','Exalted Daemonettes of Slaanesh','shock',3,'S','armor infantry fast','Très forte attaque contre infanterie, si protégées des tirs.'),
U('heart','Crève-cœurs','Heartseekers of Slaanesh','mobile',3,'S','fast armor infantry','Attaque de flanc et chasse des unités isolées.'),
U('fiends','Bêtes de Slaanesh','Fiends of Slaanesh','monster',3,'S','fast armor infantry','Menace rapide et forte contre les troupes prises de côté.'),
U('keeper','Gardien des Secrets','Keeper of Secrets','monster',4,'S','fast armor large','Monstre de mêlée mobile et puissant ; éviter l’anti-large concentré.'),
U('soul','Broyeur d’âmes','Soul Grinder of Slaanesh','monster',4,'A','fast armor large','Pression monstrueuse avec meilleure résistance.'),
U('cult','Cultiste de Slaanesh','Cultist of Slaanesh','hero',2,'B','hero hold','Soutien et perturbation de la ligne.'),
U('alluress','Alluress (Ombres)','Alluress (Shadows)','caster',2,'A','hero infantry armor','Débuffs et magie de zone : facilite les attaques de flanc.')
],[
H('Héraut de Slaanesh','Seigneur secondaire','Lord rapide qui s’intègre bien à une composition offensive.','Mobilité, bonus d’armée et sorts utiles.'),
H('Cultiste','Héros recommandé','Soutien pour accompagner un groupe de fixation.','Survivabilité et capacités de soutien.'),
H('Alluress (Ombres)','Sorcier — Ombres','Affaiblit les cibles et aide les unités fragiles à gagner rapidement.','Débuffs, sort de zone, économie des Vents.'),
H('Alluress (Slaanesh)','Alternative','Contrôle et magie adaptée aux charges coordonnées.','Sorts de soutien et de contrôle.')
],[['Capitale','Développer croissance et revenus ; bâtiments de recrutement réorganisés au patch 9.0.'],['Recrutement','Maraudeurs et démonettes puis unités rapides : éviter de dupliquer les chaînes inutiles.'],['Frontière','Ne pas ouvrir trop de guerres, profiter de la diplomatie et de l’influence.'],['Héros','Associer le soutien magique aux charges, sans concentrer toute l’armée.']],['Économie et influence','Vitesse et capacités offensives','Unités élites et soutien'],'flank'),
khorne:R('Khorne','khorne','⚒','Offensive de mêlée',[
U('wardog','Chiens du Chaos de Khorne','Chaos Warhounds of Khorne','mobile',1,'B','fast artillery','Intercepte les troupes légères et détourne les tirs.'),
U('warrior','Guerriers du Chaos','Chaos Warriors of Khorne','front',2,'A','hold shield armor','Bloc mortel fiable pour avancer.'),
U('blood','Sanguinaires','Bloodletters of Khorne','shock',2,'A','armor infantry','Dégâts perforants, évite les tirs prolongés.'),
U('hounds','Chiens de Khorne','Flesh Hounds of Khorne','mobile',2,'A','fast artillery','Attrapent les tireurs et l’artillerie.'),
U('furies','Furies du Chaos','Chaos Furies (Khorne)','mobile',2,'B','fast artillery','Pression aérienne contre les cibles exposées.'),
U('spawn','Enfants du Chaos','Spawn of Khorne','monster',3,'A','hold infantry','Soutien de mêlée et fixation.'),
U('exalted','Sanguinaires exaltés','Exalted Bloodletters of Khorne','shock',3,'S','armor infantry','Très performants au corps à corps contre l’infanterie.'),
U('skull','Canon à crânes','Skullcannon','artillery',3,'B','infantry range','Une option de tir pour forcer le contact.'),
U('crushers','Équarrisseurs','Bloodcrushers of Khorne','mobile',4,'A','fast armor infantry','Charge lourde et menace de flanc.'),
U('thirster','Buveur de sang','Bloodthirster','monster',5,'S','fast large armor','Monstre volant destructeur mais coûteux.'),
U('gore','Héros de Khorne','Bloodreaper','hero',2,'A','hero hold armor','Renfort de mêlée, sans réserve de magie.'),
U('minotaur','Minotaures de Khorne (armes lourdes)','Minotaurs of Khorne (Great Weapons)','monster',4,'S','large armor','Spécialistes des grandes cibles blindées.')
],[
H('Héraut de Khorne','Seigneur secondaire','Commandement offensif et bonne synergie avec les démons de mêlée.','Mouvement, soutien à l’infanterie, attaque.'),
H('Bloodreaper','Héros recommandé','Renforce le groupe d’assaut sans dépenser de Vents de magie.','Résistance puis dégâts.'),
H('Cultiste de Khorne','Alternative','Soutien du groupe de mêlée.','Soutien et survie.'),
H('Aucun sorcier','Magie','Khorne ne dispose pas de sorciers conventionnels ; privilégie les capacités et la pression.','Pas de branche de sorts.')
],[['Développement','Équilibrer le revenu et les possibilités de recrutement avec le coût des guerres.'],['Province militaire','Infanterie et unités rapides avant les gros monstres.'],['Progression','Conserver un rythme de combats et prévoir les remplacements.'],['Frontière','Ne pas abandonner les villes exposées en poursuivant trop loin.']],['Économie de guerre','Infanterie et vitesse','Monstres et unités élites'],'flank')
};
const build=(s)=>Object.fromEntries(s.split(' ').map(x=>{const [id,n]=x.split(':');return [id,+n]}));
const L=(id,name,race,faction,difficulty,fun,desc,neighbors,source,builds,skills,tip)=>({id,name,race,faction,difficulty,fun,desc,neighbors,source,builds:builds.map(build),skills,tip});
const LORDS=[
L('thorek','Thorek Ironbrow','dwarfs','Expédition d’Ironbrow',2,5,'Apprends à placer une ligne défensive et à exploiter des arbalétriers puissants.','Hommes-lézards, Orques, morts-vivants, Khorne','https://twdatabase.com/factions/ironbrows-expedition',['warriors:8 q:7 grudge:3 thane:1','longbeards:5 q:8 grudge:3 cannon:1 eng:1 flame:1','iron:5 q:5 organ:2 flame:2 cannon:1 troll:1 eng:1 thane:1 rune:1'],['Mobilité de campagne, puis runes utiles dès qu’elles sont accessibles.','Ligne rouge : améliorations des arbalétriers et de l’artillerie réellement utilisés.','Compétences uniques de Thorek et runes ; privilégie ses synergies plutôt que des remplacements automatiques.'],'Une base d’arbalétriers reste pertinente très tard avec Thorek.'),
L('gelt','Balthasar Gelt','empire','Ordre doré',2,5,'Magie du Métal, Collèges de magie et puissance de feu.','Grand Cathay, Ogres, Chaos, selon ton choix de campagne','https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/14If',['spears:7 cross:6 guns:3 mortar:2 knights:1','halberds:5 guns:5 cross:3 mortar:2 knights:2 life:1 light:1','tank:3 halberds:4 guns:5 rocket:2 helblaster:1 demi:1 life:1 light:1 fire:1'],['Sorts du Métal efficaces, mouvement et gestion des Vents.','Compétences de réduction du coût des sorts, bonus des Collèges puis ligne rouge du tir.','Compétences uniques, monture et amélioration de l’artillerie/tireurs utilisés.'],'Les sorciers partagent les Vents de magie ; plus de sorciers donne de la flexibilité, pas une réserve indépendante.'),
L('franz','Karl Franz','empire','Reikland',3,5,'Armée polyvalente, diplomatie impériale et guerres sur plusieurs fronts.','Comtes Vampires, Hommes-bêtes, Peaux-vertes, Chaos','https://guideannex.com/game/total-war-warhammer-3/lords/karl-franz/',['spears:6 swords:2 cross:6 mortar:2 knights:2 priest:1','halberds:5 greatswords:2 guns:5 reik:3 cannon:2 life:1 priest:1','halberds:4 greatswords:2 guns:4 demi:3 rocket:2 cannon:1 tank:1 life:1 priest:1'],['Mouvement de campagne et ligne rouge des unités de départ.','Bonus de commandement et de la Reiksguard si elle est utilisée.','Compétences uniques, résistance, Serre-de-Mort lorsque disponible et bonus de l’armée finale.'],'Les arquebusiers et artillerie gagnent les combats si la ligne leur donne le temps de tirer.'),
L('tyrion','Tyrion','elves','Eataine',1,4,'Bon choix pour apprendre la ligne, les archers et la cavalerie.','Slaanesh, Hauts Elfes, Elfes noirs','https://guideannex.com/game/total-war-warhammer-3/lords/tyrion/',['spears:8 archers:9 riders:2','spears:5 seaguard:4 archers:5 bolt:2 riders:1 noble:1 mage:1','phoenix:5 sisters:6 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1'],['Mouvement puis buffs de lanciers et archers.','Compétences uniques et de commandement, résistance au corps à corps.','Bonus rouges des unités élites de ta nouvelle composition.'],'Commence par une ligne d’archers rentable, puis remplace-la uniquement si le gain justifie le coût.'),
L('miao','Miao Ying','cathay','Provinces du Nord',1,4,'Armée de tir équilibrée, harmonie et défense du Grand Bastion.','Norsca, Chaos, Skavens, Cathay','https://guideannex.com/game/total-war-warhammer-3/lords/miao-ying/',['peasants:7 pbow:8 jade:2 cannon:1 lancers:1','jade:5 jadehal:2 cross:7 cannon:2 lancers:1 alchemist:1 astromancer:1','guard:5 celestial:6 crane:2 rocket:2 cannon:1 sentinel:1 alchemist:1 lancers:1'],['Sorts et soutien de Miao, mobilité.','Bonus de tir et ligne défensive, puis forme du dragon adaptée à la bataille.','Complète compétences uniques et renforts des unités célestes.'],'Garde des unités Yin et Yang proches ; les groupes dispersés perdent en efficacité.'),
L('ikit','Ikit Claw','skaven','Clan Skryre',2,5,'Un laboratoire vivant : équipes d’armes, embuscades et gestion de nourriture.','Bretonnie, Elfes sylvains, Empire, Nains','https://guideannex.com/game/total-war-warhammer-3/lords/ikit-claw/',['clan:8 spear:3 sling:4 warp:2 slave:2','clan:5 ratling:5 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1','storm:4 ratling:5 jezzail:3 plague:3 cannon:1 doom:1 engi:1 priest:1'],['Magie utile d’Ikit, mobilité et soutien aux équipes d’armes.','Ligne rouge des armes spéciales et bonus uniques ; atelier selon ta composition.','Soutien aux tirs, choix de monture et survie.'],'Avec une armée de tir direct, laisse des couloirs et utilise des invocations pour fixer l’ennemi.'),
L('gorrok','Gor-Rok','lizards','Itza',1,5,'Infanterie résistante et sorts dévastateurs de Kroak : très pédagogique.','Skavens, Vampires de la Côte, Elfes noirs','https://guideannex.com/game/total-war-warhammer-3/lords/gor-rok/',['skink:5 saurus:7 spears:3 skirm:2 cold:1 kroak:1','saurus:7 spears:4 cham:3 krox:2 basti:1 scar:1 kroak:1','guard:5 saurus:4 steg:3 carno:2 krox:2 basti:1 scar:1 kroak:1'],['Défense et tenue de ligne, mouvement.','Buffs Saurus, compétences uniques, survie du seigneur.','Bonus des Gardes des Temples et des monstres effectivement présents.'],'Kroak est disponible dès le départ pour Gor-Rok : priorise ce héros légendaire si présent.'),
L('vlad','Vlad von Carstein','vampires','Sylvanie',2,5,'Une armée de morts-vivants qui gagne sur la durée et les personnages.','Empire, Nains, Kislev, Chaos','https://guideannex.com/game/total-war-warhammer-3/lords/vlad-von-carstein/',['zombie:6 skel:5 spear:4 bats:2 necro:1 isabella:1','grave:5 gravegw:4 horror:3 spear:2 black:2 necro:1 wight:1 isabella:1','grave:4 gravegw:5 horror:3 blood:2 terror:1 vargh:1 necro:1 wight:1 isabella:1'],['Survie et magie des Vampires, mouvement.','Soins et invocations utiles, pouvoirs uniques, ligne rouge.','Renforcer personnages, cavalerie et infanterie selon les unités conservées.'],'Les unités bon marché fixent l’ennemi ; tes personnages et unités de choc font les dégâts.'),
L('nkari','N’Kari','slaanesh','Séducteurs de Slaanesh',3,5,'Très rapide et amusant, mais demande de maîtriser les flancs et la microgestion.','Hauts Elfes, Elfes noirs, autres factions elfiques','https://guideannex.com/game/total-war-warhammer-3/lords/nkari/',['marauder:7 spears:4 daemon:5 hell:2 furies:1','marauder:5 spears:3 exalted:5 heart:3 fiends:2 alluress:1','spears:5 exalted:5 heart:3 fiends:2 keeper:2 soul:1 alluress:1'],['Mobilité et survie de N’Kari, sorts utiles de soutien.','Ligne rouge des unités rapides et compétences uniques.','Renforcer les démonettes, cavaleries et monstres choisis ; améliorer la fiabilité des charges.'],'Ne fonce pas frontalement avec toutes tes unités rapides : fixe une ligne ennemie puis attaque simultanément de côté.'),
L('skarbrand','Skarbrand','khorne','Exilés de Khorne',3,5,'Combat agressif et rythme soutenu, sans microgestion magique.','Orques, Nains, Hommes-lézards, morts-vivants','https://guideannex.com/game/total-war-warhammer-3/lords/skarbrand/',['warrior:8 blood:7 hounds:3 furies:1','warrior:5 exalted:7 spawn:2 hounds:3 skull:1 gore:1','warrior:5 exalted:5 crushers:3 minotaur:2 thirster:2 skull:1 gore:1'],['Mouvement et survivabilité, dégâts de mêlée.','Compétences uniques, bonus d’infanterie et de mobilité.','Développe la résistance et les unités d’élite réellement utilisées.'],'Aucun sorcier : la pression simultanée et les charges latérales remplacent le contrôle par magie.')
];
const OPPONENTS={
balanced:{name:'Armée polyvalente',tags:[],why:'Garde un équilibre entre protection, dégâts et réponses aux grandes cibles.',tip:'Repère avant la bataille la cavalerie, les tirs et les grandes menaces.'},
undead:{name:'Comtes Vampires',tags:['infantry','armor'],why:'Les hordes et soins récompensent les dégâts de zone, la perforation et l’élimination des personnages de soutien.',tip:'Fixe la masse et concentre les dégâts sur les menaces prioritaires ; ne compte pas uniquement sur la fuite.'},
lizards:{name:'Hommes-lézards',tags:['large','armor'],why:'Infanterie cuirassée et monstres nécessitent perforation, anti-large et contrôle.',tip:'Garde les unités anti-large en réserve et concentre les tirs sur un monstre à la fois.'},
greenskins:{name:'Peaux-vertes',tags:['infantry','large'],why:'Beaucoup de troupes de mêlée et parfois des monstres : dégâts de zone et réponse anti-large.',tip:'Fais absorber la première charge par la ligne avant de concentrer tes dégâts.'},
skaven:{name:'Skavens',tags:['fast','artillery'],why:'Les tirs et machines skavens deviennent dangereux si tu les laisses travailler. La mobilité est précieuse.',tip:'Neutralise les armes et protège tes propres tireurs contre les invocations et attaques de flanc.'},
empire:{name:'Empire',tags:['fast','artillery','armor'],why:'Armes combinées : il faut une réponse aux tirs à distance et à la cavalerie.',tip:'Évite de rester statique sous l’artillerie ennemie si elle a l’avantage.'},
dwarfs:{name:'Nains',tags:['armor','fast','artillery'],why:'Armures et tirs puissants : la perforation et la pression sur les flancs rapportent.',tip:'Réduis le temps passé sous le tir et attaque les lignes de feu depuis plusieurs directions.'},
elves:{name:'Hauts Elfes',tags:['fast','shield','artillery'],why:'De bons tireurs et unités mobiles punissent les groupes lents exposés.',tip:'Protège tes troupes fragiles et menace les tireurs avec la mobilité.'},
slaanesh:{name:'Slaanesh',tags:['large','hold','shield'],why:'Les charges rapides et flancs exigent des unités qui tiennent, notamment anti-large.',tip:'Conserve des réserves sur les côtés ; évite un flanc non couvert.'},
chaos:{name:'Guerriers du Chaos',tags:['armor','large'],why:'Infanterie lourdement blindée et grandes menaces demandent de la perforation et du contrôle.',tip:'Ne gaspille pas tes meilleurs tirs sur une cible peu dangereuse.'},
nurgle:{name:'Nurgle',tags:['infantry','armor','large'],why:'La durée et les soins favorisent Nurgle ; concentre tes dégâts et évite les combats dispersés.',tip:'Choisis une cible et détruis-la avant que les soins ne compensent les dégâts.'},
ogres:{name:'Royaumes Ogres',tags:['large','armor','hold'],why:'Beaucoup de grandes unités et charges puissantes : anti-large, tenue de ligne et tirs perforants.',tip:'Renforce les ailes ; absorbe les charges puis concentre les tirs.'},
tzeentch:{name:'Tzeentch',tags:['fast','artillery','shield'],why:'Menaces à distance, barrières et magie : protège les troupes et exerce une pression mobile.',tip:'Évite de disperser les dégâts sur des cibles qui peuvent régénérer leurs barrières.'},
cathay:{name:'Grand Cathay',tags:['artillery','fast','armor'],why:'Une ligne de tir protégée te force à réduire le temps passé à découvert.',tip:'Contourne les gardes avant de viser les batteries.'},
kislev:{name:'Kislev',tags:['shield','large'],why:'Des tireurs capables de se défendre au contact compliquent les charges isolées.',tip:'Avance à couvert et garde une réserve contre les ours.'},
chorfs:{name:'Nains du Chaos',tags:['armor','artillery','large'],why:'Prépare une réponse aux machines et aux gardes blindés.',tip:'Ne gaspille pas tes tirs perforants sur les écrans bon marché.'},
darkelves:{name:'Elfes noirs',tags:['shield','fast','large'],why:'Les arbalètes punissent une approche à découvert.',tip:'Menace leurs flancs et surveille les monstres.'},
wood:{name:'Elfes sylvains',tags:['fast','shield'],why:'Les tireurs mobiles peuvent étirer ta ligne.',tip:'Ferme les issues avec deux groupes au lieu de poursuivre en file.'},
bretonnia:{name:'Bretonnie',tags:['large','hold','armor'],why:'Les chevaliers sont dangereux si tu les laisses relancer leurs charges.',tip:'Garde des lances aux ailes et bloque leur sortie.'},
khorne:{name:'Khorne',tags:['armor','hold','large'],why:'Une mêlée prolongée contre leurs combattants lourds peut coûter cher.',tip:'Ralentis la charge et concentre les tirs avant le contact.'},
beastmen:{name:'Hommes-bêtes',tags:['large','hold','infantry'],why:'Une attaque sur plusieurs axes peut isoler tes soutiens.',tip:'Raccourcis le front et protège les deux ailes.'},
daemons:{name:'Démons du Chaos',tags:[],why:'Les quatre dieux offrent des armées très différentes. Garde une base polyvalente.',tip:'Précise la menace observée avant de spécialiser tes troupes.'},
norsca:{name:'Norsca',tags:['large','hold'],why:'Les attaques de monstres peuvent percer un centre trop mince.',tip:'Garde une seconde ligne près des tireurs.'},
tomb:{name:'Rois des Tombes',tags:['large','infantry'],why:'Il faut séparer les constructions massives de leur écran de squelettes.',tip:'Réserve les tirs précis aux grandes cibles.'},
legions:{name:'Légions des morts-vivants',tags:['infantry','large'],why:'Une masse de troupes peut dissimuler des menaces plus coûteuses.',tip:'Fixe la ligne et vise les soutiens accessibles.'},
coast:{name:'Côte Vampire',tags:['artillery','fast','large'],why:'Leurs pièces peuvent tirer pendant que les zombies te retiennent.',tip:'Approche par un angle couvert et contourne leur écran.'},
other:{name:'Autre faction',tags:[],why:'Adapte la composition à ce que contient réellement l’armée ennemie.',tip:'Cherche dans la tier list des réponses aux unités massives, au blindage ou aux tirs.'}
};
const ROLE={front:{label:'Ligne',symbol:'▰',color:'#9aa9be'},shock:{label:'Choc',symbol:'✚',color:'#d8a878'},archer:{label:'Tir indirect',symbol:'↗',color:'#76b9a5'},gun:{label:'Tir direct',symbol:'↟',color:'#7eb0d9'},artillery:{label:'Artillerie',symbol:'◉',color:'#c6a9dc'},mobile:{label:'Flanc',symbol:'»',color:'#e4c27c'},monster:{label:'Monstre',symbol:'◆',color:'#d59f99'},hero:{label:'Héros',symbol:'✦',color:'#d9c17b'},caster:{label:'Magie',symbol:'✧',color:'#bca5ed'}};
const SKILLREFS={
 gelt:{url:'https://twdatabase.com/skill-planner/balthasar-gelt',examples:[['Searing Doom','Sort de bombardement : vise l’infanterie regroupée, améliore-le pour économiser les Vents.'],['Plague of Rust','Réduit l’armure de la cible : combine avec les tirs et l’infanterie qui la concentrent.'],['Final Transmutation','Réponse coûteuse aux entités de grande valeur ; ne la lance pas systématiquement.']]},
 thorek:{url:'https://twdatabase.com/units/thorek-ironbrow',examples:[['Rune of Wrath & Ruin','Dégâts de zone pour punir un regroupement ennemi.'],['Rune of Slowness','Ralentit la menace pour laisser plus de temps aux tireurs.'],['Rune of Negation','Préserve une unité cruciale lorsqu’elle subit la pression.']]},
 franz:{url:'https://twdatabase.com/units/emperor-karl-franz',examples:[['Imperial Special Forces','Pertinent quand tu alignes des unités de Reiksguard et des joueurs d’épée.'],['Heroic Knightly Band','Aide à rentabiliser la cavalerie de l’Empire et les capitaines.'],['Majestic Enforcer','Intéressant lors d’une phase de consolidation de province.']]},
 ikit:{url:'https://twdatabase.com/skill-planner/ikit-claw',examples:[['Warp Lightning','Dégâts de zone à coût maîtrisé, vise les unités immobilisées.'],['Howling Warpgale','Contrôle des menaces aériennes avant les tirs.']]},
 vlad:{url:'https://www.honga.net/totalwar/fr/warhammer3/factions/wh2_dlc11_vmp_the_barrow_legion/units/wh_dlc04_vmp_cha_vlad_von_carstein_0',examples:[['Invocation de Nehek','Soigner et restaurer tes troupes pour prolonger la tenue de ligne.'],['Vent de Mort','Dégâts de zone : aligne le sort sur une ligne adverse dense.']]},
 skarbrand:{url:'https://twdatabase.com/skill-planner/skarbrand-the-exiled',examples:[['Blood God’s Vigour','Compétence de campagne accordée par la progression : exploite les déplacements après bataille plutôt que de gaspiller un point.']]}
};
