import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: WHEEL CHAIRS MANUAL - NL Healthcare Pune",
  description: "Manual steel and lightweight aluminium wheelchairs with self-propelled and attendant-driven designs in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// WHEEL CHAIRS MANUAL PRODUCTS & IMAGES (Folder: public/assests/products/wheel-chairs-c/wheel-chairs-manual/)
// ══════════════════════════════════════════════════════════════════════════
export const wheelChairsManualProductsList: CategoryProduct[] = [
  {
    "id": "wheel-chairs-manual-1-wheel-chair-908-alluminium-300x300-jpg",
    "name": "WHEEL CHAIR 908 ALLUMINIUM",
    "category": "wheel-chairs-manual",
    "categoryName": "WHEEL CHAIRS MANUAL",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-manual/WHEEL-CHAIR-908-ALLUMINIUM-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair 908 alluminium with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-manual-2-wheel-chair-alluminium-1100s-1-300x300-jpg",
    "name": "WHEEL CHAIR ALLUMINIUM 1100S 1",
    "category": "wheel-chairs-manual",
    "categoryName": "WHEEL CHAIRS MANUAL",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-manual/WHEEL-CHAIR-ALLUMINIUM-1100s-1-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair alluminium 1100s 1 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-manual-3-wheel-chair-sleeping-300x300-jpg",
    "name": "WHEEL CHAIR SLEEPING",
    "category": "wheel-chairs-manual",
    "categoryName": "WHEEL CHAIRS MANUAL",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-manual/WHEEL-CHAIR-SLEEPING-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair sleeping with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-manual-4-wheel-chair-sleeping-alluminium-1-300x300-jpg",
    "name": "WHEEL CHAIR SLEEPING ALLUMINIUM 1",
    "category": "wheel-chairs-manual",
    "categoryName": "WHEEL CHAIRS MANUAL",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-manual/WHEEL-CHAIR-SLEEPING-ALLUMINIUM-1-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair sleeping alluminium 1 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-manual-5-wheell-chair-809b-300x300-jpg",
    "name": "WHEELL CHAIR 809B",
    "category": "wheel-chairs-manual",
    "categoryName": "WHEEL CHAIRS MANUAL",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-manual/WHEELL-CHAIR-809B-300x300.jpg",
    "shortDesc": "Hospital-grade wheell chair 809b with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function WheelChairsManualCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="wheel-chairs-manual"
      categoryTitle="WHEEL CHAIRS MANUAL"
      products={wheelChairsManualProductsList}
    />
  );
}
