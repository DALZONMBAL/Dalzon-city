export const CITY_NAME = "Goma";
export const GAME_TITLE = "DALZON CITY — GOMA OPEN WORLD";

// Geographic sectors are planning placeholders, not surveyed coordinates.
export const districts = [
  { id: "centre", name: "Centre-ville", type: "commercial", status: "to-map", palette: ["#d7b48a", "#e8d8b8", "#70a7b0"] },
  { id: "keshero", name: "Keshero", type: "residential", status: "to-map", palette: ["#d88b62", "#e6c28d", "#739b78"] },
  { id: "katindo", name: "Katindo", type: "residential", status: "to-map", palette: ["#c98255", "#d9b47c", "#879b83"] },
  { id: "himbi", name: "Himbi", type: "residential", status: "to-map", palette: ["#d5c5a2", "#b77e62", "#7e9f8b"] },
  { id: "virunga", name: "Virunga", type: "mixed", status: "to-map", palette: ["#d6a56e", "#8da7a0", "#bd785f"] },
  { id: "majengo", name: "Majengo", type: "residential", status: "to-map", palette: ["#d59a64", "#a9b18a", "#b97863"] },
  { id: "lac-kivu", name: "Bord du lac Kivu", type: "landmark", status: "to-map", palette: ["#6b9eae", "#d9c9a7", "#729477"] },
  { id: "volcan", name: "Secteur volcanique", type: "landscape", status: "to-map", palette: ["#5d665d", "#9c8b78", "#82918a"] }
];

export const characters = [
  { id: "amani", name: "Amani", role: "personnage principal", outfit: "veste bleu pétrole, t-shirt crème, pantalon anthracite, baskets blanches", colors: ["#176b78", "#eee5d2", "#30343b", "#f4f4ee"] },
  { id: "mado", name: "Mado", role: "vendeuse du marché", outfit: "robe pagne orange et indigo, foulard assorti", colors: ["#e77a32", "#243c72", "#d8a044"] },
  { id: "patrick", name: "Patrick", role: "mécanicien", outfit: "combinaison de travail kaki et bottes", colors: ["#657b45", "#c9b27c", "#3a3932"] },
  { id: "nadine", name: "Nadine", role: "enseignante", outfit: "chemise turquoise, jupe bleu marine, chaussures plates", colors: ["#42a6a2", "#253c64", "#6b4939"] },
  { id: "david", name: "David", role: "chauffeur", outfit: "polo bordeaux, pantalon beige", colors: ["#873f50", "#d4bd91"] },
  { id: "grace", name: "Grâce", role: "musicienne", outfit: "veste jaune safran, jean bleu, baskets", colors: ["#e5ad35", "#315c91", "#ece5d7"] },
  { id: "joel", name: "Joël", role: "guide local", outfit: "chemise verte, pantalon brun, sac en bandoulière", colors: ["#477b55", "#73533e", "#b47c4d"] },
  { id: "esther", name: "Esther", role: "infirmière", outfit: "tenue professionnelle bleu clair", colors: ["#b9dce5", "#397e9d"] }
];

export const story = {
  title: "Les chemins de Goma",
  premise: "Amani, jeune habitant de Goma, revient dans sa ville et découvre que chaque quartier cache des histoires, des talents et des défis. Avec les habitants, il lance une initiative pour relier les quartiers et faire connaître la ville.",
  tone: "aventure urbaine, entraide, découverte, mémoire et espoir",
  chapters: [
    { id: "ch1", title: "Bienvenue à Goma", summary: "Retrouver ses repères, rencontrer les habitants et découvrir les lieux importants." },
    { id: "ch2", title: "Les voix du marché", summary: "Aider les commerçants, retrouver des colis égarés et faire connaître les produits locaux." },
    { id: "ch3", title: "La ville en mouvement", summary: "Relier les quartiers par des missions de transport, de navigation et de service." },
    { id: "ch4", title: "Mémoire de la ville", summary: "Visiter un parcours patrimonial et écouter des témoignages documentés sur Goma." },
    { id: "ch5", title: "Un avenir à construire", summary: "Organiser un festival de quartier et mener un projet collectif." }
  ]
};

export const missions = [
  { id: "m01", chapter: "ch1", title: "Premier tour de Goma", type: "exploration", description: "Rejoindre trois points de repère et apprendre à lire la ville.", reward: 100, target: [-42, 8] },
  { id: "m02", chapter: "ch1", title: "Rencontre au quartier", type: "rencontre", description: "Parler à Mado, Patrick et Nadine pour découvrir leurs activités.", reward: 150, target: [-10, -12] },
  { id: "m03", chapter: "ch2", title: "Le panier du marché", type: "livraison", description: "Livrer des produits locaux à trois commerçants dans le temps imparti.", reward: 180, target: [42, 15] },
  { id: "m04", chapter: "ch2", title: "Coup de main", type: "entraide", description: "Aider un commerçant à retrouver son matériel et remettre son étal en ordre.", reward: 160, target: [12, -18] },
  { id: "m05", chapter: "ch3", title: "Conducteur prudent", type: "conduite", description: "Effectuer un trajet en respectant les points de passage et sans collision.", reward: 200, target: [78, 40] },
  { id: "m06", chapter: "ch3", title: "La course des collines", type: "course", description: "Participer à une course sportive balisée à pied.", reward: 220, target: [-75, -35] },
  { id: "m07", chapter: "ch4", title: "La mémoire de Goma", type: "patrimoine", description: "Visiter le parcours historique et écouter les récits vérifiés des habitants.", reward: 250, target: [-110, 70] },
  { id: "m08", chapter: "ch5", title: "Festival des quartiers", type: "communauté", description: "Rassembler des artistes, préparer la scène et lancer une fête de quartier.", reward: 300, target: [0, 145] }
];

export const historyStops = [
  { id: "lake", title: "Le lac Kivu", note: "Découvrir le rôle du lac dans le paysage, les activités et la vie quotidienne de Goma." },
  { id: "volcano", title: "Le Nyiragongo", note: "Comprendre le paysage volcanique et les risques naturels avec des informations de sources scientifiques." },
  { id: "memory", title: "Mémoire et résilience", note: "Écouter des témoignages et consulter des repères historiques vérifiés, sans transformer les souffrances réelles en spectacle." },
  { id: "culture", title: "Cultures de Goma", note: "Découvrir les langues, musiques, cuisines, métiers, marchés et initiatives des habitants." }
];
