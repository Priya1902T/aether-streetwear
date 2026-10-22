// `type` selects the procedural 3D garment shown in the product page viewer.
const img = (n) => `/images/products/p${String(n).padStart(2, '0')}.jpg`;

export const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`;

export const products = [
  { id: 1, slug: 'sakura-drift-hoodie', name: 'Sakura Drift Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 2999, colors: ['#111111', '#8a8a8a', '#8a8a6a'], image: img(1), tag: 'bestseller', description: 'Heavyweight black hoodie with an embroidered dragon crest on the back. Oversized, brushed fleece inside.' },
  { id: 2, slug: 'zen-flow-sweatshirt', name: 'Zen Flow Sweatshirt', category: 'Sweatshirt', gender: 'women', type: 'sweatshirt', price: 2799, colors: ['#f2ece0', '#c9a57b', '#b5473a'], image: img(2), tag: 'bestseller', description: 'Soft cream crewneck carrying a hand-drawn oni mask in full colour.' },
  { id: 3, slug: 'ember-graphic-hoodie', name: 'Ember Graphic Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 2999, colors: ['#5a1520', '#222222', '#777777'], image: img(3), tag: 'new', description: 'Garment-dyed burgundy with a lived-in wash and a boxy, cropped cut.' },
  { id: 4, slug: 'lotus-tee', name: 'Lotus Tee', category: 'Tee', gender: 'unisex', type: 'tshirt', price: 1999, colors: ['#111111', '#888888', '#b79f7a'], image: img(18), tag: 'bestseller', description: 'Relaxed-fit heavy cotton tee with a monochrome front graphic.' },
  { id: 5, slug: 'nomad-jacket', name: 'Nomad Jacket', category: 'Jacket', gender: 'men', type: 'jacket', price: 4499, colors: ['#111111', '#3b4a2c', '#8a8a6a'], image: img(13), tag: 'bestseller', description: 'Ribbed high-neck zip jacket with a clean, minimal silhouette.' },
  { id: 6, slug: 'midnight-wash-sweatshirt', name: 'Midnight Wash Sweatshirt', category: 'Sweatshirt', gender: 'men', type: 'sweatshirt', price: 2699, colors: ['#1c1c1c', '#444444', '#8a8a8a'], image: img(4), tag: 'new', description: 'Acid-washed black crewneck with a gold seal print.' },
  { id: 7, slug: 'crimson-rave-hoodie', name: 'Crimson Rave Hoodie', category: 'Hoodie', gender: 'women', type: 'hoodie', price: 3199, colors: ['#c42b2b', '#111111', '#f0f0f0'], image: img(6), tag: 'new', description: 'Sun-faded red hoodie with sleeve prints and a kangaroo pocket.' },
  { id: 8, slug: 'tribe-crewneck', name: 'Tribe Crewneck', category: 'Sweatshirt', gender: 'men', type: 'sweatshirt', price: 2899, colors: ['#111111', '#2f3d4a', '#8a8a8a'], image: img(9), tag: '', description: 'Statement back print in blackletter with a dragon panel.' },
  { id: 9, slug: 'street-script-tee', name: 'Street Script Tee', category: 'Tee', gender: 'unisex', type: 'tshirt', price: 2199, colors: ['#111111', '#f0f0f0', '#b79f7a'], image: img(10), tag: '', description: 'Drop-shoulder tee covered in hand-lettered street tags.' },
  { id: 10, slug: 'amber-spirit-hoodie', name: 'Amber Spirit Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 3299, colors: ['#e8590c', '#111111', '#f0f0f0'], image: img(8), tag: 'new', description: 'Vivid orange hoodie with a large spirit-mask back graphic.' },
  { id: 11, slug: 'paradise-lost-hoodie', name: 'Paradise Lost Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 3199, colors: ['#5c3b28', '#111111', '#c9a57b'], image: img(11), tag: '', description: 'Brown fleece hoodie with a flame-and-scorpion front print.' },
  { id: 12, slug: 'magenta-444-tee', name: 'Magenta 444 Tee', category: 'Tee', gender: 'unisex', type: 'tshirt', price: 1999, colors: ['#e0236f', '#111111', '#f0f0f0'], image: img(12), tag: '', description: 'High-impact pink tee with an oversized numeric print.' },
  { id: 13, slug: 'wave-rider-hoodie', name: 'Wave Rider Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 3399, colors: ['#1f6b4f', '#111111', '#8a8a8a'], image: img(14), tag: 'new', description: 'Forest green hoodie with a great-wave sleeve patch.' },
  { id: 14, slug: 'flame-crewneck', name: 'Flame Crewneck', category: 'Sweatshirt', gender: 'women', type: 'sweatshirt', price: 2799, colors: ['#f2ece0', '#111111', '#c9a57b'], image: img(15), tag: '', description: 'Light cream crewneck scattered with small flame and floral prints.' },
  { id: 15, slug: 'riot-graphic-tee', name: 'Riot Graphic Tee', category: 'Tee', gender: 'men', type: 'tshirt', price: 2199, colors: ['#111111', '#f0f0f0', '#c42b2b'], image: img(16), tag: '', description: 'Boxy black tee with a bold red-and-white front graphic.' },
  { id: 16, slug: 'wings-hoodie', name: 'Wings Hoodie', category: 'Hoodie', gender: 'women', type: 'hoodie', price: 3299, colors: ['#111111', '#f0f0f0', '#8a8a8a'], image: img(17), tag: 'new', description: 'Black hoodie with a full-back angel wing print.' },
  { id: 17, slug: 'phantom-dragon-tee', name: 'Phantom Dragon Tee', category: 'Tee', gender: 'unisex', type: 'tshirt', price: 2399, colors: ['#6b6f72', '#111111', '#d8d2c4'], image: img(7), tag: '', description: 'Stone-washed grey tee with a distressed dragon print.' },
  { id: 18, slug: 'ronin-beast-hoodie', name: 'Ronin Beast Hoodie', category: 'Hoodie', gender: 'men', type: 'hoodie', price: 3099, colors: ['#111111', '#3a3a3a', '#c42b2b'], image: img(19), tag: '', description: 'Heavyweight black hoodie with a red gothic beast print.' },
];

export const photos = {
  heroA: img(14),
  heroB: img(5),
  menCollection: img(14),
  womenCollection: img(15),
  newArrivals: img(8),
  bestsellers: img(1),
  editA: img(16),
  editB: img(12),
  editC: img(7),
};

export const categories = [
  { label: 'Hoodies', href: '/shop?c=hoodie', image: img(1), pos: '50% 40%' },
  { label: 'Sweatshirts', href: '/shop?c=sweatshirt', image: img(4), pos: '50% 40%' },
  { label: 'Tees', href: '/shop?c=tee', image: img(18), pos: '50% 35%' },
  { label: 'Jackets', href: '/shop?c=jacket', image: img(13), pos: '50% 45%' },
  { label: 'Bottoms', href: '/shop', image: img(18), pos: '50% 95%' },
  { label: 'Accessories', href: '/shop', image: img(10), pos: '50% 8%' },
];
