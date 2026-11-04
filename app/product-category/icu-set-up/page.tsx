import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: ICU SET UP - NL Healthcare Pune",
  description: "Turnkey home ICU setup equipment including suction machines, DVT pumps, overbed tables, and saline stands in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// ICU SET UP PRODUCTS & IMAGES (Folder: public/assests/products/icu-set-up/)
// ══════════════════════════════════════════════════════════════════════════
export const icuSetUpProductsList: CategoryProduct[] = [
  {
    "id": "icu-set-up-1-dvt-pump-300x300-jpg",
    "name": "DVT PUMP",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/DVT-PUMP-300x300.jpg",
    "shortDesc": "Hospital-grade dvt pump with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-2-dvt-pump-sleeves-only-new-300x300-jpg",
    "name": "DVT PUMP SLEEVES ONLY NEW",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/DVT-PUMP-SLEEVES-ONLY-NEW--300x300.jpg",
    "shortDesc": "Hospital-grade dvt pump sleeves only new with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-3-electric-suction-machine-nl-7a-23b-300x300-png",
    "name": "ELECTRIC SUCTION MACHINE NL 7A 23B",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/ELECTRIC-SUCTION-MACHINE-NL-7A-23B-300x300.png",
    "shortDesc": "Hospital-grade electric suction machine nl 7a 23b with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-4-food-table-full-s-s-300x300-jpg",
    "name": "FOOD TABLE FULL S.",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/FOOD-TABLE-FULL-S.S-300x300.jpg",
    "shortDesc": "Hospital-grade food table full s. with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-5-over-bed-table-adjustable-300x300-jpg",
    "name": "OVER BED TABLE ADJUSTABLE",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/OVER-BED-TABLE-ADJUSTABLE-300x300.jpg",
    "shortDesc": "Hospital-grade over bed table adjustable with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-6-saline-stand-p-c-plain-jpg",
    "name": "SALINE STAND P.C PLAIN",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/SALINE-STAND-P.C-PLAIN.jpg",
    "shortDesc": "Hospital-grade saline stand p.c plain with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "icu-set-up-7-suction-machine-7a-23d-png",
    "name": "SUCTION MACHINE 7A 23D",
    "category": "icu-set-up",
    "categoryName": "ICU SET UP",
    "image": "/assests/products/icu-set-up/SUCTION-MACHINE-7A-23D.png",
    "shortDesc": "Hospital-grade suction machine 7a 23d with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function IcuSetUpCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="icu-set-up"
      categoryTitle="ICU SET UP"
      products={icuSetUpProductsList}
    />
  );
}
