const APP_NAME = 'ChopNow';

const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'jollof', name: 'Jollof', icon: '🍚' },
  { id: 'soups', name: 'Soups', icon: '🍲' },
  { id: 'suya', name: 'Suya', icon: '🥩' },
  { id: 'swallow', name: 'Swallow', icon: '🫓' },
  { id: 'snacks', name: 'Snacks', icon: '🥙' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
];

const DISHES = [
  // ── JOLLOF ──
  {
    id: 'jollof-chicken',
    name: 'Party Jollof Rice & Grilled Chicken',
    restaurant: 'Mama Cass Kitchen',
    category: 'jollof',
    type: 'Rice',
    rating: 4.8,
    price: 3500,
    image: 'images/jollof-chicken.jpg',
    description: 'Smoky party-style jollof rice served with tender grilled chicken, fried plantain, and coleslaw. A Lagos party favourite.',
    prepTime: '25-35 min',
  },
  {
    id: 'ofada-ayamase',
    name: 'Ofada Rice & Ayamase Stew',
    restaurant: 'Mama Cass Kitchen',
    category: 'jollof',
    type: 'Local Rice',
    rating: 4.8,
    price: 3200,
    image: 'images/ofada-rice.jpg',
    description: 'Indigenous ofada rice with fiery ayamase (green pepper) stew, assorted offal, and fried plantain. Wrapped in uma leaves.',
    prepTime: '25-30 min',
  },
  {
    id: 'jollof-plantain',
    name: 'Fried Plantain & Moi Moi',
    restaurant: 'Bukka Hut',
    category: 'snacks',
    type: 'Side Dish',
    rating: 4.7,
    price: 1800,
    image: 'images/moi-moi-plantain.jpg',
    description: 'Sweet fried plantain served with steamed moi moi. A beloved Nigerian street-food pairing.',
    prepTime: '10-15 min',
  },

  // ── SOUPS ──
  {
    id: 'egusi-soup',
    name: 'Egusi Soup with Assorted Meat',
    restaurant: 'Yellow Chilli',
    category: 'soups',
    type: 'Soup',
    rating: 4.7,
    price: 3800,
    image: 'images/egusi-soup.jpg',
    description: 'Rich egusi soup with beef, stockfish, kpomo, and fresh ugu leaves. A hearty Igbo classic.',
    prepTime: '30-40 min',
  },
  {
    id: 'pepper-soup-goat',
    name: 'Goat Meat Pepper Soup',
    restaurant: 'Terra Kulture',
    category: 'soups',
    type: 'Pepper Soup',
    rating: 4.6,
    price: 3800,
    image: 'images/pepper-soup-goat.jpg',
    description: 'Aromatic pepper soup with tender goat meat, uziza leaves, and yam chunks. Perfect for rainy Lagos evenings.',
    prepTime: '35-45 min',
  },
  {
    id: 'catfish-pepper-soup',
    name: 'Fresh Catfish Pepper Soup',
    restaurant: 'Terra Kulture',
    category: 'soups',
    type: 'Pepper Soup',
    rating: 4.8,
    price: 4500,
    image: 'images/catfish-pepper-soup.png',
    description: 'Whole fresh catfish in spicy point-and-kill style pepper soup. Best enjoyed with chilled palm wine.',
    prepTime: '40-50 min',
  },

  // ── SUYA / GRILL ──
  {
    id: 'suya-beef',
    name: 'Suya Beef Skewers (10 pcs)',
    restaurant: 'Bukka Hut',
    category: 'suya',
    type: 'Grill',
    rating: 4.9,
    price: 2800,
    image: 'images/suya-beef.png',
    description: 'Spicy suya beef skewers with yaji spice, sliced onions, and fresh tomatoes. Served hot off the charcoal grill.',
    prepTime: '15-20 min',
  },
  {
    id: 'asun-goat',
    name: 'Asun (Spicy Goat Meat)',
    restaurant: 'Yellow Chilli',
    category: 'suya',
    type: 'Grill',
    rating: 4.9,
    price: 4000,
    image: 'images/asun.jpg',
    description: 'Smoky diced goat meat tossed in pepper sauce with onions and bell peppers. A Yoruba party staple.',
    prepTime: '20-25 min',
  },

  // ── SWALLOW ──
  {
    id: 'pounded-yam-egusi',
    name: 'Pounded Yam & Egusi Soup',
    restaurant: 'Yellow Chilli',
    category: 'swallow',
    type: 'Swallow',
    rating: 4.8,
    price: 4200,
    image: 'images/pounded-yam-egusi.jpg',
    description: 'Smooth pounded yam with thick egusi soup loaded with assorted meat and fish. Swallow done right.',
    prepTime: '30-40 min',
  },
  {
    id: 'amala-ewedu',
    name: 'Amala, Ewedu & Gbegiri',
    restaurant: 'Bukka Hut',
    category: 'swallow',
    type: 'Swallow',
    rating: 4.7,
    price: 3600,
    image: 'images/amala-ewedu.jpg',
    description: 'Soft amala served with ewedu soup, gbegiri, and fish stew with ponmo. Authentic Yoruba combination.',
    prepTime: '30-35 min',
  },
  {
    id: 'afang-pounded-yam',
    name: 'Afang Soup & Pounded Yam',
    restaurant: 'Terra Kulture',
    category: 'swallow',
    type: 'Swallow',
    rating: 4.7,
    price: 4000,
    image: 'images/afang-pounded-yam.jpg',
    description: 'Cross River afang soup with periwinkle, stockfish, and palm oil. Served with two wraps of pounded yam.',
    prepTime: '35-45 min',
  },

  // ── SNACKS ──
  {
    id: 'small-chops-box',
    name: 'Small Chops Party Box',
    restaurant: 'The Place Restaurant',
    category: 'snacks',
    type: 'Platter',
    rating: 4.7,
    price: 4500,
    image: 'images/meat-pie.jpg',
    description: 'A loaded party box with meat pie, sausage roll, samosa, and spring rolls. The go-to order for office lunches and weekend hangouts.',
    prepTime: '15-20 min',
  },
  {
    id: 'moi-moi',
    name: 'Moi Moi with Boiled Egg',
    restaurant: 'ChopNow Kitchen',
    category: 'snacks',
    type: 'Snack',
    rating: 4.6,
    price: 1500,
    image: 'images/moi-moi.jpg',
    description: 'Steamed bean pudding (moi moi) with boiled egg filling. Soft, savoury, and filling.',
    prepTime: '10-15 min',
  },
  {
    id: 'abacha',
    name: 'Abacha (African Salad)',
    restaurant: 'Terra Kulture',
    category: 'snacks',
    type: 'Salad',
    rating: 4.5,
    price: 2500,
    image: 'images/abacha.jpg',
    description: 'Igbo abacha — cassava flakes tossed with ugba, crayfish, palm oil, and kpomo. A refreshing street snack.',
    prepTime: '10-12 min',
  },
  {
    id: 'puff-puff',
    name: 'Puff Puff (12 pieces)',
    restaurant: 'ChopNow Kitchen',
    category: 'snacks',
    type: 'Snack',
    rating: 4.4,
    price: 800,
    image: 'images/puff-puff.jpg',
    description: 'Golden Nigerian puff puff — deep-fried dough balls, lightly sweet and fluffy. Perfect with zobo.',
    prepTime: '5-10 min',
  },
  {
    id: 'chin-chin',
    name: 'Chin Chin & Puff Puff Box',
    restaurant: 'ChopNow Kitchen',
    category: 'snacks',
    type: 'Snack',
    rating: 4.3,
    price: 1200,
    image: 'images/chin-chin.jpg',
    description: 'Crunchy chin chin paired with soft puff puff. A beloved Nigerian snack box for sharing.',
    prepTime: '5 min',
  },

  // ── DRINKS ──
  {
    id: 'zobo-drink',
    name: 'Fresh Zobo Drink (1L)',
    restaurant: 'ChopNow Kitchen',
    category: 'drinks',
    type: 'Drink',
    rating: 4.6,
    price: 800,
    image: 'images/zobo-drink.jpg',
    description: 'Chilled hibiscus zobo with ginger, cloves, and pineapple. No preservatives — made fresh daily in Lagos.',
    prepTime: '5 min',
  },
  {
    id: 'pineapple-juice',
    name: 'Fresh Pineapple Juice (1L)',
    restaurant: 'ChopNow Kitchen',
    category: 'drinks',
    type: 'Juice',
    rating: 4.6,
    price: 1200,
    image: 'images/pineapple-juice.jpg',
    description: 'Cold-pressed pineapple juice with a hint of ginger. No added sugar — blended fresh when you order.',
    prepTime: '5 min',
  },
  {
    id: 'chapman-drink',
    name: 'Chapman Cocktail (Large)',
    restaurant: 'The Place Restaurant',
    category: 'drinks',
    type: 'Drink',
    rating: 4.7,
    price: 1500,
    image: 'images/chapman-drink.jpg',
    description: 'Nigeria\'s favourite non-alcoholic cocktail — Fanta, Sprite, grenadine, and cucumber. Refreshingly Nigerian.',
    prepTime: '5 min',
  },
  {
    id: 'palm-wine',
    name: 'Fresh Palm Wine (1L)',
    restaurant: 'Terra Kulture',
    category: 'drinks',
    type: 'Drink',
    rating: 4.4,
    price: 2000,
    image: 'images/palm-wine.jpg',
    description: 'Tapped fresh palm wine from Eastern Nigeria. Sweet when new, tangy when fermented. Best served chilled.',
    prepTime: '5 min',
  },
];

const DELIVERY_FEE = 800;
const DEFAULT_DELIVERY_TIME = '30-45 min';
const DEFAULT_AVATAR = 'images/default-avatar.svg';

function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

function getDishById(id) {
  return DISHES.find((d) => d.id === id);
}

function getDishesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return DISHES;
  return DISHES.filter((d) => d.category === categoryId);
}

function getImagePath(path) {
  return path || 'images/jollof-chicken.jpg';
}
