import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: WHEEL CHAIRS - NL Healthcare Pune",
  description: "Full catalog of standard folding, lightweight aluminium, reclining, and motorized wheelchairs in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// WHEEL CHAIRS PRODUCTS & IMAGES (Folder: public/assests/products/wheel-chairs-c/wheel-chairs/)
// ══════════════════════════════════════════════════════════════════════════
export const wheelChairsProductsList: CategoryProduct[] = [
  {
    "id": "wheel-chairs-1-electric-wheel-chair-png",
    "name": "ELECTRIC WHEEL CHAIR",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/Electric wheel chair.png",
    "shortDesc": "Hospital-grade electric wheel chair with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-2-sleeping-wheel-chair-with-commodes-300x300-jpg",
    "name": "SLEEPING WHEEL CHAIR WITH COMMODE",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/SLEEPING-WHEEL-CHAIR-WITH-COMMODEs-300x300.jpg",
    "shortDesc": "Hospital-grade sleeping wheel chair with commode with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-3-wheel-chair-908-alluminium-300x300-jpg",
    "name": "WHEEL CHAIR 908 ALLUMINIUM",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-908-ALLUMINIUM-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair 908 alluminium with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-4-wheel-chair-908-alluminium-600x600-jpg",
    "name": "WHEEL CHAIR 908 ALLUMINIUM",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-908-ALLUMINIUM-600x600.jpg",
    "shortDesc": "Hospital-grade wheel chair 908 alluminium with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-5-wheel-chair-alluminium-1100s-1-300x300-jpg",
    "name": "WHEEL CHAIR ALLUMINIUM 1100S 1",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-ALLUMINIUM-1100s-1-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair alluminium 1100s 1 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-6-wheel-chair-commode-300x300-jpg",
    "name": "WHEEL CHAIR COMMODE",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-COMMODE-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair commode with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-7-wheel-chair-commode-692-300x300-jpg",
    "name": "WHEEL CHAIR COMMODE 692",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-COMMODE-692-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair commode 692 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-8-wheel-chair-electric-hero-300x300-jpg",
    "name": "WHEEL CHAIR ELECTRIC HERO",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-ELECTRIC-HERO-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair electric hero with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-9-wheel-chair-electric-instant-300x300-jpg",
    "name": "WHEEL CHAIR ELECTRIC INSTANT",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-ELECTRIC-INSTANT-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair electric instant with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-10-wheel-chair-sleeping-300x300-jpg",
    "name": "WHEEL CHAIR SLEEPING",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-SLEEPING-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair sleeping with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-11-wheel-chair-sleeping-alluminium-1-300x300-jpg",
    "name": "WHEEL CHAIR SLEEPING ALLUMINIUM 1",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-SLEEPING-ALLUMINIUM-1-300x300.jpg",
    "shortDesc": "Hospital-grade wheel chair sleeping alluminium 1 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "wheel-chairs-12-wheell-chair-809b-300x300-jpg",
    "name": "WHEELL CHAIR 809B",
    "category": "wheel-chairs",
    "categoryName": "WHEEL CHAIRS",
    "image": "/assests/products/wheel-chairs-c/wheel-chairs/WHEELL-CHAIR-809B-300x300.jpg",
    "shortDesc": "Hospital-grade wheell chair 809b with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function WheelChairsCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="wheel-chairs"
      categoryTitle="WHEEL CHAIRS"
      products={wheelChairsProductsList}
    />
  );
}
