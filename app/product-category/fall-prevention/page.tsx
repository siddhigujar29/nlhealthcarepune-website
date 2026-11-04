import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: FALL PREVENTION - NL Healthcare Pune",
  description: "Safety grab bars, anti-skid mats, shower chairs, and toilet railings for patient fall prevention in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// FALL PREVENTION PRODUCTS & IMAGES (Folder: public/assests/products/fall-prevention/)
// ══════════════════════════════════════════════════════════════════════════
export const fallPreventionProductsList: CategoryProduct[] = [
  {
    "id": "fall-prevention-1-anti-skid-mat-per-sq-ft-300x300-jpg",
    "name": "ANTI SKID MAT PER SQ. FT",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/ANTI-SKID-MAT-PER-Sq.-ft-300x300.jpg",
    "shortDesc": "Hospital-grade anti skid mat per sq. ft with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-2-grab-bar-10-300x300-jpg",
    "name": "GRAB BAR 10",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/GRAB-BAR-10-300x300.jpg",
    "shortDesc": "Hospital-grade grab bar 10 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-3-grab-bar-12-300x300-jpg",
    "name": "GRAB BAR 12",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/GRAB-BAR-12-300x300.jpg",
    "shortDesc": "Hospital-grade grab bar 12 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-4-grab-bar-8-300x300-jpg",
    "name": "GRAB BAR 8",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/GRAB-BAR-8-300x300.jpg",
    "shortDesc": "Hospital-grade grab bar 8 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-5-shower-stool-300x300-jpg",
    "name": "SHOWER STOOL",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/SHOWER-STOOL-300x300.jpg",
    "shortDesc": "Hospital-grade shower stool with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-6-shower-stool-with-backrest-e1754976792375-300x300-jpg",
    "name": "SHOWER STOOL WITH BACKREST E1754976792375",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/SHOWER-STOOL-WITH-BACKREST-e1754976792375-300x300.jpg",
    "shortDesc": "Hospital-grade shower stool with backrest e1754976792375 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "fall-prevention-7-toilet-safety-raillings-1-300x300-jpg",
    "name": "TOILET SAFETY RAILLINGS 1",
    "category": "fall-prevention",
    "categoryName": "FALL PREVENTION",
    "image": "/assests/products/fall-prevention/TOILET-SAFETY-RAILLINGS-1-300x300.jpg",
    "shortDesc": "Hospital-grade toilet safety raillings 1 with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function FallPreventionCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="fall-prevention"
      categoryTitle="FALL PREVENTION"
      products={fallPreventionProductsList}
    />
  );
}
