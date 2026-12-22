/* V0.4 — choix éditorial, pas sondage ni mesure de victoire.
   Five scores: originalité, diversité d'armées, adversaires, progression, faible répétitivité. */
const FUN_CRITERIA=[['Originalité de campagne',25],['Diversité des armées',25],['Variété des affrontements',20],['Progression',20],['Faible répétitivité',10]];
const FUN_SOURCES={
 favorites:{title:'Joueurs — campagnes favorites moins connues (sept. 2026)',url:'https://www.reddit.com/r/totalwarhammer/comments/1wh2oso/favorite_less_popular_campaign/'},
 play:{title:'Joueurs — campagnes amusantes (avril 2026)',url:'https://www.reddit.com/r/totalwarhammer/comments/1s9zkqi/whats_some_of_the_most_fun_factions_youve_played/'},
 recommend:{title:'Joueurs — recommandations par race (oct. 2026)',url:'https://www.reddit.com/r/totalwarhammer/comments/1x8j88u/going_to_beat_every_race_on_vh_which_lord_from/'},
 favorite:{title:'Joueurs — campagnes favorites (févr. 2026)',url:'https://www.reddit.com/r/totalwar/comments/1qtz5k9/funnest_warhammer_3_campaignsfactions/'},
 chill:{title:'Joueurs — campagnes moins contraignantes (déc. 2026)',url:'https://www.reddit.com/r/totalwar/comments/1yjpweb/which_wh3_campaign_is_the_most_chill/'},
 subjective:{title:'Joueur — tier list subjective et discussion (mars 2026)',url:'https://www.reddit.com/r/totalwarhammer/comments/1rlp711/a_subjective_tier_list_of_the_campaigns_ive_played/'},
 legend:{title:'LegendofTotalWar — avis plaisir, résumé (juin 2025, ancien patch)',url:'https://glasp.co/youtube/asv7bxyLuJU'},
 ginx:{title:'GINX TV — campagnes marquantes pour débuter (mai 2025, ancien patch)',url:'https://www.youtube.com/watch?v=mxXkna6nu_0'},
};
const FUN_DATA=`
katarin|34343|Magie et infanterie hybride, mais défense parfois répétitive.|favorite
miao|34343|Bastion et rythme défensif ; les mêmes menaces peuvent revenir.
zhao|33443|Économie et dragon polyvalent, mécanique moins singulière que les spécialisations de Cathay.
skarbrand|52443|Très spectaculaire et mobile, mais l'absence de magie et le cycle des batailles réduisent la variété.|chill
kugath|34332|Pestes et soins intéressants ; le rythme lent peut lasser.
kairos|45443|Manipulations et magie inventive ; exige un pilotage actif.
nkari|43343|Flancs et séduction ; les armées de vitesse offrent moins de variété.
daemon-prince|53422|Personnalisation originale, progression et accès aux unités potentiellement frustrants.|favorites,favorite,legend
kostaltyn|23332|Soutien religieux et défense : boucle plus classique que les campagnes spécialisées.
boris|23432|Ours et position hostile ; moins de diversité d'objectifs.
ostankya|54444|Malédictions et armées atypiques ; les contraintes de recrutement changent le style.
yuan|55554|Affaires d’État et choix de fronts, formation de dragon et armées variées.
bhashiva|44443|Contrats et Tigres donnent une identité forte ; progression spécialisée.
skulltaker|52443|Chasse aux seigneurs et récompenses ludiques ; boucle de mêlée ciblée.
arbaal|53544|Défis lointains : grande variété de destinations, boucle de combats surtout mêlée.|play,chill
tamurkhan|55554|Chefs à rallier et troupes différentes, récompenses de progression très marquées.|play,favorite
epidemius|33332|Pestes et progression cumulative ; rythme et combats de Nurgle parfois similaires.
glottkin|45443|Démons, mortels et jardins ouvrent plusieurs plans ; économie spécifique.
changeling|54532|Stratagèmes très atypiques, mais faible risque territorial peut réduire la tension.|chill,subjective
dechala|44443|Conquêtes et palais ; flancs et progression spécifique.
masque|43332|Danse et vitesse très distinctives ; engagements semblables à répétition.
belakor|55554|Failles, démons et choix de fronts renouvelables.|favorite
greasus|34332|Richesse et pression économique ; beaucoup de combats d'Ogres similaires.
skrag|34332|Offrandes et magie ; la composition peut se spécialiser rapidement.
golgfag|54543|Contrats et mobilité changent les objectifs ; les missions peuvent se ressembler.|chill,subjective
astragoth|55543|Économie industrielle, diverses unités et magie ; gestion complexe.|ginx
drazhoath|55554|Industrie, magie et monstres ; forte progression de recrutement.|legend
zhatan|45443|Économie et armées très variées ; seigneur de mêlée moins atypique.
archaon|55554|Champions, vassaux, promotions et diversité des marques.|favorite,recommend
kholek|43343|Vassaux et puissance du seigneur ; les grosses unités sont parfois répétitives.
sigvald|33332|Mêlée et allégeance, le plan global ressemble à celui des autres Guerriers.
azazel|45443|Seduction et bandes de guerre, combinaison d'outils distincte.|favorites
festus|44433|Soins et pestes : excellente endurance, combats longs plus répétitifs.
valkia|43343|Pression et victoires en chaîne ; la mêlée domine les compositions.
vilitch|44332|Magie, manipulation et propreté des engagements ; la boucle peut sembler longue.|recommend
franz|45544|Politique impériale et guerres sur des fronts contrastés, nombreux choix d'armée.|favorites,favorite
gelt|55544|Collèges et domaines de magie offrent plusieurs façons de jouer ; microgestion plus intense.|play,favorite
volkmar|34433|Quête des Livres de Nagash, mais armées et guerres assez classiques.
wulfhart|44443|Expédition, soutien impérial et hostilité locale donnent un rythme original.
elspeth|45554|École de tir, améliorations et unités améthyste ; progression très visible.|ginx,favorite
todbringer|34433|Ulric et menaces septentrionales ; variante de l'Empire plutôt qu'un style totalement nouveau.
thorgrim|34343|Forteresses, rancunes et artillerie ; batailles défensives proches.|ginx
ungrim|33332|Style tueur très affirmé, mais compositions et combats plus spécialisés.
belegar|34343|Objectif de reconquête motivant ; début contraint, défense récurrente.|ginx,favorite,play
grombrindal|33432|Bénédictions utiles, mais progression naine plutôt classique.
thorek|44443|Artefacts et runes ; une vraie quête et une ligne de tir durable.
malakai|55555|Aventures et nouvelles machines créent plusieurs chemins de spécialisation.|favorites,play,legend
mannfred|34433|Livres de Nagash et magie ; conquête progressive assez traditionnelle.
kemmler|23332|Nécromancie et Krell, style de mêlée/soins assez uniforme.
vlad|34443|Duo et magie permettent plusieurs compositions ; environnement de guerre impérial.
isabella|44443|Vampires et héros apportent un style très particulier.|ginx
ghorst|32332|Zombies renforcés originaux, mais stratégie d'attrition peu variée.
neferata|45443|Covens et réseau de pouvoir mettent en valeur une autre manière de progresser.
grimgor|34443|Large roster et Waaagh!, avec une boucle d'agression assez classique.|ginx
azhag|34433|Mêlée et magie, mais mécaniques de campagne relativement classiques.
wurrzag|33333|Orques sauvages et magie ; spécialisation de mêlée qui peut devenir monotone.
skarsnik|43443|Recrutement de Gobelins et reconquête structurent un vrai défi.
grom|55554|Cuisine et Gobelins buffés autorisent des expérimentations nombreuses.|play
gorbad|55554|Plans tactiques : incitation explicite à changer les compositions.|play
louen|23332|Chevalerie et charges satisfaisantes, mais roster et objectifs plus classiques.
alberic|23322|Expédition originale par sa position, mais boucle chevaleresque peu diversifiée.|legend
fay|33333|Soins et cavalerie : plus de subtilité tactique, même logique d'armée.
repanse|33333|Croisade et eau apportent un cadre ; certaines menaces reviennent.
khazrak|33332|Embuscades amusantes, mais destruction répétée et moins de mécanique unique.
malagor|44443|Sorcier volant et embuscades créent plusieurs angles d'attaque.
morghur|33332|Mutation et corruption : forte identité, spécialisation de monstres.
taurox|45454|Saccage, progression et Minotaures ; campagnes très actives.|ginx,legend
orion|34343|Chasse sauvage et forêts, mais le tir mobile revient souvent.
durthu|34333|Esprits et arbres : combats robustes, moins de styles à sa disposition.
drycha|44333|Roster alternatif plaisant pour un joueur aimant les monstres, mais plus restreint.
sisters|45443|Forge de Daith et tir aérien multiplient les possibilités.|favorite
wulfrik|34433|Raids maritimes et chasse, progression parfois répétitive.
throgg|33332|Trolls et monstres uniques en style, mais moins de diversité tactique.
sayl|44443|Manipulations et rituel changent la progression ; magie et monstres.
tyrion|24443|Très bon apprentissage et roster riche, mécaniques de campagne moins distinctives.|favorite
teclis|34443|Nombreux sorts et armées variées, campagne plus classique sur la carte.
alarielle|44443|Esprits forestiers, soutien magique et défense d'Ulthuan.
alith|43443|Marques, embuscades et harcèlement rendent les combats différents.
eltharion|45443|Captures, reconstruction et Mistwalkers donnent plusieurs objectifs.
imrik|45443|Chasse aux dragons et progression des créatures ; affrontements variés.|favorite
aislinn|55544|Navires-dragon et alliances côtières ; style d'expédition très différent.|play
malekith|34433|Roster et sorcellerie polyvalents, conquête assez traditionnelle.
morathi|34443|Corruption et magie variée ; stratégie de conquête classique.
hellebron|33332|Nuits de Mort donnent un rythme distinct mais contraintes récurrentes.
malus|44433|Possession et transformation ; le cycle de contrôle peut devenir contraignant.
lokhir|44443|Arches noires et expéditions maritimes, routes de guerre variées.
rakarth|45443|Collection de monstres et combinaisons de recrutement originales.
mazda|24433|Magie Slann et dinosaures, plutôt classique en objectifs de campagne.
kroq|34433|Saurus et monstres puissants, progression relativement linéaire.
tehenhauin|43443|Sacrifices et Skinks : style original, recrutement contraint au départ.
nakai|43432|Horde et vassal, combats variés mais boucle territoriale plus limitée.
gorrok|24443|Excellent pour apprendre ; Kroak spectaculaire, mécanique de campagne simple.|ginx
tiktaqto|43333|Armées aériennes atypiques, spécialisation qui réduit la variété.
oxyotl|54554|Téléportations et missions, choix d'adversaires et escarmouches très variés.|favorites,play,chill,favorite
queek|23332|Guerriers des clans et rivalités classiques, moins de mécanique de spécialisation.
skrolk|33332|Pestes et magie, mais progression assez uniforme.
ikit|55555|Atelier, armes spéciales et embuscades : expérimentation et évolution continues.|favorites,favorite
snikch|54443|Contrats et assassinats, style furtif très singulier ; démarrage plus contraint.|favorite,subjective
throt|55544|Mutations et monstres ouvrent de multiples compositions expérimentales.|favorite
tretch|23322|Embuscades et ligne Skaven, bonus moins transformants que les autres clans.
thanquol|45443|Boneripper et magie permettent un style différent dans un roster riche.
settra|34433|Dynasties et constructions motivantes mais début lent et capacités restrictives.|subjective
khalida|23332|Tir de précision et dynasties : style plus étroit, progression longue.
khatep|23322|Magie et exil intéressants ; répétition et lenteurs de plafonds possibles.
arkhan|34433|Accès à d'autres morts-vivants et dynasties, progression parfois lente.
harkon|44433|Piraterie et poudre, progression du navire ; certaines batailles se ressemblent.
noctilus|45443|Expéditions et colosses nécrofex offrent liberté et compositions variées.
aranessa|43332|Mercenaires et Sartosa amusants, mais progression spécialisée.
cylostra|43333|Spectres et magie des Profondeurs, style assez spécialisé.|recommend
nagash|55554|Roster mixte, nombreux déblocages et magie ; vaste potentiel d'expérimentation.|recommend,chill
`.trim().split('\n').map(row=>{const [id,digits,reason,refs='']=row.split('|');return [id,{values:[...digits].map(Number),reason,refs:refs?refs.split(','):[]}]});
const FUN_PROFILES=Object.fromEntries(FUN_DATA);
for(const l of LORDS){
 const p=FUN_PROFILES[l.id];
 if(!p||p.values.length!==5||p.values.some(v=>!Number.isInteger(v)||v<1||v>5))throw Error('Profil plaisir manquant ou invalide : '+l.id);
 l.fun=Math.round(p.values.reduce((total,x,i)=>total+x*FUN_CRITERIA[i][1],0)/50)/2;
 l.funProfile=p;
}
function funNumber(n){return Number(n).toLocaleString('fr-FR',{maximumFractionDigits:1})}
function funDetail(l){
 const p=l.funProfile;
 return '<details class="fun-detail"><summary><span class="fun">✦ '+funNumber(l.fun)+'/5 plaisir</span><span class="evidence-label">Pourquoi cette note ?</span></summary><div class="fun-body"><p>'+esc(p.reason)+'</p><div class="fun-criteria">'+FUN_CRITERIA.map(([label,weight],i)=>'<div class="fun-criterion"><span>'+esc(label)+' <small>('+weight+' %)</small></span><progress max="5" value="'+p.values[i]+'" aria-label="'+esc(label)+'"></progress><strong>'+p.values[i]+'/5</strong></div>').join('')+'</div><p class="note">Appréciation éditoriale du potentiel de variété et de progression. Indépendante de la difficulté et du score documentaire. Les avis datés et non représentatifs servent de repères, pas de sondage.</p><p class="note"><a href="'+safeHref(l.campaignUrl)+'" target="_blank" rel="noopener noreferrer">Fiche de campagne</a>'+p.refs.map(id=>{const r=FUN_SOURCES[id];return ' · <a href="'+safeHref(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>'}).join('')+'</p></div></details>';
}
