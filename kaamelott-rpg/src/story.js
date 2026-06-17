export const CLASSES = [
  {
    id: "chevalier",
    nom: "Chevalier de la Table Ronde",
    description: "Vous êtes censé être l'élite de la chevalerie bretonne. En théorie.",
    stats: { courage: 3, intelligence: 2, lachete: 8, incomprehension: 5, charisme: 4, pv: 20 },
    emoji: "⚔️",
    citation: "— Sire, je suis prêt à mourir pour Kaamelott. Enfin... mourir c'est un grand mot."
  },
  {
    id: "mage",
    nom: "Apprenti Mage Raté",
    description: "Vous avez étudié la magie pendant 12 ans. Vous savez faire apparaître des pigeons morts.",
    stats: { courage: 2, intelligence: 7, lachete: 6, incomprehension: 8, charisme: 3, pv: 15 },
    emoji: "🔮",
    citation: "— J'ai une formation, moi. Contrairement à certains."
  },
  {
    id: "barde",
    nom: "Barde Incompris",
    description: "Votre musique est qualifiée de 'crime contre l'humanité' par la Table Ronde.",
    stats: { courage: 4, intelligence: 3, lachete: 5, incomprehension: 6, charisme: 9, pv: 18 },
    emoji: "🎵",
    citation: "— C'est de l'art, vous comprenez pas."
  },
  {
    id: "cuisinier",
    nom: "Cuisinier du Château",
    description: "Vous n'êtes pas chevalier mais vous avez crashé la réunion de la Table Ronde par erreur.",
    stats: { courage: 5, intelligence: 6, lachete: 3, incomprehension: 9, charisme: 5, pv: 22 },
    emoji: "🍖",
    citation: "— J'suis venu apporter le rôti, j'savais pas que c'était une quête."
  }
];

export const RANDOM_EVENTS = [
  { id: "lancelot", texte: "Lancelot vous double sur son cheval blanc. Il vous fait un petit signe de la main sans vous regarder. Votre cheval soupire.", effet: { charisme: -1, lachete: +1 } },
  { id: "bohort", texte: "Bohort surgit d'un buisson. Il vous parle pendant 20 minutes de la vertu. Vous acquiescez à tout. C'est plus simple.", effet: { intelligence: +1 } },
  { id: "merlin_court", texte: "Merlin passe en courant dans l'autre sens en hurlant quelque chose sur une prophétie. L'arbre derrière lui disparaît.", effet: { incomprehension: +2 } },
  { id: "taverne", texte: "Vous passez devant une taverne. Vous entrez pour 'juste un verre'. Vous ressortez deux heures plus tard. Vous avez perdu votre chapeau.", effet: { courage: +2, lachete: -1 } },
  { id: "barde_horrible", texte: "Un barde joue au bord de la route. C'est atroce. Vous lui donnez une pièce pour qu'il s'arrête. Il s'arrête. Bonne décision.", effet: { charisme: +1 } },
  { id: "chevre", texte: "Une chèvre vous regarde fixement pendant 5 minutes. Vous finissez par regarder ailleurs en premier. Vous avez perdu.", effet: { lachete: +1 } },
  { id: "bourse", texte: "Vous trouvez une bourse sur la route. Vous la gardez. C'est la quête qui veut ça.", effet: { courage: +1 }, item: "💰 Bourse Mystérieuse" },
  { id: "seli", texte: "Séli passe en char à bœufs. Elle vous regarde. — Toujours en train de traîner vous. Elle repart sans attendre votre réponse.", effet: { lachete: +1 } },
  { id: "perceval_perdu", texte: "Perceval est assis au bord du chemin. — Je suis perdu, dit-il. Vous lui indiquez la direction de Camelot. Il repart dans la mauvaise direction.", effet: { incomprehension: +1 } },
  { id: "pigeon", texte: "Un pigeon mort tombe du ciel devant vous. Vous regardez autour de vous. Vous apercevez l'Apprenti Mage au loin qui hausse les épaules.", effet: { incomprehension: +1 } },
];

export const COMBAT_ENNEMIS = {
  bandit: {
    nom: "Bandit de Grand Chemin", description: "Il a l'air moins convaincu par son métier que prévu.",
    emoji: "🗡️", pv: 20, pvMax: 20, attaque: [2, 7], defense: 1,
    loot: "🪙 Bourse du Bandit",
    fuiteTexte: "Le bandit vous regarde fuir et hausse les épaules.",
    victoireTexte: "— Vous auriez pu juste me donner ce que je voulais, dit-il par terre. — Vous vouliez quoi ? — Je sais plus. La quête de sens je crois.",
    defaiteTexte: "Le bandit vous fouille. Il trouve 3 sous et une croûte de pain. — C'est tout ? — C'est tout. — C'est triste. Il vous laisse partir par pitié."
  },
  chevalier_noir: {
    nom: "Chevalier Noir Mystérieux", description: "Son armure est noire. Son cheval est noir. Sa cape est noire. Il a fait des efforts.",
    emoji: "🖤", pv: 32, pvMax: 32, attaque: [4, 9], defense: 4,
    loot: "⚔️ Épée du Chevalier Noir",
    fuiteTexte: "— C'est ça la chevalerie moderne, grommelle le Chevalier Noir dans votre dos.",
    victoireTexte: "Le Chevalier Noir enlève son heaume. C'est un homme d'une cinquantaine d'années avec une moustache. — J'faisais ça pour l'ambiance. — C'est réussi. — Merci.",
    defaiteTexte: "— Vous m'avez amusé. Partez. Mais travaillez votre garde."
  },
  gobelin: {
    nom: "Gobelin Syndiqué", description: "Il porte un badge 'CGT des Créatures Magiques'. Il est en grève mais fait des heures sup quand même.",
    emoji: "👺", pv: 16, pvMax: 16, attaque: [1, 6], defense: 0,
    loot: "📋 Tract Syndical du Gobelin",
    fuiteTexte: "— De toute façon j'aurais dû prendre ma pause, crie le gobelin.",
    victoireTexte: "— OK OK. Tenez. C'est dans notre convention collective d'offrir un butin en cas de défaite.",
    defaiteTexte: "Le gobelin vous assomme puis s'excuse. — Désolé. C'est dans ma fiche de poste."
  },
  tournoi_chevalier: {
    nom: "Sir Gauvain le Prétentieux", description: "Il participe au tournoi depuis 15 ans. Il n'a jamais gagné mais il a une belle armure.",
    emoji: "🏆", pv: 24, pvMax: 24, attaque: [3, 8], defense: 2,
    loot: "🎖️ Médaille du Tournoi",
    fuiteTexte: "— Lâche ! crie Sir Gauvain. Il avait l'air soulagé en réalité.",
    victoireTexte: "Sir Gauvain enlève son gantelet. — Bien joué. Entre nous, j'en avais marre de ce tournoi de toute façon.",
    defaiteTexte: "— Vous avez du potentiel, dit Sir Gauvain en vous aidant à vous relever. Repassez dans 10 ans."
  },
  spectre: {
    nom: "Spectre du Village Hanté", description: "Il hante ce village depuis 300 ans. Il commence à s'ennuyer.",
    emoji: "👻", pv: 18, pvMax: 18, attaque: [2, 8], defense: 0,
    loot: "🕯️ Flamme Spectrale",
    fuiteTexte: "— Tout le monde fuit, soupire le spectre. Même les chevaliers.",
    victoireTexte: "Le spectre se dissout lentement. — Enfin quelqu'un de courageux. Merci. Je peux partir maintenant.",
    defaiteTexte: "Le spectre vous traverse. C'est froid. — Allez-vous-en, dit-il. Vous êtes moins intéressant que prévu."
  },
  garde_leodagan: {
    nom: "Garde de Léodagan", description: "Il est payé pour ne laisser passer personne. Il prend ça très au sérieux.",
    emoji: "🛡️", pv: 22, pvMax: 22, attaque: [3, 7], defense: 3,
    loot: "🔑 Clé des Terres de Léodagan",
    fuiteTexte: "— Voilà c'est ça, partez, grogne le garde. C'est plus simple pour tout le monde.",
    victoireTexte: "— Vous battez bien pour quelqu'un qui vient chercher une coupe. Passez.",
    defaiteTexte: "— Revenez avec une autorisation écrite de Léodagan. Ou pas. Mais revenez pas sans."
  },
  gardien_ultime: {
    nom: "Gérard, le Gardien Ultime", description: "1000 ans de gardiennage. Un cardigan. Des pouvoirs dévastateurs. Il est fatigué mais redoutable.",
    emoji: "🧙‍♂️", pv: 50, pvMax: 50, attaque: [5, 11], defense: 5,
    loot: "🏆 LE VRAI SAINT GRAAL",
    fuiteTexte: "— On ne fuit pas le Gardien Ultime, dit Gérard, presque déçu. Vous revenez quand vous êtes prêt.",
    victoireTexte: "Gérard s'effondre, vaincu et libéré après mille ans.",
    defaiteTexte: "Gérard vous épargne d'un geste las. — Pas encore. Revenez plus fort. Reposez-vous. Mangez. Revenez."
  }
};

