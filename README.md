# VOLTA — boutique de produits digitaux

Boutique e-commerce de produits digitaux (top-ups gaming, abonnements, cartes cadeaux, outils IA, logiciels, boosts réseaux) pour le marché marocain. Interface éditoriale « neo-brutalist » : fond papier, typo display, blocs de couleur, ombres dures — volontairement différente des thèmes sombres classiques de ce type de boutique.

> Projet de démonstration : les prix, marques et produits sont un catalogue d'exemple représentatif. Aucun paiement réel n'est traité et aucun code produit n'est généré.

## Stack

- **React 18 + TypeScript + Vite 6**
- **React Router 6** (accueil, boutique, fiche produit, paiement, confirmation, support, 404)
- **Tailwind CSS 3.4** avec design tokens maison (couleurs, ombres, typos)
- **Fonts** self-hostées via Fontsource : Bricolage Grotesque (display), Inter (texte), JetBrains Mono (labels)
- Panier + commandes persistés en `localStorage`

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

Le serveur de dev écoute sur `0.0.0.0:5173` (`allowedHosts: true`) pour fonctionner derrière un proxy/preview.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Hero, univers produits, sélection filtrable, étapes, offre, avis, FAQ |
| `/boutique` | Catalogue complet : recherche, filtres catégorie / budget / livraison, tri |
| `/produit/:slug` | Fiche produit : options dynamiques, prix live, quantité, avis, FAQ, produits liés |
| `/paiement` | Formulaire client, choix du moyen de paiement, code promo, récapitulatif |
| `/commande/:id` | Confirmation : numéro `VLT-XXXXXX`, suivi, récap, support |
| `/support` | Canaux de contact, suivi de commande, paiements, garantie, FAQ |

## Catalogue et options

Tout le catalogue vit dans `src/data/catalog.ts` :

```ts
{
  slug: 'free-fire-diamonds',
  name: 'Free Fire — Diamants',
  brand: 'Garena',
  category: 'gaming',
  tagline: 'Recharge instantanée par ID joueur',
  description: '...',
  rating: 4.9, reviews: 2148, sold: 45210,
  delivery: 'instant',              // instant | express | activation
  accent: 'lime',                   // lime | violet | coral | sky | sun | ink
  glyph: 'FF',                      // visuel généré (aucune image externe)
  featured: true,
  badge: 'Top vente',
  options: [
    main('Diamants', [              // groupe principal = prix absolus
      ['100', '110 💎', 17],
      ['610', '610 💎', 88, 'Meilleur prix'],
    ]),
    add('mode', 'Mode de livraison', [ // groupes secondaires = suppléments
      ['id', 'ID joueur (sans login)', 0, 'Recommandé'],
      ['login', "Connexion à l'account", 10],
    ]),
  ],
  includes: ['Diamants envoyés sur votre ID', 'Support 7j/7'],
}
```

- Un seul groupe `main()` par produit : les prix affichés (« dès … ») viennent de sa valeur la moins chère.
- Les autres groupes utilisent un `delta` en dirhams (positif ou négatif).
- `npm run build` vérifie les types ; le rendu de chaque page a été testé en SSR (`/`, `/boutique`, fiches, panier vide, support, 404).

## Personnalisation rapide

- **Couleurs / ombres / fonts** : `tailwind.config.js`
- **Styles de base, boutons, champs** : `src/index.css`
- **Visuels produits** (motifs + glyphes générés) : `src/components/ProductCover.tsx`
- **Marque, navigation, ticker** : `src/components/Header.tsx`, `src/components/Footer.tsx`
- **Coordonnées de contact** : remplacer `wa.me/212600000000`, `@voltastore`, `support@volta.ma`
- **Codes promo** : `src/lib/cart.tsx` (`VOLTA10` -10 %, `DARIJA15` -15 %, `GAMING5` -5 %)

## À brancher pour la production

- API catalogue + stock, panier côté serveur, création de commandes réelles
- Paiement CMI / Cash Plus / USDT (webhooks de confirmation)
- Livraison automatique des codes (fournisseur type API revendeur) + notifications WhatsApp/e-mail
- Authentification client et historique de commandes
