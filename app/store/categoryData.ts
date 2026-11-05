// Category Definitions & Metadata for NL Healthcare Pune
// Note: Product details are now separately maintained in each category's file
// (e.g. app/product-category/<category>/page.tsx and public/assests/products/<category>/products.json)

export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  count: number;
  aliases: string[];
  metaTitle: string;
  description: string;
}

export interface CategoryProduct {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  image: string;
  shortDesc: string;
  isRental: boolean;
  isSale: boolean;
  spec?: string;
}

export const allCategoryDefinitions: CategoryItem[] = [
  {
    id: "air-bed",
    slug: "air-bed",
    name: "AIR BED",
    count: 3,
    aliases: [],
    metaTitle: "Product categories: AIR BED - NL Healthcare Pune",
    description: "High-quality medical air mattresses and alternating pressure ripple beds designed for bedsore prevention and patient comfort in Pune.",
  },
  {
    id: "commode",
    slug: "commode",
    name: "COMMODE",
    count: 6,
    aliases: [],
    metaTitle: "Product categories: COMMODE - NL Healthcare Pune",
    description: "Ergonomic commode chairs, toilet seat raisers, and hygiene mobility equipment available for sale and rental across Pune.",
  },
  {
    id: "electric-wheel-chair",
    slug: "electric-wheel-chair",
    name: "ELECTRIC WHEEL CHAIR",
    count: 1,
    aliases: [],
    metaTitle: "Product categories: Electric Wheel Chair - NL Healthcare Pune",
    description: "Motorized power wheelchairs with joystick control, electromagnetic braking, and durable battery life for home and outdoor use.",
  },
  {
    id: "fall-prevention",
    slug: "fall-prevention",
    name: "FALL PREVENTION",
    count: 7,
    aliases: [],
    metaTitle: "Product categories: FALL PREVENTION - NL Healthcare Pune",
    description: "Bathroom grab bars, anti-skid rubber mats, shower chairs, and safety railings to safeguard elderly and recovery patients.",
  },
  {
    id: "hospital-beds",
    slug: "hospital-beds",
    name: "HOSPITAL BEDS",
    count: 11,
    aliases: [],
    metaTitle: "Product categories: HOSPITAL BEDS - NL Healthcare Pune",
    description: "Complete range of ICU beds, 3-function, 5-function electric beds, semi-fowler, and plain recovery beds in Pune.",
  },
  {
    id: "hospital-beds-manual",
    slug: "hospital-beds-manual",
    name: "HOSPITAL BEDS MANUAL",
    count: 8,
    aliases: [],
    metaTitle: "Product categories: HOSPITAL BEDS MANUAL - NL Healthcare Pune",
    description: "Crank-operated Fowler and Semi-Fowler manual hospital beds with collapsible safety side-rails and epoxy-coated frames.",
  },
  {
    id: "hospital-beds-moterised",
    slug: "hospital-beds-moterised",
    name: "HOSPITAL BEDS MOTERISED",
    count: 3,
    aliases: [],
    metaTitle: "Product categories: HOSPITAL BEDS MOTERISED - NL Healthcare Pune",
    description: "Fully motorized and motorized backrest ICU hospital beds with hand-held remote controller for effortless patient positioning.",
  },
  {
    id: "icu-set-up",
    slug: "icu-set-up",
    name: "ICU SET UP",
    count: 7,
    aliases: ["icu-setup"],
    metaTitle: "Product categories: ICU SET UP - NL Healthcare Pune",
    description: "Turnkey home ICU setup equipment including electric suction machines, DVT pumps, overbed tables, and saline stands.",
  },
  {
    id: "oxygen-theraphy-respiratory",
    slug: "oxygen-theraphy-respiratory",
    name: "OXYGEN THERAPY & RESPIRATORY",
    count: 9,
    aliases: ["oxygen-respiratory"],
    metaTitle: "Product categories: OXYGEN THERAPY & RESPIRATORY - NL Healthcare Pune",
    description: "BiPAP machines, CPAP units, medical oxygen concentrators, oxygen cylinders, pulse oximeters, and nebulizers in Pune.",
  },
  {
    id: "physio-theraphy",
    slug: "physio-theraphy",
    name: "PHYSIO THERAPY",
    count: 1,
    aliases: ["physio-therapy"],
    metaTitle: "Product categories: PHYSIO THERAPY - NL Healthcare Pune",
    description: "Continuous Passive Motion (CPM) therapy machines and orthopedic rehabilitation gear for post-operative recovery.",
  },
  {
    id: "rentals",
    slug: "rentals",
    name: "RENTALS",
    count: 43,
    aliases: [],
    metaTitle: "Product categories: RENTALS - NL Healthcare Pune",
    description: "Affordable monthly and weekly medical equipment rental services across Pune and PCMC with door delivery and installation.",
  },
  {
    id: "sales",
    slug: "sales",
    name: "SALES",
    count: 51,
    aliases: [],
    metaTitle: "Product categories: SALES - NL Healthcare Pune",
    description: "Brand new certified medical devices, patient recovery accessories, and hospital infrastructure for direct purchase.",
  },
  {
    id: "walker",
    slug: "walker",
    name: "WALKER",
    count: 4,
    aliases: [],
    metaTitle: "Product categories: WALKER - NL Healthcare Pune",
    description: "Lightweight folding walkers, rollators with wheels and handbrakes, and adult mobility walkers for rehabilitation.",
  },
  {
    id: "walking-aids",
    slug: "walking-aids",
    name: "WALKING AIDS",
    count: 9,
    aliases: [],
    metaTitle: "Product categories: WALKING AIDS - NL Healthcare Pune",
    description: "Underarm crutches, elbow crutches, quadripod walking sticks, and mobile mobility aids for stable support.",
  },
  {
    id: "walking-stick",
    slug: "walking-stick",
    name: "WALKING STICK",
    count: 5,
    aliases: [],
    metaTitle: "Product categories: WALKING STICK - NL Healthcare Pune",
    description: "Single leg adjustable walking sticks, tripod sticks, and four-prong quadripod sticks with ergonomic handles.",
  },
  {
    id: "wheel-chair-with-commode",
    slug: "wheel-chair-with-commode",
    name: "WHEEL CHAIR WITH COMMODE",
    count: 3,
    aliases: [],
    metaTitle: "Product categories: WHEEL CHAIR WITH COMMODE - NL Healthcare Pune",
    description: "Multifunctional wheelchairs featuring integrated removable commode bucket and reclining sleeping backrest.",
  },
  {
    id: "wheel-chairs",
    slug: "wheel-chairs",
    name: "WHEEL CHAIRS",
    count: 12,
    aliases: [],
    metaTitle: "Product categories: WHEEL CHAIRS - NL Healthcare Pune",
    description: "Full catalog of standard folding wheelchairs, lightweight aluminium wheelchairs, reclining chairs, and motorized models.",
  },
  {
    id: "wheel-chairs-manual",
    slug: "wheel-chairs-manual",
    name: "WHEEL CHAIRS MANUAL",
    count: 5,
    aliases: [],
    metaTitle: "Product categories: WHEEL CHAIRS MANUAL - NL Healthcare Pune",
    description: "High-strength steel and aluminium manual attendant and self-propelled wheelchairs for elderly and patient transport.",
  },
  {
    id: "wheel-chairs-moterised",
    slug: "wheel-chairs-moterised",
    name: "WHEEL CHAIRS MOTERISED",
    count: 2,
    aliases: [],
    metaTitle: "Product categories: WHEEL CHAIRS MOTERISED - NL Healthcare Pune",
    description: "Electrically driven motorized power wheelchairs with smooth speed controls and compact foldable frames.",
  },
];

export function getCategoryData(slug: string): { category: CategoryItem | undefined; products: CategoryProduct[] } {
  const normalized = (slug || "").toLowerCase().trim();
  const category = allCategoryDefinitions.find(
    (c) => c.slug === normalized || c.id === normalized || c.aliases.includes(normalized)
  );

  return { category, products: [] };
}

export function getAllCategorySlugs(): string[] {
  return allCategoryDefinitions.map((c) => c.slug);
}
