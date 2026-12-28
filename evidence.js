/* Source reliability index (v2.3). It rates how verifiable the guide is for a lord, not the lord himself nor a win rate. */
const GUILD='https://warhammerguild.com/reviews/total-war-warhammer-3-legendary-lords-tier-list/';
const SEGA='https://support.sega.com/hc/en-gb/articles/21453293116561-Immortal-Empires-DLC-Ownership-Guide';
const PATCH='https://community.creative-assembly.com/total-war/total-war-warhammer/forums/7-patch-notes-amp-announcements/threads/16723';
const PLANNER='https://totalwarhammerplanner.com/';
const SCORE_DATE='26/12/2026';
// Each entry refers to a named passage, not to the publisher's homepage.
// Several articles by Creative Assembly remain a single publisher for scoring.
const PATCH_905_PATH='forums/7-patch-notes-amp-announcements/threads/16440';
const PATCH_906_PATH='forums/7-patch-notes-amp-announcements/threads/16723';
const SPAWN_FIX='forums/7-patch-notes-amp-announcements/threads/11329-total-war-warhammer-iii-hotfix-6-3-1';
const LIZARD_SPAWN=['blogs/77','6.3 · recrutements bénis','Les unités bénies demandent une ressource, Spawning Sequence. Une place dans la réserve ne suffit pas à payer le recrutement.',0,'race'];
const SHORT_VICTORY={
 bhashiva:'Daughter of Prophecy apporte de l’expérience aux unités chaque tour dans toute la faction. Garde tes recrues en sécurité pendant leur formation.',
 nagash:'The Undying King augmente le nombre de sceaux que tu peux renforcer dans la pyramide. Revois les options disponibles avant ton prochain investissement.',
 tyrion:'Highborn Baladeer apporte de l’autorité et du moral. Compare les provinces instables avant d’affecter ce suivant.',
 alarielle:'Handmaiden réduit l’entretien. Vérifie ton solde après attribution avant d’engager un régiment de plus.',
 alith:'Tu obtiens plusieurs Shadow Banners qui améliorent la portée et les dégâts perforants des tirs. Privilégie les tireurs qui visent les cibles blindées.',
 eltharion:'Legacy of Moranian relève les plafonds des Arpenteurs de brume, réduit leur entretien et les protège davantage. Réexamine les variantes dont tu avais atteint la limite.',
 aislinn:'Les équipages des vaisseaux-dragons progressent plus vite et les constructions consomment moins de provisions. Compare les améliorations désormais accessibles sur chaque navire.',
 belegar:'Rightful Home renforce les effets de croissance et d’entretien. Recalcule ton budget de garnison avant de lever une armée.',
 alberic:'Experienced Buccaneer augmente les revenus portuaires. Compare le rendement des ports avant ton prochain investissement côtier.',
 queek:'City of Pillars réduit davantage l’entretien. Vérifie le coût de ton front actuel avant de le renforcer.',
 ikit:'La récompense apporte un peu plus de carburant de malepierre. Vérifie les améliorations accessibles à l’atelier avant de le dépenser.',
 franz:'Biographer améliore les gains de prestige et d’expérience des unités. Profite des combats favorables pour former les recrues.',
 gelt:'Scholar’s Aegis renforce la résistance ultime de son porteur. Équipe en priorité un personnage souvent exposé.',
 todbringer:'Brother of the Axe renforce le gain d’expérience. Vérifie le bénéficiaire dans la fiche du suivant avant de l’attribuer.',
 skulltaker:'Vaincre des seigneurs rapporte plus d’essence de champion et le délai de voyage diminue. Compare deux cibles en tenant compte du trajet de retour.',
 kugath:'Plaguefly Amulet apporte davantage de résistance physique. Face à des attaques magiques, ne compte pas sur cette protection.',
 tamurkhan:'Kurgan Storyteller accélère le gain d’expérience des personnages de toute la faction. Fais participer tes nouveaux héros aux combats maîtrisés.',
 throgg:'Almost Intelligent raccourcit légèrement le délai de l’appel de la horde monstrueuse à partir du palier III. Vérifie son retour avant une offensive.',
 kostaltyn:'Orthodoxy Support réduit le coût et la durée de tous les chantiers de la faction. Revois les projets coûteux laissés en attente.',
 malekith:'Ruthless Ambition réduit aussi le coût des bâtiments principaux des colonies et capitales provinciales. Compare les montées de niveau en attente.',
 hellebron:'Cauldron of Blood raccourcit le délai du rite Sacrifice to Khaine. Vérifie sa disponibilité avant la prochaine bataille décisive.',
 malus:'La récompense du maître de la guerre rend le Rite of the Warmaster moins cher et plus fréquent. Vérifie son coût actualisé avant de réserver ton budget.',
 greasus:'Bean Counter réduit le coût des exigences du tyran et raccourcit les délais des paliers III et IV. Compare les délais avant de choisir une exigence.',
 skrag:'Gore-Gnoblar Gang réduit légèrement le coût des offrandes à La Gueule dans toute la faction. Vérifie ce que ton stock permet désormais.',
 golgfag:'Bountiful Contracts améliore le butin après bataille et les gains d’expérience des unités contre les cibles de contrat. À risque égal, privilégie ces cibles.',
 khalida:'Lybaras the Magnificent augmente davantage la croissance. Vérifie les prochains paliers de colonie avant de conserver un bâtiment de croissance.',
 arkhan:'Vizier of Khemri relève les plafonds de toutes les unités vampiriques accessibles. Vérifie les places disponibles avant de modifier ton recrutement.',
 archaon:'La capacité des Épées du Chaos augmente de trois au lieu de deux. Vérifie les possibilités de recrutement avant de libérer des places.',
 belakor:'Path Through Shadows augmente la mobilité de toutes tes armées et réduit encore le délai du bienfait du Jureur. Recalcule la portée de tes renforts avant de partir.',
 nkari:'Le suivant Great Tempter augmente le budget et la capacité de séduction. Vérifie ces limites avant de chercher à neutraliser une unité coûteuse.',
 masque:'Great Tempter augmente la capacité et le budget de séduction. Cherche en priorité les troupes qui gêneraient le passage de tes Démonettes.',
 dechala:'Great Tempter améliore notamment le budget de corruption des unités. Compare le coût à la menace que tu écartes de tes flancs.',
 drycha:'The Council of Beasts augmente la capacité des esprits sauvages. Réévalue tes réserves avant de remplacer des Dryades.',
 glottkin:'Grotesque Gardener raccourcit les cycles des Jardins de Corruption. Consulte la prochaine étape avant de remplacer des troupes perdues.',
 neferata:'Mistress of Silence augmente le gain de Manipulation par tour et son plafond. Réévalue alors les actions coûteuses du réseau.',
 gorbad:'Da Planner accélère la recherche. Compare les nouvelles dates de fin avant de choisir la prochaine technologie.',
 ostankya:'The Motherland’s Embrace réduit le temps et le coût de construction des chaînes Animal Den et Haunted Forest. Profite du bonus pour les développer dans tes provinces sûres.',
 mazda:'La capacité de Gardes du Temple bénis augmente et les bâtiments géomantiques coûtent moins cher. Vérifie la réserve avant de retirer tes vétérans.',
 kroq:'Le plafond des Lanciers saurus bénis avec boucliers augmente. Vérifie leur disponibilité avant de modifier ta première ligne.',
 tehenhauin:'Tu peux accueillir davantage de cohortes et de tirailleurs skinks bénis. Les sacrifices à Sotek coûtent moins cher et son rite revient plus vite.',
 tiktaqto:'Les capacités de bataille liées aux Téradons gagnent des utilisations. Le délai du rite de Tzunki diminue. Contrôle les charges restantes avant de retirer tes volants.',
 gorrok:'Tu peux recruter davantage de Lanciers saurus bénis avec boucliers. Le rite de Résilience coûte moins cher et revient plus vite.',
 nakai:'Le rite de Maîtrise devient moins cher et plus fréquent. Compare aussi le tribut de tes vassaux et le nouveau coût du rite d’Allégeance.',
 oxyotl:'La capacité supplémentaire vise les Caméléons bénis et leurs variantes de traqueurs. Vérifie aussi les gemmes reçues avant de choisir un sanctuaire.',
 elspeth:'Gunnery Master augmente les schémas obtenus en bataille. Revois tes priorités de dépenses après les combats importants.',
 arbaal:'Mark of Khorne’s Regard donne une utilisation supplémentaire de Eye of Khorne et réduit son délai. Garde une activation pour les renforts.',
 epidemius:'Persistent Symptoms ajoute un tour aux pestes. Vérifie la date de fin avant de dépenser des infections pour renouveler la même maladie.',
 skarsnik:'New Home améliore la croissance dans toute la faction. Vérifie quelles villes atteindront leur prochain palier en premier.',
 grom:'Old Knives réduit davantage les coûts en ferraille. Compare plusieurs améliorations avant de tout dépenser sur une seule unité.',
 isabella:'Sanguine Steward relève le plafond de soins en bataille des héros vampires. Il faut encore une source de soins pour en profiter.',
 ghorst:'Corpse Carter améliore le gain de cadavres et réduit les pertes pendant leur acheminement vers la capitale. Compare la réserve locale aux besoins de la capitale.',
 vlad:'Drakenhof Loyalist étend l’autorité à toute la faction et améliore croissance et revenus. Revérifie les provinces instables avant d’y immobiliser une armée.',
 kemmler:'Wraithbringer accorde une résistance ultime aux spectres à pied et montés à la place de leur résistance physique. Réévalue leur rôle face aux attaques magiques.',
 mannfred:'Immortal Insight réduit davantage les dépenses liées aux repaires vampires. Compare leur coût aux besoins de recrutement.',
 noctilus:'Zombie Carpenter ne réduit plus le temps et le coût des bâtiments de navire. Il favorise désormais le mouvement de campagne et la survie des Colosses nécrofex.',
 aranessa:'Lucky Chanties augmente notamment les gains des cartes au trésor. Compare le détour nécessaire au butin que tu pourrais obtenir en continuant la campagne.',
 zhao:'Foreign Ventures augmente la capacité maximale et le prix de vente des cargaisons. Vérifie la nouvelle limite avant d’envoyer ta prochaine caravane.',
 thorek:'Forge Assistant renforce la réduction du coût de fabrication en or du serment. Revérifie les objets accessibles avant de dépenser ta réserve.',
 lokhir:'Anlec Slave-Builders ne réduit plus le temps de construction. Il favorise le rite de sacrifice à Anath Raema et les capacités militaires des Arches Noires.',
 rakarth:'Beast Baiters réduit l’entretien des monstres. Recalcule ton budget avant de remplacer tes unités économiques.',
 wulfhart:'La récompense inclut deux batteries Helstorm, deux Tanks à vapeur et deux unités de Chevaliers demigriffons. Consulte tes renforts avant de payer des doublons.',
 thorgrim:'Le cycle de l’Âge des rancunes commence avec davantage de progression. Recalcule le chemin restant avant de lancer une guerre pour atteindre un palier.'
};
const CA_CAMPAIGNS={
 aislinn:[['blogs/81-tides-of-torment-meet-aislinn','Tides of Torment · postes avancés et colonies','Les postes avancés dans les colonies cédées aux princes elfes produisent la ressource Dévouement. Elle finance notamment le déblocage de navires et de chaînes de bâtiments dans Asur Domination. Les colonies conservées servent à équiper la flotte.',6]],
 glottkin:[
  ['blogs/105-total-war-warhammer-iii-lords-of-the-end-times-meet-glottkin','9.0 · Jardins de Corruption','Le nombre de jardins est limité. Leur cycle donne accès à des démons de Nurgle en complément des bandes des Guerriers du Chaos.',6],
  [PATCH_906_PATH,'9.0.6 · victoire longue','Seules les provinces impériales clés indiquées dans les objectifs doivent être contrôlées ou vassalisées. Il n’est plus nécessaire de couvrir tout l’Empire.',3]],
 neferata:[
  ['blogs/103-total-war-warhammer-iii-lords-of-the-end-times-free-lc-neferata','9.0 · réseau de pouvoir','Chez les factions que tu manipules, détruire une armée ou assassiner un héros réduit la dissimulation de tes cercles. Les opérations importantes demandent aussi de la capacité de Manipulation.',6],
  [PATCH_906_PATH,'9.0.6 · lignées','Le Duc Rouge compte désormais comme Dragon de Sang pour l’objectif Mistress of the Bloodlines.',3]],
 gorbad:[['blogs/36-omens-of-destruction-gorbad','6.0 · L’Plan','Les tactiques dépendent des unités réunies. Le rang du seigneur détermine combien peuvent être actives simultanément. Les objectifs propres aux tactiques et les victoires de Gorbad en ouvrent de nouvelles.',6]],
 ostankya:[
  ['blogs/49','6.1 · départ et hutte','Tu peux rester en Naggaroth ou rejoindre Plesk au début. Le départ à Plesk est présenté comme plus difficile. La hutte peut être bâtie à Bleak Fortress ou Volksgrad, à un seul emplacement à la fois.',6],
  [PATCH_906_PATH,'9.0.6 · ingrédient','Vaincre une faction des Comtes Vampires ou conclure une alliance avec elle débloque également Nehekharan Spine. La correction concerne notamment les Royaumes du Chaos.',3]],
 changeling:[[PATCH_906_PATH,'9.0.6 · cultes','Le correctif rétablit la construction des bâtiments de culte dans les colonies de type autel du Chaos et forteresse sombre.',3]],
 grom:[['blogs/101-total-war-warhammer-iii-patch-8-1-release-notes','8.1 · Chaudron','Pour obtenir le jaune d’œuf d’araignée, le recrutement d’une Arachnarok de la variante Lanceur est reconnu depuis ce correctif.',3]],
 nakai:[[SPAWN_FIX,'6.3.1 · rites','Les rites de Nakai alimentent Spawning Sequence. Le gain a été relevé par rapport à la version 6.3.',3],['blogs/101-total-war-warhammer-iii-patch-8-1-release-notes','8.1 · temples','L’affichage du gain de Spawning Sequence du rituel Blessed Cold One Spears a été corrigé. Utilise la valeur indiquée dans la partie.',3]],
 tehenhauin:[[SPAWN_FIX,'6.3.1 · rites de Sotek','Les rites participent à la réserve de Spawning Sequence. Le correctif renforce ce gain par rapport à la version 6.3.',3]],
 oxyotl:[[SPAWN_FIX,'6.3.1 · missions et sanctuaires','Le gain de Spawning Sequence dépend de la difficulté des missions. Unearthed Sanctum et Grand Sanctum alimentent aussi cette ressource.',3]],

 dechala:[
  ['blogs/82','7.0 · Dechala','Un camp tire ses revenus d’une population limitée. Les forteresses servent au recrutement et les palais permettent notamment de recruter des Gardiens des Secrets.',6],
  ['blogs/93','7.1 · correctif de Dechala','Mistress of Disciples concerne les captifs obtenus en bataille. Évite de la choisir pour améliorer les armées de disciples.',3]],
 masque:[
  ['blogs/84','7.0 · Danse éternelle','Les mouvements modifient les bonus de chaque armée. Les danses terminées peuvent être conservées dans le répertoire.',6],
  ['blogs/93','7.1 · changement de danse','Revenir à une danse achevée réinitialise les choix. Une séquence enregistrée peut être chargée depuis le répertoire.',3]],
 wulfrik:[['blogs/84','7.0 · Croc des Mers','Depuis la mer, Wulfrik peut viser un port découvert. Le délai avant le prochain voyage dépend des troupes emmenées.',6]],
 throgg:[['blogs/84','7.0 · Troll Empire','Les Trolls contribuent à la ressource Frères Trolls. Les bâtiments financés avec elle proposent des variantes qui dépendent de la région.',6]],
 sayl:[['blogs/83','7.0 · rituel de Sayl','Les autels alimentent le rituel sombre. Pour débloquer les manipulations suivantes, il faut aussi vaincre les forces de l’Ordre correspondantes.',6]]
};
// Traits attachés au personnage reçu, jamais au seigneur de départ.
const REWARD_CHARACTERS={
 khazrak:'Le Seigneur des Bêtes rend les Ungors, Gors et Bestigors indémoralisables à partir du rang 7. Regroupe tes vétérans sous ses ordres.',
 taurox:'Le Minotaure de guerre donne la vigueur parfaite aux Minotaures. Confie-lui les charges répétées.',
 malagor:'Le Grand Chaman ajoute des attaques magiques à son armée. Réserve-la aux ennemis qui résistent aux dégâts physiques.',
 ungrim:'Le seigneur réduit l’entretien de son armée et agit sur les coûts des bâtiments de soutien militaire dans toute la faction. Revois tes chantiers avant de dépenser.',
 louen:'Le seigneur renforce la charge des chevaliers et leur protection. Regroupe les chevaliers que tu sais dégager après le choc.',
 fay:'La Prophétesse renforce la magie et apporte une barrière à son armée. Fais souffler les unités touchées avant de les renvoyer en mêlée.',
 orion:'Le seigneur sylvain améliore la portée et la puissance des tirs. Confie-lui tes archers et garde un couloir de repli.',
 durthu:'L’Homme-Arbre vénérable réduit le commandement ennemi. Concentre la pression là où la ligne adverse commence à céder.',
 sisters:'La magicienne agit sur les réserves et la récupération des vents de magie. Vérifie la réserve avant de recruter un autre lanceur de sorts.',
 volkmar:'L’Archidiacre augmente le butin de bataille. Fais-le participer aux offensives plutôt que de le laisser en garnison.',
 'daemon-prince':'Le seigneur exalté est immunisé au contournement et améliore la défense de son armée. Ses unités ont toujours besoin de protéger leurs flancs.',
 boris:'Le Boyard renforce la défense de charge de l’infanterie et les attaques de flanc de la cavalerie. Fixe l’ennemi de face avant de charger sur le côté.',
 azhag:'Le chef de guerre orque apporte la frénésie à son infanterie. Soutiens son commandement pour conserver cet avantage.',
 wurrzag:'Le Grand Chaman gobelin agit sur les réserves magiques et la résistance physique de son armée. Méfie-toi des attaques magiques.',
 harkon:'L’amiral ne perd pas de loyauté et réduit l’entretien de son armée. Compare son coût pour tenir un front éloigné.',
 cylostra:'L’amiral réduit le commandement adverse dans sa région. Fais-le accompagner une attaque contre des troupes déjà fragiles.',
 sigvald:'Le Gardien des Secrets exalté modifie le budget de séduction et la capacité des unités offertes. Vérifie ces limites avant de recruter.',
 azazel:'Le Gardien des Secrets exalté agit sur le coût et la capacité de séduction. Compare le coût des troupes que tu veux soustraire à l’ennemi.',
 festus:'Le Grand Immonde exalté renforce les Porte-pestes ordinaires et exaltés de son armée. Réunis-les sous son commandement.',
 valkia:'Le Buveur de Sang exalté dispose de vigueur parfaite et d’attaques enflammées. Contrôle les résistances de sa cible avant le duel.',
 vilitch:'Le Duc du Changement exalté améliore la barrière de son armée. Fais tourner tes unités avant que les dégâts ne touchent leurs points de vie.',
 miao:'Le seigneur Shugengan apporte la frénésie à son armée et limite la fatigue. Confie-lui des troupes qui prolongent le combat.',
 yuan:'Le général céleste réduit l’entretien de son armée et lui donne l’immunité à la psychologie. Utilise-le contre les ennemis qui provoquent la terreur.'
};
const DWARF_FORGE_DLC='https://store.steampowered.com/app/2059190/Total_War_WARHAMMER_III__Forge_of_the_Chaos_Dwarfs/';
const EXTRA_CA={
 skarbrand:['blogs/37','Omens of Destruction · recrutement','Le contenu de Khorne donne notamment accès aux Faucheurs de crânes et au Sanguinorateur. Vérifie le DLC avant de planifier leur recrutement.'],
 katarin:[PATCH_905_PATH,'9.0.5 · récompense','Une fois Ice Court Apprenticeships obtenu, les sorts de Glace coûtent moins de vents et reviennent plus vite. Réévalue ta rotation de sorts.'],
 kairos:['blogs/49','6.1 · fragments de sorcellerie','Deux emplacements de sorts communs au départ, puis un emplacement tous les cinq niveaux jusqu’au dernier emplacement rare au niveau 20. Adapte les sorts à la prochaine bataille.'],
 kholek:['blogs/23','5.1 · héros','Karanak fait partie des héros accessibles en campagne à Kholek. Vérifie ses conditions de recrutement avant de lui réserver une place.'],
 malakai:['blogs/15','Thrones of Decay · recrutement','Le Spirit of Grungni soutient le recrutement et peut intervenir en bataille. Les préparatifs des aventures améliorent des machines de guerre ciblées.'],
 repanse:['blogs/53','6.0 · désert','Si une armée est déjà immunisée à l’attrition du désert, entrer en ville ne lui donne pas les réserves d’eau. Vérifie la durée de ton immunité avant de quitter la région.'],
 morghur:[PATCH_905_PATH,'9.0.5 · objectif','Pour l’objectif de l’Arbre des Âges, capture et occupe la colonie. La raser ne répond plus à cette condition.'],
 teclis:['blogs/88','Tides of Torment · magie','Le trait initial inclut Mastery of the Elemental Winds. La refonte privilégie la magie et ne donne pas de spécialisation supplémentaire aux Maîtres des Épées.'],
 morathi:[PATCH_905_PATH,'9.0.5 · victoire longue','Fais progresser quatre héroïnes Sorcières au rang 20. Les seigneurs Sorcières suprêmes ne remplissent plus cet objectif.'],
 skrolk:['blogs/110','9.0 · unités','Les effets de faction renforcent les Sacs à Pus et le Cauldron of a Thousand Poxes. Contrôle leur disponibilité avant de modifier ton armée.'],
 snikch:[PATCH_905_PATH,'9.0.5 · réputation','Pour le critère de réputation des clans, vise une relation Honoré en victoire courte et Exalté en victoire longue.'],
 throt:['blogs/110','9.0 · laboratoire','Les Colosses de Choc bénéficient des effets de Throt et acceptent des mutations de monstres au laboratoire. Compare les améliorations avant de recycler une unité expérimentée.'],
 tretch:[PATCH_906_PATH,'9.0.6 · Vermines de Choc','L’effet de seigneur de Tretch s’applique aussi aux régiments de renom de Vermines de Choc. Compare-les aux troupes ordinaires avant de dépenser.'],
 thanquol:['blogs/106','Lords of the End Times · plans','Garde de la malepierre en réserve. Les autres clans peuvent fournir des stratagèmes pour contrer les complications d’un plan en cours.'],
 settra:['blogs/78','6.3 · confédération','Une victoire militaire peut permettre de confédérer Khatep ou Khalida. Pour cette dernière, le Culte mortuaire offre aussi une voie sans bataille.'],
 khatep:['blogs/78','6.3 · confédération','Khalida peut être confédérée après une défaite militaire ou via le Culte mortuaire. Compare le coût du culte à celui d’une guerre.'],
 imrik:['https://store.steampowered.com/app/1209121/Total_War_WARHAMMER_II__Imrik/','WH II · repère historique','Les rencontres permettent de rallier des dragons uniques après un combat. Confirme les conditions dans Empires Immortels avant de préparer une expédition.',0],
 grombrindal:['https://store.steampowered.com/app/506190/Total_War_WARHAMMER__Grombrindal_The_White_Dwarf/','WH I · repère historique','Le dilemme du Dieu vivant permet de choisir entre Grimnir, Valaya et Grungni. Compare les effets affichés dans ta version de WH III.',0],
 astragoth:[DWARF_FORGE_DLC,'Forge of the Chaos Dwarfs · profil','Lanceur de sorts en armure, Astragoth dispose de sorts de plusieurs domaines. Garde-le mobile pour soutenir la portion de ligne menacée.',0],
 drazhoath:[DWARF_FORGE_DLC,'Forge of the Chaos Dwarfs · monture','Drazhoath peut monter Soufflecendre, son Bale Taurus. Avant de survoler le front, repère les tireurs qui menacent la monture.',0],
 zhatan:[DWARF_FORGE_DLC,'Forge of the Chaos Dwarfs · économie commune','Les postes avancés miniers utilisent de la main-d’œuvre pour produire les matières premières des constructions avancées. Les convois permettent d’échanger des armes contre des ressources.',0,'race'],
 grimgor:['blogs/53','6.0 · Waaagh! commune','Une cible plus puissante offre de meilleures récompenses. Compare le risque à la valeur des unités ou du butin. Le recrutement de Waaagh! est séparé des régiments de renom.',0,'race']
};
function campaignReferences(l){
 const rows=[...(CA_CAMPAIGNS[l.id]||[])];
 const reward=REWARD_CHARACTERS[l.id], extra=EXTRA_CA[l.id];
 if(reward)rows.push([PATCH_905_PATH,'9.0.5 · personnage de récompense','Après la victoire qui débloque ce personnage de rang 20, son trait lui appartient. '+reward,3,'campaign','reward']);
 if(extra)rows.push([extra[0],extra[1],extra[2],extra[3]??3,extra[4]||'campaign']);
 if(l.race==='lizards')rows.push(LIZARD_SPAWN);
 if(SHORT_VICTORY[l.id])rows.push([PATCH_905_PATH,'9.0.5 · victoire courte',SHORT_VICTORY[l.id],3,'campaign','victory']);
 return rows.map(([path,title,why,points,scope='campaign',context='campaign'])=>({
  url:path.startsWith('https://store.steampowered.com/app/')?path:'https://community.creative-assembly.com/total-war/total-war-warhammer/'+path,
  title:'Creative Assembly · '+title,scope,context,kind:scope==='race'?'Race · mécanique commune':'Campagne · règle officielle ciblée',points,
  why:why+(path===PATCH_906_PATH?'':' Vérifie les valeurs dans ta version.')
 }));
}
function officialNotes(l){
 const refs=campaignReferences(l).filter(r=>r.context==='campaign');
 if(!refs.length)return '';
 return '<details class="fold"><summary>Règles de campagne · Creative Assembly</summary>'+refs.map(ref=>'<p>'+esc(ref.why)+' <a class="highlight" href="'+safeHref(ref.url)+'" target="_blank" rel="noopener noreferrer">'+esc(ref.title.replace('Creative Assembly · ',''))+'</a></p>').join('')+'</details>';
}
/* Reliability of what the guide says about a lord. Facts first (game files, official texts), then advice (players, written guides).
   10 points stay out of reach until the advice has been tested in a real campaign. */
