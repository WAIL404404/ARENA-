export type CategoryId = 'gaming' | 'abonnements' | 'cartes' | 'ia' | 'logiciels' | 'boost'

export type Delivery = 'instant' | 'express' | 'activation'

export type OptionValue = {
  id: string
  label: string
  price?: number
  delta?: number
  note?: string
  tag?: string
}

export type OptionGroup = {
  id: string
  label: string
  hint?: string
  main?: boolean
  values: OptionValue[]
}

export type Product = {
  slug: string
  name: string
  brand: string
  category: CategoryId
  tagline: string
  description: string
  rating: number
  reviews: number
  sold: number
  delivery: Delivery
  accent: 'lime' | 'violet' | 'coral' | 'sky' | 'sun' | 'ink'
  glyph: string
  featured?: boolean
  badge?: string
  options: OptionGroup[]
  includes: string[]
}

type MainRow = [id: string, label: string, price: number, tag?: string]
type AddRow = [id: string, label: string, delta: number, note?: string]

function main(label: string, rows: MainRow[], hint?: string): OptionGroup {
  return {
    id: 'montant',
    label,
    hint,
    main: true,
    values: rows.map(([id, label, price, tag]) => ({ id, label, price, tag })),
  }
}

function add(id: string, label: string, rows: AddRow[], hint?: string): OptionGroup {
  return {
    id,
    label,
    hint,
    values: rows.map(([id, label, delta, note]) => ({ id, label, delta, note })),
  }
}

export const categories: {
  id: CategoryId
  name: string
  short: string
  blurb: string
  glyph: string
  accent: Product['accent']
}[] = [
  {
    id: 'gaming',
    name: 'Gaming & Top-ups',
    short: 'Gaming',
    blurb: 'Diamants, UC, V-Bucks, Robux et points in-game pour tous les jeux qui comptent.',
    glyph: '01',
    accent: 'lime',
  },
  {
    id: 'abonnements',
    name: 'Abonnements',
    short: 'Abonnements',
    blurb: 'Netflix, Spotify, Shahid, Game Pass… des comptes et codes prêts à streamer.',
    glyph: '02',
    accent: 'violet',
  },
  {
    id: 'cartes',
    name: 'Cartes cadeaux',
    short: 'Cartes',
    blurb: 'Google Play, Apple, PlayStation, Steam : les codes qui débloquent tout.',
    glyph: '03',
    accent: 'coral',
  },
  {
    id: 'ia',
    name: 'Outils IA',
    short: 'IA',
    blurb: 'ChatGPT Plus, Claude Pro, Midjourney, Cursor — la boîte à outils des builders.',
    glyph: '04',
    accent: 'sky',
  },
  {
    id: 'logiciels',
    name: 'Logiciels',
    short: 'Logiciels',
    blurb: 'Licences Windows, Office, Adobe, CapCut : des clés officielles, pas des tests.',
    glyph: '05',
    accent: 'sun',
  },
  {
    id: 'boost',
    name: 'Boost réseaux',
    short: 'Boost',
    blurb: 'Followers, vues, membres : de la visibilité livrée progressivement et proprement.',
    glyph: '06',
    accent: 'coral',
  },
]

const support = ['Livraison sur WhatsApp + email', 'Support 7j/7 en darija, FR & EN', 'Garantie remplacement sous 24h']

