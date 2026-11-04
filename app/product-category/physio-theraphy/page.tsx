import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: PHYSIO THERAPY - NL Healthcare Pune",
  description: "Continuous Passive Motion (CPM) therapy machines and orthopedic rehabilitation gear in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// PHYSIO THERAPY PRODUCTS & IMAGES (Folder: public/assests/products/physio-theraphy/)
// ══════════════════════════════════════════════════════════════════════════
export const physioTherapyProductsList: CategoryProduct[] = [
  {
    "id": "physio-theraphy-1-cpm-300x300-jpg",
    "name": "CPM",
    "category": "physio-theraphy",
    "categoryName": "PHYSIO THERAPY",
    "image": "/assests/products/physio-theraphy/CPM-300x300.jpg",
    "shortDesc": "Hospital-grade cpm with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function PhysioTherapyCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="physio-theraphy"
      categoryTitle="PHYSIO THERAPY"
      products={physioTherapyProductsList}
    />
  );
}