const UNKNOWN_ACCESS=/^(Accès particulier|Mode de recrutement)/,METHOD_ONLY=/^(Bandes de guerre|Vérifie|Consulte|Examine|Inspecte)/;
function recruitmentTrust(l){
 let total=0,known=0;
 for(const plan of l.builds)for(const [id,n] of Object.entries(plan)){
  const u=getUnit(l,id);if(!u||['hero','caster'].includes(u.role))continue;
  const hint=recruitmentHint(l,id);total+=n;known+=UNKNOWN_ACCESS.test(hint)?0:METHOD_ONLY.test(hint)?n/2:n;
 }
 return total?known/total:0;
}
function trustParts(l){
 const share=recruitmentTrust(l),refs=campaignReferences(l);
 const official=Math.min(12,refs.reduce((n,r)=>n+(r.points>=6?7:r.scope==='race'?1:!r.points?0:r.context==='reward'?1:r.context==='victory'?2:3),0)+(['bhashiva','nagash'].includes(l.id)?7:0)+(l.source!==l.campaignUrl&&l.source?.includes('community.creative-assembly.com')?4:0));
 const videos=relevantVideos(l).filter(v=>v.notes?.length),own=videos.filter(v=>v.scope!=='race');
 const worth=v=>(v.notes.length>=6?8:v.notes.length>=2?6:4)-(/incertaine|non indiqué|non confirmées|bêta|antérieure/.test(v.status)?1:0);
 const players=own.length?Math.min(10,Math.max(...own.map(worth))+2*(own.length-1)):videos.length?3:0;
 const extra=!!l.source&&l.source!==l.campaignUrl;
 return [
  ['Unités et recrutement',Math.round(12+8*share),20,'Fichiers du jeu 9.0.6. Bâtiment de recrutement connu pour '+Math.round(share*100)+' % des armées conseillées.'],
  ['Faction, bonus, sorts, technologies',25-(LORD_TECHS[l.id]?0:3)-(l.id==='kairos'?3:0),25,!LORD_TECHS[l.id]?'Fichiers du jeu 9.0.6, sans arbre de technologies pour lui.':l.id==='kairos'?'Fichiers du jeu 9.0.6. Ses fragments de sorcellerie ne sont pas listés un par un.':'Fichiers et aide du jeu 9.0.6.'],
  ['Compétences et bâtiments',11,15,'Base de données TW Database 9.0.4, un peu en retard sur le jeu (9.0.6).'],
  ['Règles officielles',official,12,official>=9?'Mécaniques expliquées par Creative Assembly.':official>=3?'Quelques points confirmés par Creative Assembly.':'Très peu de textes officiels sur ce seigneur.'],
  ['Conseils de joueurs',players,10,own.length?'Vidéo sur ce seigneur, passages relus.':videos.length?'Vidéo sur sa race seulement.':'Aucune vidéo relue pour lui.'],
  ['Guides écrits',6+(extra?2:0),8,extra?'Fiche du seigneur, comparatif et une source de plus.':'Une fiche du seigneur et un comparatif.'],
  ['Test en partie',0,10,'Aucun conseil du guide n’a encore été joué. Ces points restent à zéro.']
 ];
}
const trustCache=new Map();
function trustScore(l){
 if(!trustCache.has(l.id)){const parts=trustParts(l),sum2=i=>parts.reduce((n,x)=>n+x[i],0);trustCache.set(l.id,{parts,score:Math.round(sum2(1)/sum2(2)*100)})}
 return trustCache.get(l.id);
}
const TRUST_LEVELS=[['high',70,'solides'],['medium',60,'correctes'],['low',0,'limitées']];
const trustLevel=score=>TRUST_LEVELS.find(x=>score>=x[1]);
function evidence(l){
 const rows=[
  {url:'https://github.com/Shazbot/WH3-Dump',title:'Fichiers du jeu 9.0.6 — '+DB[l.race].name,kind:'Race · fichiers du jeu',scope:'race',points:0,why:'Unités, chiffres, sorts, bonus, technologies et mécaniques de faction, extraits par le projet Shazbot/WH3-Dump.'},
  {url:l.campaignUrl,title:'Guide Annex — '+l.name,kind:'Campagne · fiche individuelle',scope:'campaign',points:25,why:'Identité, mécaniques et contexte de campagne. Ne valide pas le build complet.'},
  {url:GUILD,title:'Warhammer Guild — classement 9.0.6',kind:'Campagne · avis communautaire',scope:'campaign',points:10,why:'Comparaison des seigneurs et races ; jugement éditorial, pas de taux de victoire.'},
  {url:'https://wh3.ninja/races/'+DB[l.race].slug,title:'WH3 Ninja — roster '+DB[l.race].name,kind:'Race · données de jeu 9.0.6',scope:'race',points:20,why:'Vérification des unités, ordre de recrutement indicatif et DLC ; le roster n’est pas une tier list.'}
 ];
 if(l.sega)rows.push({url:SEGA,title:'SEGA — accès aux DLC',kind:'Campagne · officiel, disponibilité',scope:'campaign',points:5,why:'Confirme la présence du seigneur dans le guide de propriété du contenu. Ne valide pas une stratégie.'});
 if(l.source&&l.source!==l.campaignUrl)rows.push({url:l.source,title:'Référence complémentaire — '+l.name,kind:'Campagne · guide/données',scope:'campaign',points:12,why:'Source complémentaire ciblée. Le poids dépend de sa distinction avec le guide principal.'});
 if(SKILLREFS[l.id])rows.push({url:SKILLREFS[l.id].url,title:'Arbre de compétences — '+l.name,kind:'Campagne · données de compétences',scope:'campaign',points:10,why:'Vérifie certains intitulés et effets de compétences ; pas tout l’ordre des points.'});
 for(const v of relevantVideos(l))if(v.notes?.length)rows.push({url:v.url,title:v.title,kind:(v.scope==='race'?'Race':'Campagne')+' · vidéo, extraits transcrits',scope:v.scope||'campaign',points:v.points||2,why:'Conseils contextualisés et horodatés. Contexte et version selon la fiche vidéo. Ne valide pas l’ensemble du guide.'});
 if(l.id==='bhashiva')rows.push({url:BHASHIVA_OFFICIAL,title:'Creative Assembly — présentation de Bhashiva (8.0)',kind:'Campagne · officiel, mécaniques',scope:'campaign',points:12,why:'Confirme les reliques du Tiger Court, les faveurs et limites de recrutement de Shang-Yang et les chaînes de constructions propres à la campagne.'});
 if(l.id==='nagash')rows.push({url:NAGASH_OFFICIAL,title:'Creative Assembly — présentation de Nagash',kind:'Campagne · officiel, mécaniques',scope:'campaign',points:12,why:'Confirme le fonctionnement distinct des nécropoles, des colonies secondaires et de l’énergie nécromancienne.'});
 const skill=PROGRESSION[l.id]?.url||(RANK_FACTS[l.id]?'https://twdatabase.com/skill-planner/'+RANK_FACTS[l.id].slug:null);
 if(skill)rows.push({url:skill,title:'TW Database · compétences 9.0.4',scope:'campaign',kind:'Données du jeu · rangs',points:0,why:'Repères de rang. Pas de validation du parcours complet ni de bonus de score.'});
 const recruit=RECRUIT_FACTS[l.race];
 if(recruit)rows.push({url:'https://twdatabase.com/buildings/'+recruit.slug,title:'TW Database · bâtiments 9.0.4',scope:'race',kind:'Données du jeu · recrutement',points:0,why:'Liens de race, variantes de faction à vérifier. Aucun bonus de score.'});
 rows.push(...campaignReferences(l));
 const unique=rows.filter((r,i)=>rows.findIndex(x=>x.url===r.url)===i);
 // An additional source on the same publisher is not independent evidence.
 const domains=new Set();
 for(const r of unique){const host=new URL(r.url).hostname.replace(/^www\./,'');r.points=domains.has(host)?Math.min(r.points,4):r.points;domains.add(host)}
 const {score,parts}=trustScore(l);
 return {score,parts,rows:unique,campaign:unique.filter(r=>r.scope==='campaign').length,race:unique.filter(r=>r.scope==='race').length,domains:domains.size,level:trustLevel(score)[0],label:trustLevel(score)[2]};
}
function evidenceBadge(l){const e=evidence(l);return '<span class="reliability '+e.level+'" title="Fiabilité des sources : '+e.label+'"><span class="score-dot"></span><strong>Sources '+e.score+'/100</strong></span>'}
const sourceTrust=r=>{
 const host=new URL(r.url).hostname;
 return host==='github.com'?[0,'Fichiers du jeu']:/creative-assembly|sega\.com|steampowered/.test(host)?[1,'Officiel']:/twdatabase|wh3\.ninja/.test(host)?[2,'Base de données']:/youtube/.test(host)?[3,'Joueur, passages relus']:[4,'Guide écrit'];
};
function trustPanel(l){
 const e=evidence(l);
 return '<div class="g-trust"><p><strong>Sources '+e.label+' : '+e.score+'/100.</strong> La note dit à quel point les informations de ce guide sont vérifiables. Elle ne juge pas la force du seigneur.</p><ul>'+e.parts.map(([label,got,max,why])=>'<li><span>'+esc(label)+'<b>'+got+'/'+max+'</b></span><progress max="'+max+'" value="'+got+'" aria-label="'+esc(label)+'"></progress><small>'+esc(why)+'</small></li>').join('')+'</ul></div>';
}
// Source notes are paraphrased from inspected timed excerpts of auto-generated captions.
const NAGASH_OFFICIAL='https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/104-total-war-warhammer-iii-lords-of-the-end-times-meet-nagash%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1%E3%84%B1';
const BHASHIVA_OFFICIAL='https://community.creative-assembly.com/total-war/total-war-warhammer/blogs/97';
const VIDEO_RESEARCH_DATE='26/12/2026';
// One guide with seven distinct campaign segments, counted once in global coverage.
const HIGH_ELF_GUIDE={
 url:'https://www.youtube.com/watch?v=mIvue1Cp6is',
 title:'Colonel Damneders — Hauts Elfes, campagnes en Empires immortels (13/02/2026)',
 status:'Transcription horodatée consultée le 26/12/2026. Empires immortels après la refonte Tides of Torment (7.0) ; sous-version, difficulté et absence de mods non confirmées. Conseils qualitatifs ; vérifier les valeurs en jeu.',
 scope:'campaign',points:2
};
const HIGH_ELF_NOTES={
 tyrion:[[352,'strategy','Les actions les plus fortes dépendent des relations avec les autres seigneurs légendaires hauts elfes. Considère les alliances et confédérations comme une façon d’ouvrir des options de campagne, au-delà de leur intérêt diplomatique immédiat.']],
 teclis:[[504,'strategy','Au moment du choix de départ, le créateur recommande de concentrer les moyens sur un seul théâtre. Maintenir à la fois une présence dans les Terres du Sud et en Ulthuan peut peser sur le budget de début de campagne.']],
 alarielle:[[588,'strategy','Le créateur recommande de sécuriser tôt les frontières d’Ulthuan : l’occupation de l’île par des forces étrangères peut peser sur l’économie d’Avelorn.']],
 alith:[[727,'strategy','La posture de traque peut transformer une attaque directe en embuscade et te donner un meilleur placement de départ. Le succès reste incertain : prépare aussi un plan pour une bataille classique.']],
 eltharion:[[815,'province','À Athel Tamarha, privilégie un bonus exploitable de suite, comme l’influence, si tu ne peux pas encore recruter les unités dont tu augmenterais la capacité. Tu peux conserver les ressources pour un besoin mieux défini.']],
 imrik:[[1061,'army','Les premières batailles d’apprivoisement peuvent être difficiles. Le créateur conseille de tirer parti des premiers dragons obtenus pour renforcer l’armée avant d’enchaîner les autres défis.']],
 aislinn:[[1231,'province','En début de partie, le créateur privilégie l’amélioration d’un premier vaisseau-dragon avant d’en développer un second, afin de ne pas disperser des ressources encore limitées.']]
};
function highElfVideo(id){
 return {...HIGH_ELF_GUIDE,notes:HIGH_ELF_NOTES[id]};
}
// Métadonnées de sélection uniquement. Aucun point sans passage transcrit.
function pendingGuide(id,title){
 return {url:'https://www.youtube.com/watch?v='+id,title,status:'Piste à vérifier · transcription horodatée indisponible. Version annoncée par le créateur le cas échéant, mods non vérifiés. Hors score.'};
}
const VIDEO_CANDIDATES={
 neferata:[pendingGuide('zoxDBZqBDXI','Tytan Prime Gaming — premier tour, septembre 2026'),pendingGuide('9JwyvfQzM5I','SHARKBITE — cinq premiers tours, septembre 2026')],
 kroq:[pendingGuide('E9lU9r8Yy6Q','SusaVile TW — dix premiers tours, 8.0')],
 malus:[pendingGuide('tdYtx120NCc','SusaVile TW — dix premiers tours, 8.0')],
 wulfhart:[pendingGuide('M1AQowjtNIE','Tytan Prime Gaming — premier tour, 8.1.1')],
 skulltaker:[pendingGuide('5UcER6L5OXQ','Tytan Prime Gaming — premier tour, août 2026')],
 belegar:[pendingGuide('IpRy8PtmOX4','Tytan Prime Gaming — premier tour, Tides of Torment')],
 dechala:[pendingGuide('JSYJ4pAgpe8','The Sour Pirate — vingt premiers tours, décembre 2025')],
 ...Object.fromEntries(Object.keys(HIGH_ELF_NOTES).map(id=>[id,[highElfVideo(id)]])),
 gelt:[{url:'https://www.youtube.com/watch?v=VMvh-I10edk',title:'SusaVile TW — les 10 premiers tours (8.0, juin 2026)',status:'Extraits de transcription automatique analysés ; patch 8.0.',points:2,notes:[[30,'army','L’auteur préfère une armée équilibrée ; une armée de personnages est une spécialisation ultérieure.'],[41,'province','Il attire l’attention sur le monument de niveau III lié à la maîtrise des sorts dans la première colonie conquise. Vérifie sa présence si tu restes en Cathay.'],[61,'army','Des ogres disponibles localement peuvent aider à poursuivre les unités ennemies ; ce recrutement dépend de la région.']]}],
 ikit:[{url:'https://www.youtube.com/watch?v=waofTKNNq88',title:'SusaVile TW — les 10 premiers tours (8.1, juillet 2026)',status:'Transcription automatique récupérée (41 min), passages analysés le 23/12/2026 ; difficulté légendaire/très difficile. Version antérieure.',points:3,notes:[[107,'army','Des esclaves et des rats des clans forment un écran peu coûteux ; les Jezzails et Mitrailleuses Ratling ciblent de préférence les troupes sans boucliers.'],[169,'army','Le ralentissement des Mitrailleuses Ratling donne davantage de temps aux autres tireurs pour infliger des dégâts avant le contact.'],[305,'province','Au palier II, le créateur privilégie la chaîne des équipes d’armes pour accéder aux lance-feu et aux Broyeurs à malepierre ; vérifie les déblocages du patch et les DLC.'],[1629,'army','Les Broyeurs peuvent immobiliser les cibles pour faciliter les tirs ; active leurs capacités au bon moment et attention aux dégâts amis.'],[269,'skills','Privilégie la Foudre de malepierre tôt : le créateur s’en sert régulièrement dans les premières batailles.'],[1981,'skills','L’ingénierie est intéressante si tu utilises des Broyeurs à malepierre ; sinon, les sorts restent une alternative.'],[2349,'province','Préserve un stock de nourriture : une montée en niveau accélérée par abandon de colonie n’est pas indispensable et peut fragiliser le commandement.']]}],
 franz:[{url:'https://www.youtube.com/watch?v=aYmHmYW2XwM',title:'BIG RICH X — How to Total War: Emperor Karl Franz (sept. 2026)',status:'Transcription automatique récupérée (35 min), passages analysés le 23/12/2026 ; version exacte non indiquée. Monture recoupée avec TW Database 9.0.4.',points:2,notes:[[919,'skills','Griffe Mortelle rend Franz plus mobile pour soutenir différents secteurs et affaiblir le moral ennemi ; déblocage au rang 16 selon la base de jeu 9.0.4.'],[959,'skills','Renforce d’abord les troupes d’État abordables via les compétences rouges ; améliore ensuite les tireurs et l’artillerie que tu recrutes réellement.'],[1300,'army','Fais charger la cavalerie de choc sur les flancs ou l’arrière, puis retire-la pour recommencer ; évite les lanciers de face.'],[1356,'army','Sur un terrain plat, alterne des blocs d’infanterie et des couloirs pour les arquebusiers ; le relief peut aussi permettre de tirer au-dessus de la ligne.'],[1611,'army','Laisse l’artillerie et les arquebusiers entamer l’adversaire ; Franz peut soutenir un régiment qui fléchit par son aura ou affronter un personnage adapté.'],[1680,'army','Les Reiksguard sont utiles mais coûteux ; les mortiers offrent un tir indirect, à adapter au budget et aux ennemis.']]}],
 bhashiva:[{url:'https://www.youtube.com/watch?v=A4m-WwnhOj4',title:'SusaVile TW — les 10 premiers tours de Bhashiva (mai 2026)',status:'Transcription automatique récupérée (39 min), passages analysés le 23/12/2026. Titre patch 8.0, description patch 7 : version exacte incertaine ; mécaniques recoupées avec Creative Assembly.',points:2,notes:[[157,'army','Les guerriers tigres Ironclaw sont une infanterie de mêlée d’élite ; contre les Ogres, le créateur cherche à les engager activement plutôt que d’attendre toutes les charges.'],[625,'province','Conquérir des colonies importantes fournit des reliques pour développer le Tiger Court. Les constructions seules ne suffisent pas : augmente aussi les limites de recrutement.'],[753,'province','Adapte tes revenus et ton autorité à la situation, et surveille le nombre de recrutements disponibles.'],[806,'province','Utilise les contrats de Shang-Yang et la faveur obtenue pour ouvrir les capacités d’armées et d’unités cathayennes ; progression confirmée par Creative Assembly.'],[932,'army','Les insignes peuvent rendre les arbalétriers de jade particulièrement intéressants ; le créateur privilégie la portée et la perforation au prix d’un compromis défensif. Vérifie les options actuelles.'],[1033,'army','Un seigneur tigre constitue une option thématique pour une seconde armée axée sur les guerriers tigres, avec leurs synergies ; garde les limites et ton économie en tête.']]}],
 miao:[{url:'https://www.youtube.com/watch?v=d94o9g4Z5Ng',title:'SusaVile TW — les 10 premiers tours (7.0, janvier 2026)',status:'Vidéo ciblée ; aucune transcription obtenue le 23/12/2026.'}],
 morathi:[{url:'https://www.youtube.com/watch?v=MPC8SwkgNfY',title:'SusaVile TW — les 10 premiers tours (8.0, juin 2026)',status:'Vidéo ciblée ; accès aux sous-titres expiré le 23/12/2026.'}],
 skarsnik:[{url:'https://www.youtube.com/watch?v=EX9HKircTQY',title:'SusaVile TW — les 10 premiers tours (mai 2026)',status:'Vidéo ciblée ; titre patch 8.0 et description patch 7. Aucune transcription obtenue.'}],
 drazhoath:[{url:'https://www.youtube.com/watch?v=XK79EAZ--k8',title:'SusaVile TW — les 10 premiers tours (7.2, mai 2026)',status:'Vidéo ciblée ; aucune transcription obtenue le 23/12/2026.'}],
 thorek:[{url:'https://www.youtube.com/watch?v=RN5m2oeEoSU',title:'SusaVile TW — guide de campagne (2023)',status:'Ancienne version : conserver comme historique uniquement.'}],
 azhag:[{url:'https://www.youtube.com/watch?v=DkMg0-_-Xwo',title:'SusaVile TW — les 10 premiers tours (8.0, juin 2026)',status:'Extraits de transcription automatique analysés ; difficulté élevée, patch 8.0.',points:2,notes:[[33,'army','Les Kostos restent intéressants en milieu de campagne grâce aux synergies d’Azhag ; les Orques Noirs ne sont pas un remplacement systématique.'],[89,'army','Les chevaucheurs d’araignées servent surtout à perturber le placement adverse et à ralentir les cibles par le poison.']]}],
 malekith:[{url:'https://www.youtube.com/watch?v=p0BUU3pdRBg',title:'SusaVile TW — les 10–15 premiers tours (6.3.3, nov. 2025)',status:'Légendaire/très difficile, version ancienne (6.3.3) ; accès aux sous-titres expiré le 23/12/2026.'}],
 thanquol:[{url:'https://www.youtube.com/watch?v=JOHilMLlSJU',title:'SusaVile TW — les 10 premiers tours (9.0 bêta, sept. 2026)',status:'Extraits de transcription automatique analysés ; légendaire/très difficile, bêta 9.0.',points:3,notes:[[60,'army','L’auteur combine des équipes de tir rapide et de tir à gaz avec l’artillerie. Vérifie les unités disponibles et tes DLC, plutôt que de recopier la composition.'],[128,'army','Les lance-feu sont une option de début de campagne ; privilégie des lignes de tir dégagées et des unités de fixation.']]}],
 nagash:[{url:'https://www.youtube.com/watch?v=XWHbDq4RG8c',title:'Costin Gaming — guide de campagne de Nagash (2026)',status:'Extraits de transcription automatique analysés ; mécaniques principales recoupées avec Creative Assembly. Patch exact non indiqué.',points:4,notes:[[25,'province','Les nécropoles renforcent l’économie et le recrutement ; concentre-les dans les capitales adaptées et surveille leur limite.'],[232,'province','Le créateur suggère de concentrer les améliorations élevées sur quelques nécropoles et d’économiser l’énergie. Arbitrage personnel, pas un seuil universel.']]},{url:'https://www.youtube.com/watch?v=ma6EgsUPsiY',title:'SusaVile TW — les 10 premiers tours (9.0 bêta, sept. 2026)',status:'Extraits de transcription automatique analysés ; accès anticipé, difficulté légendaire/très difficile.',points:3,notes:[[49,'army','L’auteur propose une composition mixte avec des monstres volants, de l’artillerie et de l’infanterie. Adapte-la aux capacités de recrutement débloquées.'],[117,'province','Économise l’énergie nécromancienne : le recrutement instantané, les constructions et la conversion des provinces sollicitent cette même ressource.']]}]
};
const RACE_VIDEOS={
 dwarfs:[{url:'https://www.youtube.com/watch?v=NEdDyop2BoQ',title:'Total War Therapy — construction d’armée naine (févr. 2026)',status:'Extraits de transcription automatique analysés ; guide de race, valable sous réserve des changements de patch.',scope:'race',points:3,notes:[[580,'army','Les arbalétriers tirent en cloche derrière une ligne de mêlée ; les arquebusiers réclament un axe dégagé. Choisis selon la cible et le terrain.'],[880,'army','Un personnage runique peut soutenir l’armée ; prévois des passages entre tes unités pour le repositionner.'],[1058,'army','La catapulte est adaptée aux groupes d’infanterie ; le canon direct vise notamment les grandes cibles et demande une ligne de vue.']],chapters:[[189,'Première infanterie'],[333,'Ligne de boucliers'],[580,'Arbalétriers'],[676,'Poudre'],[880,'Maître des Runes'],[1058,'Artillerie anti-infanterie'],[1136,'Artillerie anti-grandes cibles']]}]
};
function relevantVideos(l){return [...(VIDEO_CANDIDATES[l.id]||[]),...(RACE_VIDEOS[l.race]||[])]}
function videoCoverage(){
 const direct=LORDS.filter(l=>(VIDEO_CANDIDATES[l.id]||[]).some(v=>v.notes?.length));
 const shared=LORDS.filter(l=>!direct.includes(l)&&(RACE_VIDEOS[l.race]||[]).some(v=>v.notes?.length));
 const candidates=LORDS.filter(l=>!direct.includes(l)&&(VIDEO_CANDIDATES[l.id]||[]).length);
 const analyzed=[...Object.values(VIDEO_CANDIDATES).flat(),...Object.values(RACE_VIDEOS).flat()].filter(v=>v.notes?.length);
 return {direct:direct.length,shared:shared.length,candidates:candidates.length,remaining:LORDS.length-direct.length,videos:new Set(analyzed.map(v=>v.url)).size};
}
function videoAdvice(l,topic){
 const rows=relevantVideos(l).flatMap(v=>(v.notes||[]).filter(n=>n[1]===topic).map(n=>({v,n})));
 return rows.length?'<details class="evidence-detail spaced"><summary>Conseils de joueurs · sources vidéo</summary><div class="evidence-body">'+rows.map(({v,n})=>'<p>'+esc(n[2])+' <a href="'+safeHref(v.url+'&t='+n[0]+'s')+'" target="_blank" rel="noopener noreferrer">Voir '+Math.floor(n[0]/60)+':'+String(n[0]%60).padStart(2,'0')+'</a></p>').join('')+'<p class="note">Avis contextualisés, non testés en jeu ; vérifie les changements de version.</p></div></details>':'';
}
function candidateVideo(l){
 const rows=relevantVideos(l);
 return rows.length?'<h3 class="spaced">Vidéos sélectionnées</h3><p class="note">Les passages relus comptent dans la note. Les vidéos simplement repérées ne comptent pas. Les notes synthétisent les passages vérifiés, pas la totalité de chaque vidéo.</p><ul class="evidence-list">'+rows.map(v=>'<li><a data-original href="'+safeHref(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.title)+'</a><p>'+esc(v.status)+(v.notes?' · Extraits analysés':' · Hors score')+'</p>'+(v.chapters?'<p>'+v.chapters.map(([t,label])=>'<a href="'+safeHref(v.url+'&t='+t+'s')+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join(' · ')+'</p>':'')+'</li>').join('')+'</ul>':'';
}
function evidenceDetail(l){
 const e=evidence(l),rows=[...e.rows].sort((a,b)=>sourceTrust(a)[0]-sourceTrust(b)[0]);
 return '<details class="evidence-detail"><summary>'+evidenceBadge(l)+'<span class="evidence-label">Voir les sources</span></summary><div class="evidence-body">'+trustPanel(l)+
 '<h3 class="spaced">Les '+rows.length+' références, de la plus sûre à la moins sûre</h3><ul class="evidence-list">'+rows.map(r=>'<li><a data-original href="'+safeHref(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a><small>'+sourceTrust(r)[1]+' · '+(r.scope==='race'?'toute la race':'ce seigneur')+'</small><p>'+esc(r.why)+'</p></li>').join('')+'</ul>'+
 candidateVideo(l)+'<p class="note"><a href="'+PATCH+'" target="_blank" rel="noopener noreferrer">Patch officiel</a> · <a href="'+PLANNER+'" target="_blank" rel="noopener noreferrer">Planificateur de compétences</a> · <a href="https://twwstats.com/" target="_blank" rel="noopener noreferrer">Comparaison des statistiques</a></p></div></details>';
}

function documentationCoverage(l){
 const names=rosterOf(l).filter(u=>!['hero','caster'].includes(u.role)),linked=names.filter(u=>!UNKNOWN_ACCESS.test(recruitmentHint(l,u.id))).length;
 const scope=PROGRESSION[l.id]?PROGRESSION[l.id].scope||'Parcours conseillé':RANK_FACTS[l.id]?'Rangs partiels':'À documenter';
 const videos=relevantVideos(l).filter(v=>v.notes?.length);
 const refs=campaignReferences(l);
 const basis=refs.some(r=>r.scope==='campaign')?'Source officielle ciblée · portée précisée ci-dessous':refs.length?'Mécanique officielle de race uniquement':'Référence officielle à compléter';
 return '<div class="lesson"><strong>Couverture de la fiche</strong><p>'+basis+'<br>Compétences · '+scope+'<br>Recrutement · '+linked+'/'+names.length+' unités avec un accès connu'+'<br>Vidéos exploitées · '+videos.filter(v=>v.scope!=='race').length+' ciblées, '+videos.filter(v=>v.scope==='race').length+' de race</p><p>Arbres et bâtiments · TW Database 9.0.4. Compatibilité 9.0.6 à vérifier. Compositions et placements · propositions éditoriales non testées en jeu.</p></div>';
}