export const products: Product[] = [
  // ---------------------------------------------------------------- GAMING
  {
    slug: 'free-fire-diamonds',
    name: 'Free Fire — Diamants',
    brand: 'Garena',
    category: 'gaming',
    tagline: 'Recharge instantanée par ID joueur',
    description:
      "Top-up de diamants Free Fire livré directement sur votre ID, sans mot de passe. Choisissez la quantité, envoyez votre ID, et les diamants tombent sur le compte en moins de deux minutes. Idéal pour un passe de combat, une caisse ou un personnage.",
    rating: 4.9,
    reviews: 2148,
    sold: 45210,
    delivery: 'instant',
    accent: 'lime',
    glyph: 'FF',
    featured: true,
    badge: 'Top vente',
    options: [
      main('Diamants', [
        ['100', '110 💎', 17],
        ['220', '220 💎', 33, 'Populaire'],
        ['355', '355 💎', 52],
        ['610', '610 💎', 88, 'Meilleur prix'],
        ['1090', '1 090 💎', 155],
        ['2200', '2 200 💎', 305],
        ['5600', '5 600 💎', 760],
      ]),
      add('region', 'Serveur', [
        ['mena', 'MENA / Maroc', 0],
        ['global', 'Global', 0],
      ]),
      add('mode', 'Mode de livraison', [
        ['id', 'ID joueur (sans login)', 0, 'Recommandé'],
        ['login', "Connexion à l'account", 10, 'Si vous préférez'],
      ]),
    ],
    includes: ['Diamants envoyés sur votre ID', ...support],
  },
  {
    slug: 'pubg-mobile-uc',
    name: 'PUBG Mobile — UC',
    brand: 'Level Infinite',
    category: 'gaming',
    tagline: 'UC rechargés sur votre UC-ID',
    description:
      "Unknown Cash pour PUBG Mobile, livrés sur votre UC-ID en quelques secondes. Parfait pour le Royale Pass, les caisses et les tenues mythiques. Aucun accès à votre compte n'est nécessaire.",
    rating: 4.9,
    reviews: 1793,
    sold: 38740,
    delivery: 'instant',
    accent: 'sun',
    glyph: 'UC',
    featured: true,
    options: [
      main('Pack UC', [
        ['60', '60 UC', 13],
        ['325', '325 UC', 64, 'Populaire'],
        ['660', '660 UC', 128],
        ['1800', '1 800 UC', 340],
        ['3850', '3 850 UC', 690],
        ['8100', '8 100 UC', 1420],
      ]),
      add('platform', 'Plateforme', [
        ['android', 'Android', 0],
        ['ios', 'iOS', 12],
      ]),
    ],
    includes: ['Recharge sur UC-ID', ...support],
  },
  {
    slug: 'fortnite-vbucks',
    name: 'Fortnite — V-Bucks',
    brand: 'Epic Games',
    category: 'gaming',
    tagline: 'Codes Epic, toutes plateformes',
    description:
      'V-Bucks pour la boutique d’objets Fortnite. Nous livrons un code Epic Games à redeem sur votre compte, compatible PC, PlayStation, Xbox et Switch selon le format choisi.',
    rating: 4.8,
    reviews: 642,
    sold: 9130,
    delivery: 'express',
    accent: 'violet',
    glyph: 'VB',
    options: [
      main('Montant', [
        ['1000', '1 000 V-Bucks', 95],
        ['2800', '2 800 V-Bucks', 250, 'Populaire'],
        ['5000', '5 000 V-Bucks', 425],
        ['13500', '13 500 V-Bucks', 1080],
      ]),
      add('platform', 'Plateforme', [
        ['global', 'Code global (PC / Console)', 0],
        ['ps', 'PlayStation Store', 15],
        ['xbox', 'Xbox', 15],
      ]),
    ],
    includes: ['Code Epic Games', 'Guide de redeem', 'Support 7j/7'],
  },
  {
    slug: 'roblox-robux',
    name: 'Roblox — Robux',
    brand: 'Roblox',
    category: 'gaming',
    tagline: 'Robux via gift card ou groupe',
    description:
      "Des Robux pour vos avatars, jeux et passes. Livraison par carte cadeau Roblox ou via payout de groupe — vous choisissez la méthode qui correspond à votre compte.",
    rating: 4.7,
    reviews: 908,
    sold: 15230,
    delivery: 'express',
    accent: 'coral',
    glyph: 'RBX',
    options: [
      main('Robux', [
        ['400', '400 Robux', 45],
        ['800', '800 Robux', 86, 'Populaire'],
        ['1700', '1 700 Robux', 178],
        ['4500', '4 500 Robux', 460],
        ['10000', '10 000 Robux', 980],
      ]),
      add('method', 'Méthode', [
        ['gift', 'Carte cadeau', 0],
        ['group', 'Payout de groupe', 0, 'Robux en 5-7 j'],
      ]),
    ],
    includes: ['Code / payout Roblox', 'Guide illustré', 'Support 7j/7'],
  },
  {
    slug: 'mobile-legends-diamonds',
    name: 'Mobile Legends — Diamants',
    brand: 'Moonton',
    category: 'gaming',
    tagline: 'Diamants MLBB par ID + zone',
    description:
      'Recharge de diamants Mobile Legends: Bang Bang via votre ID et votre zone. Livraison automatique, sans partage de mot de passe.',
    rating: 4.8,
    reviews: 512,
    sold: 8740,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'ML',
    options: [
      main('Diamants', [
        ['86', '86 💎', 17],
        ['172', '172 💎', 33],
        ['257', '257 💎', 48, 'Populaire'],
        ['706', '706 💎', 130],
        ['2195', '2 195 💎', 395],
      ]),
      add('server', 'Serveur', [
        ['mena', 'MENA', 0],
        ['sea', 'Asie du Sud-Est', 0],
      ]),
    ],
    includes: ['Diamants sur votre ID', ...support],
  },
  {
    slug: 'call-of-duty-cp',
    name: 'Call of Duty Mobile — CP',
    brand: 'Activision',
    category: 'gaming',
    tagline: 'CP pour le Battle Pass & caisses',
    description:
      'Call of Duty Points rechargés sur votre compte COD Mobile. De quoi craquer pour l’arme mythique du moment sans passer par la carte bancaire.',
    rating: 4.7,
    reviews: 356,
    sold: 6120,
    delivery: 'instant',
    accent: 'lime',
    glyph: 'CP',
    options: [
      main('Points CP', [
        ['80', '80 CP', 15],
        ['420', '420 CP', 74, 'Populaire'],
        ['880', '880 CP', 152],
        ['2400', '2 400 CP', 400],
      ]),
      add('mode', 'Mode', [
        ['id', 'ID joueur', 0],
        ['login', 'Connexion', 10],
      ]),
    ],
    includes: ['CP sur votre compte', ...support],
  },
  {
    slug: 'genshin-crystals',
    name: 'Genshin Impact — Cristaux Genesis',
    brand: 'HoYoverse',
    category: 'gaming',
    tagline: 'Cristaux + Welkin Moon',
    description:
      'Cristaux Genesis et Bénédiction de la Lune pour Genshin Impact, crédités sur votre UID sur le serveur choisi. Livraison rapide, aucun mot de passe demandé.',
    rating: 4.8,
    reviews: 289,
    sold: 4980,
    delivery: 'express',
    accent: 'sky',
    glyph: 'GI',
    options: [
      main('Offre', [
        ['60', '60 cristaux', 18],
        ['330', '330 cristaux', 90, 'Populaire'],
        ['1090', '1 090 cristaux', 290],
        ['2240', '2 240 cristaux', 590],
        ['welkin', 'Welkin Moon (30 j)', 75],
      ]),
      add('server', 'Serveur', [
        ['eu', 'Europe', 0],
        ['asia', 'Asie', 0],
        ['usa', 'Amérique', 0],
      ]),
    ],
    includes: ['Crédit sur votre UID', ...support],
  },
  {
    slug: 'valorant-points',
    name: 'Valorant — Points VP',
    brand: 'Riot Games',
    category: 'gaming',
    tagline: 'Skins & battle pass, toutes régions',
    description:
      'VP pour la boutique Valorant : skins, couteaux, battle pass. Fournissez Riot ID et tag, on crédite votre compte sur la région choisie.',
    rating: 4.7,
    reviews: 198,
    sold: 3120,
    delivery: 'express',
    accent: 'coral',
    glyph: 'VP',
    options: [
      main('Points VP', [
        ['475', '475 VP', 55],
        ['1000', '1 000 VP', 108, 'Populaire'],
        ['2050', '2 050 VP', 215],
        ['3650', '3 650 VP', 380],
      ]),
      add('region', 'Région', [
        ['eu', 'Europe', 0],
        ['na', 'Amérique du Nord', 0],
        ['mena', 'MENA', 0],
      ]),
    ],
    includes: ['Crédit sur Riot ID', ...support],
  },
  {
    slug: 'ea-fc-points',
    name: 'EA SPORTS FC — FC Points',
    brand: 'EA Sports',
    category: 'gaming',
    tagline: 'Ultimate Team, packs et drafts',
    description:
      'FC Points pour EA SPORTS FC 26 sur Ultimate Team. Compatible PC, PlayStation et Xbox. Ouvrez les packs qui feront la différence en Division Rivals.',
    rating: 4.6,
    reviews: 164,
    sold: 2740,
    delivery: 'express',
    accent: 'lime',
    glyph: 'FC',
    options: [
      main('FC Points', [
        ['1050', '1 050 points', 108],
        ['2800', '2 800 points', 280, 'Populaire'],
        ['5900', '5 900 points', 560],
      ]),
      add('platform', 'Plateforme', [
        ['ps', 'PlayStation', 0],
        ['xbox', 'Xbox', 0],
        ['pc', 'PC / Steam', 0],
      ]),
    ],
    includes: ['Points sur votre compte EA', 'Guide anti-erreur', 'Support 7j/7'],
  },
  {
    slug: 'clash-of-clans-gems',
    name: 'Clash of Clans — Gemmes',
    brand: 'Supercell',
    category: 'gaming',
    tagline: 'Gemmes par Player Tag',
    description:
      'Gemmes Clash of Clans livrées sur votre Player Tag. Pour finir un hôtel de ville, accélérer les constructions ou offrir un pass.',
    rating: 4.8,
    reviews: 421,
    sold: 7120,
    delivery: 'instant',
    accent: 'sun',
    glyph: 'CoC',
    options: [
      main('Gemmes', [
        ['500', '500 gemmes', 30],
        ['1200', '1 200 gemmes', 66, 'Populaire'],
        ['2500', '2 500 gemmes', 132],
        ['6500', '6 500 gemmes', 325],
      ]),
      add('pack', 'Bonus', [
        ['none', 'Aucun', 0],
        ['pass', 'Gold Pass ajouté', 55, 'Mensuel'],
      ]),
    ],
    includes: ['Gemmes sur Player Tag', ...support],
  },
  {
    slug: 'brawl-stars-gems',
    name: 'Brawl Stars — Gemmes',
    brand: 'Supercell',
    category: 'gaming',
    tagline: 'Brawlers & pass saisonnier',
    description:
      'Gemmes Brawl Stars créditées sur votre tag. Débloquez le Brawl Pass, les skins et les brawlers qui manquent à votre collection.',
    rating: 4.8,
    reviews: 312,
    sold: 5240,
    delivery: 'instant',
    accent: 'violet',
    glyph: 'BS',
    options: [
      main('Gemmes', [
        ['30', '30 gemmes', 18],
        ['80', '80 gemmes', 43, 'Populaire'],
        ['170', '170 gemmes', 88],
        ['360', '360 gemmes', 180],
      ]),
      add('account', 'Type de compte', [
        ['supercell', 'Supercell ID', 0],
        ['tag', 'Player Tag uniquement', 0],
      ]),
    ],
    includes: ['Gemmes sur votre tag', ...support],
  },
  {
    slug: 'minecraft-java',
    name: 'Minecraft — Java & Bedrock',
    brand: 'Mojang',
    category: 'gaming',
    tagline: 'Compte complet ou code officiel',
    description:
      'Minecraft Java & Bedrock Edition pour PC. Choisissez un compte prêt à jouer ou un code officiel à lier à votre email Microsoft.',
    rating: 4.7,
    reviews: 274,
    sold: 4310,
    delivery: 'express',
    accent: 'lime',
    glyph: 'MC',
    options: [
      main('Édition', [
        ['account', 'Compte complet (Java + Bedrock)', 199, 'Populaire'],
        ['code', 'Code officiel Microsoft', 289],
      ]),
      add('delivery', 'Livraison', [
        ['email', 'Email + mot de passe', 0],
        ['emailpass', 'Avec email récupérable', 35],
      ]),
    ],
    includes: ['Accès complet', 'Email de récupération', 'Garantie 7 jours'],
  },
  {
    slug: 'steam-wallet-ma',
    name: 'Steam Wallet — MAD',
    brand: 'Steam',
    category: 'gaming',
    tagline: 'Crédit Steam en dirhams',
    description:
      'Rechargez votre portefeuille Steam en dirhams et achetez jeux, DLC et inventaire. Code régional Maroc, redeem immédiat.',
    rating: 4.9,
    reviews: 388,
    sold: 6180,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'ST',
    options: [
      main('Montant', [
        ['50', '50 DH', 55],
        ['100', '100 DH', 108, 'Populaire'],
        ['200', '200 DH', 213],
        ['500', '500 DH', 528],
      ]),
      add('region', 'Région du code', [
        ['ma', 'Maroc (MAD)', 0],
        ['us', 'USA (USD)', 18],
      ]),
    ],
    includes: ['Code Steam Wallet', 'Instructions redeem', 'Support 7j/7'],
  },

  // ------------------------------------------------------------ ABONNEMENTS
  {
    slug: 'netflix-premium',
    name: 'Netflix Premium',
    brand: 'Netflix',
    category: 'abonnements',
    tagline: '4K UHD, profils privés',
    description:
      'Abonnement Netflix Premium avec un profil dédié, en 4K UHD. Choisissez la durée et le nombre d’écrans, on active votre accès en quelques minutes.',
    rating: 4.8,
    reviews: 3120,
    sold: 52400,
    delivery: 'express',
    accent: 'coral',
    glyph: 'N',
    featured: true,
    badge: 'Le plus demandé',
    options: [
      main('Durée', [
        ['1', '1 mois', 65],
        ['3', '3 mois', 175, 'Populaire'],
        ['6', '6 mois', 320],
        ['12', '12 mois', 570, 'Meilleur prix'],
      ]),
      add('screens', 'Écrans', [
        ['1', '1 écran', 0],
        ['2', '2 écrans', 30],
        ['4', '4 écrans', 70],
      ]),
      add('type', 'Type de compte', [
        ['shared', 'Partagé (profil privé)', 0],
        ['private', 'Compte 100% privé', 45],
      ]),
    ],
    includes: ['Profil privé + code PIN', '4K UHD sur tous les appareils', 'Garantie pendant toute la durée'],
  },
  {
    slug: 'spotify-premium',
    name: 'Spotify Premium',
    brand: 'Spotify',
    category: 'abonnements',
    tagline: 'Sans pub, téléchargements illimités',
    description:
      'Spotify Premium sur votre propre compte ou via invitation famille. Musique hors-ligne, qualité maximale, sauts illimités.',
    rating: 4.9,
    reviews: 2480,
    sold: 41100,
    delivery: 'express',
    accent: 'lime',
    glyph: 'SP',
    featured: true,
    options: [
      main('Durée', [
        ['1', '1 mois', 45],
        ['3', '3 mois', 120, 'Populaire'],
        ['6', '6 mois', 225],
        ['12', '12 mois', 400, 'Meilleur prix'],
      ]),
      add('plan', 'Formule', [
        ['individual', 'Individuel (votre email)', 0],
        ['family', 'Famille (invitation)', 15],
      ]),
    ],
    includes: ['Activation sur votre email', 'Aucun mot de passe partagé', 'Garantie remplacement'],
  },
  {
    slug: 'shahid-vip',
    name: 'Shahid VIP',
    brand: 'Shahid',
    category: 'abonnements',
    tagline: 'Séries arabes & sport en HD',
    description:
      'Shahid VIP pour binge-watcher les séries arabes, les films et le sport. Activation immédiate sur votre compte Shahid.',
    rating: 4.7,
    reviews: 780,
    sold: 12400,
    delivery: 'express',
    accent: 'violet',
    glyph: 'SH',
    options: [
      main('Durée', [
        ['1', '1 mois', 55],
        ['3', '3 mois', 150, 'Populaire'],
        ['6', '6 mois', 280],
        ['12', '12 mois', 490],
      ]),
      add('type', 'Activation', [
        ['own', 'Sur votre compte', 0],
        ['new', 'Compte neuf fourni', 15],
      ]),
    ],
    includes: ['Activation sur votre compte', 'Full HD + téléchargement', 'Support 7j/7'],
  },
  {
    slug: 'disney-plus',
    name: 'Disney+ Premium',
    brand: 'Disney+',
    category: 'abonnements',
    tagline: 'Marvel, Pixar, Star Wars',
    description:
      'Disney+ Premium en 4K avec profils privés. Toutes les sagas Marvel, Star Wars, Pixar et les séries exclusives, sans coupure.',
    rating: 4.7,
    reviews: 640,
    sold: 9820,
    delivery: 'express',
    accent: 'sky',
    glyph: 'D+',
    options: [
      main('Durée', [
        ['1', '1 mois', 60],
        ['3', '3 mois', 165, 'Populaire'],
        ['6', '6 mois', 300],
        ['12', '12 mois', 540],
      ]),
      add('type', 'Type', [
        ['shared', 'Profil partagé', 0],
        ['private', 'Compte privé', 50],
      ]),
    ],
    includes: ['Profil privé', '4K UHD', 'Garantie sur la durée'],
  },
  {
    slug: 'youtube-premium',
    name: 'YouTube Premium',
    brand: 'YouTube',
    category: 'abonnements',
    tagline: 'Sans pub + YouTube Music',
    description:
      'YouTube Premium sur votre compte Google : zéro publicité, lecture en arrière-plan et YouTube Music inclus. Activation en 10 minutes.',
    rating: 4.8,
    reviews: 1320,
    sold: 23800,
    delivery: 'express',
    accent: 'coral',
    glyph: 'YT',
    options: [
      main('Durée', [
        ['1', '1 mois', 58],
        ['3', '3 mois', 160, 'Populaire'],
        ['6', '6 mois', 300],
        ['12', '12 mois', 550, 'Meilleur prix'],
      ]),
      add('mode', 'Activation', [
        ['invite', 'Invitation famille (votre email)', 0],
        ['own', 'Sur votre compte (login)', 25],
      ]),
    ],
    includes: ['Activation sur votre email', 'YouTube Music inclus', 'Support 7j/7'],
  },
  {
    slug: 'canva-pro',
    name: 'Canva Pro',
    brand: 'Canva',
    category: 'abonnements',
    tagline: 'Templates, IA et export illimité',
    description:
      'Canva Pro pour créer visuels, reels et présentations sans limite. Toutes les fonctionnalités IA, la banque d’images et le kit de marque.',
    rating: 4.9,
    reviews: 1890,
    sold: 31400,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'CV',
    options: [
      main('Durée', [
        ['1', '1 mois', 35],
        ['3', '3 mois', 85, 'Populaire'],
        ['12', '12 mois', 250, 'Meilleur prix'],
      ]),
      add('mode', 'Activation', [
        ['invite', 'Invitation sur votre email', 0],
        ['team', 'Équipe (jusqu’à 5)', 40],
      ]),
    ],
    includes: ['Invitation immédiate', 'Toutes les fonctions Pro', 'Garantie 30 jours'],
  },
  {
    slug: 'xbox-game-pass-ultimate',
    name: 'Xbox Game Pass Ultimate',
    brand: 'Xbox',
    category: 'abonnements',
    tagline: '400+ jeux + EA Play + Cloud',
    description:
      'Game Pass Ultimate pour jouer sur console, PC et cloud. Des centaines de jeux day-one, EA Play et le multiplayer inclus.',
    rating: 4.8,
    reviews: 520,
    sold: 7900,
    delivery: 'express',
    accent: 'lime',
    glyph: 'XGP',
    options: [
      main('Durée', [
        ['1', '1 mois', 105],
        ['3', '3 mois', 300, 'Populaire'],
        ['12', '12 mois', 1020],
      ]),
      add('mode', 'Activation', [
        ['code', 'Code officiel', 0],
        ['account', 'Compte fourni', 15],
      ]),
    ],
    includes: ['Code / compte Game Pass', 'Guide d’activation', 'Support 7j/7'],
  },
  {
    slug: 'ps-plus',
    name: 'PlayStation Plus',
    brand: 'PlayStation',
    category: 'abonnements',
    tagline: 'Essential, Extra ou Premium',
    description:
      'PS Plus pour le jeu en ligne, les jeux mensuels et le catalogue. Choisissez la formule et la durée, on livre un code PSN régional.',
    rating: 4.7,
    reviews: 410,
    sold: 6350,
    delivery: 'express',
    accent: 'sky',
    glyph: 'PS+',
    options: [
      main('Durée', [
        ['1', '1 mois', 95],
        ['3', '3 mois', 260],
        ['12', '12 mois', 890, 'Populaire'],
      ]),
      add('tier', 'Formule', [
        ['essential', 'Essential', 0],
        ['extra', 'Extra (catalogue)', 70],
        ['premium', 'Premium (classiques + cloud)', 110],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['eu', 'Europe', 0],
        ['ma', 'MENA', 0],
      ]),
    ],
    includes: ['Code PSN', 'Instructions redeem', 'Support 7j/7'],
  },
  {
    slug: 'telegram-premium',
    name: 'Telegram Premium',
    brand: 'Telegram',
    category: 'abonnements',
    tagline: 'Badge, stickers et uploads 4 Go',
    description:
      'Telegram Premium sur votre compte : badge, stickers exclusifs, réactions, uploads 4 Go et traduction. Activation par cadeau Telegram en quelques minutes.',
    rating: 4.9,
    reviews: 1460,
    sold: 28700,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'TG',
    featured: true,
    options: [
      main('Durée', [
        ['1', '1 mois', 45],
        ['3', '3 mois', 90, 'Populaire'],
        ['6', '6 mois', 165],
        ['12', '12 mois', 290, 'Meilleur prix'],
      ]),
      add('mode', 'Livraison', [
        ['gift', 'Cadeau Telegram (votre @username)', 0],
        ['stars', 'Via Telegram Stars', 5],
      ]),
    ],
    includes: ['Premium sur votre compte', 'Activation instantanée', 'Support 7j/7'],
  },
  {
    slug: 'crunchyroll-mega',
    name: 'Crunchyroll Mega',
    brand: 'Crunchyroll',
    category: 'abonnements',
    tagline: 'Anime sans pub, simulcast',
    description:
      'Crunchyroll Mega Fan pour tout l’anime en simulcast, sans publicité, avec téléchargement hors-ligne sur 4 appareils.',
    rating: 4.6,
    reviews: 240,
    sold: 3120,
    delivery: 'express',
    accent: 'coral',
    glyph: 'CR',
    options: [
      main('Durée', [
        ['1', '1 mois', 45],
        ['3', '3 mois', 120, 'Populaire'],
        ['12', '12 mois', 390],
      ]),
      add('type', 'Type', [
        ['shared', 'Profil partagé', 0],
        ['private', 'Compte privé', 35],
      ]),
    ],
    includes: ['Profil prêt à l’emploi', 'Sans publicité', 'Garantie sur la durée'],
  },
  {
    slug: 'nordvpn',
    name: 'NordVPN',
    brand: 'Nord Security',
    category: 'abonnements',
    tagline: 'VPN 6 appareils, sans logs',
    description:
      'NordVPN pour débloquer les catalogues, sécuriser le Wi-Fi public et garder vos connexions privées sur 6 appareils.',
    rating: 4.7,
    reviews: 310,
    sold: 5240,
    delivery: 'express',
    accent: 'violet',
    glyph: 'VPN',
    options: [
      main('Durée', [
        ['1', '1 mois', 50],
        ['6', '6 mois', 145],
        ['12', '12 mois', 240, 'Populaire'],
      ]),
      add('mode', 'Livraison', [
        ['account', 'Compte Nord (email + mdp)', 0],
        ['code', 'Code d’activation', 10],
      ]),
    ],
    includes: ['Accès NordVPN', '6 appareils', 'Support 7j/7'],
  },

  // ---------------------------------------------------------------- CARTES
  {
    slug: 'google-play-gift',
    name: 'Google Play — Carte cadeau',
    brand: 'Google Play',
    category: 'cartes',
    tagline: 'Apps, jeux et abonnements',
    description:
      'Carte cadeau Google Play pour payer apps, jeux, films et abonnements. Code régional à redeem directement dans le Play Store.',
    rating: 4.9,
    reviews: 1510,
    sold: 26800,
    delivery: 'instant',
    accent: 'lime',
    glyph: 'GP',
    featured: true,
    options: [
      main('Montant', [
        ['5', '5 $', 58],
        ['10', '10 $', 112, 'Populaire'],
        ['25', '25 $', 275],
        ['50', '50 $', 545],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['fr', 'France', 10],
        ['sa', 'Arabie / MENA', 6],
      ]),
    ],
    includes: ['Code Google Play', 'Guide redeem', 'Support 7j/7'],
  },
  {
    slug: 'apple-gift-card',
    name: 'Apple Gift Card',
    brand: 'Apple',
    category: 'cartes',
    tagline: 'App Store, iCloud, Apple Music',
    description:
      'Carte cadeau Apple pour l’App Store, iCloud+, Apple Music et les achats in-app. Code envoyé immédiatement après paiement.',
    rating: 4.9,
    reviews: 980,
    sold: 17400,
    delivery: 'instant',
    accent: 'ink',
    glyph: 'A',
    options: [
      main('Montant', [
        ['5', '5 $', 60],
        ['10', '10 $', 115, 'Populaire'],
        ['25', '25 $', 280],
        ['50', '50 $', 555],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['fr', 'France', 12],
      ]),
    ],
    includes: ['Code Apple', 'Instructions redeem', 'Support 7j/7'],
  },
  {
    slug: 'playstation-gift-card',
    name: 'PlayStation Store — Carte cadeau',
    brand: 'PlayStation',
    category: 'cartes',
    tagline: 'Jeux, DLC et PS Plus',
    description:
      'Carte PSN pour acheter jeux, DLC, abonnements et contenus PS Store. Code régional, redeem sur console ou via le web.',
    rating: 4.8,
    reviews: 720,
    sold: 12100,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'PSN',
    options: [
      main('Montant', [
        ['10', '10 $', 115],
        ['25', '25 $', 280, 'Populaire'],
        ['50', '50 $', 550],
        ['100', '100 $', 1090],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['fr', 'France', 12],
        ['uk', 'UK', 15],
      ]),
    ],
    includes: ['Code PSN', 'Instructions redeem', 'Support 7j/7'],
  },
  {
    slug: 'xbox-gift-card',
    name: 'Xbox — Carte cadeau',
    brand: 'Xbox',
    category: 'cartes',
    tagline: 'Store Xbox & Game Pass',
    description:
      'Crédit Xbox pour jeux, DLC, Game Pass et applications. Code à redeem sur la console ou sur le site Microsoft.',
    rating: 4.8,
    reviews: 540,
    sold: 9100,
    delivery: 'instant',
    accent: 'lime',
    glyph: 'XB',
    options: [
      main('Montant', [
        ['10', '10 $', 115],
        ['25', '25 $', 280, 'Populaire'],
        ['50', '50 $', 550],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['fr', 'France', 12],
      ]),
    ],
    includes: ['Code Xbox', 'Instructions redeem', 'Support 7j/7'],
  },
  {
    slug: 'nintendo-eshop',
    name: 'Nintendo eShop',
    brand: 'Nintendo',
    category: 'cartes',
    tagline: 'Jeux Switch & DLC',
    description:
      'Carte eShop pour la Switch : jeux, DLC et abonnement Online. Code régional US ou Europe.',
    rating: 4.7,
    reviews: 260,
    sold: 4300,
    delivery: 'instant',
    accent: 'coral',
    glyph: 'NS',
    options: [
      main('Montant', [
        ['10', '10 $', 118],
        ['20', '20 $', 232],
        ['50', '50 $', 558],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['eu', 'Europe', 10],
      ]),
    ],
    includes: ['Code eShop', 'Instructions redeem', 'Support 7j/7'],
  },
  {
    slug: 'razer-gold',
    name: 'Razer Gold',
    brand: 'Razer',
    category: 'cartes',
    tagline: 'Crédit pour 40 000+ jeux',
    description:
      'Razer Gold pour recharger des milliers de jeux et plateformes : PUBG, Mobile Legends, Genshin et bien d’autres. Code PIN global.',
    rating: 4.7,
    reviews: 420,
    sold: 7600,
    delivery: 'instant',
    accent: 'lime',
    glyph: 'RG',
    options: [
      main('Montant', [
        ['5', '5 $', 60],
        ['10', '10 $', 115, 'Populaire'],
        ['20', '20 $', 228],
        ['50', '50 $', 560],
      ]),
      add('mode', 'Format', [
        ['pin', 'Code PIN', 0],
        ['account', 'Recharge de compte', 10],
      ]),
    ],
    includes: ['Code Razer Gold', 'Guide redeem', 'Support 7j/7'],
  },
  {
    slug: 'telegram-stars',
    name: 'Telegram Stars',
    brand: 'Telegram',
    category: 'cartes',
    tagline: 'Stars pour cadeaux et bots',
    description:
      'Telegram Stars pour offrir des cadeaux, payer des bots et débloquer du contenu dans les mini-apps. Livraison par lien ou cadeau direct.',
    rating: 4.9,
    reviews: 610,
    sold: 11200,
    delivery: 'instant',
    accent: 'sky',
    glyph: '★',
    options: [
      main('Pack', [
        ['100', '100 ⭐', 32],
        ['250', '250 ⭐', 75],
        ['500', '500 ⭐', 145, 'Populaire'],
        ['1000', '1 000 ⭐', 280],
      ]),
      add('mode', 'Livraison', [
        ['gift', 'Cadeau sur @username', 0],
        ['invoice', 'Lien de paiement', 0],
      ]),
    ],
    includes: ['Stars sur votre compte', 'Activation instantanée', 'Support 7j/7'],
  },
  {
    slug: 'amazon-gift-card',
    name: 'Amazon — Carte cadeau',
    brand: 'Amazon',
    category: 'cartes',
    tagline: 'Achats sur Amazon US & FR',
    description:
      'Carte cadeau Amazon pour commander sur Amazon.com ou Amazon.fr. Code envoyé instantanément, aucun compte requis.',
    rating: 4.8,
    reviews: 340,
    sold: 5800,
    delivery: 'instant',
    accent: 'sun',
    glyph: 'AMZ',
    options: [
      main('Montant', [
        ['10', '10 $', 118],
        ['25', '25 $', 285, 'Populaire'],
        ['50', '50 $', 562],
      ]),
      add('region', 'Région', [
        ['us', 'USA', 0],
        ['fr', 'France', 10],
      ]),
    ],
    includes: ['Code Amazon', 'Instructions redeem', 'Support 7j/7'],
  },

  // -------------------------------------------------------------------- IA
  {
    slug: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    brand: 'OpenAI',
    category: 'ia',
    tagline: 'GPT-5.x, images et Deep Research',
    description:
      'ChatGPT Plus avec les derniers modèles, la génération d’images, l’analyse de fichiers et le mode agent. Choisissez un compte privé ou l’upgrade de votre propre compte.',
    rating: 4.9,
    reviews: 1280,
    sold: 19600,
    delivery: 'express',
    accent: 'lime',
    glyph: 'GPT',
    featured: true,
    badge: 'Nouveau',
    options: [
      main('Formule', [
        ['1', '1 mois', 235],
        ['2', '2 mois', 450, 'Populaire'],
        ['3', '3 mois', 650],
        ['12', '12 mois', 2350, 'Meilleur prix'],
      ]),
      add('mode', 'Type', [
        ['private', 'Compte privé fourni', 0],
        ['upgrade', 'Upgrade sur votre compte', 60, 'Gardez votre historique'],
      ]),
    ],
    includes: ['Accès ChatGPT Plus', 'Email + mot de passe', 'Garantie remplacement 7 j'],
  },
  {
    slug: 'claude-pro',
    name: 'Claude Pro',
    brand: 'Anthropic',
    category: 'ia',
    tagline: 'Projets, artefacts et long contexte',
    description:
      'Claude Pro pour le code, la rédaction et l’analyse de longs documents. Comptes privés vérifiés, livrés avec email et mot de passe.',
    rating: 4.8,
    reviews: 460,
    sold: 6800,
    delivery: 'express',
    accent: 'coral',
    glyph: 'CL',
    options: [
      main('Durée', [
        ['1', '1 mois', 255],
        ['3', '3 mois', 720, 'Populaire'],
        ['12', '12 mois', 2450],
      ]),
      add('mode', 'Type', [
        ['private', 'Compte privé', 0],
        ['upgrade', 'Upgrade sur votre compte', 80],
      ]),
    ],
    includes: ['Compte Claude Pro', 'Email + mot de passe', 'Garantie 7 jours'],
  },
  {
    slug: 'google-ai-pro',
    name: 'Google AI Pro — 12 mois',
    brand: 'Google',
    category: 'ia',
    tagline: 'CDK étudiant, Gemini + 2 To',
    description:
      'Code CDK pour activer Google AI Pro (Gemini, 2 To de Drive, NotebookLM) pendant 12 mois via l’offre étudiante. Activation avec VPN USA, guide détaillé fourni.',
    rating: 4.5,
    reviews: 890,
    sold: 14200,
    delivery: 'activation',
    accent: 'sky',
    glyph: 'G',
    badge: 'Offre étudiante',
    options: [
      main('Formule', [
        ['12', '12 mois — CDK', 129, 'Populaire'],
        ['4', '4 mois — compte prêt', 75],
      ]),
      add('support', 'Accompagnement', [
        ['guide', 'Guide PDF + vidéo', 0],
        ['assist', 'Activation assistée', 40],
      ]),
    ],
    includes: ['Clé CDK + guide', 'Gemini Advanced 12 mois', 'Remplacement si clé patchée (2 h)'],
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    brand: 'Midjourney',
    category: 'ia',
    tagline: 'Images IA en qualité max',
    description:
      'Abonnement Midjourney pour générer des visuels haute résolution, avec le mode relax ou fast selon la formule.',
    rating: 4.7,
    reviews: 210,
    sold: 3400,
    delivery: 'express',
    accent: 'violet',
    glyph: 'MJ',
    options: [
      main('Formule', [
        ['basic', 'Basic — 1 mois', 185],
        ['standard', 'Standard — 1 mois', 320, 'Populaire'],
        ['pro', 'Pro — 1 mois', 610],
      ]),
      add('mode', 'Livraison', [
        ['private', 'Compte privé', 0],
        ['discord', 'Accès Discord partagé', 0],
      ]),
    ],
    includes: ['Abonnement actif', 'Guide de prise en main', 'Garantie 7 jours'],
  },
  {
    slug: 'perplexity-pro',
    name: 'Perplexity Pro',
    brand: 'Perplexity',
    category: 'ia',
    tagline: 'Recherche IA avec sources',
    description:
      'Perplexity Pro pour des recherches sourcées, des modèles avancés et des fichiers illimités. Upgrade sur votre compte ou compte fourni.',
    rating: 4.7,
    reviews: 180,
    sold: 2900,
    delivery: 'express',
    accent: 'sky',
    glyph: 'PX',
    options: [
      main('Durée', [
        ['1', '1 mois', 85],
        ['12', '12 mois', 620, 'Populaire'],
      ]),
      add('mode', 'Type', [
        ['upgrade', 'Upgrade sur votre compte', 0],
        ['private', 'Compte privé', 40],
      ]),
    ],
    includes: ['Accès Pro', 'Guide d’activation', 'Support 7j/7'],
  },
  {
    slug: 'cursor-pro',
    name: 'Cursor Pro',
    brand: 'Anysphere',
    category: 'ia',
    tagline: 'L’IDE qui écrit avec vous',
    description:
      'Cursor Pro pour coder avec les meilleurs modèles, des requêtes agent illimitées et l’autocomplétion avancée. Idéal pour les devs et les vibe coders.',
    rating: 4.8,
    reviews: 140,
    sold: 2100,
    delivery: 'express',
    accent: 'lime',
    glyph: 'CU',
    options: [
      main('Durée', [
        ['1', '1 mois', 195],
        ['3', '3 mois', 540, 'Populaire'],
        ['12', '12 mois', 1900],
      ]),
      add('mode', 'Type', [
        ['private', 'Compte privé', 0],
        ['upgrade', 'Upgrade sur votre compte', 70],
      ]),
    ],
    includes: ['Accès Cursor Pro', 'Guide de setup', 'Garantie 7 jours'],
  },

  // -------------------------------------------------------------- LOGICIELS
  {
    slug: 'windows-11-key',
    name: 'Windows 11 — Clé',
    brand: 'Microsoft',
    category: 'logiciels',
    tagline: 'Clé à vie, activation en ligne',
    description:
      'Clé d’activation Windows 11 Home ou Pro, à vie, liée à votre compte Microsoft. Activation en ligne officielle, support inclus si besoin.',
    rating: 4.8,
    reviews: 1240,
    sold: 18700,
    delivery: 'instant',
    accent: 'sky',
    glyph: 'WIN',
    featured: true,
    options: [
      main('Édition', [
        ['home', 'Windows 11 Home', 149],
        ['pro', 'Windows 11 Pro', 285, 'Populaire'],
      ]),
      add('office', 'Ajouter Office', [
        ['no', 'Sans Office', 0],
        ['yes', 'Office 2021 inclus', 90],
      ]),
    ],
    includes: ['Clé à vie', 'Guide d’activation', 'Support installation'],
  },
  {
    slug: 'office-365',
    name: 'Microsoft 365',
    brand: 'Microsoft',
    category: 'logiciels',
    tagline: 'Word, Excel, 1 To OneDrive',
    description:
      'Microsoft 365 pour 1 utilisateur ou famille (6 personnes) : les apps Office complètes, 1 To de OneDrive et les mises à jour.',
    rating: 4.8,
    reviews: 860,
    sold: 13200,
    delivery: 'express',
    accent: 'coral',
    glyph: '365',
    options: [
      main('Formule', [
        ['personal', 'Personal — 1 an', 185],
        ['family', 'Family — 6 comptes, 1 an', 320, 'Populaire'],
        ['life', 'Licence à vie (2021)', 260],
      ]),
      add('mode', 'Livraison', [
        ['code', 'Clé officielle', 0],
        ['account', 'Compte prêt', 25],
      ]),
    ],
    includes: ['Clé / compte Microsoft', 'Apps desktop + mobile', 'Guide d’installation'],
  },
  {
    slug: 'adobe-creative-cloud',
    name: 'Adobe Creative Cloud',
    brand: 'Adobe',
    category: 'logiciels',
    tagline: 'Photoshop, Premiere, Illustrator',
    description:
      'Creative Cloud complet pour Photoshop, Illustrator, Premiere Pro, After Effects et 20+ apps. Activation sur votre compte Adobe.',
    rating: 4.7,
    reviews: 390,
    sold: 5900,
    delivery: 'express',
    accent: 'coral',
    glyph: 'CC',
    options: [
      main('Durée', [
        ['1', '1 mois', 145],
        ['3', '3 mois', 400],
        ['12', '12 mois', 1350, 'Populaire'],
      ]),
      add('plan', 'Formule', [
        ['all', 'Toutes les apps', 0],
        ['photo', 'Photo uniquement (Photoshop + LR)', -45],
        ['video', 'Vidéo uniquement (Premiere + AE)', -20],
      ]),
    ],
    includes: ['Activation Adobe', 'Toutes les apps + 100 Go', 'Support 7j/7'],
  },
  {
    slug: 'capcut-pro',
    name: 'CapCut Pro',
    brand: 'ByteDance',
    category: 'logiciels',
    tagline: 'Export 4K, effets et IA',
    description:
      'CapCut Pro pour exporter en 4K, débloquer tous les effets, templates et outils IA. Activation sur votre compte, mobile et desktop.',
    rating: 4.8,
    reviews: 720,
    sold: 10400,
    delivery: 'instant',
    accent: 'violet',
    glyph: 'CPT',
    options: [
      main('Durée', [
        ['1', '1 mois', 45],
        ['3', '3 mois', 115, 'Populaire'],
        ['12', '12 mois', 350],
      ]),
      add('mode', 'Activation', [
        ['invite', 'Invitation email', 0],
        ['private', 'Compte privé', 30],
      ]),
    ],
    includes: ['Pro débloqué', 'Export 4K sans filigrane', 'Garantie 30 jours'],
  },
  {
    slug: 'antivirus-norton',
    name: 'Norton 360 Deluxe',
    brand: 'Norton',
    category: 'logiciels',
    tagline: '5 appareils, VPN inclus',
    description:
      'Norton 360 Deluxe pour protéger 5 appareils : antivirus, VPN, gestionnaire de mots de passe et 50 Go de stockage.',
    rating: 4.6,
    reviews: 180,
    sold: 3100,
    delivery: 'express',
    accent: 'sun',
    glyph: 'N',
    options: [
      main('Durée', [
        ['12', '1 an — 5 appareils', 185],
        ['24', '2 ans — 5 appareils', 320, 'Populaire'],
      ]),
      add('mode', 'Livraison', [
        ['key', 'Clé d’activation', 0],
        ['account', 'Compte Norton', 20],
      ]),
    ],
    includes: ['Clé Norton', 'VPN + 50 Go', 'Support 7j/7'],
  },

  // ------------------------------------------------------------------ BOOST
  {
    slug: 'instagram-followers',
    name: 'Instagram — Followers',
    brand: 'Instagram',
    category: 'boost',
    tagline: 'Followers réels, livraison progressive',
    description:
      'Boost de followers Instagram avec livraison progressive pour rester naturel. Profil public requis, aucun mot de passe demandé.',
    rating: 4.6,
    reviews: 1120,
    sold: 22400,
    delivery: 'activation',
    accent: 'coral',
    glyph: 'IG',
    options: [
      main('Quantité', [
        ['500', '500 followers', 45],
        ['1000', '1 000 followers', 79, 'Populaire'],
        ['2500', '2 500 followers', 180],
        ['5000', '5 000 followers', 330],
        ['10000', '10 000 followers', 610],
      ]),
      add('quality', 'Qualité', [
        ['standard', 'Standard (monde)', 0],
        ['premium', 'Premium (profils ciblés)', 60],
      ]),
    ],
    includes: ['Livraison 24-72 h', 'Garantie 30 jours refill', 'Aucun mot de passe'],
  },
  {
    slug: 'instagram-likes',
    name: 'Instagram — Likes',
    brand: 'Instagram',
    category: 'boost',
    tagline: 'Engagement instantané',
    description:
      'Likes Instagram livrés en quelques minutes sur vos posts ou reels. Parfait pour lancer la visibilité d’une nouvelle publication.',
    rating: 4.7,
    reviews: 640,
    sold: 12800,
    delivery: 'instant',
    accent: 'coral',
    glyph: '♥',
    options: [
      main('Quantité', [
        ['250', '250 likes', 22],
        ['500', '500 likes', 32],
        ['1000', '1 000 likes', 55, 'Populaire'],
        ['5000', '5 000 likes', 210],
      ]),
      add('type', 'Type', [
        ['post', 'Sur un post', 0],
        ['reel', 'Sur un reel', 5],
      ]),
    ],
    includes: ['Livraison 0-30 min', 'Garantie 15 jours', 'Support 7j/7'],
  },
  {
    slug: 'tiktok-followers',
    name: 'TikTok — Followers',
    brand: 'TikTok',
    category: 'boost',
    tagline: 'Décoller l’algorithme',
    description:
      'Followers TikTok livrés progressivement pour solidifier votre crédibilité et déclencher l’algorithme sur vos prochaines vidéos.',
    rating: 4.6,
    reviews: 820,
    sold: 16900,
    delivery: 'activation',
    accent: 'ink',
    glyph: 'TT',
    options: [
      main('Quantité', [
        ['500', '500 followers', 50],
        ['1000', '1 000 followers', 88, 'Populaire'],
        ['2500', '2 500 followers', 195],
        ['5000', '5 000 followers', 355],
        ['10000', '10 000 followers', 650],
      ]),
      add('quality', 'Qualité', [
        ['standard', 'Standard', 0],
        ['premium', 'Premium (actifs)', 55],
      ]),
    ],
    includes: ['Livraison 1-48 h', 'Garantie 30 jours', 'Aucun mot de passe'],
  },
  {
    slug: 'youtube-views',
    name: 'YouTube — Vues',
    brand: 'YouTube',
    category: 'boost',
    tagline: 'Vues HR + watch time',
    description:
      'Vues YouTube haute rétention pour soutenir la monétisation et la portée de vos vidéos. Livraison naturelle sur plusieurs jours.',
    rating: 4.5,
    reviews: 410,
    sold: 8100,
    delivery: 'activation',
    accent: 'coral',
    glyph: 'YT',
    options: [
      main('Quantité', [
        ['1000', '1 000 vues', 60],
        ['5000', '5 000 vues', 240, 'Populaire'],
        ['10000', '10 000 vues', 430],
        ['50000', '50 000 vues', 1900],
      ]),
      add('type', 'Type de vues', [
        ['hr', 'Haute rétention', 0],
        ['monet', 'Compatible monétisation', 45],
      ]),
    ],
    includes: ['Livraison 24-96 h', 'Garantie 30 jours', 'Aucun accès requis'],
  },
  {
    slug: 'telegram-members',
    name: 'Telegram — Membres',
    brand: 'Telegram',
    category: 'boost',
    tagline: 'Communauté qui inspire confiance',
    description:
      'Membres Telegram pour votre canal ou groupe, livrés progressivement. Idéal avant un lancement ou pour rassurer les nouveaux arrivants.',
    rating: 4.7,
    reviews: 520,
    sold: 11400,
    delivery: 'activation',
    accent: 'sky',
    glyph: 'TG',
    options: [
      main('Quantité', [
        ['1000', '1 000 membres', 55],
        ['5000', '5 000 membres', 240, 'Populaire'],
        ['10000', '10 000 membres', 430],
      ]),
      add('type', 'Cible', [
        ['channel', 'Canal', 0],
        ['group', 'Groupe', 10],
      ]),
    ],
    includes: ['Livraison 12-72 h', 'Garantie 30 jours', 'Aucun accès admin'],
  },
  {
    slug: 'facebook-page-likes',
    name: 'Facebook — Page Likes',
    brand: 'Facebook',
    category: 'boost',
    tagline: 'Crédibilité pour votre page',
    description:
      'Likes et follows pour votre page Facebook, livrés progressivement pour crédibiliser votre activité locale.',
    rating: 4.4,
    reviews: 260,
    sold: 4600,
    delivery: 'activation',
    accent: 'sky',
    glyph: 'FB',
    options: [
      main('Quantité', [
        ['1000', '1 000 likes', 85],
        ['5000', '5 000 likes', 390],
        ['10000', '10 000 likes', 720],
      ]),
      add('type', 'Type', [
        ['page', 'Page likes', 0],
        ['followers', 'Followers', 0],
      ]),
    ],
    includes: ['Livraison 24-72 h', 'Garantie 30 jours', 'Support 7j/7'],
  },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof categories)[number]
