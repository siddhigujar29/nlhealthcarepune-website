import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: HOSPITAL BEDS MANUAL - NL Healthcare Pune",
  description: "Crank-operated Fowler and Semi-Fowler manual hospital beds with collapsible safety side-rails in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// HOSPITAL BEDS MANUAL PRODUCTS & IMAGES (Folder: public/assests/products/hospital-beds-c/hospital-beds-manual/)
// ══════════════════════════════════════════════════════════════════════════
export const hospitalBedsManualProductsList: CategoryProduct[] = [
  {
    "id": "hospital-beds-manual-1-back-rest-manual-300x300-jpg",
    "name": "BACK REST MANUAL",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/BACK-REST-MANUAL-300x300.jpg",
    "shortDesc": "Hospital-grade back rest manual with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-2-delivery-coat-300x300-jpg",
    "name": "DELIVERY COAT",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/DELIVERY-COAT-300x300.jpg",
    "shortDesc": "Hospital-grade delivery coat with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-3-fowler-bed-300x300-jpg",
    "name": "FOWLER BED",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/FOWLER-BED-300x300.jpg",
    "shortDesc": "Hospital-grade fowler bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-4-fowler-bed-deluxe-300x300-jpg",
    "name": "FOWLER BED DELUXE",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/FOWLER-BED-DELUXE-300x300.jpg",
    "shortDesc": "Hospital-grade fowler bed deluxe with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-5-hospital-plain-bed-300x300-jpg",
    "name": "HOSPITAL PLAIN BED",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/HOSPITAL-PLAIN-BED-300x300.jpg",
    "shortDesc": "Hospital-grade hospital plain bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-6-icu-bed-hight-adjustable-300x300-jpg",
    "name": "ICU BED HIGHT ADJUSTABLE",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/ICU-BED-HIGHT-ADJUSTABLE-300x300.jpg",
    "shortDesc": "Hospital-grade icu bed hight adjustable with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-7-semi-fowler-bed-300x300-jpg",
    "name": "SEMI FOWLER BED",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/SEMI-FOWLER-BED-300x300.jpg",
    "shortDesc": "Hospital-grade semi fowler bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-manual-8-semi-fowler-bed-deluxe-300x300-jpg",
    "name": "SEMI FOWLER BED DELUXE",
    "category": "hospital-beds-manual",
    "categoryName": "HOSPITAL BEDS MANUAL",
    "image": "/assests/products/hospital-beds-c/hospital-beds-manual/SEMI-FOWLER-BED-DELUXE-300x300.jpg",
    "shortDesc": "Hospital-grade semi fowler bed deluxe with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function HospitalBedsManualCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="hospital-beds-manual"
      categoryTitle="HOSPITAL BEDS MANUAL"
      products={hospitalBedsManualProductsList}
    />
  );
}
