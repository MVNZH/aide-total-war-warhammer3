"use strict";
/* Parcours de Gotrek et Félix, écrits à la main sur leurs arbres du jeu 9.0.6 (Shazbot/WH3-Dump, commit ca81f8b).
   Même format que routes.js. Le nom français n’est donné que s’il est déjà vérifié ailleurs dans le guide ; sinon le nom anglais reste. */
{
 const add=(en,fr,effect)=>ROUTE_SKILLS.push([en,fr,effect])-1;
 const blade=add('Blade Master','Maître d’épée','Attaque en mêlée +5'),deadly=add('Deadly Blade','Lame mortelle','Attaque en mêlée +3'),seeker=add('Foe-Seeker','Chercheur d’ennemi','Vitesse de charge +25 %, vitesse +25 %'),wound=add('Wound-Maker','Amocheur','Puissance des armes +20 %');
 const S=['s','Maître d’épée','Blade Master','1.4.1.4.1'];
 CHAR_ROUTES['dwarfs|Gotrek']=[['',[S,['t','Deathblow','Deathblow','6'],['u','Fate of Grimnir','Fate of Grimnir','1.3.1'],['u','Skavenslayer','Skavenslayer','6']],[
  [0,1,6,[[blade,1,0,1],[add('Stubborn Defiance','','Résistance physique +10 %. Il n’a pas d’armure : c’est sa protection.'),3,3,1],[deadly,1,4],[seeker,1,5,1,4]]],
  [1,7,8,[[add('Determined Deathblow','','Améliore son Deathblow.'),1,1,0,0,5],[add('Rune of Grimnir','Rune de Grimnir','Résistance aux projectiles +10 %'),1,5,1,0,8]]],
  [0,9,11,[[wound,3,6,1]]],
  [2,12,15,[[add('Fate of Grimnir','','Pouvoir « Gotrek’s Doom » : défense +40 et résistance +40 % pendant 22 secondes · Bonus contre les grands +10'),1,0,1,0,12],[add('Hardened Adventurer','','Points de vie +10 % · Remis de ses blessures 1 tour plus tôt'),1,3,1],[add('On the Offensive','','Attaque en mêlée de l’armée +4 quand tu attaques'),1,2],[add('Unwavering','','Parfaite vigueur · Provoque la peur'),1,4,1,2]]],
  [1,16,17,[[add('Extremely Daring Deathblow','','Améliore encore son Deathblow.'),1,2,1,0,10],[add('Getting Stuck In!','','Arpenteur : le terrain ne le ralentit plus · Défense en mêlée +5 · Vitesse +5 %'),1,4,0,0,12]]],
  [3,18,20,[[add('Zombieslayer','','Résistance physique +10 % · Armée contre les morts-vivants : puissance des armes +10 %'),1,5,1,0,5],[add('Elfslayer','','Projectiles bloqués +20 % · Armée contre les Elfes : résistance aux projectiles +10 %, portée +10 %'),1,4,1,0,5],[add('Beastslayer','','Déplacement en campagne +10 % · Déploiement d’avant-garde'),1,2,1,0,5]]]]]];
 CHAR_ROUTES['dwarfs|Félix']=[['',[S,['t','Tueur de Dragons','Dragon Slayer','5'],['u','Helping Hand','Helping Hand','1.4.1']],[
  [0,1,6,[[blade,1,0,1],[add('Full Plate Armour','Armure de plates complète','Armure +15'),3,2,1],[deadly,1,4],[seeker,1,5,1,4]]],
  [1,7,8,[[add('Sprightly Manling','','Évasion · Déploiement d’avant-garde · Bonus de charge +5'),1,1,0,0,6],[add('Sigmar’s Ward','Le sortilège de Sigmar','Résistance aux projectiles +10 %'),1,4,1,0,8]]],
  [0,9,11,[[wound,3,6,1]]],
  [2,12,16,[[add('Helping Hand','','Pouvoir à lancer sur un allié : attaque +40 et résistance +40 % pendant 22 secondes. Pour Gotrek.'),1,0,1,0,12],[add('For Kirsten!','','Bonus contre l’infanterie +10 · Puissance des armes +15 %'),1,2,1],[add('Lethal Romancer','','Ses attaques charment l’ennemi · Croissance +10 dans sa province'),1,1],[add('Glorified Sentry','','Gardien : il protège un seigneur ou un héros proche · Actions ennemies −15 % de réussite'),1,4],[add('To the Bitter End','','Indémoralisable · Son soin passif devient plus fort'),1,5,1,3]]],
  [1,17,18,[[add('Dragon Slayer','Tueur de Dragons','Dégâts perforants +50 · Résistance au feu +25 %'),1,0,1,0,10],[add('Prodigious Swordsman','','Attaque en mêlée +8 · Défense en mêlée +5'),1,2,1,0,15]]],
  [0,19,20,[[add('Blade Shield','Bouclier de lame','Défense en mêlée +7'),2,9,1]]]]]];
 for(const race of ['empire','bretonnia','kislev','cathay'])for(const name of ['Gotrek','Félix'])CHAR_ROUTES[race+'|'+name]=CHAR_ROUTES['dwarfs|'+name];
}