>

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<string, Product>

export function minPrice(product: Product) {
  const mainGroup = product.options.find((g) => g.main) ?? product.options[0]
  return Math.min(...mainGroup.values.map((v) => v.price ?? 0))
}

export function defaultSelection(product: Product) {
  const selection: Record<string, string> = {}
  product.options.forEach((group) => {
    selection[group.id] = group.values[0].id
  })
  return selection
}

export function priceFor(product: Product, selection: Record<string, string>) {
  const mainGroup = product.options.find((g) => g.main) ?? product.options[0]
  const mainValue = mainGroup.values.find((v) => v.id === selection[mainGroup.id]) ?? mainGroup.values[0]
  let total = mainValue.price ?? 0
  product.options.forEach((group) => {
    if (group.id === mainGroup.id) return
    const value = group.values.find((v) => v.id === selection[group.id])
    total += value?.delta ?? 0
  })
  return Math.max(0, total)
}

export function oldPriceFor(product: Product, price: number) {
  const bump = product.badge === 'Top vente' ? 1.18 : 1.12
  const rounded = Math.round((price * bump) / 5) * 5
  return Math.max(price + 5, rounded)
}

export function selectionLabel(product: Product, selection: Record<string, string>) {
  const parts: string[] = []
  product.options.forEach((group) => {
    const value = group.values.find((v) => v.id === selection[group.id])
    if (!value) return
    parts.push(value.label)
  })
  return parts.join(' · ')
}

