import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: HOSPITAL BEDS MOTERISED - NL Healthcare Pune",
  description: "Motorized 3-function and 5-function ICU hospital beds with electric remote control in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// HOSPITAL BEDS MOTERISED PRODUCTS & IMAGES (Folder: public/assests/products/hospital-beds-c/hospital-beds-moterised/)
// ══════════════════════════════════════════════════════════════════════════
export const hospitalBedsMoterisedProductsList: CategoryProduct[] = [
  {
    "id": "hospital-beds-moterised-1-electric-bed-3-function-s-300x300-jpg",
    "name": "ELECTRIC BED 3 FUNCTION ",
    "category": "hospital-beds-moterised",
    "categoryName": "HOSPITAL BEDS MOTERISED",
    "image": "/assests/products/hospital-beds-c/hospital-beds-moterised/ELECTRIC-BED-3-FUNCTION-s-300x300.jpg",
    "shortDesc": "Hospital-grade electric bed 3 function  with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-moterised-2-electric-bed-5-function-300x300-jpg",
    "name": "ELECTRIC BED 5 FUNCTION",
    "category": "hospital-beds-moterised",
    "categoryName": "HOSPITAL BEDS MOTERISED",
    "image": "/assests/products/hospital-beds-c/hospital-beds-moterised/ELECTRIC-BED-5-FUNCTION--300x300.jpg",
    "shortDesc": "Hospital-grade electric bed 5 function with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-moterised-3-motorized-backrest-300x300-jpg",
    "name": "MOTORIZED BACKREST",
    "category": "hospital-beds-moterised",
    "categoryName": "HOSPITAL BEDS MOTERISED",
    "image": "/assests/products/hospital-beds-c/hospital-beds-moterised/MOTORIZED-BACKREST-300x300.jpg",
    "shortDesc": "Hospital-grade motorized backrest with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function HospitalBedsMoterisedCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="hospital-beds-moterised"
      categoryTitle="HOSPITAL BEDS MOTERISED"
      products={hospitalBedsMoterisedProductsList}
    />
  );
}
