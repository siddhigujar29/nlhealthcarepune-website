import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: ELECTRIC WHEEL CHAIR - NL Healthcare Pune",
  description: "Motorized electric wheelchairs with joystick control and long battery life in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// ELECTRIC WHEEL CHAIR PRODUCTS & IMAGES (Folder: public/assests/products/wheel-chairs-c/electric-wheel-chair/)
// ══════════════════════════════════════════════════════════════════════════
export const electricWheelChairProductsList: CategoryProduct[] = [
  {
    "id": "electric-wheel-chair-1-electric-wheel-chair-png",
    "name": "ELECTRIC WHEEL CHAIR",
    "category": "electric-wheel-chair",
    "categoryName": "ELECTRIC WHEEL CHAIR",
    "image": "/assests/products/wheel-chairs-c/electric-wheel-chair/Electric wheel chair.png",
    "shortDesc": "Hospital-grade electric wheel chair with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function ElectricWheelChairCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="electric-wheel-chair"
      categoryTitle="ELECTRIC WHEEL CHAIR"
      products={electricWheelChairProductsList}
    />
  );
}