export const deliveryInfo: Record<Delivery, { label: string; short: string; time: string }> = {
  instant: { label: 'Instant', short: 'Livraison instantanée', time: '0 – 2 min' },
  express: { label: 'Rapide', short: 'Livraison rapide', time: '5 – 30 min' },
  activation: { label: 'Suivi', short: 'Traitement progressif', time: '1 – 72 h' },
}

export const brands = [
  'Netflix',
  'Spotify',
  'Garena',
  'Roblox',
  'PlayStation',
  'Google Play',
  'ChatGPT',
  'Telegram',
  'Canva',
  'Xbox',
  'Steam',
  'Adobe',
  'Shahid',
  'Apple',
]

export const reviews = [
  {
    name: 'Yassine B.',
    city: 'Casablanca',
    text: 'Diamants Free Fire reçus en 40 secondes, ID seulement. C’est devenu mon reflex pour tous mes top-ups.',
    product: 'Free Fire — Diamants',
  },
  {
    name: 'Salma E.',
    city: 'Rabat',
    text: 'J’ai pris un an de Canva Pro, invitation reçue direct sur mon email. Le support a répondu en darija sur WhatsApp.',
    product: 'Canva Pro',
  },
  {
    name: 'Mehdi A.',
    city: 'Marrakech',
    text: 'Clé Windows 11 Pro activée du premier coup, avec le guide. Sérieux et rapide, je recommande.',
    product: 'Windows 11 — Clé',
  },
  {
    name: 'Imane K.',
    city: 'Tanger',
    text: 'ChatGPT Plus livré avec email et mot de passe, tout fonctionnait. Remplacé gratuitement quand j’ai eu un souci.',
    product: 'ChatGPT Plus',
  },
]

