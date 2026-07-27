// Mock menu data. Swap for real API in menuService only.

export type Variant = { id: string; label: string; price: number; originalPrice?: number; isAvailable?: boolean };
export type MenuItem = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image: string; // unsplash URL
  variants: Variant[];
  isAvailable: boolean;
  isDeal?: boolean;
  isMidnight?: boolean;
  rating?: number;
  reviewsCount?: number;
};

export type CategoryId =
  | "Pizza" | "Burgers" | "Shawarma" | "fries"
  | "drinks" | "sauces" | "deals" | "midnight" | "steak";

export const CATEGORIES: { id: string; label: string; emoji: string }[] = [
  { id: "Pizza", label: "Pizza", emoji: "🍕" },
  { id: "Burger", label: "Burgers", emoji: "🍔" },
  { id: "Shawarma", label: "Shawarma", emoji: "🌯" },
  { id: "Deal", label: "Deals", emoji: "🔥" },
  { id: "Midnight Deal", label: "Midnight Deals", emoji: "🌙" },
  { id: "Steak", label: "Steak", emoji: "🥩" },
  { id: "Fries", label: "Fries", emoji: "🍟" },
  { id: "Cold Drink", label: "Cold Drinks", emoji: "🥤" },
];

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=1200&q=70`;

const pizzas = [
  ["chicken-tikka", "Chicken Tikka Pizza", "photo-1565299624946-b28f40a0ae38", "Smoky tikka, mozzarella, peppers, coriander oil."],
  ["fajita", "Fajita Pizza", "photo-1513104890138-7c749659a591", "Grilled fajita chicken, onions, capsicum, smoked cheese."],
  ["behari", "Behari Pizza", "photo-1571407970349-bc81e7e96d47", "Behari-marinated chicken, mint yogurt drizzle."],
  ["cheese-lovers", "Cheese Lovers", "photo-1548369937-47519962c11a", "Four-cheese blend, aged parmesan crust."],
  ["pepperoni", "Pepperoni Classic", "photo-1628840042765-356cda07504e", "Cured pepperoni, chili honey glaze."],
  ["veggie-supreme", "Veggie Supreme", "photo-1601924582970-9238bcb495d9", "Roasted vegetables, olives, feta, basil."],
  ["bbq-chicken", "BBQ Chicken", "photo-1594007654729-407eedc4be65", "Slow-smoked chicken, red onion, hickory BBQ."],
  ["malai-boti", "Malai Boti Pizza", "photo-1590947132387-155cc02f3212", "Creamy malai boti, coriander, chili flakes."],
  ["hot-spicy", "Hot & Spicy", "photo-1552539618-7eec9b4d1796", "Ghost pepper sauce, jalapeño, chorizo."],
  ["chicken-supreme", "Chicken Supreme", "photo-1600028068383-ea11a7a101f3", "Grilled chicken, mushrooms, olives, sweetcorn."],
] as const;

const burgers = [
  ["zinger", "Zinger", "photo-1568901346375-23c9450c58cd", "Buttermilk-fried chicken, Crucheeze mayo."],
  ["beef-deluxe", "Beef Deluxe", "photo-1550547660-d9450f859349", "Aged beef patty, cheddar, caramelized onion."],
  ["crispy-chicken", "Crispy Chicken", "photo-1606755962773-d324e0a13086", "Double crunch, dill pickle, garlic sauce."],
  ["grilled-chicken", "Grilled Chicken", "photo-1553979459-d2229ba7433b", "Charcoal-grilled chicken, avocado."],
  ["double-patty", "Double Patty", "photo-1586190848861-99aa4a171e90", "Twin smash patties, American cheese."],
  ["cheese-burger", "Cheese Burger", "photo-1572802419224-296b0aeee0d9", "Molten cheddar, brioche bun."],
  ["spicy-zinger", "Spicy Zinger", "photo-1561758033-d89a9ad46330", "Extra heat, chili glaze, jalapeño ranch."],
  ["fish-burger", "Fish Burger", "photo-1520072959219-c595dc870360", "Panko cod, tartar, iceberg crunch."],
  ["bbq-burger", "BBQ Burger", "photo-1571091718767-18b5b1457add", "Smoked brisket, BBQ, crispy shallots."],
  ["mega-burger", "Mega Burger", "photo-1594212699903-ec8a3eca50f5", "Triple stack, all the trimmings."],
] as const;

const shawarmas = [
  ["classic-chicken", "Classic Chicken Shawarma", "photo-1633321702518-7feccafb94d5", "Roasted chicken, garlic toum, pickles."],
  ["beef-shawarma", "Beef Shawarma", "photo-1561651823-34feb02250e4", "Slow-cooked beef, tahini, sumac onions."],
  ["spicy-chicken", "Spicy Chicken Shawarma", "photo-1550217164-9d59da3f5551", "Chili shatta, garlic sauce."],
  ["cheese-shawarma", "Cheese Shawarma", "photo-1626200419199-391ae4be7a41", "Molten mozzarella, roasted chicken."],
  ["arabian-shawarma", "Arabian Shawarma", "photo-1529006557810-274b9b2fc783", "Hummus, pickled turnip, saj bread."],
  ["turkish-shawarma", "Turkish Shawarma", "photo-1561651823-34feb02250e4", "Yogurt marinade, pomegranate glaze."],
  ["special-shawarma", "House Special Shawarma", "photo-1615870216519-2f9fa575fa5c", "Signature spice, garlic labneh."],
  ["mexican-shawarma", "Mexican Shawarma", "photo-1541544741938-0af808871cc0", "Chipotle, jalapeño, cheddar."],
  ["afghani-shawarma", "Afghani Shawarma", "photo-1585032226651-759b368d7246", "Green chutney, red onion."],
  ["mumtaz-shawarma", "Mumtaz Shawarma", "photo-1662116765994-1e4200c43589", "Chef's blend, secret sauce."],
] as const;

const fries = [
  ["regular-fries", "Regular Fries", "photo-1573080496219-bb080dd4f877", "Golden hand-cut fries, sea salt."],
  ["peri-peri", "Peri Peri Fries", "photo-1541592106381-b31e9677c0e5", "African bird's eye chili dust."],
  ["loaded-cheese", "Loaded Cheese Fries", "photo-1585109649139-366815a0d713", "Melted cheddar, bacon bits, chives."],
  ["masala-fries", "Masala Fries", "photo-1630384060421-cb20d0e0649d", "Chaat masala, tamarind drizzle."],
  ["garlic-mayo", "Garlic Mayo Fries", "photo-1639024471283-03518883512d", "Roasted garlic aioli."],
] as const;

const drinks = [
  ["coke", "Coca-Cola"], ["sprite", "Sprite"], ["fanta", "Fanta"], ["7up", "7Up"],
] as const;

const sauces = [
  ["ketchup", "Ketchup"], ["mayo", "Mayo"], ["garlic", "Garlic Sauce"],
  ["chili", "Chili Sauce"], ["bbq", "BBQ Sauce"],
] as const;

const steaks = [
  ["ribeye", "Ribeye Steak", "photo-1600891964092-4316c288032e", "USDA ribeye, chimichurri."],
  ["tbone", "T-Bone Steak", "photo-1544025162-d76694265947", "Bone-in classic, herb butter."],
  ["chicken-steak", "Chicken Steak", "photo-1546069901-ba9599a7e63c", "Grilled chicken breast, mushroom cream."],
  ["fish-steak", "Fish Steak", "photo-1467003909585-2f8a72700288", "Seared white fish, lemon caper."],
  ["beef-tenderloin", "Beef Tenderloin", "photo-1558030006-450675393462", "Tenderloin medallion, red wine jus."],
] as const;

const pizzaVariants: Variant[] = [
  { id: "s", label: "Small (9\")", price: 899 },
  { id: "m", label: "Medium (12\")", price: 1299 },
  { id: "l", label: "Large (15\")", price: 1799 },
];

const twoSize = (base: number): Variant[] => [
  { id: "r", label: "Regular", price: base },
  { id: "l", label: "Large", price: Math.round(base * 1.4) },
];

const drinkVariants: Variant[] = [
  { id: "250", label: "250ml", price: 120 },
  { id: "500", label: "500ml", price: 120 },
  { id: "1500", label: "1.5L", price: 120 },
];

export const MENU_ITEMS: MenuItem[] = [
  ...pizzas.map(([id, name, ph, desc], i) => ({
    id: `pizza-${id}`, name, category: "pizza" as CategoryId, description: desc,
    image: img(ph), variants: pizzaVariants, isAvailable: i !== 8,
    rating: 4.4 + (i % 5) * 0.1, reviewsCount: 40 + i * 7,
  })),
  ...burgers.map(([id, name, ph, desc], i) => ({
    id: `burger-${id}`, name, category: "Burgers" as CategoryId, description: desc,
    image: img(ph), variants: twoSize(499 + i * 30), isAvailable: i !== 7,
    rating: 4.3 + (i % 6) * 0.1, reviewsCount: 30 + i * 5,
  })),
  ...shawarmas.map(([id, name, ph, desc], i) => ({
    id: `shawarma-${id}`, name, category: "shawarma" as CategoryId, description: desc,
    image: img(ph), variants: twoSize(349 + i * 20), isAvailable: true,
    rating: 4.5 + (i % 4) * 0.1, reviewsCount: 22 + i * 4,
  })),
  ...fries.map(([id, name, ph, desc], i) => ({
    id: `fries-${id}`, name, category: "fries" as CategoryId, description: desc,
    image: img(ph), variants: twoSize(199 + i * 40), isAvailable: true,
    rating: 4.6, reviewsCount: 60 + i * 3,
  })),
  ...drinks.map(([id, name]) => ({
    id: `drink-${id}`, name, category: "drinks" as CategoryId,
    description: "Chilled to perfection.", image: img("photo-1622483767028-3f66f32aef97"),
    variants: drinkVariants, isAvailable: true, rating: 4.5, reviewsCount: 100,
  })),
  ...sauces.map(([id, name], i) => ({
    id: `sauce-${id}`, name, category: "sauces" as CategoryId,
    description: "House-made dip.", image: img("photo-1607532941433-304659e8198a"),
    variants: [{ id: "one", label: "Cup", price: 40 + i * 10 }], isAvailable: true,
    rating: 4.4, reviewsCount: 12,
  })),
  ...steaks.map(([id, name, ph, desc], i) => ({
    id: `steak-${id}`, name, category: "steak" as CategoryId, description: desc,
    image: img(ph),
    variants: i < 2
      ? [{ id: "reg", label: "Regular (250g)", price: 1899 + i * 400 }, { id: "big", label: "Big (350g)", price: 2499 + i * 400 }]
      : [{ id: "reg", label: "Regular", price: 1299 + i * 200 }],
    isAvailable: true, rating: 4.7, reviewsCount: 18 + i * 6,
  })),
  // Deals
  {
    id: "deal-family-feast", name: "Family Feast Deal", category: "deals",
    description: "2 Large Pizzas + 8 Wings + 1.5L Coke.", image: img("photo-1513104890138-7c749659a591"),
    variants: [{ id: "one", label: "Family", price: 2999, originalPrice: 4200 }],
    isAvailable: true, isDeal: true, rating: 4.8, reviewsCount: 210,
  },
  {
    id: "deal-burger-combo", name: "Zinger Combo", category: "deals",
    description: "2 Zinger Burgers + Large Fries + 2 Drinks.", image: img("photo-1568901346375-23c9450c58cd"),
    variants: [{ id: "one", label: "Combo", price: 1499, originalPrice: 2100 }],
    isAvailable: true, isDeal: true, rating: 4.7, reviewsCount: 145,
  },
  {
    id: "deal-steak-night", name: "Steak Night", category: "deals",
    description: "Ribeye + Loaded Fries + Drink + Sauce.", image: img("photo-1600891964092-4316c288032e"),
    variants: [{ id: "one", label: "For One", price: 2499, originalPrice: 3100 }],
    isAvailable: true, isDeal: true, rating: 4.9, reviewsCount: 88,
  },
  // Midnight
  {
    id: "midnight-owl-box", name: "Night Owl Box", category: "midnight",
    description: "Late-night box — Burger + Fries + Cold Drink. Available 11pm–4am.",
    image: img("photo-1550547660-d9450f859349"),
    variants: [{ id: "one", label: "Box", price: 899, originalPrice: 1300 }],
    isAvailable: true, isMidnight: true, isDeal: true, rating: 4.8, reviewsCount: 62,
  },
  {
    id: "midnight-pizza-drop", name: "Midnight Pizza Drop", category: "midnight",
    description: "Medium Pepperoni + Garlic Dip + 500ml Coke. Only after midnight.",
    image: img("photo-1628840042765-356cda07504e"),
    variants: [{ id: "one", label: "Drop", price: 1199, originalPrice: 1700 }],
    isAvailable: true, isMidnight: true, isDeal: true, rating: 4.7, reviewsCount: 41,
  },
];

export type Review = { id: string; itemId: string; user: string; rating: number; text: string; createdAt: string };
export const MOCK_REVIEWS: Review[] = [
  { id: "r1", itemId: "pizza-chicken-tikka", user: "Ayesha K.", rating: 5, text: "Best tikka pizza in town — smoky, cheesy, perfect crust.", createdAt: "2025-11-14" },
  { id: "r2", itemId: "pizza-chicken-tikka", user: "Bilal R.", rating: 4, text: "Great flavor. Wish there was more coriander oil.", createdAt: "2025-12-02" },
  { id: "r3", itemId: "burger-zinger", user: "Hamza S.", rating: 5, text: "Crucheeze mayo is unreal. Ordering weekly.", createdAt: "2026-01-08" },
  { id: "r4", itemId: "deal-family-feast", user: "Fatima N.", rating: 5, text: "Fed six of us. Excellent value.", createdAt: "2026-02-19" },
];
