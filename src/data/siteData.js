// ============================================================
// SITE DATA — update image paths or content here
// ============================================================

// Image paths — swap these with your own assets easily
export const IMAGES = {
  // Hero section — slide 1 is the cappuccino-on-saucer with cookie & beans
  heroCappuccino: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=85',
  heroSlide2: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=85',
  heroSlide3: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=85',

  // Signature drinks
  cappuccino: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
  caramelMacchiato: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400&q=80',
  matchaLatte: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80',
  mochaDelight: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
  coldBrew: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',

  // About section
  cafeInterior: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=80',

  // Bestsellers
  butterCroissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
  chocolateCake: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80',
  grilledVegSandwich: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80',

  // Testimonials
  guestEmily: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  guestJames: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  guestSophia: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80',
  guestMarcus: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',

  // Newsletter
  newsletterLatte: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Locations', href: '#locations' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export const SIGNATURE_DRINKS = [
  { id: 1, name: 'Classic Cappuccino', image: IMAGES.cappuccino, price: 4.5 },
  { id: 2, name: 'Caramel Macchiato', image: IMAGES.caramelMacchiato, price: 5.25 },
  { id: 3, name: 'Matcha Latte', image: IMAGES.matchaLatte, price: 5.0 },
  { id: 4, name: 'Mocha Delight', image: IMAGES.mochaDelight, price: 5.5 },
  { id: 5, name: 'Cold Brew', image: IMAGES.coldBrew, price: 4.75 },
];

export const BESTSELLERS = [
  { id: 6, name: 'Butter Croissant', image: IMAGES.butterCroissant, price: 3.5 },
  { id: 7, name: 'Chocolate Cake', image: IMAGES.chocolateCake, price: 5.0 },
  { id: 8, name: 'Grilled Veg Sandwich', image: IMAGES.grilledVegSandwich, price: 6.5 },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Emily Carter',
    image: IMAGES.guestEmily,
    rating: 5,
    quote: 'Amazing coffee, cozy vibe, and friendly staff! My go-to place for work and hangouts.',
  },
  {
    id: 2,
    name: 'James Morgan',
    image: IMAGES.guestJames,
    rating: 5,
    quote: 'The caramel macchiato here is absolutely divine. Best coffee shop in the city, hands down!',
  },
  {
    id: 3,
    name: 'Sophia Lee',
    image: IMAGES.guestSophia,
    rating: 5,
    quote: 'Love the atmosphere and the matcha latte is to die for. I come here every weekend!',
  },
  {
    id: 4,
    name: 'Marcus Hill',
    image: IMAGES.guestMarcus,
    rating: 5,
    quote: 'Perfect spot for remote work. Great Wi-Fi, excellent coffee, and the pastries are fresh daily.',
  },
];

export const HIGHLIGHTS = [
  { icon: 'beans', title: 'Premium Beans', subtitle: 'Sourced Globally' },
  { icon: 'barista', title: 'Expert', subtitle: 'Baristas' },
  { icon: 'leaf', title: 'Fresh & Quality', subtitle: 'Ingredients' },
  { icon: 'relax', title: 'A Space to', subtitle: 'Relax & Connect' },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'TikTok', href: '#', icon: 'tiktok' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Locations', href: '#locations' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];