export const faqs = [
  {
    q: 'Comment je reçois mon produit ?',
    a: "Dès que le paiement est confirmé, on vous envoie le code, la clé ou les accès sur WhatsApp et par email. Les produits marqués « Instant » partent en moins de 2 minutes, les abonnements activés en 5 à 30 minutes, les boosts démarrent sous 24 h.",
  },
  {
    q: 'Quels moyens de paiement acceptez-vous ?',
    a: 'Carte bancaire marocaine (CMI), virement bancaire, Cash Plus / Wafacash, et USDT (TRC-20). Le paiement est confirmé en dirhams, aucun frais caché.',
  },
  {
    q: 'Je dois donner mon mot de passe ?',
    a: "Non, jamais. La majorité des top-ups se font avec votre ID ou Player Tag. Pour certains abonnements, on vous ajoute à une famille ou on active sur votre propre compte via invitation — aucun mot de passe n’est demandé.",
  },
  {
    q: 'Et si le code ne fonctionne pas ?',
    a: 'On remplace immédiatement. Chaque commande a une garantie : 24 h pour les top-ups et cartes, et la durée complète de l’abonnement pour les comptes (Netflix, Spotify, IA…). Il suffit d’envoyer la capture sur WhatsApp.',
  },
  {
    q: 'Les produits sont officiels ?',
    a: 'Les cartes cadeaux et licences sont des codes officiels. Les abonnements passent par nos fournisseurs vérifiés : comptes partagés avec profil privé ou comptes complets, clairement indiqué sur chaque produit.',
  },
]
