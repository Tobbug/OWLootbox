// Page de repli si un objet n'a pas d'URL propre
const OVERHUB_POOL = "https://overhub.gg/loot-pools/standard";

// À remplacer par la vraie liste du pool standard.
// rarity : C (commun) | R (rare) | E (épique) | L (légendaire)
// url    : lien exact de la page de l'objet sur overhub.gg
// image  : (optionnel) chemin local, ex. "assets/mon-skin.png"
const ITEMS = [
  {name:"Exemple légendaire 1", rarity:"L", type:"Skin",        hero:"Héros A", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple légendaire 2", rarity:"L", type:"Skin",        hero:"Héros B", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple épique 1",     rarity:"E", type:"Skin",        hero:"Héros A", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple épique 2",     rarity:"E", type:"Skin",        hero:"Héros C", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple épique 3",     rarity:"E", type:"Skin",        hero:"Héros D", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple rare 1",       rarity:"R", type:"Emote",       hero:"Héros A", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple rare 2",       rarity:"R", type:"Pose de victoire", hero:"Héros B", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple rare 3",       rarity:"R", type:"Intro",       hero:"Héros C", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple rare 4",       rarity:"R", type:"Réplique",    hero:"Héros D", url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple commun 1",     rarity:"C", type:"Graffiti",    url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple commun 2",     rarity:"C", type:"Graffiti",    url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple commun 3",     rarity:"C", type:"Icône",       url:"https://overhub.gg/loot-pools/standard"},
  {name:"Exemple commun 4",     rarity:"C", type:"Souvenir",    url:"https://overhub.gg/loot-pools/standard"}
];
