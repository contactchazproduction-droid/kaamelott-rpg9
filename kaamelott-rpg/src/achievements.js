// Système de succès — vérifiés à la fin de partie
export const ACHIEVEMENTS = [
  { id: "graal", emoji: "🏆", nom: "La Quête Accomplie", desc: "Trouver le Saint Graal", check: (s) => s.graalTrouve },
  { id: "boss", emoji: "🧙‍♂️", nom: "Libérateur de Gérard", desc: "Vaincre le Gardien Ultime", check: (s) => s.bossVaincu },
  { id: "pacifiste", emoji: "🕊️", nom: "Le Pacifiste", desc: "Finir sans gagner un seul combat", check: (s) => s.graalTrouve && s.combatsGagnes === 0 },
  { id: "guerrier", emoji: "⚔️", nom: "La Brute", desc: "Gagner 4 combats ou plus", check: (s) => s.combatsGagnes >= 4 },
  { id: "ivrogne", emoji: "🍺", nom: "Cul Sec", desc: "Boire au moins 3 cervoises sans finir bourré", check: (s) => s.cervoisesBues >= 3 && s.graalTrouve },
  { id: "sombre", emoji: "😵", nom: "Une de Trop", desc: "Finir la partie ivre mort à la taverne", check: (s) => s.finIvre },
  { id: "charmeur", emoji: "💕", nom: "Le Séducteur de Bretagne", desc: "Tenter sa chance avec les trois personnages", check: (s) => s.romances >= 3 },
  { id: "gene", emoji: "😳", nom: "Malaise Royal", desc: "Draguer la Reine Guenièvre", check: (s) => s.dragueGuenievre },
  { id: "collectionneur", emoji: "🎒", nom: "Le Pillard", desc: "Récupérer 8 objets ou plus", check: (s) => s.objetsMax >= 8 },
  { id: "explorateur", emoji: "🗺️", nom: "Le Vagabond", desc: "Visiter 20 lieux ou plus", check: (s) => s.scenesVisitees >= 20 },
  { id: "merlin", emoji: "🧩", nom: "Plus Malin que Merlin", desc: "Résoudre l'énigme de Merlin du premier coup", check: (s) => s.enigmeMerlin },
  { id: "lache", emoji: "🏃", nom: "Champion de la Fuite", desc: "Atteindre 14 de Lâcheté", check: (s) => s.lacheteMax >= 14 },
  { id: "cuistot", emoji: "👨‍🍳", nom: "Le Cordon Bleu", desc: "Amadouer un gardien avec de la cuisine", check: (s) => s.cuisine },
  { id: "ngplus", emoji: "♾️", nom: "Encore et Encore", desc: "Jouer en mode New Game +", check: (s) => s.newGamePlus },
];

export function checkAchievements(gameStats) {
  return ACHIEVEMENTS.filter(a => a.check(gameStats));
}

// Achievements persistés entre les parties
export function loadUnlockedAchievements() {
  try {
    const raw = localStorage.getItem("camelot_achievements");
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveUnlockedAchievements(ids) {
  try {
    const existing = loadUnlockedAchievements();
    const merged = [...new Set([...existing, ...ids])];
    localStorage.setItem("camelot_achievements", JSON.stringify(merged));
    return merged;
  } catch { return ids; }
}
