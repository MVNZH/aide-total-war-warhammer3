/* Forge & Front v0.2 — données éditoriales et roster indicatif, voir Sources. */
const U=(id,name,en,role,tier,grade,tags,why,dlc=false)=>({id,name,en,role,tier,grade,tags:tags.split(' '),why,dlc});
const H=(name,role,why,skill)=>({name,role,why,skill});
const R=(name,slug,icon,style,units,characters,buildings,tech,formation)=>({name,slug,icon,style,units,characters,buildings,tech,formation});
const DB={
dwarfs:R('Nains','dwarfs','⛏','Défense & tir',[
U('miners','Mineurs','Miners','front',1,'C','cheap hold','Bouche les trous à petit prix, mais à remplacer par des guerriers.'),
U('warriors','Guerriers nains','Dwarf Warriors','front',1,'B','hold shield','Une ligne bon marché qui laisse les tireurs travailler.'),
U('longbeards','Longues Barbes','Longbeards','front',3,'A','hold shield','Meilleure tenue de ligne quand le budget le permet.'),
U('q','Arbalétriers','Quarrellers','archer',2,'S','infantry range','Excellente portée et tir en cloche ; particulièrement intéressants avec Thorek.'),
U('thunder','Arquebusiers','Thunderers','gun',2,'A','armor large','Perforation d’armure ; doivent avoir un couloir de tir dégagé.'),
U('iron','Brise-Fer','Ironbreakers','front',4,'S','hold shield infantry','Une ligne très résistante ; leurs charges explosives punissent les approches.'),
U('hammer','Marteliers','Hammerers','shock',3,'A','armor infantry','Dégâts perforants face à une infanterie lourde déjà engagée.'),
U('flame','Dracs de fer','Irondrakes','gun',2,'A','infantry','Excellent contre des groupes denses, mais très sensible à la ligne de vue.'),
U('troll','Dracs de fer (Torpilles à trolls)','Irondrakes (Trollhammer Torpedoes)','gun',3,'S','large armor','Spécialistes des grosses cibles blindées.'),
U('grudge','Catapultes des Rancunes','Grudge Throwers','artillery',2,'A','infantry range','Force l’ennemi à avancer et élimine les formations serrées.'),
U('cannon','Canons','Cannons','artillery',3,'A','large armor range','Précis sur les grosses cibles, moins rentables contre la masse.'),
U('organ','Canons Orgues','Organ Guns','artillery',4,'S','armor infantry','Puissance de feu à portée moyenne ; place-les avec une vue dégagée.'),
U('gyro','Gyrocoptères','Gyrocopters','mobile',2,'B','fast artillery','Une des rares réponses mobiles aux menaces distantes.'),
U('thane','Thane','Thane','hero',2,'A','hold hero','Un personnage de mêlée pour fixer les ennemis.'),
U('eng','Maître Ingénieur','Master Engineer','hero',2,'S','support hero range','Amplifie la valeur de nombreuses unités de tir.'),
U('rune','Maître des Runes','Runesmith','caster',2,'A','support hero hold','Soutient la ligne avec des runes ; il ne fonctionne pas comme un sorcier ordinaire.')
],[
H('Seigneur nain','Seigneur secondaire','Solide pour commander une armée de ligne et de tir.','Ligne rouge (tirs), déplacements, défense personnelle.'),
H('Maître Ingénieur','Héros recommandé','Améliore les performances de l’armée de tir ; excellent si elle comporte beaucoup de tireurs.','Soutien au tir et munitions selon les compétences disponibles.'),
H('Thane','Héros de mêlée','Fixe une menace dans un couloir sans multiplier les unités de ligne.','Défense, résistance, protection des tireurs.'),
H('Maître des Runes','Soutien runique','Des effets de soutien utiles sans utiliser des Vents de Magie conventionnels.','Runes adaptées à l’ennemi et soutien à l’armée.')
],[['Capitale','Priorité à la croissance, puis monter les bâtiments nécessaires aux meilleurs tireurs.'],['Province de recrutement','Casernes puis chaîne des tireurs et de l’artillerie ; concentrer l’investissement militaire.'],['Villes secondaires','Revenu puis croissance/autorité si nécessaire ; garnison sur les frontières menacées.'],['Forge','Fabriquer en priorité les runes utiles aux héros actifs et à la ligne.']],['Revenus et croissance','Arbalétriers / artillerie selon la composition','Défense et unités d’élite'],'gun'),
empire:R('Empire','the-empire','♜','Armes combinées',[
U('spears','Lanciers (Boucliers)','Spearmen (Shields)','front',1,'B','hold shield large','Protègent les tireurs avec un faible coût d’entretien.'),
U('swords','Bretteurs','Swordsmen','front',1,'B','hold infantry shield','Infanterie de début de campagne, à remplacer si le budget suit.'),
U('cross','Guerriers à arbalète','Crossbowmen','archer',2,'A','infantry range','Tir en cloche simple à placer, efficace sur l’infanterie légère.'),
U('guns','Arquebusiers','Handgunners','gun',2,'A','armor large','Dégâts perforants très utiles face aux monstres et armures.'),
U('halberds','Hallebardiers','Halberdiers','front',2,'A','hold large armor','Arrêtent la cavalerie et les monstres, mais sans boucliers.'),
U('greatswords','Joueurs d’Épée','Greatswords','shock',3,'A','armor infantry','Percée de la ligne adverse blindée plutôt que simple protection.'),
U('knights','Chevaliers de l’Empire','Empire Knights','mobile',2,'B','fast artillery infantry','Interception, protection des flancs et charges arrière.'),
U('reik','Reiksguard','Reiksguard','mobile',3,'A','fast infantry artillery','Cavalerie de choc résistante, synergique avec Franz.'),
U('demi','Chevaliers Demigriffons (Hallebardes)','Demigryph Knights (Halberds)','mobile',4,'S','fast large armor','Intercepte les monstres et la cavalerie lourde.'),
U('mortar','Mortiers','Mortars','artillery',2,'B','infantry range','Économiques contre l’infanterie serrée ; éviter les tirs amis.'),
U('cannon','Grands Canons','Great Cannons','artillery',3,'A','large armor range','Précision contre monstres et artillerie ennemie.'),
U('rocket','Batterie Tonnerre de Feu','Helstorm Rocket Battery','artillery',4,'S','infantry range','Bombarde les rangs serrés à longue portée. Change de cible avant le contact avec tes troupes.'),
U('helblaster','Canons à Répétition Feu d’Enfer','Helblaster Volley Guns','artillery',4,'A','armor large','Tir direct perforant. Place-les face à une trouée pour frapper les cibles blindées en approche.'),
U('tank','Tank à vapeur','Steam Tank','front',5,'S','hold armor large','Point d’ancrage mobile et résistant, coûteux.'),
U('priest','Prêtre-Guerrier','Warrior Priest','hero',2,'A','hold hero support','Buffs de combat et ligne de mêlée.'),
U('life','Sorcier de Jade','Jade Wizard','caster',2,'S','support heal hero','Soins particulièrement rentables sur les unités de forte valeur.'),
U('light','Sorcier Lumineux','Light Wizard','caster',2,'A','hold support hero large','Contrôle pour donner du temps aux tireurs.'),
U('fire','Sorcier Flamboyant','Bright Wizard','caster',2,'A','infantry hero','Dégâts de zone pour éliminer les masses.'),
U('captain','Capitaine de l’Empire','Empire Captain','hero',2,'B','hold hero','Soutien de mêlée et protection du centre.'),
U('pistol','Pistoliers','Pistoliers','mobile',1,'B','fast artillery','Harcèlement et détournement des menaces rapides.')
],[
H('Général de l’Empire','Seigneur secondaire','Polyvalent et robuste, excellent pour une première armée complémentaire.','Mouvement et ligne rouge adaptée aux unités.'),
H('Prêtre-Guerrier','Héros recommandé','Renforce la ligne et absorbe une partie de la pression au corps à corps.','Soutien à la mêlée, défense.'),
H('Sorcier de Jade','Sorcier — Vie','Soigne notamment les monstres, véhicules et personnages coûteux.','Soins efficaces puis réduction des coûts et réserve de magie.'),
H('Sorcier Lumineux','Sorcier — Lumière','Contrôle utile pour immobiliser des cibles avant un tir concentré.','Contrôle, durée/coût des sorts, réserve.')
],[['Capitale','Croissance pour atteindre le niveau des artilleries et cavaleries choisies.'],['Province de recrutement','Casernes, chaîne de tireurs puis artillerie ; un centre militaire suffit au début.'],['Villes secondaires','Bâtiments économiques et autorité ; fortifier une ville frontalière exposée.'],['Héros','Débloquer un héros de soutien et la capacité du sorcier adapté, sans négliger l’entretien.']],['Économie et croissance','Tireurs / infanterie de première ligne','Artillerie et cavalerie choisies'],'gun'),
elves:R('Hauts Elfes','high-elves','✧','Tir & polyvalence',[
U('spears','Lanciers','Spearmen','front',1,'A','hold large shield','Ligne économique anti-large, idéale devant les archers.'),
U('archers','Archers','Archers','archer',1,'A','infantry range','Dégâts efficaces et placement facile dès le début.'),
U('riders','Patrouilleurs ellyriens','Ellyrian Reavers','mobile',2,'B','fast artillery','Chassent les tireurs et protègent les ailes.'),
U('seaguard','Gardes maritimes de Lothern','Lothern Sea Guard','archer',2,'A','range large hold','Flexibilité pour tenir et tirer, mais plus coûteux que des archers.'),
U('bolt','Balistes Serre d’Aigle','Eagle Claw Bolt Throwers','artillery',2,'B','range large infantry','Incitent l’ennemi à avancer et gèrent plusieurs types de cibles.'),
U('sisters','Sœurs d’Avelorn','Sisters of Avelorn','archer',3,'S','armor infantry range','Excellents dégâts magiques et perforants, si DLC accessible.',true),
U('swordmaster','Maîtres épéistes de Hœth','Swordmasters of Hoeth','shock',3,'A','armor infantry','Spécialistes des mêlées contre l’infanterie blindée.'),
U('phoenix','Garde Phénix','Phoenix Guard','front',3,'S','hold large armor','Première ligne d’élite particulièrement efficace contre les grandes cibles.'),
U('princes','Princes dragons','Dragon Princes','mobile',4,'A','fast infantry armor','Puissantes charges et mobilité.'),
U('dragon','Dragon stellaire','Star Dragon','monster',5,'S','fast armor infantry large','Très forte pression mobile, mais coût élevé.'),
U('noble','Noble','Noble','hero',2,'A','hold hero','Héros de mêlée pour fixer et perturber.'),
U('mage','Mage (Vie)','Mage (Life)','caster',2,'S','heal hero support','Préserve les unités chères et les monstres.')
],[
H('Prince','Seigneur secondaire','Commandant de mêlée polyvalent avec de bonnes options de progression.','Mobilité et amélioration des unités utilisées.'),
H('Noble','Héros recommandé','Libère des unités de ligne en interceptant du danger.','Défense, monture et bonus d’armée.'),
H('Mage (Vie)','Sorcier — Vie','Rentabilise les soins sur les unités à forte valeur.','Soins, réduction du coût des sorts et réserve.'),
H('Mage (Feu)','Alternative','Plus simple pour détruire une masse d’infanterie.','Sorts de zone et gestion des Vents.')
],[['Capitale','Croissance puis chaînes des troupes élites que tu veux réellement recruter.'],['Province militaire','Construis le recrutement de lanciers/archers puis les options spécialisées.'],['Province économique','Privilégie la richesse, ports et commerce lorsque disponibles.'],['Héros','Débloque un mage et conserve des revenus pour l’entretenir.']],['Revenus / commerce','Bonus de tir et tenue de ligne','Infanterie et cavalerie élites'],'archer'),
cathay:R('Grand Cathay','grand-cathay','龍','Défense & harmonie',[
U('peasants','Paysans à longue lance','Peasant Long Spearmen','front',1,'B','hold large','Première protection peu coûteuse.'),
U('pbow','Archers paysans','Peasant Archers','archer',1,'B','infantry range','Complètent les lanciers à faible coût.'),
U('jade','Guerriers de Jade','Jade Warriors','front',2,'A','hold shield','Ligne défensive fiable.'),
U('jadehal','Guerriers de Jade (Hallebardes)','Jade Warriors (Halberds)','front',2,'A','hold large armor','Protègent les tireurs contre monstres et cavalerie.'),
U('cross','Arbalètes des Guerriers de Jade','Jade Warrior Crossbows','archer',2,'S','infantry range','Très bons tireurs de milieu de partie.'),
U('ironhail','Artilleurs de Grêle de Fer','Iron Hail Gunners','gun',2,'A','armor large','Tir perforant à courte portée ; besoin de couloirs.'),
U('lancers','Lanciers de Jade','Jade Lancers','mobile',2,'B','fast artillery','Protègent les ailes et poursuivent l’artillerie.'),
U('cannon','Grands Canons','Grand Cannons','artillery',2,'A','large armor range','Réponses contre les grandes cibles.'),
U('guard','Garde du Dragon Céleste','Celestial Dragon Guard','front',3,'S','hold large armor','Tenue de ligne d’élite.'),
U('celestial','Arbalètes du Dragon Céleste','Celestial Dragon Crossbows','archer',3,'S','armor infantry range','Tir d’élite polyvalent.'),
U('crane','Artilleurs de Canon Grue','Crane Gunners','gun',3,'A','armor range large','Éliminent les menaces prioritaires derrière une ouverture.'),
U('rocket','Batterie de Fusées à pluie incendiaire','Fire Rain Rocket Battery','artillery',4,'S','infantry range','Fortes contre les formations serrées.'),
U('sentinel','Sentinelle en terre cuite','Terracotta Sentinel','monster',4,'S','hold armor large','Ancre monstrueuse à soutenir.'),
U('alchemist','Alchimiste','Alchemist','caster',2,'A','armor hero support','Magie du Métal complémentaire du dragon.'),
U('astromancer','Astromancien','Astromancer','caster',2,'A','infantry hero support','Magie céleste et soutien.')
],[
H('Seigneur Magistrat','Seigneur secondaire','Soutien économique ou de commandement selon tes besoins.','Ligne rouge et mobilité.'),
H('Alchimiste','Héros sorcier — Métal','Débuffs et dégâts adaptés aux armures.','Sorts de réduction d’armure et coûts magiques.'),
H('Astromancien','Héros sorcier — Cieux','Sorts de zone utiles si les ennemis sont fixés.','Sorts offensifs et soutien à la troupe.'),
H('Seigneur Shugengan au Sang de Dragon','Alternative','Sorciers de seigneur comme solution de commandement magique.','Sorts principaux, puis bonus d’armée.')
],[['Capitale','Croissance et économie, puis accès aux unités de Jade et célestes.'],['Province militaire','Chaînes de la meilleure ligne défensive et des tirs complémentaires.'],['Frontière','Protéger les passages vers le Grand Bastion, renforcer les garnisons utiles.'],['Harmonie','Conserver la complémentarité Yin/Yang en bataille.']],['Croissance / revenus','Harmonie et troupes de Jade','Branches militaires selon l’armée'],'archer'),
skaven:R('Skavens','skaven','♟','Tirs & embuscades',[
U('slave','Skavens esclaves','Skavenslaves','front',1,'C','cheap hold','Sacrifiables pour ralentir l’ennemi.'),
U('clan','Guerriers des Clans','Clanrats','front',1,'B','hold cheap','Protection économique des armes, éviter de trop investir en mêlée.'),
U('spear','Guerriers des Clans lanciers','Clanrat Spears','front',1,'B','hold large cheap','Protège les équipes contre les grosses cibles.'),
U('sling','Coureurs Nocturnes','Night Runners','archer',2,'B','fast infantry','Harcèlement à faible coût.'),
U('ratling','Mitrailleuses Ratling','Ratling Guns','gun',2,'S','infantry armor range','Dégâts soutenus ; couloirs indispensables. DLC.',true),
U('jezzail','Jezzails à Malepierre','Warplock Jezzails','gun',3,'S','large armor range','Longue portée contre seigneurs et monstres. DLC.',true),
U('warp','Lance-Feu Maleflamme','Warpfire Throwers','gun',2,'A','infantry armor','Combustion de groupes rapprochés.'),
U('plague','Catapultes de la Peste','Plagueclaw Catapults','artillery',3,'S','infantry range','Éliminent l’infanterie en masse et obligent l’ennemi à avancer.'),
U('cannon','Canons à Malefoudre','Warp Lightning Cannons','artillery',3,'A','large armor range','Contre les monstres et cibles blindées.'),
U('storm','Vermines de Choc (Hallebardes)','Stormvermin (Halberds)','front',3,'A','hold large armor','Écran solide contre cavalerie et grandes unités.'),
U('doom','Roue Infernale','Doomwheel','mobile',5,'A','fast armor infantry','Perturbent les formations et les tireurs.'),
U('engi','Technomage','Warlock Engineer','caster',2,'S','hero support range','Buffs de tir et magie de ruine.'),
U('priest','Prêtre de la Peste','Plague Priest','caster',2,'S','hero hold infantry','Invocations qui fixent temporairement l’ennemi.')
],[
H('Technomaître','Seigneur secondaire','Bon choix pour une autre armée de machines et équipes de tir.','Magie de ruine et bonus de tir.'),
H('Technomage','Héros recommandé','Amplifie la puissance du réseau de tir.','Soutien des armes et sorts de ruine.'),
H('Prêtre de la Peste','Sorcier — Peste','Les invocations procurent une ligne jetable sans immobiliser les canons.','Invocations, puis dégâts de zone.'),
H('Prophète Gris','Alternative','Magie et commandement pour une composition différente.','Sorts utiles à la composition.')
],[['Capitale','Utiliser la nourriture avec prudence et monter le centre de recrutement.'],['Recrutement','Chaîne des armes spéciales et artillerie dès que l’économie le permet.'],['Province économique','Équilibrer nourriture, revenu et autorité ; les sous-cités sont un complément.'],['Atelier d’Ikit','Prioriser les améliorations des équipes réellement présentes.']],['Nourriture et économie','Équipes d’armes et artillerie','Bonus d’embuscade et de soutien'],'gun'),
lizards:R('Hommes-lézards','lizardmen','◈','Infanterie & monstres',[
U('skink','Cohorte skink','Skink Cohort','front',1,'B','cheap hold','Première ligne légère ou soutien, moins résistante que les Saurus.'),
U('skirm','Tirailleurs skinks','Skink Skirmishers','archer',1,'B','fast infantry range','Harcèlement, repli derrière les Saurus.'),
U('cold','Sang-froid sauvages','Feral Cold Ones','mobile',1,'B','fast artillery','Menace mobile tôt, à contrôler.'),
U('saurus','Guerriers Saurus (Boucliers)','Saurus Warriors (Shields)','front',2,'S','hold shield infantry','Première ligne très fiable et particulièrement adaptée à Gor-Rok.'),
U('spears','Lanciers Saurus (Boucliers)','Saurus Spears (Shields)','front',2,'A','hold shield large','Contre les charges de monstres ou de cavalerie.'),
U('cham','Skinks caméléons','Chameleon Skinks','archer',2,'A','fast infantry range','Harcèlement mobile et choix de cibles.'),
U('guard','Gardiens du Temple','Temple Guard','front',3,'S','hold armor large','Infanterie d’élite anti-large.'),
U('krox','Kroxigor','Kroxigor','monster',3,'A','armor infantry','Muscle pour percer une ligne hostile.'),
U('basti','Bastiladon (Machine solaire)','Bastiladon (Solar Engine)','artillery',3,'A','armor range','Soutien longue portée blindé.'),
U('steg','Stégadon','Stegadon','monster',4,'S','armor large range','Monstre de grande valeur polyvalent.'),
U('carno','Carnosaure sauvage','Feral Carnosaur','monster',4,'S','fast large armor','Chasse les grandes cibles.'),
U('kroak','Seigneur Kroak','Lord Kroak','caster',1,'S','infantry hero support','Excellent contre des groupes denses : fixe les ennemis avec les Saurus et protège Kroak.'),
U('scar','Vétéran Scarifié Saurus','Saurus Scar-Veteran','hero',2,'A','hold large hero','Intercepte les monstres et renforce la mêlée.'),
U('priest','Prêtre skink (Cieux)','Skink Priest (Heavens)','caster',2,'A','infantry hero support','Magie de zone sur une ligne déjà fixée.')
],[
H('Sang Ancien Saurus','Seigneur secondaire','Commandant de mêlée pertinent pour les Saurus.','Ligne rouge des Saurus et résistance.'),
H('Vétéran Scarifié Saurus','Héros recommandé','Fixe ou chasse les grosses menaces.','Défense, monture, dégâts anti-large selon besoin.'),
H('Seigneur Kroak','Héros légendaire (Gor-Rok)','Sorts de zone extrêmement puissants sur les masses immobilisées ; protège-le.','Sorts principaux et survivabilité.'),
H('Prêtre skink','Sorcier — Cieux','Dégâts de zone et soutien mobile.','Sorts de zone, coût et monture.')
],[['Capitale','Croissance puis chaîne militaire Saurus et monstres.'],['Province de recrutement','Centre militaire avec infanterie fiable avant d’investir dans les monstres.'],['Villes secondaires','Revenus et connexion des provinces, garde les passages protégés.'],['Héros','Améliorer le soutien aux Saurus ; protéger Kroak s’il accompagne l’armée.']],['Économie et croissance','Bonus Saurus','Monstres et mobilité'],'melee'),
vampires:R('Comtes Vampires','vampire-counts','☾','Attrition & magie',[
U('zombie','Zombies','Zombies','front',1,'B','cheap hold','Tiennent et se font soigner à faible coût ; peu de dégâts.'),
U('skel','Guerriers Squelettes','Skeleton Warriors','front',1,'B','cheap hold','Écran économique pour personnages et unités de choc.'),
U('spear','Lanciers Squelettes','Skeleton Spearmen','front',1,'B','hold large cheap','Freinent les grosses menaces.'),
U('bats','Chauves-souris Géantes','Fell Bats','mobile',1,'B','fast artillery','Neutralisent des tireurs ou artilleries non protégés.'),
U('ghoul','Goules des Cryptes','Crypt Ghouls','shock',2,'B','infantry','Dégâts contre l’infanterie légère.'),
U('grave','Garde des Cryptes','Grave Guard','front',2,'A','hold infantry','Une ligne plus sérieuse pour soutenir les personnages.'),
U('gravegw','Garde des Cryptes (Armes lourdes)','Grave Guard (Great Weapons)','shock',2,'S','armor infantry','Dégâts perforants contre l’infanterie lourde.'),
U('horror','Horreurs des Cryptes','Crypt Horrors','monster',2,'A','armor infantry','Force de frappe et synergie avec les soins.'),
U('black','Chevaliers Noirs','Black Knights','mobile',3,'A','fast artillery infantry','Percée ou pression sur les tireurs.'),
U('vargh','Vargheists','Vargheists','mobile',3,'A','fast armor artillery','Attaque rapide des points faibles.'),
U('blood','Chevaliers de Sang','Blood Knights','mobile',4,'S','fast large armor','Cavalerie d’élite, puissante contre gros adversaires.'),
U('terror','Terreurgheist','Terrorgheist','monster',5,'S','fast large','Menace mobile contre les grosses cibles.'),
U('isabella','Isabella von Carstein','Isabella von Carstein','caster',1,'S','heal hero support','Compagne de Vlad : soutien et magie des Vampires, particulièrement utile à ses côtés.'),
U('necro','Nécromancien','Necromancer','caster',2,'S','hero heal support','Restauration et soutien des morts-vivants.'),
U('wight','Roi Revenant','Wight King','hero',2,'A','hero hold armor','Fixe les menaces près de la masse de troupes.')
],[
H('Seigneur Vampire','Seigneur secondaire','Combine commandement de mêlée et accès à la magie.','Magie des Vampires, résistance puis bonus d’armée.'),
H('Nécromancien','Sorcier recommandé','Soins et invocations pour tenir plus longtemps.','Invocation de Nehek, soutien et réduction des coûts.'),
H('Roi Revenant','Héros de mêlée','Renforce un point de la ligne sans dépenser les Vents.','Résistance et mêlée.'),
H('Isabella (avec Vlad)','Héros légendaire','Vlad et Isabella bénéficient d’une synergie de campagne propre.','Soutien, survie puis magie selon son rôle.')
],[['Capitale','Croissance puis recrutement des Gardes des Cryptes, cavalerie et héros.'],['Villes secondaires','Revenu et contrôle de la corruption ; évite d’étendre ton front trop vite.'],['Recrutement','Réserve de ressources pour relever des morts et remplacer les pertes.'],['Héros','Obtenir les personnages de soutien avant de multiplier les unités d’élite.']],['Économie / soutien des morts-vivants','Bonus d’infanterie','Cavalerie et monstres'],'melee'),
slaanesh:R('Slaanesh','slaanesh','◇','Vitesse & flancs',[
U('marauder','Maraudeurs de Slaanesh dévoués','Devoted Marauders of Slaanesh','front',1,'B','hold cheap','Base mortelle pour fixer l’ennemi avant la manœuvre.'),
U('spears','Maraudeurs de Slaanesh dévoués (Lances)','Devoted Marauders of Slaanesh (Spears)','front',1,'A','hold large','Écran anti-large, permet aux unités rapides de choisir leurs combats.'),
U('daemon','Démonettes de Slaanesh','Daemonettes of Slaanesh','shock',1,'A','armor infantry fast','Très bons dégâts perforants, fragiles si seules face au tir.'),
U('hell','Rabatteurs de Slaanesh','Hellstriders of Slaanesh','mobile',1,'A','fast large artillery','Pression précoce sur les flancs et tireurs.'),
U('furies','Gargouilles du Chaos (Slaanesh)','Chaos Furies (Slaanesh)','mobile',1,'B','fast artillery','Désorganisent l’artillerie non protégée.'),
U('chariot','Chars Traqueurs','Seeker Chariots','mobile',2,'A','fast infantry','Charges sur l’infanterie légère ou déjà fixée.'),
U('exalted','Démonettes de Slaanesh Exaltées','Exalted Daemonettes of Slaanesh','shock',3,'S','armor infantry fast','Très forte attaque contre infanterie, si protégées des tirs.'),
U('heart','Accroche-cœurs de Slaanesh','Heartseekers of Slaanesh','mobile',3,'S','fast armor infantry','Attaque de flanc et chasse des unités isolées.'),
U('fiends','Bêtes de Slaanesh','Fiends of Slaanesh','monster',3,'S','fast armor infantry','Menace rapide et forte contre les troupes prises de côté.'),
U('keeper','Gardien des Secrets','Keeper of Secrets','monster',4,'S','fast armor large','Monstre de mêlée mobile et puissant ; éviter l’anti-large concentré.'),
U('soul','Broyeur d’Âmes de Slaanesh','Soul Grinder of Slaanesh','monster',4,'A','fast armor large','Pression monstrueuse avec meilleure résistance.'),
U('cult','Cultiste de Slaanesh','Cultist of Slaanesh','hero',2,'B','hero hold','Soutien et perturbation de la ligne.'),
U('alluress','Tentatrice (Ombres)','Alluress (Shadows)','caster',2,'A','hero infantry armor','Débuffs et magie de zone : facilite les attaques de flanc.')
],[
H('Héraut de Slaanesh','Seigneur secondaire','Lord rapide qui s’intègre bien à une composition offensive.','Mobilité, bonus d’armée et sorts utiles.'),
H('Cultiste','Héros recommandé','Soutien pour accompagner un groupe de fixation.','Survivabilité et capacités de soutien.'),
H('Tentatrice (Ombres)','Sorcier — Ombre','Affaiblit les cibles et aide les unités fragiles à gagner rapidement.','Débuffs, sort de zone, économie des Vents.'),
H('Tentatrice (Slaanesh)','Alternative','Contrôle et magie adaptée aux charges coordonnées.','Sorts de soutien et de contrôle.')
],[['Capitale','Développer croissance et revenus ; bâtiments de recrutement réorganisés au patch 9.0.'],['Recrutement','Maraudeurs et démonettes puis unités rapides : éviter de dupliquer les chaînes inutiles.'],['Frontière','Ne pas ouvrir trop de guerres, profiter de la diplomatie et de l’influence.'],['Héros','Associer le soutien magique aux charges, sans concentrer toute l’armée.']],['Économie et influence','Vitesse et capacités offensives','Unités élites et soutien'],'flank'),
khorne:R('Khorne','khorne','⚒','Offensive de mêlée',[
U('wardog','Chiens du Chaos de Khorne','Chaos Warhounds of Khorne','mobile',1,'B','fast artillery','Intercepte les troupes légères et détourne les tirs.'),
U('warrior','Guerriers du Chaos de Khorne','Chaos Warriors of Khorne','front',2,'A','hold shield armor','Bloc mortel fiable pour avancer.'),
U('blood','Sanguinaires de Khorne','Bloodletters of Khorne','shock',2,'A','armor infantry','Dégâts perforants, évite les tirs prolongés.'),
U('hounds','Chiens de Khorne','Flesh Hounds of Khorne','mobile',2,'A','fast artillery','Attrapent les tireurs et l’artillerie.'),
U('furies','Gargouilles du Chaos (Khorne)','Chaos Furies (Khorne)','mobile',2,'B','fast artillery','Pression aérienne contre les cibles exposées.'),
U('spawn','Enfants de Khorne','Spawn of Khorne','monster',3,'A','hold infantry','Soutien de mêlée et fixation.'),
U('exalted','Sanguinaires de Khorne Exaltés','Exalted Bloodletters of Khorne','shock',3,'S','armor infantry','Très performants au corps à corps contre l’infanterie.'),
U('skull','Canon à Crânes','Skullcannon','artillery',3,'B','infantry range','Une option de tir pour forcer le contact.'),
U('crushers','Équarrisseurs de Khorne','Bloodcrushers of Khorne','mobile',4,'A','fast armor infantry','Charge lourde et menace de flanc.'),
U('thirster','Buveur de Sang','Bloodthirster','monster',5,'S','fast large armor','Monstre volant destructeur mais coûteux.'),
U('gore','Faucheur de Sang','Bloodreaper','hero',2,'A','hero hold armor','Renfort de mêlée, sans réserve de magie.'),
U('minotaur','Minotaures de Khorne (Armes lourdes)','Minotaurs of Khorne (Great Weapons)','monster',4,'S','large armor','Spécialistes des grandes cibles blindées.')
],[
H('Héraut de Khorne','Seigneur secondaire','Commandement offensif et bonne synergie avec les démons de mêlée.','Mouvement, soutien à l’infanterie, attaque.'),
H('Faucheur de Sang','Héros recommandé','Renforce le groupe d’assaut sans dépenser de Vents de Magie.','Résistance puis dégâts.'),
H('Cultiste de Khorne','Alternative','Soutien du groupe de mêlée.','Soutien et survie.'),
H('Aucun sorcier','Magie','Khorne ne dispose pas de sorciers conventionnels ; privilégie les capacités et la pression.','Pas de branche de sorts.')
],[['Développement','Équilibrer le revenu et les possibilités de recrutement avec le coût des guerres.'],['Province militaire','Infanterie et unités rapides avant les gros monstres.'],['Progression','Conserver un rythme de combats et prévoir les remplacements.'],['Frontière','Ne pas abandonner les villes exposées en poursuivant trop loin.']],['Économie de guerre','Infanterie et vitesse','Monstres et unités élites'],'flank')
};
const build=(s)=>Object.fromEntries(s.split(' ').map(x=>{const [id,n]=x.split(':');return [id,+n]}));
const L=(id,name,race,faction,difficulty,fun,desc,neighbors,source,builds,skills,tip)=>({id,name,race,faction,difficulty,fun,desc,neighbors,source,builds:builds.map(build),skills,tip});
const LORDS=[
L('thorek','Thorek Tête en Fer','dwarfs','Expédition de Tête-en-fer',2,5,'Apprends à placer une ligne défensive et à exploiter des arbalétriers puissants.','Hommes-lézards, Orques, morts-vivants, Khorne','https://twdatabase.com/factions/ironbrows-expedition',['warriors:8 q:7 grudge:3 thane:1','longbeards:5 q:8 grudge:3 cannon:1 eng:1 flame:1','iron:5 q:5 organ:2 flame:2 cannon:1 troll:1 eng:1 thane:1 rune:1'],['Mobilité de campagne, puis runes utiles dès qu’elles sont accessibles.','Ligne rouge : améliorations des arbalétriers et de l’artillerie réellement utilisés.','Compétences uniques de Thorek et runes ; privilégie ses synergies plutôt que des remplacements automatiques.'],'Une base d’arbalétriers reste pertinente très tard avec Thorek.'),
L('gelt','Balthasar Gelt','empire','L’Ordre Doré',2,5,'Magie du Métal, Collèges de magie et puissance de feu.','Grand Cathay, Ogres, Chaos, selon ton choix de campagne','https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/14If',['spears:7 cross:6 guns:3 mortar:2 knights:1','halberds:5 guns:5 cross:3 mortar:2 knights:2 life:1 light:1','tank:3 halberds:4 guns:5 rocket:2 helblaster:1 demi:1 life:1 light:1 fire:1'],['Sorts du Métal efficaces, mouvement et gestion des Vents.','Compétences de réduction du coût des sorts, bonus des Collèges puis ligne rouge du tir.','Compétences uniques, monture et amélioration de l’artillerie/tireurs utilisés.'],'Les sorciers partagent les Vents de Magie ; plus de sorciers donne de la flexibilité, pas une réserve indépendante.'),
L('franz','Karl Franz','empire','Reikland',3,5,'Armée polyvalente, diplomatie impériale et guerres sur plusieurs fronts.','Comtes Vampires, Hommes-bêtes, Peaux-Vertes, Chaos','https://guideannex.com/game/total-war-warhammer-3/lords/karl-franz/',['spears:6 swords:2 cross:6 mortar:2 knights:2 priest:1','halberds:5 greatswords:2 guns:5 reik:3 cannon:2 life:1 priest:1','halberds:4 greatswords:2 guns:4 demi:3 rocket:2 cannon:1 tank:1 life:1 priest:1'],['Mouvement de campagne et ligne rouge des unités de départ.','Bonus de commandement et de la Reiksguard si elle est utilisée.','Compétences uniques, résistance, Serre-de-Mort lorsque disponible et bonus de l’armée finale.'],'Les arquebusiers et artillerie gagnent les combats si la ligne leur donne le temps de tirer.'),
L('tyrion','Tyrion','elves','Eataine',1,4,'Bon choix pour apprendre la ligne, les archers et la cavalerie.','Slaanesh, Hauts Elfes, Elfes Noirs','https://guideannex.com/game/total-war-warhammer-3/lords/tyrion/',['spears:8 archers:9 riders:2','spears:5 seaguard:4 archers:5 bolt:2 riders:1 noble:1 mage:1','phoenix:5 sisters:6 swordmaster:2 bolt:2 princes:1 dragon:1 noble:1 mage:1'],['Mouvement puis buffs de lanciers et archers.','Compétences uniques et de commandement, résistance au corps à corps.','Bonus rouges des unités élites de ta nouvelle composition.'],'Commence par une ligne d’archers rentable, puis remplace-la uniquement si le gain justifie le coût.'),
L('miao','Miao Ying','cathay','Provinces du Nord',1,4,'Armée de tir équilibrée, harmonie et défense du Grand Bastion.','Norsca, Chaos, Skavens, Cathay','https://guideannex.com/game/total-war-warhammer-3/lords/miao-ying/',['peasants:7 pbow:8 jade:2 cannon:1 lancers:1','jade:5 jadehal:2 cross:7 cannon:2 lancers:1 alchemist:1 astromancer:1','guard:5 celestial:6 crane:2 rocket:2 cannon:1 sentinel:1 alchemist:1 lancers:1'],['Sorts et soutien de Miao, mobilité.','Bonus de tir et ligne défensive, puis forme du dragon adaptée à la bataille.','Complète compétences uniques et renforts des unités célestes.'],'Garde des unités Yin et Yang proches ; les groupes dispersés perdent en efficacité.'),
L('ikit','Ikit la Griffe','skaven','Clan Skryre',2,5,'Un laboratoire vivant : équipes d’armes, embuscades et gestion de nourriture.','Bretonnie, Elfes Sylvains, Empire, Nains','https://guideannex.com/game/total-war-warhammer-3/lords/ikit-claw/',['clan:8 spear:3 sling:4 warp:2 slave:2','clan:5 ratling:5 jezzail:3 plague:2 cannon:1 storm:1 engi:1 priest:1','storm:4 ratling:5 jezzail:3 plague:3 cannon:1 doom:1 engi:1 priest:1'],['Magie utile d’Ikit, mobilité et soutien aux équipes d’armes.','Ligne rouge des armes spéciales et bonus uniques ; atelier selon ta composition.','Soutien aux tirs, choix de monture et survie.'],'Avec une armée de tir direct, laisse des couloirs et utilise des invocations pour fixer l’ennemi.'),
L('gorrok','Gor-Rok','lizards','Itza',1,5,'Infanterie résistante et sorts dévastateurs de Kroak : très pédagogique.','Skavens, Vampires de la Côte, Elfes Noirs','https://guideannex.com/game/total-war-warhammer-3/lords/gor-rok/',['skink:5 saurus:7 spears:3 skirm:2 cold:1 kroak:1','saurus:7 spears:4 cham:3 krox:2 basti:1 scar:1 kroak:1','guard:5 saurus:4 steg:3 carno:2 krox:2 basti:1 scar:1 kroak:1'],['Défense et tenue de ligne, mouvement.','Buffs Saurus, compétences uniques, survie du seigneur.','Bonus des Gardiens du Temple et des monstres effectivement présents.'],'Kroak est disponible dès le départ pour Gor-Rok : priorise ce héros légendaire si présent.'),
L('vlad','Vlad von Carstein','vampires','Sylvanie',2,5,'Une armée de morts-vivants qui gagne sur la durée et les personnages.','Empire, Nains, Kislev, Chaos','https://guideannex.com/game/total-war-warhammer-3/lords/vlad-von-carstein/',['zombie:6 skel:5 spear:4 bats:2 necro:1 isabella:1','grave:5 gravegw:4 horror:3 spear:2 black:2 necro:1 wight:1 isabella:1','grave:4 gravegw:5 horror:3 blood:2 terror:1 vargh:1 necro:1 wight:1 isabella:1'],['Survie et magie des Vampires, mouvement.','Soins et invocations utiles, pouvoirs uniques, ligne rouge.','Renforcer personnages, cavalerie et infanterie selon les unités conservées.'],'Les unités bon marché fixent l’ennemi ; tes personnages et unités de choc font les dégâts.'),
L('nkari','N’Kari','slaanesh','Séducteurs de Slaanesh',3,5,'Très rapide et amusant, mais demande de maîtriser les flancs et la microgestion.','Hauts Elfes, Elfes Noirs, autres factions elfiques','https://guideannex.com/game/total-war-warhammer-3/lords/nkari/',['marauder:7 spears:4 daemon:5 hell:2 furies:1','marauder:5 spears:3 exalted:5 heart:3 fiends:2 alluress:1','spears:5 exalted:5 heart:3 fiends:2 keeper:2 soul:1 alluress:1'],['Mobilité et survie de N’Kari, sorts utiles de soutien.','Ligne rouge des unités rapides et compétences uniques.','Renforcer les démonettes, cavaleries et monstres choisis ; améliorer la fiabilité des charges.'],'Ne fonce pas frontalement avec toutes tes unités rapides : fixe une ligne ennemie puis attaque simultanément de côté.'),
L('skarbrand','Skarbrand','khorne','Exilés de Khorne',3,5,'Combat agressif et rythme soutenu, sans microgestion magique.','Orques, Nains, Hommes-lézards, morts-vivants','https://guideannex.com/game/total-war-warhammer-3/lords/skarbrand/',['warrior:8 blood:7 hounds:3 furies:1','warrior:5 exalted:7 spawn:2 hounds:3 skull:1 gore:1','warrior:5 exalted:5 crushers:3 minotaur:2 thirster:2 skull:1 gore:1'],['Mouvement et survivabilité, dégâts de mêlée.','Compétences uniques, bonus d’infanterie et de mobilité.','Développe la résistance et les unités d’élite réellement utilisées.'],'Aucun sorcier : la pression simultanée et les charges latérales remplacent le contrôle par magie.')
];
const OPPONENTS={
// mix = share of the faction's 9.0.6 roster, in %: large targets, armour 80+, ranged, artillery, flying, fast. Roster shares, not army shares.
balanced:{name:'Armée polyvalente',tags:[],why:'Garde un équilibre entre protection, dégâts et réponses aux grandes cibles.',tip:'Repère avant la bataille la cavalerie, les tirs et les grandes menaces.'},
undead:{name:"Comtes Vampires",tags:["infantry", "large", "armor"],mix:{large:56,armor:36,missile:8,artillery:0,fly:10,fast:23},why:"Une masse de morts-vivants bon marché devant, des chevaliers et des monstres derrière. Presque aucun tir.",tip:"Bloque la masse avec une ligne solide et garde tes dégâts perforants pour les chevaliers et les monstres."},
lizards:{name:"Hommes-lézards",tags:["large", "armor"],mix:{large:65,armor:59,missile:32,artillery:3,fly:11,fast:22},why:"Des dinosaures et une infanterie cuirassée. C’est l’une des factions les plus blindées.",tip:"Lances devant, tirs perforants derrière. Concentre-toi sur un monstre à la fois."},
greenskins:{name:"Peaux-Vertes",tags:["infantry", "large"],mix:{large:55,armor:16,missile:25,artillery:8,fly:2,fast:24},why:"Beaucoup de monde, peu d’armure, puis des trolls et des araignées géantes.",tip:"Laisse-les charger ta ligne, puis frappe la masse avec tes dégâts de zone."},
skaven:{name:"Skavens",tags:["infantry", "artillery", "fast"],mix:{large:25,armor:20,missile:43,artillery:7,fly:0,fast:5},why:"Une foule de rats qui sert d’écran aux armes à feu et aux canons. Peu de grandes cibles.",tip:"Va chercher les armes derrière l’écran. Les rats fuient vite si leurs tireurs tombent."},
empire:{name:"Empire",tags:["fast", "artillery", "armor", "large"],mix:{large:45,armor:43,missile:57,artillery:23,fly:2,fast:32},why:"L’une des plus grosses puissances de tir du jeu, avec de l’artillerie et des chevaliers.",tip:"Ne reste pas immobile sous les canons. Avance à couvert et envoie une unité rapide sur les batteries."},
dwarfs:{name:"Nains",tags:["armor", "infantry", "artillery", "fast"],mix:{large:0,armor:58,missile:58,artillery:19,fly:13,fast:10},why:"Tout est à pied et très blindé, avec beaucoup de tir et d’artillerie. Tes lances contre les grandes cibles n’y servent à rien.",tip:"Prends de la perforation et arrive sur plusieurs côtés à la fois pour raccourcir le temps passé sous le feu."},
elves:{name:"Hauts Elfes",tags:["fast", "shield", "large", "infantry"],mix:{large:52,armor:43,missile:35,artillery:2,fly:24,fast:46},why:"De bons archers, de la cavalerie rapide, des dragons et des phénix.",tip:"Boucliers devant, lances et tirs pour ce qui vole. Protège ton artillerie, ils viennent la chercher."},
slaanesh:{name:"Slaanesh",tags:["large", "hold", "infantry", "fast"],mix:{large:61,armor:27,missile:6,artillery:0,fly:6,fast:52},why:"La faction la plus rapide : elle passe par les côtés. Presque aucun tir et peu d’armure.",tip:"Resserre ta ligne, mets des lances aux deux bouts et laisse-les venir sous tes tirs."},
chaos:{name:"Guerriers du Chaos",tags:["armor", "large", "infantry"],mix:{large:54,armor:42,missile:13,artillery:2,fly:8,fast:30},why:"Une infanterie très lourde, des chevaliers et des monstres. Très peu de tir.",tip:"Tu as l’avantage à distance : tire longtemps, avec des armes perforantes, avant le contact."},
nurgle:{name:"Nurgle",tags:["infantry", "armor", "large"],mix:{large:56,armor:38,missile:10,artillery:3,fly:13,fast:26},why:"Lent, résistant et qui se soigne. Presque aucun tir.",tip:"Tire de loin et tue une cible jusqu’au bout avant de passer à la suivante."},
ogres:{name:"Royaumes Ogres",tags:["large", "armor", "hold"],mix:{large:76,armor:41,missile:28,artillery:7,fly:3,fast:24},why:"Trois unités sur quatre sont de grandes cibles. C’est la faction où les lances rapportent le plus.",tip:"Hallebardes devant, tirs perforants derrière, et une réserve pour la deuxième charge."},
tzeentch:{name:"Tzeentch",tags:["fast", "shield", "large"],mix:{large:61,armor:39,missile:32,artillery:3,fly:23,fast:39},why:"Magie, tirs enflammés, unités volantes et barrières qui se rechargent.",tip:"Garde la pression sur la même unité : sa barrière revient si tu la laisses respirer."},
cathay:{name:"Grand Cathay",tags:["shield", "infantry", "artillery", "armor"],mix:{large:31,armor:38,missile:38,artillery:10,fly:21,fast:28},why:"Une ligne solide qui protège arbalétriers, canons et lanternes volantes.",tip:"Casse la ligne par un côté : leurs bonus demandent que mêlée et tir restent ensemble."},
kislev:{name:"Kislev",tags:["shield", "large", "fast", "armor"],mix:{large:48,armor:38,missile:41,artillery:3,fly:3,fast:45},why:"Leurs tireurs se battent bien au contact, avec une cavalerie rapide et des ours.",tip:"N’envoie pas une unité seule sur leurs tireurs. Garde des lances pour les ours."},
chorfs:{name:"Nains du Chaos",tags:["armor", "artillery", "infantry", "large"],mix:{large:34,armor:44,missile:44,artillery:19,fly:9,fast:16},why:"Infanterie blindée, tromblons et beaucoup d’artillerie, comme les Nains et l’Empire.",tip:"Étale tes troupes et détruis les machines en premier. Ne gaspille pas tes tirs perforants sur les gobelins et les orques."},
darkelves:{name:"Elfes Noirs",tags:["shield", "fast", "large", "infantry"],mix:{large:42,armor:30,missile:39,artillery:3,fly:9,fast:24},why:"Beaucoup d’arbalètes perforantes, puis des hydres et des dragons.",tip:"Boucliers devant et contact rapide avec leurs tireurs. Garde des lances pour les monstres."},
wood:{name:"Elfes Sylvains",tags:["fast", "shield", "large"],mix:{large:54,armor:11,missile:29,artillery:0,fly:17,fast:46},why:"Très rapides et presque sans armure. Ils tirent, reculent et recommencent.",tip:"Ne les poursuis pas en file. Ferme la sortie avec deux groupes, ou gagne l’échange de tirs avec des boucliers."},
bretonnia:{name:"Bretonnie",tags:["large", "hold", "armor", "fast"],mix:{large:43,armor:35,missile:22,artillery:4,fly:13,fast:43},why:"Des charges de chevaliers et des pégases, devant une infanterie paysanne faible.",tip:"Bloque les chevaliers sur des lances et empêche-les de ressortir : ils ne valent que par la charge."},
khorne:{name:"Khorne",tags:["armor", "hold", "large"],mix:{large:55,armor:45,missile:9,artillery:3,fly:6,fast:21},why:"De la mêlée pure et blindée. Presque aucun tir et aucune magie.",tip:"Tire le plus longtemps possible et ralentis la charge. Évite la mêlée longue : ils y deviennent plus forts."},
beastmen:{name:"Hommes-bêtes",tags:["large", "hold", "infantry", "fast"],mix:{large:61,armor:11,missile:8,artillery:3,fly:14,fast:36},why:"Rapides, sans armure, avec des minotaures et des géants. Ils aiment l’embuscade.",tip:"Serre les rangs, protège l’arrière et tire : sans armure, ils fondent."},
daemons:{name:"Démons du Chaos",tags:["large", "infantry", "fast"],mix:{large:61,armor:22,missile:14,artillery:2,fly:15,fast:36},why:"Un mélange des quatre dieux : beaucoup de grandes cibles, peu d’armure et peu de tir.",tip:"Garde une armée équilibrée. Regarde quel dieu domine en face avant de spécialiser."},
norsca:{name:"Norsca",tags:["large", "hold", "infantry", "armor"],mix:{large:57,armor:31,missile:13,artillery:0,fly:7,fast:26},why:"Maraudeurs, trolls et mammouths. Presque aucun tir et pas d’artillerie.",tip:"Des lances en deuxième ligne pour les mammouths, et des tirs perforants dès qu’ils approchent."},
tomb:{name:"Rois des Tombes",tags:["large", "infantry", "armor"],mix:{large:62,armor:47,missile:24,artillery:9,fly:12,fast:26},why:"Des squelettes faibles devant, des statues et des sphinx blindés derrière.",tip:"Écrase les squelettes avec des dégâts de zone et garde la perforation pour les statues."},
legions:{name:"Légions mortes-vivantes",tags:["infantry", "large", "armor"],mix:{large:55,armor:40,missile:22,artillery:8,fly:13,fast:24},why:"Le meilleur des vampires, des Rois des Tombes et des pirates dans une seule armée.",tip:"Fixe la masse, puis vise les constructions et les personnages qui la soignent."},
coast:{name:"Côte Vampire",tags:["infantry", "shield", "artillery", "large"],mix:{large:34,armor:21,missile:38,artillery:10,fly:17,fast:21},why:"Des zombies à pistolets, des canons et quelques très gros monstres.",tip:"Approche avec des boucliers, puis contourne : au contact, leurs tireurs ne valent rien."},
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
