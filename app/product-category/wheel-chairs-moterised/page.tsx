import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: WHEEL CHAIRS MOTERISED - NL Healthcare Pune",
  description: "Power motorized electric wheelchairs with smooth joystick navigation and foldable frames in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// WHEEL CHAIRS MOTERISED PRODUCTS & IMAGES (Folder: public/assests/products/wheel-chairs-c/wheel-chairs-moterised/)
// ══════════════════════════════════════════════════════════════════════════
export const wheelChairsMoterisedProductsList: CategoryProduct[] = [
  {
    "id": "wheel-chairs-moterised-1-wheel-chair-electric-hero-300x300-jpg",
    "name": "WHEEL CHAIR ELECTRIC HERO",
    "category": "wheel-chairs-moterised",
    "categoryName": "WHEEL CHAIRS MOTERISED",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-moterised/WHEEL-CHAIR-ELECTRIC-HERO-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair electric hero with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-moterised-2-wheel-chair-electric-instant-300x300-jpg",
    "name": "WHEEL CHAIR ELECTRIC INSTANT",
    "category": "wheel-chairs-moterised",
    "categoryName": "WHEEL CHAIRS MOTERISED",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs-moterised/WHEEL-CHAIR-ELECTRIC-INSTANT-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair electric instant with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function WheelChairsMoterisedCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="wheel-chairs-moterised"
      categoryTitle="WHEEL CHAIRS MOTERISED"
      products={wheelChairsMoterisedProductsList}
    />
  );
}
