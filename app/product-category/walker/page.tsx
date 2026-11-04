import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: WALKER - NL Healthcare Pune",
  description: "Lightweight folding walkers, rollators with wheels and handbrakes for patient mobility support in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// WALKER PRODUCTS & IMAGES (Folder: public/assests/products/walking-aids-c/walker/)
// ══════════════════════════════════════════════════════════════════════════
export const walkerProductsList: CategoryProduct[] = [
  {
    "id": "walker-1-rollator-walker-300x300-jpg",
    "name": "ROLLATOR WALKER",
    "category": "walker",
    "categoryName": "WALKER",
    "image": "/assests/products/walking-aids-c/walker/ROLLATOR-WALKER-300x300.jpg",
    "shortDesc": "Hospital-grade rollator walker with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "walker-2-walker-plain-folding-indian-300x300-jpg",
    "name": "WALKER PLAIN FOLDING INDIAN",
    "category": "walker",
    "categoryName": "WALKER",
    "image": "/assests/products/walking-aids-c/walker/WALKER-PLAIN-FOLDING-INDIAN-300x300.jpg",
    "shortDesc": "Hospital-grade walker plain folding indian with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "walker-3-walker-plain-imp-300x300-jpg",
    "name": "WALKER PLAIN IMP",
    "category": "walker",
    "categoryName": "WALKER",
    "image": "/assests/products/walking-aids-c/walker/WALKER-PLAIN-IMP-300x300.jpg",
    "shortDesc": "Hospital-grade walker plain imp with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "walker-4-walker-with-wheel-imp-300x300-jpg",
    "name": "WALKER WITH WHEEL IMP",
    "category": "walker",
    "categoryName": "WALKER",
    "image": "/assests/products/walking-aids-c/walker/WALKER-WITH-WHEEL-IMP-300x300.jpg",
    "shortDesc": "Hospital-grade walker with wheel imp with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function WalkerCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="walker"
      categoryTitle="WALKER"
      products={walkerProductsList}
    />
  );
}
