// src/data/products.js
// Catalogue data + shared price helpers for the whole store.
// Prices are stored in USD and converted to Pakistani Rupees (PKR)
// in one place, so every page shows the same currency automatically.

// Exchange rate: 1 USD -> PKR. Update this single constant to reprice the site.
const USD_TO_PKR = 278;

// Formats a raw number (already in PKR) as "PKR 1,362,200".
function formatPKR(amount) {
  return 'PKR ' + Math.round(amount).toLocaleString('en-PK');
}

// U: converts a USD base price to PKR.
// formatPrice: converts AND formats for display. Used by every page.
const U = (usd) => usd * USD_TO_PKR;

const formatPrice = (usd) => formatPKR(U(usd));

// Category list used by the Shop filter pills.
const categories = [
  'All',
  'Suits',
  'Kurta',
  'Sherwani',
  'Accessories',
];

// Full catalogue. Images are relative paths into public/.
const products = [
  {
    id: 1,
    name: 'Midnight Prince Sherwani',
    category: 'Sherwani',
    price: 490,
    image: '/images/sherwani-midnight.jpg',
    rating: 4.9,
    reviews: 132,
    badge: 'Bestseller',
    description:
      'A regal midnight-blue sherwani with hand-embroidered zardozi panelling, paired with a matching waistcoat and kurta. Made for the groom who wants presence without noise.',
    fabric: 'Raw silk with zardozi handwork',
    includes: 'Sherwani, waistcoat, kurta, shalwar',
  },
  {
    id: 2,
    name: 'Ivory Groom Sherwani',
    category: 'Sherwani',
    price: 540,
    image: '/images/sherwani-ivory.jpg',
    rating: 4.8,
    reviews: 97,
    badge: 'New',
    description:
      'Pure ivory sherwani with pearl-button detailing and a tonal dupatta. A soft, modern take on the classic wedding silhouette.',
    fabric: ' Imported velvet-blend silk',
    includes: 'Sherwani, churidar, dupatta',
  },
  {
    id: 3,
    name: 'Charcoal Three-Piece Suit',
    category: 'Suits',
    price: 320,
    image: '/images/suit-charcoal.jpg',
    rating: 4.7,
    reviews: 210,
    badge: '',
    description:
      'A sharply tailored charcoal three-piece in fine wool blend. Half-canvas construction, notch lapel, and a cut that travels from nikah to reception.',
    fabric: 'Wool-blend suiting',
    includes: 'Jacket, waistcoat, trouser',
  },
  {
    id: 4,
    name: 'Emerald Kurta Set',
    category: 'Kurta',
    price: 120,
    image: '/images/kurta-emerald.jpg',
    rating: 4.6,
    reviews: 154,
    badge: '',
    description:
      'Deep emerald kurta with tonal self-texture and a crisply pressed shalwar. Comfortable, breathable, and occasion-ready.',
    fabric: 'Cotton-silk blend',
    includes: 'Kurta, shalwar',
  },
  {
    id: 5,
    name: 'Sandalwood Menhdi Kurta',
    category: 'Kurta',
    price: 95,
    image: '/images/kurta-sandalwood.jpg',
    rating: 4.5,
    reviews: 88,
    badge: '',
    description:
      'Warm sandalwood-tone kurta with subtle resham threadwork at the placket, made for day-time mehndi and dholki events.',
    fabric: 'Handloom cotton',
    includes: 'Kurta, shalwar',
  },
  {
    id: 6,
    name: 'Rose-Gold Waistcoat',
    category: 'Accessories',
    price: 85,
    image: '/images/waistcoat-rosegold.jpg',
    rating: 4.7,
    reviews: 64,
    badge: '',
    description:
      'A slim rose-gold jamawar waistcoat that lifts any plain kurta into occasion wear. Adjustable side buckles for a tailored fit.',
    fabric: 'Jamawar brocade',
    includes: 'Waistcoat only',
  },
  {
    id: 7,
    name: 'Karachi Navy Suit',
    category: 'Suits',
    price: 340,
    image: '/images/suit-navy.jpg',
    rating: 4.8,
    reviews: 176,
    badge: 'Bestseller',
    description:
      'A deep navy two-piece with peak lapels and a modern tapered cut. Our most versatile suit for engagements and evening events.',
    fabric: 'Italian wool-blend',
    includes: 'Jacket, trouser',
  },
  {
    id: 8,
    name: 'Crimson Prince Coat',
    category: 'Sherwani',
    price: 430,
    image: '/images/princecoat-crimson.jpg',
    rating: 4.9,
    reviews: 71,
    badge: 'New',
    description:
      'A crimson prince coat with antique-gold buttons and a standing collar. Shorter than a sherwani, just as commanding.',
    fabric: 'Velvet with gold detailing',
    includes: 'Prince coat, kurta, shalwar',
  },
  {
    id: 9,
    name: 'Khussa in Burnished Gold',
    category: 'Accessories',
    price: 45,
    image: '/images/khussa-gold.jpg',
    rating: 4.4,
    reviews: 59,
    badge: '',
    description:
      'Hand-stitched leather khussa with a burnished gold finish. Traditional craft, cushioned sole, made to be danced in.',
    fabric: 'Hand-stitched leather',
    includes: 'Khussa (pair)',
  },
  {
    id: 10,
    name: 'Pearl-White Angarkha',
    category: 'Kurta',
    price: 165,
    image: '/images/angarkha-pearl.jpg',
    rating: 4.7,
    reviews: 46,
    badge: '',
    description:
      'A pearl-white angarkha with an asymmetrical wrap and covered buttons. Understated elegance for the nikah day.',
    fabric: 'Textured linen-blend',
    includes: 'Angarkha, shalwar',
  },
  {
    id: 11,
    name: 'Onyx Sherwani with Tilla Work',
    category: 'Sherwani',
    price: 610,
    image: '/images/sherwani-onyx.jpg',
    rating: 5.0,
    reviews: 38,
    badge: 'Limited',
    description:
      'Our flagship piece: onyx-black sherwani with silver tilla embroidery across the collar and cuffs, limited to 40 pieces per season.',
    fabric: 'Raw silk with tilla embroidery',
    includes: 'Sherwani, waistcoat, kurta, shalwar, turban',
  },
  {
    id: 12,
    name: 'Stole in Deep Maroon',
    category: 'Accessories',
    price: 35,
    image: '/images/stole-maroon.jpg',
    rating: 4.5,
    reviews: 103,
    badge: '',
    description:
      'A rich maroon velvet stole with gold tassel edging — the fastest way to dress up a kurta for an evening function.',
    fabric: 'Velvet with metallic trim',
    includes: 'Stole only',
  },
];

// Look-up helpers used by ProductDetail, Home and Shop.
const getProduct = (id) => products.find((p) => p.id === Number(id));

const relatedProducts = (product, count = 4) =>
  products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.category !== product.category))
    .slice(0, count);

export { U, formatPrice, products, categories, getProduct, relatedProducts };