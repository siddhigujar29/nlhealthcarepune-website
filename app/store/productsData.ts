// Modularized products and category data
// Each category's products are separately stored in ./data/<category>.ts
// and inside public/assests/products/<category>/products.json

import { airBedProducts } from "./data/air-bed";
import { commodeProducts } from "./data/commode";
import { electricWheelChairProducts } from "./data/electric-wheel-chair";
import { fallPreventionProducts } from "./data/fall-prevention";
import { hospitalBedsProducts } from "./data/hospital-beds";
import { hospitalBedsManualProducts } from "./data/hospital-beds-manual";
import { hospitalBedsMoterisedProducts } from "./data/hospital-beds-moterised";
import { icuSetUpProducts } from "./data/icu-set-up";
import { oxygenTheraphyRespiratoryProducts } from "./data/oxygen-theraphy-respiratory";
import { physioTheraphyProducts } from "./data/physio-theraphy";
import { walkerProducts } from "./data/walker";
import { walkingAidsProducts } from "./data/walking-aids";
import { walkingStickProducts } from "./data/walking-stick";
import { wheelChairWithCommodeProducts } from "./data/wheel-chair-with-commode";
import { wheelChairsProducts } from "./data/wheel-chairs";
import { wheelChairsManualProducts } from "./data/wheel-chairs-manual";
import { wheelChairsMoterisedProducts } from "./data/wheel-chairs-moterised";
import { salesProducts } from "./data/sales";
import { rentalsProducts } from "./data/rentals";

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  tags: string[];
  image: string;
  badge?: string;
  badgeType?: "rent" | "sale" | "both" | "popular" | "certified";
  isRental: boolean;
  isSale: boolean;
  shortDesc: string;
  inStock: boolean;
  spec?: string;
  slug?: string;
}

export function slugifyProductName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductSlug(product: { name: string; slug?: string }): string {
  if (product.slug) return product.slug;
  return slugifyProductName(product.name);
}

export interface ProductCategory {
  id: string;
  name: string;
  count: number;
}

export interface FeaturedSidebarProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  badge?: string;
}

// ── Export Individual Category Lists ──
export {
  salesProducts,
  rentalsProducts,
  airBedProducts,
  commodeProducts,
  electricWheelChairProducts,
  fallPreventionProducts,
  hospitalBedsProducts,
  hospitalBedsManualProducts,
  hospitalBedsMoterisedProducts,
  icuSetUpProducts,
  oxygenTheraphyRespiratoryProducts,
  physioTheraphyProducts,
  walkerProducts,
  walkingAidsProducts,
  walkingStickProducts,
  wheelChairWithCommodeProducts,
  wheelChairsProducts,
  wheelChairsManualProducts,
  wheelChairsMoterisedProducts,
};

// ── Complete Catalog (Combined from separate category files) ──
export const allProducts: Product[] = [
  ...salesProducts,
  ...rentalsProducts,
  ...airBedProducts,
  ...commodeProducts,
  ...electricWheelChairProducts,
  ...fallPreventionProducts,
  ...hospitalBedsProducts,
  ...hospitalBedsManualProducts,
  ...hospitalBedsMoterisedProducts,
  ...icuSetUpProducts,
  ...oxygenTheraphyRespiratoryProducts,
  ...physioTheraphyProducts,
  ...walkerProducts,
  ...walkingAidsProducts,
  ...walkingStickProducts,
  ...wheelChairWithCommodeProducts,
  ...wheelChairsProducts,
  ...wheelChairsManualProducts,
  ...wheelChairsMoterisedProducts,
];

// ── Categories List with Dynamic Counts ──
export const productCategories: ProductCategory[] = [
  { id: "all", name: "ALL PRODUCTS", count: salesProducts.length },
  { id: "air-bed", name: "AIR BED", count: airBedProducts.length },
  { id: "commode", name: "COMMODE", count: commodeProducts.length },
  { id: "electric-wheel-chair", name: "ELECTRIC WHEEL CHAIR", count: electricWheelChairProducts.length },
  { id: "fall-prevention", name: "FALL PREVENTION", count: fallPreventionProducts.length },
  { id: "hospital-beds", name: "HOSPITAL BEDS", count: hospitalBedsProducts.length },
  { id: "hospital-beds-manual", name: "HOSPITAL BEDS MANUAL", count: hospitalBedsManualProducts.length },
  { id: "hospital-beds-moterised", name: "HOSPITAL BEDS MOTERISED", count: hospitalBedsMoterisedProducts.length },
  { id: "icu-set-up", name: "ICU SET UP", count: icuSetUpProducts.length },
  { id: "oxygen-theraphy-respiratory", name: "OXYGEN THERAPY & RESPIRATORY", count: oxygenTheraphyRespiratoryProducts.length },
  { id: "physio-theraphy", name: "PHYSIO THERAPY", count: physioTheraphyProducts.length },
  { id: "rentals", name: "RENTALS", count: rentalsProducts.length },
  { id: "sales", name: "SALES", count: salesProducts.length },
  { id: "walker", name: "WALKER", count: walkerProducts.length },
  { id: "walking-aids", name: "WALKING AIDS", count: walkingAidsProducts.length },
  { id: "walking-stick", name: "WALKING STICK", count: walkingStickProducts.length },
  { id: "wheel-chair-with-commode", name: "WHEEL CHAIR WITH COMMODE", count: wheelChairWithCommodeProducts.length },
  { id: "wheel-chairs", name: "WHEEL CHAIRS", count: wheelChairsProducts.length },
  { id: "wheel-chairs-manual", name: "WHEEL CHAIRS MANUAL", count: wheelChairsManualProducts.length },
  { id: "wheel-chairs-moterised", name: "WHEEL CHAIRS MOTERISED", count: wheelChairsMoterisedProducts.length },
];

// ── Sidebar Featured Products ──
export const sidebarFeaturedProducts: FeaturedSidebarProduct[] = [
  {
    id: "electric-wheel-chair",
    name: "Electric Wheel Chair",
    category: "Mobility & Electric",
    image: "/assests/products/wheel-chairs-c/electric-wheel-chair/Electric wheel chair.png",
  },
  {
    id: "over-bed-table-adjustable",
    name: "OVER BED TABLE ADJUSTABLE",
    category: "Hospital Furniture",
    image: "/assests/products/best-selling-products/OVER-BED-TABLE-ADJUSTABLE.jpg",
  },
  {
    id: "food-table-full-ss",
    name: "FOOD TABLE-FULL S.S",
    category: "Stainless Steel",
    image: "/assests/products/best-selling-products/FOOD-TABLE-FULL-S.S.jpg",
  },
  {
    id: "delivery-cot",
    name: "DELIVERY COT",
    category: "Maternity & Clinic",
    image: "/assests/products/rental-roducts/DELIVERY-COAT.jpg",
  },
  {
    id: "hospital-plain-bed",
    name: "HOSPITAL PLAIN BED",
    category: "Patient Recovery",
    image: "/assests/products/rental-roducts/HOSPITAL-PLAIN-BED.jpg",
  },
];

// ── Tags Cloud ──
export const productTags = [
  "AIR BEDS",
  "BEDS",
  "COMMODE",
  "ELECTRIC BEDS",
  "FALL PREVENTION",
  "HOSPITAL BEDS",
  "ICU SETUP",
  "OXYGEN",
  "PHYSIO THERAPY",
  "RENTALS",
  "RESPIRATORY",
  "SALES",
  "STICKS",
  "WALKER",
  "WHEEL CHAIRS",
];
