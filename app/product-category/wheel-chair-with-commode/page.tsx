import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: WHEEL CHAIR WITH COMMODE - NL Healthcare Pune",
  description: "Multifunctional wheelchairs with integrated removable commode bucket and reclining backrest in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// WHEEL CHAIR WITH COMMODE PRODUCTS & IMAGES (Folder: public/assests/products/wheel-chairs-c/wheel-chair-with-commode/)
// ══════════════════════════════════════════════════════════════════════════
export const wheelChairWithCommodeProductsList: CategoryProduct[] = [
  {
    "id": "wheel-chair-with-commode-1-sleeping-wheel-chair-with-commodes-300x300-jpg",
    "name": "SLEEPING WHEEL CHAIR WITH COMMODE",
    "category": "wheel-chair-with-commode",
    "categoryName": "WHEEL CHAIR WITH COMMODE",
    "image": "/assests/products/wheel-chairs-c/wheel-chair-with-commode/SLEEPING-WHEEL-CHAIR-WITH-COMMODEs-300x300.jpg",
    "shortDesc": "Hospital-grade sleeping wheel chair with commode with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chair-with-commode-2-wheel-chair-commode-300x300-jpg",
    "name": "WHEEL CHAIR COMMODE",
    "category": "wheel-chair-with-commode",
    "categoryName": "WHEEL CHAIR WITH COMMODE",
    "image": "/assests/products/wheel-chairs-c/wheel-chair-with-commode/WHEEL-CHAIR-COMMODE-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair commode with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chair-with-commode-3-wheel-chair-commode-692-300x300-jpg",
    "name": "WHEEL CHAIR COMMODE 692",
    "category": "wheel-chair-with-commode",
    "categoryName": "WHEEL CHAIR WITH COMMODE",
    "image": "/assests/products/wheel-chairs-c/wheel-chair-with-commode/WHEEL-CHAIR-COMMODE-692-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair commode 692 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function WheelChairWithCommodeCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="wheel-chair-with-commode"
      categoryTitle="WHEEL CHAIR WITH COMMODE"
      products={wheelChairWithCommodeProductsList}
    />
  );
}
