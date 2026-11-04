import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: COMMODE - NL Healthcare Pune",
  description: "Explore high-quality commode chairs, toilet seat raisers, and hygiene mobility solutions in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// COMMODE PRODUCTS & IMAGES (Folder: public/assests/products/commode/)
// ══════════════════════════════════════════════════════════════════════════
export const commodeProductsList: CategoryProduct[] = [
  {
    "id": "commode-1-commode-chair-696-300x300-jpg",
    "name": "COMMODE CHAIR 696",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-CHAIR-696-300x300.jpg",
    "shortDesc": "Hospital-grade commode chair 696 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "commode-2-commode-chair-894-300x300-jpg",
    "name": "COMMODE CHAIR 894",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-CHAIR-894-300x300.jpg",
    "shortDesc": "Hospital-grade commode chair 894 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "commode-3-commode-chair-899-300x300-jpg",
    "name": "COMMODE CHAIR 899",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-CHAIR-899-300x300.jpg",
    "shortDesc": "Hospital-grade commode chair 899 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "commode-4-commode-raiser-300x300-jpg",
    "name": "COMMODE RAISER",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-RAISER-300x300.jpg",
    "shortDesc": "Hospital-grade commode raiser with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "commode-5-commode-raiser-with-flap-300x300-jpg",
    "name": "COMMODE RAISER WITH FLAP",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-RAISER-WITH-FLAP-300x300.jpg",
    "shortDesc": "Hospital-grade commode raiser with flap with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "commode-6-commode-raiser-with-handle-300x300-jpg",
    "name": "COMMODE RAISER WITH HANDLE",
    "category": "commode",
    "categoryName": "COMMODE",
    "image": "/assests/products/commode/COMMODE-RAISER-WITH-HANDLE-300x300.jpg",
    "shortDesc": "Hospital-grade commode raiser with handle with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function CommodeCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="commode"
      categoryTitle="COMMODE"
      products={commodeProductsList}
    />
  );
}