export const SCENES = {
  intro: {
    id: "intro", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde avec ses yeux de quelqu'un qui a abandonné tout espoir depuis longtemps.",
      "— Bon. Le Graal. Encore. Quelqu'un a une idée ?",
      "Personne ne répond. Léodagan se cure les dents. Perceval regarde le plafond.",
      "Lancelot examine ses ongles. Bohort tousse discrètement. Le Père Blaise prend des notes.",
      "— Vous. Oui, vous. Levez-vous.",
    ],
    choix: [
      { texte: "Se lever fièrement et accepter la quête", suivant: "depart", effet: { courage: +2 }, rep: "— Très bien Sire, je partirai à l'aube !" },
      { texte: "Faire semblant de dormir", suivant: "dors_pas", effet: { lachete: +2 }, rep: "Vous fermez les yeux très fort." },
      { texte: "Demander ce qu'est le Graal exactement", suivant: "graal_quoi", effet: { incomprehension: +2 }, rep: "— Euh... c'est quoi exactement le Graal ?" },
      { texte: "Proposer que ce soit Lancelot qui y aille", suivant: "lancelot_scene", effet: { lachete: +1, charisme: +1 }, rep: "— Sire, Lancelot est tellement plus qualifié..." },
    ]
  },

  lancelot_scene: {
    id: "lancelot_scene", lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot lève les yeux de ses ongles.",
      "— Je veux bien y aller.",
      "— Non, dit Arthur.",
      "— Vous y êtes déjà allé. Quatre fois. Vous revenez avec des histoires de femmes qui vous aimaient.",
      "— C'est vrai que ça arrive beaucoup.",
      "— C'est VOUS qui partez. Le Graal a besoin de quelqu'un de moins distrayant.",
      "Lancelot vous regarde. Il a l'air sincèrement désolé pour vous.",
    ],
    choix: [
      { texte: "Accepter en maugréant", suivant: "depart", effet: { lachete: +1 }, rep: "— Très bien..." },
      { texte: "Demander des conseils à Lancelot", suivant: "conseils_lancelot", effet: { charisme: +1 }, rep: "— Au moins dites-moi comment vous faites." },
      { texte: "Demander si Guenièvre peut venir", suivant: "guenièvre_intro", effet: { intelligence: +1 }, rep: "— La Reine pourrait pas nous accompagner ?" },
    ]
  },

  guenièvre_intro: {
    id: "guenièvre_intro", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde longuement.",
      "Guenièvre lève les yeux de sa broderie.",
      "— Moi ? dit-elle.",
      "— Oui Madame, si vous vouliez bien...",
      "— Non, dit Arthur.",
      "— Mais Sire...",
      "— Non. Guenièvre reste ici. Elle gère déjà la moitié du royaume pendant que vous cherchez tous des coupes.",
      "Guenièvre vous regarde. Elle a l'air à la fois flattée et légèrement agacée.",
      "— Revenez me voir avant de partir, dit-elle discrètement.",
    ],
    choix: [
      { texte: "Aller voir Guenièvre avant de partir", suivant: "guenièvre_conseil", effet: { intelligence: +2 }, rep: "Vous trouvez Guenièvre dans ses appartements." },
      { texte: "Partir directement", suivant: "depart", effet: {}, rep: "Vous saluez et sortez." },
    ]
  },

  guenièvre_conseil: {
    id: "guenièvre_conseil", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre vous reçoit. Elle est entourée de parchemins et a l'air d'une personne qui fait vraiment tourner le pays.",
      "— Le Graal est dans une grotte, gardé par un chevalier qui attend depuis trop longtemps.",
      "— Comment vous savez ça ?",
      "— Parce que je lis les rapports. Contrairement aux autres.",
      "Elle vous tend un parchemin.",
      "— Prenez ça. C'est une carte approximative. Approximative parce que personne n'a daigné faire une vraie cartographie.",
      "— Merci Madame.",
      "— Et soyez poli avec le gardien. Il est sûrement à bout de nerfs.",
    ],
    choix: [
      { texte: "La remercier chaleureusement", suivant: "depart", effet: { intelligence: +3, charisme: +2 }, rep: "— Vous êtes la seule personne compétente de ce château.", item: "🗺️ Carte de Guenièvre (approximative)" },
      { texte: "Tenter un compliment un peu trop appuyé", suivant: "guenièvre_romance", effet: { charisme: +1 }, rep: "— Et... vous êtes aussi la plus belle reine que la Bretagne ait connue." },
    ]
  },

  guenièvre_romance: {
    id: "guenièvre_romance", lieu: "Les Appartements de la Reine",
    texte: [
      "Guenièvre lève un sourcil.",
      "— Pardon ?",
      "— Je... je dis juste que... le royaume a de la chance de vous avoir.",
      "— Vous êtes en train de draguer la femme du Roi ?",
      "— Non ! Enfin... non. C'était un compliment professionnel.",
      "— Professionnel.",
      "— Très professionnel.",
      "Un long silence très gênant.",
      "— Écoutez, dit Guenièvre. Lancelot fait ça depuis dix ans avec beaucoup plus de classe. Et même lui n'ose rien.",
      "— Je comprends. Je vais y aller.",
      "— Oui. Allez chercher le Graal. Et oubliez ce moment.",
      "— Quel moment ?",
      "— Voilà. Parfait.",
    ],
    choix: [
      { texte: "Partir très très vite", suivant: "depart", effet: { charisme: +2, lachete: +1 }, rep: "Vous sortez en marchant trop vite.", item: "😳 Moment Gênant avec la Reine" },
    ]
  },

  conseils_lancelot: {
    id: "conseils_lancelot", lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot réfléchit sérieusement.",
      "— La clé c'est le port de tête. Les gens font confiance à quelqu'un qui a un bon port de tête.",
      "— Et pour le Graal ?",
      "— Le port de tête aussi. Ça marche partout.",
      "Il vous donne une tape amicale sur l'épaule et repart admirer son reflet.",
    ],
    choix: [
      { texte: "Partir avec ce précieux conseil", suivant: "depart", effet: { charisme: +2 }, rep: "Vous redressez la tête. Significativement.", item: "💡 Conseil de Lancelot (port de tête)" },
    ]
  },

  dors_pas: {
    id: "dors_pas", lieu: "La Salle de la Table Ronde",
    texte: [
      "— Je vous vois. Vous avez les yeux qui bougent sous les paupières.",
      "Arthur soupire profondément.",
      "— C'est ça le problème avec ce pays. Tout le monde fait semblant.",
      "— Bon. Vous partez quand même. Debout.",
    ],
    choix: [
      { texte: "Obtempérer en râlant", suivant: "depart", effet: { courage: -1, lachete: +1 }, rep: "— C'est bon je me lève..." },
      { texte: "Ronfler encore plus fort", suivant: "vire", effet: { lachete: +4 }, rep: "Vous simulez un ronflement sonore." },
    ]
  },

  graal_quoi: {
    id: "graal_quoi", lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde. Puis le plafond. Puis il se reprend.",
      "— C'est une coupe. Sacrée. On la cherche depuis des années.",
      "Perceval lève la main.",
      "— Moi non plus j'avais pas compris que c'était une coupe.",
      "— PERCEVAL. Taisez-vous.",
      "Bohort : — Si je puis me permettre, la symbolique du Graal dépasse la notion de récipient...",
      "— Bohort. Vous aussi.",
      "Le Père Blaise note tout ça scrupuleusement.",
    ],
    choix: [
      { texte: "\"Ah une coupe ! Pourquoi on dit pas juste ça ?\"", suivant: "depart", effet: { incomprehension: +3 }, rep: "— Ah d'accord. Une coupe. C'est plus simple non ?" },
      { texte: "Hocher la tête comme si vous saviez", suivant: "depart", effet: { charisme: +1 }, rep: "— Oui bien sûr, le Graal. Je testais." },
      { texte: "Demander au Père Blaise ses notes", suivant: "pere_blaise", effet: { intelligence: +2 }, rep: "— Père Blaise, vous avez des informations ?" },
    ]
  },

  pere_blaise: {
    id: "pere_blaise", lieu: "La Salle de la Table Ronde",
    texte: [
      "Le Père Blaise lève les yeux de ses parchemins.",
      "— Des informations ? J'ai tout. Depuis le début.",
      "Il vous tend un carnet épais.",
      "— J'ai noté chaque quête, chaque tentative, chaque échec. Avec des annotations.",
      "— Et personne n'a consulté ces notes ?",
      "— Non. Personne ne me demande jamais rien.",
      "Il a l'air à la fois résigné et légèrement soulagé que quelqu'un s'y intéresse enfin.",
      "— La grotte est à l'est de la Forêt de Brocéliande. Gardien présent depuis 200 ans. Sensible à la politesse.",
    ],
    choix: [
      { texte: "Le remercier et partir avec ses notes", suivant: "depart", effet: { intelligence: +4 }, rep: "— Merci Père Blaise. Vraiment.", item: "📒 Chroniques du Père Blaise (très détaillées)" },
    ]
  },

  vire: {
    id: "vire", lieu: "Les Douves de Camelot",
    texte: [
      "Arthur fait signe à deux gardes.",
      "— Escortez-le dehors. Pas violemment. Juste... dehors.",
      "Vous vous retrouvez dans les douves. Un canard vous regarde.",
      "Merlin passe sur le pont. Il vous voit. Il continue sans rien dire.",
      "C'est le moment le plus humiliant de votre vie.",
      "GAME OVER — Viré de Camelot par un roi en PLS.",
    ],
    choix: [{ texte: "Recommencer depuis le début", suivant: "RESTART", effet: {}, rep: "" }],
    fin: true, finType: "mauvaise"
  },

  depart: {
    id: "depart", lieu: "La Route de Camelot",
    texte: [
      "Vous quittez Camelot. Il est 11h mais personne n'était levé avant.",
      "Léodagan vous crie depuis les remparts.",
      "— Ramenez du vin si vous passez par mes terres ! Les meilleurs millésimes sont dans la cave nord !",
      "Votre cheval s'appelle Grisou. Il a l'air de vous en vouloir.",
      "Au bout de 20 minutes, vous arrivez à un carrefour.",
    ],
    choix: [
      { texte: "Prendre à gauche vers la Forêt", suivant: "foret", effet: {}, rep: "Vous prenez à gauche." },
      { texte: "Aller tout droit vers le Village", suivant: "village", effet: {}, rep: "Vous continuez tout droit." },
      { texte: "Prendre à droite vers la Montagne", suivant: "montagne", effet: {}, rep: "Vous prenez à droite." },
      { texte: "Faire demi-tour vers les Terres de Léodagan", suivant: "terres_leodagan", effet: { lachete: +1 }, rep: "Vous faites demi-tour. Pour le vin." },
    ],
    randomEvent: true
  },

  terres_leodagan: {
    id: "terres_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "Les terres de Léodagan sont austères. Des gardes partout. Des murailles.",
      "Un garde vous arrête immédiatement.",
      "— Halte. Qui va là.",
      "— Un chevalier de la Table Ronde en mission pour le Roi Arthur.",
      "— Mot de passe.",
      "— ...Il y a un mot de passe ?",
      "— Y'a toujours un mot de passe chez Léodagan.",
    ],
    choix: [
      { texte: "Tenter de deviner le mot de passe", suivant: "mdp_leodagan", effet: { intelligence: +1 }, rep: "— C'est... euh... 'Vin' ?" },
      { texte: "Combattre le garde", suivant: "domaine_leodagan", effet: { courage: +2 }, rep: "Vous dégainez.", combat: true, combatId: "garde_leodagan" },
      { texte: "Prétendre que Léodagan vous attend", suivant: "bluff_leodagan", effet: { charisme: +2 }, rep: "— Léodagan m'attend personnellement. C'est urgent." },
      { texte: "Renoncer et aller vers la forêt", suivant: "foret", effet: { lachete: +2 }, rep: "— Tant pis pour le vin.", suivant_combat: "foret" },
    ]
  },

  mdp_leodagan: {
    id: "mdp_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "— Vin ? répète le garde.",
      "Un long silence.",
      "— ...C'est pas ça. Mais c'est dans le bon thème.",
      "— Bordeaux ?",
      "— Non.",
      "— Bourgogne ?",
      "— Non. Mais vous êtes chaud.",
      "— Côtes-du-Rhône ?",
      "Le garde vous regarde. Vous le regardez.",
      "— Passez. Je vais faire comme si vous l'aviez trouvé.",
    ],
    choix: [
      { texte: "Entrer dans les terres de Léodagan", suivant: "domaine_leodagan", effet: { intelligence: +2 }, rep: "Vous passez. Le garde a l'air soulagé." },
    ]
  },

  bluff_leodagan: {
    id: "bluff_leodagan", lieu: "Terres de Léodagan",
    texte: [
      "Le garde vous regarde.",
      "— Il m'a rien dit.",
      "— C'est urgent. Secret d'État.",
      "— Il me prévient toujours.",
      "— Cette fois c'était trop urgent pour prévenir.",
      "Le garde hésite. Vous le regardez avec l'air de quelqu'un qui a un bon port de tête.",
      "— ...Passez. Mais si Léodagan vous attendait pas je prends ma retraite tellement j'aurai honte.",
    ],
    choix: [
      { texte: "Entrer rapidement avant qu'il change d'avis", suivant: "domaine_leodagan", effet: { charisme: +3 }, rep: "Vous entrez d'un pas assuré." },
    ]
  },

  domaine_leodagan: {
    id: "domaine_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Le domaine est impressionnant. Organisé, militaire, efficace.",
      "Léodagan vous voit depuis sa fenêtre. Il descend.",
      "— Qu'est-ce que vous foutez là ?",
      "— Arthur m'envoie chercher le Graal. Je passais par vos terres.",
      "— Et vous pensiez à quoi exactement ?",
      "— Vous m'aviez crié de passer pour le vin.",
      "Léodagan vous regarde. Une expression passe sur son visage. Quelque chose comme du respect malgré lui.",
      "— Au moins vous suivez les instructions. Contrairement aux autres.",
    ],
    choix: [
      { texte: "Lui demander un raccourci", suivant: "raccourci_leodagan", effet: { intelligence: +2 }, rep: "— Vous connaissez un raccourci pour la grotte ?" },
      { texte: "Lui demander le vin promis", suivant: "vin_leodagan", effet: { charisme: +1 }, rep: "— Et ce vin alors ?" },
      { texte: "Lui proposer de l'accompagner", suivant: "leodagan_quete", effet: { courage: +2 }, rep: "— Vous voulez pas venir ? C'est votre quête aussi non ?" },
    ]
  },

  raccourci_leodagan: {
    id: "raccourci_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan réfléchit.",
      "— Y'a un passage dans mes terres. Évite la moitié de la forêt.",
      "— Vraiment ?",
      "— Ouais. J'avais fait creuser un tunnel militaire. Pour des raisons stratégiques.",
      "— Et Arthur est au courant ?",
      "— Non. Et ça reste entre nous.",
      "Il vous trace une carte sur un bout de parchemin. Avec des traits secs et efficaces.",
    ],
    choix: [
      { texte: "Prendre le raccourci secret", suivant: "lac", effet: { intelligence: +2 }, rep: "Vous prenez le tunnel. Ça sent le moisi mais c'est rapide.", item: "🗺️ Carte du Tunnel de Léodagan (secret)" },
    ]
  },

  vin_leodagan: {
    id: "vin_leodagan", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan vous regarde.",
      "— Vous avez fait demi-tour pour le vin.",
      "— Oui.",
      "— ...J'apprécie l'honnêteté.",
      "Il fait signe à un domestique. Deux minutes plus tard vous avez une outre de vin.",
      "— C'est du 480. Excellent millésime. Buvez pas tout d'un coup.",
      "— Merci.",
      "— Et cherchez ce fichu Graal quand même.",
    ],
    choix: [
      { texte: "Repartir vers la forêt avec le vin", suivant: "foret", effet: { courage: +2, pv: +4 }, rep: "Vous repartez. Le vin est excellent.", item: "🍷 Vin de Léodagan 480 (excellent)" },
    ]
  },

  leodagan_quete: {
    id: "leodagan_quete", lieu: "Domaine de Léodagan",
    texte: [
      "Léodagan vous regarde longuement.",
      "— M'accompagner.",
      "— Oui. Quatre mains valent mieux que deux.",
      "— Je suis pas un chevalier errant. J'ai des terres à gérer.",
      "— Mais...",
      "— Mais rien. J'ai trois guerres à surveiller, deux traités à signer et une fille qui veut se marier avec un barde.",
      "Il secoue la tête.",
      "— Prenez le tunnel à l'est. Ça vous évitera la moitié du chemin. Et revenez avec le Graal sinon Arthur va nous saouler.",
      "Il rentre. La conversation est terminée.",
    ],
    choix: [
      { texte: "Prendre le tunnel et continuer", suivant: "lac", effet: { intelligence: +1 }, rep: "Vous prenez le tunnel comme conseillé.", item: "🗺️ Indication de Léodagan" },
    ]
  },

  village: {
    id: "village", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Le village est animé. Marchands, paysans, enfants.",
      "Et Bohort. Bohort est là. Il vous fait signe.",
      "— Ah ! Un chevalier ! Je distribuais des traités sur la vertu mais personne veut les prendre.",
      "Derrière lui : une taverne, une forge, une vieille dame dans son jardin.",
      "Et une affiche : GRAND TOURNOI DE CHEVALERIE — AUJOURD'HUI — PRIX : INFORMATIONS SUR LE GRAAL",
    ],
    choix: [
      { texte: "Écouter Bohort parler de vertu", suivant: "bohort_vertu", effet: { intelligence: +2 }, rep: "— Je vous écoute Bohort." },
      { texte: "Aller à la taverne", suivant: "taverne", effet: { courage: +1 }, rep: "Vous poussez la porte." },
      { texte: "Voir le marchand d'armes", suivant: "marchand_armes", effet: {}, rep: "Vous vous dirigez vers la forge." },
      { texte: "Participer au tournoi", suivant: "tournoi_prep", effet: { courage: +1 }, rep: "Vous vous inscrivez au tournoi." },
      { texte: "Voir la vieille dame", suivant: "vieille_dame", effet: { charisme: +1 }, rep: "Vous vous approchez." },
    ]
  },

  tournoi_prep: {
    id: "tournoi_prep", lieu: "Arène du Village",
    texte: [
      "L'arène est un champ avec des cordes. Une vingtaine de spectateurs. Un héraut avec une trompette.",
      "— Votre adversaire : Sir Gauvain le Prétentieux !",
      "Sir Gauvain entre. Il porte une armure dorée. Il salue la foule avec beaucoup trop d'enthousiasme.",
      "— Je participe depuis 15 ans, dit-il en vous serrant la main. J'ai jamais gagné. Cette année c'est la bonne.",
      "— Bonne chance.",
      "— À vous aussi. Vous allez en avoir besoin.",
      "Il dit ça avec un sourire. Il est pas antipathique en fait.",
    ],
    choix: [
      { texte: "Combattre Sir Gauvain", suivant: "COMBAT_tournoi_chevalier", effet: { courage: +2 }, rep: "Le héraut souffle dans sa trompette.", combat: true, combatId: "tournoi_chevalier" },
      { texte: "Se désister au dernier moment", suivant: "village", effet: { lachete: +3 }, rep: "— En fait j'ai un empêchement." },
    ]
  },

  tournoi_victoire: {
    id: "tournoi_victoire", lieu: "Arène du Village",
    texte: [
      "La foule applaudit. Timidement, parce qu'il y avait quand même pas grand monde.",
      "L'organisateur du tournoi s'approche. C'est un petit homme avec une grande moustache.",
      "— Bravo ! Le prix est... des informations sur le Graal !",
      "— Des informations.",
      "— Oui ! La grotte est à l'est de la forêt. Le gardien est poli mais il attend depuis longtemps.",
      "— C'est tout ?",
      "— On avait pas prévu de vrai prix. L'information c'est déjà bien.",
      "Sir Gauvain vous serre la main.",
      "— Bien joué. L'année prochaine je m'entraîne.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { courage: +3 }, rep: "Vous repartez la tête haute.", item: "🎖️ Trophée du Tournoi (petite coupe)" },
    ]
  },

  bohort_vertu: {
    id: "bohort_vertu", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Bohort parle pendant 40 minutes. Tempérance, prudence, justice, force.",
      "Il cite des auteurs que vous n'avez jamais entendus. Il fait des diagrammes dans l'air.",
      "— Vous avez des questions ?",
      "— Une seule. Où est le Graal ?",
      "Bohort réfléchit.",
      "— Ça j'sais pas. Mais j'ai un chapitre sur la quête spirituelle si vous voulez.",
    ],
    choix: [
      { texte: "Prendre le traité", suivant: "foret", effet: { intelligence: +3 }, rep: "— Je le lirai en chemin.", item: "📜 Traité de la Vertu (47 pages)" },
      { texte: "Partir sans le traité", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci Bohort. C'était instructif." },
    ]
  },

  taverne: {
    id: "taverne", lieu: "Taverne du Sanglier Triste",
    texte: [
      "La taverne s'appelle 'Le Sanglier Triste'. Le sanglier sur l'enseigne a effectivement l'air triste.",
      "— On a de la cervoise, du pain, et des ennuis. Qu'est-ce que je vous sers ?",
      "À une table dans le coin, un homme en cape sombre joue aux dés tout seul.",
      "Il vous fait signe de venir.",
    ],
    choix: [
      { texte: "Commander de la cervoise", suivant: "taverne_cervoise", effet: { pv: +3 }, rep: "— De la cervoise. Et du pain.", cervoise: true },
      { texte: "Rejoindre l'homme à la cape sombre", suivant: "homme_cape", effet: {}, rep: "Vous vous approchez." },
      { texte: "Demander les ennuis", suivant: "taverne_ennuis", effet: { incomprehension: +1 }, rep: "— Les ennuis s'il vous plaît." },
    ]
  },

  taverne_cervoise: {
    id: "taverne_cervoise", lieu: "Taverne du Sanglier Triste",
    texte: [
      "La cervoise est excellente.",
      "Le tavernier s'appuie contre le comptoir.",
      "— Vous cherchez le Graal ? On voit ça à la façon dont les gens mangent le pain.",
      "— Cette semaine ? Trois. La semaine dernière ? Six. C'est la saison.",
      "— Quelqu'un l'a trouvé ?",
      "— Pas encore. Mais y'a une grotte à l'est de la forêt. Ceux qui reviennent disent que le gardien veut qu'on soit poli.",
    ],
    choix: [
      { texte: "Repartir vers la forêt", suivant: "foret", effet: { pv: +2 }, rep: "Vous repartez. Vous vous sentez mieux." },
      { texte: "Commander une autre cervoise", suivant: "taverne_cervoise", effet: { lachete: +1 }, rep: "— Une autre.", cervoise: true },
      { texte: "Discuter avec Demetra la serveuse", suivant: "demetra_intro", effet: { charisme: +1 }, rep: "— Vous travaillez ici depuis longtemps ?" },
    ]
  },

  deuxieme_cervoise: {
    id: "deuxieme_cervoise", lieu: "Taverne du Sanglier Triste",
    texte: [
      "La deuxième est aussi bonne que la première.",
      "— C'était pas prévu, dit le tavernier.",
      "— Non.",
      "— Mais c'est mieux comme ça des fois.",
      "— Oui.",
      "Vous restez encore une heure. Le tavernier vous raconte sa vie. Elle est longue.",
      "Vous repartez. Grisou vous attendait patiemment. Il a mangé des fleurs.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { courage: +1, pv: +2 }, rep: "Vous repartez. Un peu tard.", item: "🍺 Deuxième Cervoise (c'était pas prévu)" },
    ]
  },

  taverne_ennuis: {
    id: "taverne_ennuis", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Le tavernier vous regarde longuement.",
      "— Personne a jamais demandé les ennuis.",
      "— Eh bien.",
      "— C'est une métaphore.",
      "— Je sais.",
      "— Ah bon vous saviez ?",
      "— Non.",
      "Silence.",
      "— Je vais vous donner de la cervoise. C'est mieux.",
    ],
    choix: [
      { texte: "Boire sans poser d'autres questions", suivant: "foret", effet: { incomprehension: +1, pv: +2 }, rep: "Vous buvez. Sagement.", item: "🍺 Cervoise de la Sagesse" },
    ]
  },

  homme_cape: {
    id: "homme_cape", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Je savais que vous viendriez.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça impressionne.",
      "Il vous tend des dés.",
      "— On joue ? Si vous gagnez j'ai une information sur le Graal.",
      "Les dés ont l'air normal. L'homme moins.",
    ],
    choix: [
      { texte: "Jouer aux dés (combat)", suivant: "COMBAT_bandit", effet: {}, rep: "— Je joue.", combat: true, combatId: "bandit" },
      { texte: "Refuser et partir", suivant: "foret", effet: { lachete: +1 }, rep: "— Non merci." },
      { texte: "Lui demander l'information d'abord", suivant: "homme_cape_info", effet: { intelligence: +1 }, rep: "— Dites-moi d'abord ce que vous savez." },
    ]
  },

  homme_cape_info: {
    id: "homme_cape_info", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Si je vous dis l'information maintenant vous jouerez plus.",
      "— Exactement.",
      "— C'est malin.",
      "— Merci.",
      "— ...La grotte est gardée par un chevalier. Il attend quelqu'un de poli depuis 200 ans.",
      "— Pourquoi vous me dites ça ?",
      "— J'en ai marre de garder ce secret pour rien.",
    ],
    choix: [
      { texte: "Le remercier et partir", suivant: "foret", effet: { intelligence: +2 }, rep: "— Merci.", item: "💬 Info Confidentielle (grotte + gardien)" },
    ]
  },

  marchand_armes: {
    id: "marchand_armes", lieu: "Forge du Village",
    texte: [
      "Le forgeron est imposant. Bras comme des jambons.",
      "— Qu'est-ce que je vous forge ?",
      "Son catalogue : épées, haches, boucliers, et des cuillères.",
      "— Les cuillères c'est pour quoi ?",
      "— C'est ma passion. Je suis forgeron de vocation mais cuillèrier de cœur.",
      "Ses cuillères sont effectivement magnifiques.",
    ],
    choix: [
      { texte: "Acheter une épée renforcée", suivant: "village_depart", effet: { courage: +3 }, rep: "— Une épée.", item: "⚔️ Épée Renforcée du Forgeron" },
      { texte: "Acheter un bouclier", suivant: "village_depart", effet: { pv: +5 }, rep: "— Le bouclier.", item: "🛡️ Bouclier Solide" },
      { texte: "Acheter une cuillère", suivant: "village_depart", effet: { charisme: +3, incomprehension: +1 }, rep: "— Une cuillère.", item: "🥄 Cuillère Forgée à la Main (magnifique)" },
    ]
  },

  village_depart: {
    id: "village_depart", lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Vous repartez. Grisou a mangé les fleurs de la vieille dame.",
      "La vieille dame vous regarde partir. Elle fait un signe de la main.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: {}, rep: "Vous prenez la direction de la forêt." },
    ]
  },

  vieille_dame: {
    id: "vieille_dame", lieu: "Jardin de la Vieille Dame",
    texte: [
      "La vieille dame vous sourit. Elle a l'air d'avoir cent ans et d'être très contente de ça.",
      "— Je vous attendais.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça fait mystérieux.",
      "Elle vous tend des biscuits.",
      "— Pour la route. Faits maison.",
      "— Vous savez quelque chose sur le Graal ?",
      "— Non. Mais j'ai des biscuits. C'est mieux.",
    ],
    choix: [
      { texte: "La remercier et repartir", suivant: "foret", effet: { pv: +4, charisme: +1 }, rep: "— Merci Madame.", item: "🍪 Biscuits de la Vieille Dame (excellent)" },
    ]
  },

  montagne: {
    id: "montagne", lieu: "Le Pied de la Montagne",
    texte: [
      "La montagne est plus haute que prévu.",
      "Un ermite est assis sur un rocher. Longue barbe. Regard qui a tout vu.",
      "— Chevalier. Vous cherchez le Graal.",
      "— Comment vous savez ?",
      "— Tous les gens qui passent ici cherchent le Graal ou ont pris le mauvais chemin.",
      "— Et moi c'est lequel ?",
      "Il vous regarde enfin.",
      "— Les deux probablement.",
    ],
    choix: [
      { texte: "Demander son aide", suivant: "ermite_aide", effet: { intelligence: +2 }, rep: "— Pouvez-vous m'aider ?" },
      { texte: "Escalader sans lui parler", suivant: "montagne_haut", effet: { courage: +2 }, rep: "Vous commencez à escalader." },
      { texte: "S'asseoir avec l'ermite en silence", suivant: "ermite_assis", effet: { charisme: +2 }, rep: "Vous vous asseyez à côté." },
      { texte: "Lui demander pourquoi il vit ici", suivant: "ermite_vie", effet: { incomprehension: +1 }, rep: "— Pourquoi vous vivez sur un rocher ?" },
    ]
  },

  ermite_aide: {
    id: "ermite_aide", lieu: "Le Pied de la Montagne",
    texte: [
      "— Le Graal n'est pas dans la montagne.",
      "— Ah.",
      "— Il est dans une grotte. Par la forêt.",
      "— Et vous étiez là pourquoi alors ?",
      "— J'aime la montagne. C'est silencieux.",
      "— Je suis désolé de vous déranger.",
      "— Non vous l'êtes pas.",
      "— Non je le suis pas.",
      "Un moment de compréhension mutuelle passe entre vous.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci.", item: "🏔️ Sagesse de l'Ermite" },
    ]
  },

  ermite_assis: {
    id: "ermite_assis", lieu: "Le Pied de la Montagne",
    texte: [
      "Vous vous asseyez. L'ermite ne dit rien.",
      "Cinq minutes. Dix minutes. Le silence est agréable.",
      "— C'est bien le silence, dit l'ermite enfin.",
      "— Oui.",
      "Quinze minutes de plus.",
      "— Le Graal est dans une grotte par la forêt, dit-il.",
      "— Merci.",
      "— De rien.",
      "C'était la meilleure pause de votre vie.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { pv: +5, charisme: +2 }, rep: "Vous repartez requinqué.", item: "☮️ Paix Intérieure (temporaire)" },
    ]
  },

  ermite_vie: {
    id: "ermite_vie", lieu: "Le Pied de la Montagne",
    texte: [
      "L'ermite réfléchit.",
      "— J'étais chevalier. Comme vous.",
      "— Et ?",
      "— Et j'ai cherché le Graal pendant 30 ans.",
      "— Vous l'avez pas trouvé.",
      "— Non. Mais j'ai trouvé ce rocher. Et c'est pas mal.",
      "Il regarde la vue. Elle est effectivement remarquable.",
      "— La grotte est à l'est de la forêt. Allez-y. Revenez pas dans 30 ans vous asseoir sur un rocher.",
      "— Je promets rien.",
      "— C'est honnête.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { intelligence: +2, courage: +1 }, rep: "Vous repartez avec une nouvelle perspective.", item: "🪨 Histoire de l'Ermite (instructive)" },
    ]
  },

  montagne_haut: {
    id: "montagne_haut", lieu: "Sommet de la Montagne",
    texte: [
      "Vous escaladez pendant deux heures.",
      "Le sommet est magnifique. Vous voyez toute la Bretagne.",
      "Vous voyez aussi que le Graal n'est clairement pas là.",
      "Il y a juste un aigle. L'aigle vous regarde.",
      "— Je cherche le Graal, vous lui dites.",
      "L'aigle s'envole sans répondre.",
      "En redescendant vous croisez l'ermite.",
      "— C'était à l'est de la forêt, il dit sans lever les yeux.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { courage: +3 }, rep: "— Au moins j'ai essayé." },
    ]
  },

  village_hante: {
    id: "village_hante", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "En traversant la forêt vous tombez sur un village abandonné.",
      "Les maisons sont vides. Des herbes folles partout. Un silence étrange.",
      "Puis vous entendez quelque chose.",
      "Un gémissement. Une silhouette floue.",
      "Un spectre vous regarde depuis la fenêtre d'une maison.",
      "— Enfin quelqu'un, dit-il d'une voix caverneuse. Ça fait 300 ans que j'attends.",
    ],
    choix: [
      { texte: "Parler au spectre", suivant: "spectre_dialogue", effet: { charisme: +1 }, rep: "— Bonsoir. Je peux vous aider ?" },
      { texte: "Combattre le spectre", suivant: "COMBAT_spectre", effet: { courage: +2 }, rep: "Vous dégainez.", combat: true, combatId: "spectre" },
      { texte: "Fuir du village hanté", suivant: "foret", effet: { lachete: +3 }, rep: "Vous repartez très vite.", suivant_combat: "foret" },
    ]
  },

  spectre_dialogue: {
    id: "spectre_dialogue", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre sort de la maison. Il traverse le mur. Il a l'air gêné d'avoir fait ça.",
      "— Désolé. Vieille habitude.",
      "— C'est quoi votre histoire ?",
      "— J'étais boulanger. En 220 de notre ère. J'ai brûlé un pain. Le client était mage.",
      "— ...Il vous a maudit pour un pain brûlé ?",
      "— C'était un pain au levain. Apparemment très précieux.",
      "— Et la malédiction c'est quoi exactement ?",
      "— Hanter ce village jusqu'à ce que quelqu'un me demande sincèrement pardon pour ce pain.",
      "Silence.",
      "— Je suis sincèrement désolé pour ce pain, vous dites.",
      "Le spectre vous regarde. Quelque chose change dans son expression.",
    ],
    choix: [
      { texte: "S'excuser sincèrement pour le pain", suivant: "spectre_libere", effet: { charisme: +4 }, rep: "— Je suis vraiment, sincèrement désolé pour ce pain." },
      { texte: "Lui dire que c'est ridicule", suivant: "spectre_vexe", effet: { incomprehension: +2 }, rep: "— 300 ans pour un pain ? C'est disproportionné non ?" },
    ]
  },

  spectre_libere: {
    id: "spectre_libere", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre s'illumine littéralement.",
      "— Merci. Vraiment. 300 ans c'est long.",
      "Il commence à se dissoudre dans une lumière dorée.",
      "— Pour vous remercier... la grotte que vous cherchez. Elle est à l'est. Passez par le vieux chêne.",
      "— Comment vous savez que je cherche une grotte ?",
      "— Je hante la région depuis 300 ans. Je sais tout.",
      "— Logique.",
      "Il disparaît complètement. Le village redevient juste un village abandonné.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: { charisme: +2, intelligence: +2 }, rep: "Vous repartez. Vous vous sentez bien.", item: "✨ Bénédiction du Spectre Libéré" },
    ]
  },

  spectre_vexe: {
    id: "spectre_vexe", lieu: "Village Abandonné de Gloomsbury",
    texte: [
      "Le spectre se raidit.",
      "— Disproportionné ? C'était un pain au LEVAIN.",
      "— Oui mais 300 ans...",
      "— Vous avez déjà fait un pain au levain ? C'est des heures de travail. Des semaines de culture du levain.",
      "— Non mais...",
      "— Non. Exactement. Alors taisez-vous.",
      "Il repart dans sa maison en traversant le mur, cette fois sans s'excuser.",
    ],
    choix: [
      { texte: "S'excuser et recommencer", suivant: "spectre_dialogue", effet: { lachete: +1 }, rep: "— Attendez. Je suis désolé. Vraiment." },
      { texte: "Partir", suivant: "foret", effet: { incomprehension: +1 }, rep: "Vous partez. Le spectre ne regardera plus vers la fenêtre pendant un moment." },
    ]
  },

  foret: {
    id: "foret", lieu: "La Forêt de Brocéliande",
    texte: [
      "La forêt est sombre, dense, et franchement oppressante.",
      "Un druide surgit de derrière un arbre.",
      "— Halt ! Pour passer cette forêt, vous devez répondre à trois questions !",
      "— D'accord.",
      "— Première : votre nom. Deuxième : votre quête.",
      "Vous répondez.",
      "— Troisième question : quelle est la vitesse de vol d'une hirondelle chargée d'une noix de coco ?",
    ],
    choix: [
      { texte: "\"Africaine ou européenne ?\"", suivant: "druide_impressionne", effet: { intelligence: +3 }, rep: "— Une hirondelle africaine ou européenne ?" },
      { texte: "Répondre n'importe quoi avec confiance", suivant: "druide_bluff", effet: { charisme: +2 }, rep: "— 42 kilomètres par heure. Facilement." },
      { texte: "Lui demander si c'est vraiment utile", suivant: "druide_wtf", effet: { incomprehension: +2 }, rep: "— C'est quoi le rapport avec la forêt ?" },
      { texte: "Chanter pour passer (barde uniquement)", suivant: "druide_barde", effet: { charisme: +3 }, rep: "Vous sortez votre luth et commencez à jouer.", classeRequise: "barde" },
      { texte: "Lancer un sort (mage uniquement)", suivant: "druide_mage", effet: { incomprehension: +2 }, rep: "Vous marmonnez une incantation.", classeRequise: "mage" },
    ],
    randomEvent: true
  },

  druide_barde: {
    id: "druide_barde", lieu: "La Forêt de Brocéliande",
    texte: [
      "Vous jouez. Le druide vous écoute.",
      "Puis il grimace.",
      "— C'est... particulier.",
      "— C'est de l'art.",
      "— C'est surtout faux.",
      "— L'art c'est subjectif.",
      "Le druide réfléchit longuement.",
      "— Passez. Mais ne jouez plus ici. Les arbres sont sensibles.",
    ],
    choix: [
      { texte: "Passer en promettant de ne plus jouer", suivant: "lac", effet: { charisme: +1 }, rep: "— Promis." },
    ]
  },

  druide_mage: {
    id: "druide_mage", lieu: "La Forêt de Brocéliande",
    texte: [
      "Vous marmonnez une incantation.",
      "Il se passe quelque chose.",
      "Pas ce que vous vouliez, mais quelque chose.",
      "Un pigeon mort tombe du ciel.",
      "Le druide le regarde. Vous le regardez.",
      "— C'était censé être quoi ?",
      "— ...Une boule de feu.",
      "— Ah.",
      "Silence.",
      "— Passez. Ça m'a assez diverti.",
    ],
    choix: [
      { texte: "Passer rapidement", suivant: "lac", effet: { incomprehension: +1 }, rep: "Vous passez pendant que le druide regarde encore le pigeon." },
    ]
  },

  druide_impressionne: {
    id: "druide_impressionne", lieu: "La Forêt de Brocéliande",
    texte: [
      "Le druide s'arrête net.",
      "— En 40 ans... personne n'avait jamais...",
      "Il s'assoit par terre.",
      "— Passez. Passez juste.",
      "Merlin passe à côté du druide, lui tapote l'épaule, et disparaît.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { intelligence: +1 }, rep: "Vous passez, assez fier.", item: "📜 Bénédiction du Druide Décontenancé" },
    ]
  },

  druide_bluff: {
    id: "druide_bluff", lieu: "La Forêt de Brocéliande",
    texte: [
      "— 42 kilomètres par heure.",
      "— Oui.",
      "— Avec une confiance...",
      "— Merci.",
      "— ...qui m'a presque convaincu.",
      "— Tout le monde ment un peu.",
      "— C'est triste comme vision du monde.",
      "Il s'écarte quand même.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { charisme: +1 }, rep: "Vous continuez." },
    ]
  },

  druide_wtf: {
    id: "druide_wtf", lieu: "La Forêt de Brocéliande",
    texte: [
      "— C'est... une question traditionnelle.",
      "— Mais quel rapport avec la forêt ?",
      "— Y'en a pas vraiment. C'est pour l'ambiance.",
      "— Pour l'ambiance.",
      "— Les gens s'attendent à une question bizarre.",
      "— Passez. Vous m'avez ruiné le moment.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { incomprehension: +1 }, rep: "Vous passez. Le druide a l'air triste." },
    ]
  },

  lac: {
    id: "lac", lieu: "Le Lac Sacré",
    texte: [
      "Le Lac Sacré est magnifique. Des reflets dorés. Des brumes mystiques.",
      "Une main surgit des eaux. Elle tient une épée.",
      "Puis une tête apparaît. La Dame du Lac.",
      "— Ah non. C'est l'épée ça, pas le Graal. Vous cherchez le Graal ?",
      "— Oui.",
      "— C'est dans la grotte là-bas.",
      "Elle montre une grotte à 50 mètres.",
      "— On aurait pu faire ça par courrier.",
      "— C'est plus mystique en vrai.",
    ],
    choix: [
      { texte: "Remercier la Dame du Lac", suivant: "merlin_epreuve", effet: { charisme: +1 }, rep: "— Merci Madame." },
      { texte: "Lui demander si elle a vu Merlin", suivant: "dame_merlin", effet: { intelligence: +1 }, rep: "— Vous avez vu Merlin ?" },
      { texte: "Prendre l'épée aussi", suivant: "prend_epee", effet: { courage: +2 }, rep: "— Je prends l'épée tant qu'on y est.", item: "⚔️ Excalibur (prise sans autorisation)" },
      { texte: "Tenter de séduire la Dame du Lac", suivant: "dame_romance", effet: { charisme: +1 }, rep: "— Vous êtes... vous êtes vraiment belle." },
    ]
  },

  dame_merlin: {
    id: "dame_merlin", lieu: "Le Lac Sacré",
    texte: [
      "Elle soupire.",
      "— Il est passé ce matin. En courant. Il hurlait quelque chose sur une prophétie.",
      "— Laquelle ?",
      "— Il courait trop vite.",
      "— C'est souvent comme ça ?",
      "— Depuis 200 ans. Il court dans tous les sens.",
      "— Ça doit être épuisant à regarder.",
      "— Vous avez aucune idée.",
    ],
    choix: [
      { texte: "La laisser à ses pensées et aller vers la grotte", suivant: "merlin_epreuve", effet: { charisme: +1 }, rep: "— Bon courage Madame." },
    ]
  },

  dame_vie: {
    id: "dame_vie", lieu: "Le Lac Sacré",
    texte: [
      "La Dame du Lac vous regarde.",
      "— 200 ans exactement.",
      "— Et... c'est comment ?",
      "— Humide.",
      "— C'est tout ?",
      "— Et froid. Et les poissons. Les poissons sont curieux. Trop curieux.",
      "— Vous avez jamais pensé à sortir ?",
      "— J'ai une mission. Une épée à garder. Un lac à hanter.",
      "— Et si la mission était finie ?",
      "Elle s'arrête. Regarde vers l'horizon.",
      "— J'y avais pas pensé.",
      "Un silence passe. Important.",
      "— Allez chercher votre Graal. Et revenez me voir après.",
    ],
    choix: [
      { texte: "Promettre de revenir et aller vers la grotte", suivant: "merlin_epreuve", effet: { charisme: +3 }, rep: "— Je reviendrai. Promis.", item: "💙 Confiance de la Dame du Lac" },
    ]
  },

  prend_epee: {
    id: "prend_epee", lieu: "Le Lac Sacré",
    texte: [
      "Vous prenez Excalibur.",
      "— C'est l'épée du Roi.",
      "— Je sais.",
      "— Vous êtes pas le Roi.",
      "— Je sais aussi.",
      "— Donc vous comprenez le problème.",
      "— Je vais la rendre après.",
      "— Tout le monde dit ça.",
      "Vous allez à la grotte avec Excalibur. Ridicule ET puissant.",
    ],
    choix: [
      { texte: "Continuer vers la grotte", suivant: "merlin_epreuve", effet: { courage: +2 }, rep: "Vous brandissez Excalibur. Personne regarde." },
    ]
  },

  grotte: {
    id: "grotte", lieu: "La Grotte du Graal",
    texte: [
      "La grotte est immense, bien plus que prévu. Vous avancez longtemps dans le noir.",
      "Au fond, sur un piédestal illuminé par un rayon de lumière divine...",
      "Il y a le Graal.",
      "Devant le piédestal, un chevalier en armure noire se dresse, immense.",
      "— Halte. Je garde le Graal depuis 200 ans.",
      "— Je viens le chercher pour le Roi Arthur.",
      "— Tout le monde dit ça. Trois cents avant vous ont dit ça.",
      "Il croise les bras.",
      "— Le Graal ne se donne pas. Il se mérite. Montrez-moi qui vous êtes.",
    ],
    choix: [
      { texte: "\"Oui s'il vous plaît, je vous le demande poliment\"", suivant: "gardien_test_politesse", effet: { charisme: +2 }, rep: "— S'il vous plaît. Je vous le demande avec respect." },
      { texte: "Le défier en combat", suivant: "COMBAT_chevalier_noir", effet: { courage: +3 }, rep: "— Alors battons-nous !", combat: true, combatId: "chevalier_noir" },
      { texte: "Lui proposer de sortir prendre l'air", suivant: "gardien_promenade", effet: { intelligence: +2, charisme: +2 }, rep: "— Vous voulez pas sortir un peu d'abord ?" },
      { texte: "Lui montrer vos trophées de quête", suivant: "gardien_trophees", effet: { intelligence: +1 }, rep: "— Regardez tout ce que j'ai accompli pour arriver ici." },
      { texte: "Cuisiner quelque chose (cuisinier uniquement)", suivant: "grotte_cuisinier", effet: { charisme: +4 }, rep: "Vous sortez vos ustensiles.", classeRequise: "cuisinier" },
    ]
  },

  gardien_test_politesse: {
    id: "gardien_test_politesse", lieu: "La Grotte du Graal",
    texte: [
      "Le gardien vous observe longuement.",
      "— Vous êtes poli. C'est rare. C'est bien.",
      "— Merci.",
      "— Mais la politesse seule ne suffit plus. Trop de gens ont été polis sans rien valoir.",
      "Il dégaine une épée gigantesque.",
      "— Le vrai gardien du Graal, ce n'est pas moi. C'est ce qui se cache derrière cette porte.",
      "Une porte de pierre s'ouvre dans un grondement.",
      "— Si vous voulez le Graal, affrontez le Gardien Ultime. Moi je ne fais que l'accueil.",
    ],
    choix: [
      { texte: "Franchir la porte vers le Gardien Ultime", suivant: "boss_intro", effet: { courage: +2 }, rep: "Vous avancez vers la porte." },
    ]
  },

  gardien_trophees: {
    id: "gardien_trophees", lieu: "La Grotte du Graal",
    texte: [
      "Vous étalez vos trophées de quête devant le gardien.",
      "Il les examine un par un.",
      "— Vous avez fait du chemin. Vraiment.",
      "— Alors je peux prendre le Graal ?",
      "— Non. Mais vous avez prouvé que vous êtes digne d'affronter le vrai gardien.",
      "Une porte de pierre s'ouvre derrière lui.",
      "— Le Gardien Ultime vous attend. Bonne chance. Vous en aurez besoin.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { courage: +1 }, rep: "Vous franchissez la porte." },
    ]
  },

  boss_intro: {
    id: "boss_intro", lieu: "Le Sanctuaire du Graal",
    texte: [
      "La salle derrière la porte est gigantesque. Des colonnes anciennes. Une lumière dorée venue de nulle part.",
      "Au centre, une silhouette encapuchonnée flotte au-dessus du sol.",
      "Elle se retourne lentement.",
      "— Encore un chercheur de Graal, dit une voix d'outre-tombe.",
      "Le capuchon tombe.",
      "C'est... un vieil homme parfaitement normal. Avec des lunettes. Et un cardigan.",
      "— Bonjour. Je suis le Gardien Ultime. Gérard, pour les intimes.",
      "— ...Gérard ?",
      "— Oui. C'est moins impressionnant que prévu, je sais. Mais je garde le vrai Graal depuis 1000 ans. Et je ne le cède à personne sans un véritable affrontement.",
      "Il lève les mains. La salle se met à trembler.",
      "— Montrez-moi votre valeur. Pour de vrai cette fois.",
    ],
    choix: [
      { texte: "Affronter Gérard, le Gardien Ultime", suivant: "graal_final", effet: { courage: +3 }, rep: "— Très bien Gérard. En garde !", combat: true, combatId: "gardien_ultime" },
      { texte: "Tenter de raisonner Gérard", suivant: "boss_raison", effet: { intelligence: +2 }, rep: "— Attendez. On peut pas juste... discuter ?" },
    ]
  },

  boss_raison: {
    id: "boss_raison", lieu: "Le Sanctuaire du Graal",
    texte: [
      "— Discuter ? dit Gérard.",
      "— Oui. Vous gardez ça depuis 1000 ans. Vous êtes pas fatigué ?",
      "Gérard baisse les mains.",
      "— ...Si. Terriblement.",
      "— Alors pourquoi continuer ?",
      "— Parce que personne n'a jamais demandé. Tout le monde veut juste se battre.",
      "Il soupire.",
      "— Mais les règles sont les règles. Je ne peux céder le Graal qu'à quelqu'un qui me vainc. C'est magique. C'est contraignant. C'est mal pensé, je sais.",
      "— Et si je vous bats vraiment ?",
      "— Alors vous êtes libre. Et moi aussi. Battez-vous bien.",
    ],
    choix: [
      { texte: "Affronter Gérard pour le libérer", suivant: "graal_final", effet: { charisme: +3, courage: +2 }, rep: "— Alors je vais vous libérer, Gérard. En garde !", combat: true, combatId: "gardien_ultime" },
    ]
  },

  graal_final: {
    id: "graal_final", lieu: "Le Sanctuaire du Graal",
    texte: [
      "Gérard s'effondre à genoux, vaincu mais souriant.",
      "— Enfin... enfin quelqu'un d'assez fort.",
      "La lumière dorée s'intensifie.",
      "Le vrai Graal apparaît sur un autel. Il est bien plus beau que la copie de l'entrée.",
      "— Prenez-le, dit Gérard. Vous l'avez mérité. Vraiment mérité.",
      "Il commence à se dissoudre dans la lumière, libéré après 1000 ans.",
      "— Et dites à Arthur... dites-lui que Gérard le salue.",
      "Il disparaît dans un sourire paisible.",
      "Vous prenez le vrai Graal. Il est chaud, vivant, presque vibrant.",
      "Vous l'avez. Le véritable Saint Graal.",
    ],
    choix: [
      { texte: "Rentrer à Camelot en héros", suivant: "graal_trouve", effet: { courage: +3, charisme: +3 }, rep: "Vous sortez de la grotte, le Graal en main.", item: "🏆 LE VRAI SAINT GRAAL" },
    ]
  },

  grotte_cuisinier: {
    id: "grotte_cuisinier", lieu: "La Grotte du Graal",
    texte: [
      "Vous sortez vos ustensiles de votre sac.",
      "Le gardien vous regarde.",
      "— Qu'est-ce que vous faites ?",
      "— Je cuisine. Vous avez mangé quoi depuis 200 ans ?",
      "Long silence.",
      "— Des... des baies. Des champignons.",
      "— 200 ans de champignons et de baies.",
      "— Oui.",
      "— Asseyez-vous.",
      "Vous cuisinez avec ce que vous avez dans votre sac. Ça sent bon dans la grotte.",
      "Le gardien mange. Il ne dit rien pendant un long moment.",
      "— C'est la première vraie nourriture depuis... je sais plus.",
      "Il vous regarde différemment.",
      "— Vous savez cuisiner. C'est plus que la plupart. Je vais vous ouvrir la porte du vrai gardien.",
      "Il se lève, repu pour la première fois depuis 200 ans.",
      "— Le Gardien Ultime garde le vrai Graal. Mais il sera moins coriace si vous lui apportez à manger aussi. Tenez.",
      "Il ouvre la porte de pierre.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { charisme: +3, pv: +5 }, rep: "Vous avancez, vos ustensiles prêts.", item: "🍲 Repas pour le Gardien Ultime" },
    ]
  },



  gardien_promenade: {
    id: "gardien_promenade", lieu: "La Grotte du Graal",
    texte: [
      "— Prendre l'air.",
      "— Ouais. Depuis 200 ans vous avez pas vu le ciel.",
      "Le gardien baisse sa garde, touché.",
      "— Vous êtes... vous êtes la première personne gentille depuis longtemps.",
      "Vous sortez tous les deux. Il voit le lac, la forêt, le ciel. Il pleure.",
      "— Merci. Vraiment. Je vais vous aider.",
      "— M'aider ?",
      "— Le vrai Graal est gardé par le Gardien Ultime. Mais je vais vous ouvrir la porte. Et vous donner un conseil : il déteste se battre. Mais les règles l'y obligent.",
      "Il ouvre la porte de pierre.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { charisme: +3, pv: +5 }, rep: "Vous avancez, le cœur léger.", item: "🤝 Gratitude du Gardien" },
    ]
  },

  gardien_existentiel: {
    id: "gardien_existentiel", lieu: "La Grotte du Graal",
    texte: [
      "— Je... je sais pas.",
      "— Vous savez pas.",
      "— On m'a dit 'garde ça'. J'ai obéi. Depuis 200 ans.",
      "— Personne est revenu vérifier ?",
      "— Non. Et honnêtement je suis qu'un intermédiaire. Le vrai Graal est plus loin.",
      "Il s'écarte, presque soulagé de parler à quelqu'un.",
      "— Derrière cette porte. Le Gardien Ultime. Lui il garde le vrai depuis 1000 ans. Moi à côté je suis un débutant.",
      "Il ouvre la porte de pierre.",
      "— Allez-y. Et si vous le battez, vous nous libérez tous les deux.",
    ],
    choix: [
      { texte: "Avancer vers le Gardien Ultime", suivant: "boss_intro", effet: { intelligence: +3 }, rep: "Vous franchissez la porte.", item: "💭 Confidence du Gardien" },
    ]
  },

  graal_trouve: {
    id: "graal_trouve", lieu: "La Route du Retour",
    texte: [
      "Vous tenez le Graal.",
      "Il brille. Il est chaud dans vos mains.",
      "Grisou vous attend. Il a l'air légèrement impressionné.",
      "Sur la route du retour, vous croisez Merlin qui court toujours.",
      "Il s'arrête. Voit le Graal.",
      "— Ah. Vous l'avez trouvé.",
      "— Oui.",
      "— Bien. J'avais une prophétie là-dessus mais je l'avais perdue.",
      "Il repart en courant.",
    ],
    choix: [
      { texte: "Rentrer à Camelot triomphalement", suivant: "retour_kaamelott", effet: { courage: +2 }, rep: "Vous galopez vers Camelot." },
    ]
  },

  retour_kaamelott: {
    id: "retour_kaamelott", lieu: "La Salle de la Table Ronde",
    texte: [
      "Vous entrez dans la Salle de la Table Ronde.",
      "Tout le monde est là. Arthur lève les yeux.",
      "Vous posez le Graal sur la table.",
      "Silence.",
      "Lancelot le regarde. Perceval se lève pour mieux voir. Bohort chuchote.",
      "Léodagan croise les bras. Le Père Blaise prend des notes frénétiquement.",
      "Arthur prend le Graal. Le retourne dans tous les sens.",
      "— C'est le Graal.",
      "— Oui Sire.",
      "— Alors... on fait quoi maintenant avec ?",
      "— ...J'avais pas pensé à ça.",
    ],
    choix: [
      { texte: "Voir la fin", suivant: "FIN", effet: {}, rep: "" },
    ],
    fin: true, finType: "bonne"
  },

  // ===== ROMANCE DEMETRA (TAVERNE) =====
  demetra_intro: {
    id: "demetra_intro", lieu: "Taverne du Sanglier Triste",
    texteMemoire: {
      cle: "demetra",
      texte: [
        "Demetra vous reconnaît immédiatement.",
        "— Ah, c'est encore vous.",
        "— Bonjour Demetra.",
        "— Vous revenez toujours pas avec le Graal je parie.",
        "— ...Pas encore.",
        "— Évidemment. Allez, qu'est-ce que je vous sers cette fois ?",
        "Mais elle a un sourire un peu plus chaleureux que la première fois.",
      ]
    },
    texte: [
      "Demetra pose son torchon. Elle a un sourire en coin et l'air de quelqu'un qui en a vu d'autres.",
      "— Depuis dix ans. J'ai vu passer trois cents chevaliers en quête du Graal.",
      "— Et alors ?",
      "— Alors aucun l'a trouvé. Mais beaucoup ont trouvé le fond de leur chope.",
      "Elle vous regarde avec une lueur amusée.",
      "— Vous avez l'air différent. Ou alors c'est la lumière. C'est probablement la lumière.",
    ],
    choix: [
      { texte: "Tenter une approche charmeuse", suivant: "demetra_drague", effet: { charisme: +1 }, rep: "— Peut-être que je reviendrai vous le raconter, ce Graal." },
      { texte: "Rester professionnel", suivant: "demetra_pro", effet: { intelligence: +1 }, rep: "— Vous auriez des infos sur cette grotte ?" },
      { texte: "Lui offrir une chope", suivant: "demetra_chope", effet: { charisme: +2 }, rep: "— Je vous offre un verre ?" },
    ]
  },

  demetra_drague: {
    id: "demetra_drague", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Me le raconter ? dit Demetra.",
      "— Oui. Autour d'un verre. Quand je serai un héros.",
      "Elle vous regarde longuement.",
      "Puis elle éclate de rire.",
      "— Vous savez combien de fois j'ai entendu ça cette semaine ?",
      "— ...Beaucoup ?",
      "— Quatre. Et on est mardi.",
      "Mais elle sourit quand même.",
      "— Revenez avec le Graal. On verra. Pour l'instant vous êtes juste un chevalier de plus avec un beau discours.",
      "Lancelot, accoudé au bar deux tabourets plus loin, lève sa chope vers vous d'un air complice.",
      "— Bien tenté, murmure-t-il.",
    ],
    choix: [
      { texte: "Promettre de revenir avec le Graal", suivant: "foret", effet: { charisme: +3, courage: +2 }, rep: "— Vous allez voir. Je reviendrai.", item: "💕 Promesse à Demetra" },
      { texte: "Battre en retraite dignement", suivant: "foret", effet: { lachete: +1 }, rep: "— Bon. Je... je vais y aller." },
    ]
  },

  demetra_pro: {
    id: "demetra_pro", lieu: "Taverne du Sanglier Triste",
    texte: [
      "— Direct. J'aime bien.",
      "Demetra se penche.",
      "— La grotte est à l'est. Mais avant y'a Merlin qui bloque le passage avec une de ses énigmes débiles.",
      "— Merlin ?",
      "— Ouais. Il s'ennuie. Il fait passer des tests à tout le monde. Personne comprend ses questions.",
      "— Et le gardien ?",
      "— Pointilleux. Très pointilleux. Faut arriver préparé. Les mains vides ça marche pas.",
      "Elle vous fait un clin d'œil.",
      "— Et si vous revenez vivant, payez-moi un verre.",
    ],
    choix: [
      { texte: "La remercier et partir", suivant: "foret", effet: { intelligence: +3, charisme: +1 }, rep: "— Merci Demetra. Vraiment.", item: "💬 Tuyau de Demetra (Merlin + gardien exigeant)" },
    ]
  },

  demetra_chope: {
    id: "demetra_chope", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Demetra accepte la chope. Elle s'assoit en face de vous.",
      "— Un chevalier qui offre un verre à la serveuse. C'est nouveau.",
      "Vous discutez. Elle est drôle, vive, et connaît tous les ragots du royaume.",
      "— Vous savez que la Reine Guenièvre fait tourner le pays toute seule pendant qu'Arthur cherche sa coupe ?",
      "— On me l'a dit.",
      "— Et que Lancelot est amoureux d'elle depuis des années mais qu'il ose rien dire ?",
      "— ...Non ça je savais pas.",
      "— Voilà. Maintenant vous savez. Buvez.",
      "C'est un bon moment. Simple. Humain.",
    ],
    choix: [
      { texte: "Trinquer et partir le cœur léger", suivant: "foret", effet: { charisme: +2, pv: +3 }, rep: "— À la vôtre, Demetra.", item: "🍻 Souvenir d'un bon moment", cervoise: true },
    ]
  },

  // ===== IVRESSE - GAME OVER =====
  trop_bourre: {
    id: "trop_bourre", lieu: "Taverne du Sanglier Triste",
    texte: [
      "Vous commandez votre quatrième cervoise.",
      "C'est... c'est une de trop.",
      "La taverne tourne. Demetra a maintenant trois visages. Tous souriants.",
      "— Je crois que ça suffit, dit-elle. Les trois.",
      "Vous tentez de vous lever pour partir à la quête.",
      "Vous vous rasseyez immédiatement.",
      "— Le Graal... vous marmonnez. Le Graal m'attend...",
      "— Le Graal attendra demain, dit Demetra en vous retirant la chope.",
      "Vous posez votre tête sur la table.",
      "Le lendemain, vous vous réveillez avec un mal de crâne carabiné et Arthur qui a déjà envoyé quelqu'un d'autre.",
      "GAME OVER — Vous avez sombré à la taverne. Le Graal restera un mystère, mais la cervoise était bonne.",
    ],
    choix: [
      { texte: "Recommencer (et boire moins)", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "neutre"
  },

  // ===== ROMANCE DAME DU LAC =====
  dame_romance: {
    id: "dame_romance", lieu: "Le Lac Sacré",
    texte: [
      "— Vous êtes... vous êtes vraiment belle, vous dites. Dans la brume. Avec l'épée.",
      "La Dame du Lac vous regarde.",
      "— Je suis dans l'eau depuis 200 ans. Je suis fripée comme un vieux parchemin.",
      "— Non mais... la lumière...",
      "— C'est toujours la lumière avec vous les chevaliers.",
      "Mais elle sourit légèrement.",
      "— Écoutez. Vous êtes gentil. Mais je suis une entité mystique liée à ce lac pour l'éternité.",
      "— Et... ça laisse de la place pour... ?",
      "— Non. Ça laisse pas de place. Mais c'est mignon.",
      "Elle replonge à moitié, juste les yeux au-dessus de l'eau.",
      "— Allez chercher votre Graal, beau parleur.",
    ],
    choix: [
      { texte: "Partir vers la grotte, un peu gêné", suivant: "merlin_epreuve", effet: { charisme: +2, incomprehension: +1 }, rep: "— Bon. Je... oui. Le Graal.", item: "💧 Sourire de la Dame du Lac" },
    ]
  },

  // ===== EPREUVE DE MERLIN (avant la grotte) =====
  merlin_epreuve: {
    id: "merlin_epreuve", lieu: "L'Entrée de la Grotte",
    texte: [
      "Devant la grotte, une silhouette agitée fait les cent pas.",
      "C'est Merlin. Il s'arrête net en vous voyant.",
      "— AH ! Enfin quelqu'un ! Vous tombez bien.",
      "— Vous gardez la grotte ?",
      "— Non. Enfin oui. Enfin... je m'ennuyais. Alors j'ai décidé de faire passer une épreuve à quiconque veut entrer.",
      "— Quelle épreuve ?",
      "— Une énigme ! La plus retorse que j'aie jamais conçue !",
      "Il se racle la gorge solennellement.",
      "— 'Je parle sans bouche, j'entends sans oreilles, je n'ai pas de corps, mais je prends vie avec le vent.' Qu'est-ce que c'est ?",
    ],
    choix: [
      { texte: "\"Un écho\"", suivant: "merlin_reussi", effet: { intelligence: +3 }, rep: "— Un écho." },
      { texte: "\"Un fantôme\"", suivant: "merlin_rate", effet: { incomprehension: +1 }, rep: "— Un fantôme ?" },
      { texte: "\"Vous, quand vous parlez pour rien dire\"", suivant: "merlin_vexe", effet: { charisme: +2 }, rep: "— Vous, quand vous parlez pour rien dire ?" },
      { texte: "Tenter de passer en force pendant qu'il réfléchit", suivant: "merlin_force", effet: { courage: +2, lachete: -1 }, rep: "Vous tentez de filer discrètement." },
    ]
  },

  merlin_reussi: {
    id: "merlin_reussi", lieu: "L'Entrée de la Grotte",
    texte: [
      "Merlin se fige.",
      "— ...Un écho.",
      "— Oui.",
      "— C'est... c'est exact.",
      "Il a l'air sincèrement déçu.",
      "— Personne trouve jamais. J'avais préparé tout un speech sur l'échec.",
      "— Désolé.",
      "— Non, non, c'est bien. C'est rafraîchissant. Allez-y. Le gardien vous attend.",
      "Il s'écarte, puis se ravise.",
      "— Attention par contre. Le gardien est devenu très exigeant. Il en a marre des gens mal préparés.",
    ],
    choix: [
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { intelligence: +2 }, rep: "Vous entrez, confiant.", item: "🧙 Respect de Merlin" },
    ]
  },

  merlin_rate: {
    id: "merlin_rate", lieu: "L'Entrée de la Grotte",
    texte: [
      "— Un fantôme ? répète Merlin.",
      "— ...Oui ?",
      "— Non.",
      "Il a l'air ravi.",
      "— ENFIN ! Quelqu'un qui se trompe ! J'ai préparé un speech !",
      "Il déroule un parchemin de deux mètres.",
      "— 'L'échec n'est que le premier pas vers...'",
      "— C'était un écho c'est ça ?",
      "— ...Oui. Mais laissez-moi finir mon speech.",
      "Vous l'écoutez pendant dix minutes. Il est très investi.",
      "— Bon. Vous pouvez entrer. Merci pour le speech.",
    ],
    choix: [
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { incomprehension: +2 }, rep: "Vous entrez enfin." },
    ]
  },

  merlin_vexe: {
    id: "merlin_vexe", lieu: "L'Entrée de la Grotte",
    texte: [
      "Merlin reste bouche bée.",
      "— ...Pardon ?",
      "— Vous parlez beaucoup pour pas dire grand-chose. C'est un peu vous l'écho.",
      "Long silence.",
      "Puis Merlin éclate de rire.",
      "— HA ! C'est vrai ! C'est tellement vrai !",
      "Il s'essuie une larme.",
      "— Ça fait 400 ans que personne m'avait dit ça. Allez-y. Vous l'avez mérité rien que pour le culot.",
      "— C'était pas la bonne réponse pourtant.",
      "— Non. Mais c'était la meilleure.",
    ],
    choix: [
      { texte: "Entrer dans la grotte", suivant: "grotte", effet: { charisme: +3 }, rep: "Vous entrez avec un sourire.", item: "😏 Complicité de Merlin" },
    ]
  },

  merlin_force: {
    id: "merlin_force", lieu: "L'Entrée de la Grotte",
    texte: [
      "Vous tentez de vous faufiler pendant qu'il réfléchit à sa propre énigme.",
      "Merlin lève la main sans même vous regarder.",
      "Vous vous retrouvez collé au plafond de la grotte.",
      "— On passe pas l'épreuve de Merlin en trichant, dit-il calmement.",
      "— ...Je peux redescendre ?",
      "— Répondez à l'énigme d'abord.",
      "Suspendu la tête en bas, vous réfléchissez.",
    ],
    choix: [
      { texte: "\"Un écho !\"", suivant: "merlin_reussi", effet: { intelligence: +1 }, rep: "— UN ÉCHO ! C'est un écho !" },
    ]
  },

  fuite: {
    id: "fuite", lieu: "Nulle Part",
    texte: [
      "Vous fuyez. Longtemps.",
      "Vous vous retrouvez dans un marché. Vous achetez une saucisse. Elle est bonne.",
      "Trois semaines plus tard, Arthur reçoit votre lettre de démission.",
      "Vous avez ouvert une boulangerie. Ça marche bien.",
      "GAME OVER — Vous avez abandonné la quête pour une saucisse.",
    ],
    choix: [{ texte: "Recommencer", suivant: "RESTART", effet: {}, rep: "" }],
    fin: true, finType: "neutre"
  },
};
