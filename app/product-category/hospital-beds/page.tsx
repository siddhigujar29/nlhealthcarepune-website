import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: HOSPITAL BEDS - NL Healthcare Pune",
  description: "Complete range of manual and motorized ICU hospital beds, fowler beds, and plain patient beds in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// HOSPITAL BEDS PRODUCTS & IMAGES (Folder: public/assests/products/hospital-beds-c/hospital-beds/)
// ══════════════════════════════════════════════════════════════════════════
export const hospitalBedsProductsList: CategoryProduct[] = [
  {
    "id": "hospital-beds-1-back-rest-manual-300x300-jpg",
    "name": "BACK REST MANUAL",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/BACK-REST-MANUAL-300x300.jpg",
    "shortDesc": "Hospital-grade back rest manual with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-2-delivery-coat-300x300-jpg",
    "name": "DELIVERY COAT",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/DELIVERY-COAT-300x300.jpg",
    "shortDesc": "Hospital-grade delivery coat with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-3-electric-bed-3-function-s-300x300-jpg",
    "name": "ELECTRIC BED 3 FUNCTION ",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/ELECTRIC-BED-3-FUNCTION-s-300x300.jpg",
    "shortDesc": "Hospital-grade electric bed 3 function  with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-4-electric-bed-5-function-300x300-jpg",
    "name": "ELECTRIC BED 5 FUNCTION",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/ELECTRIC-BED-5-FUNCTION--300x300.jpg",
    "shortDesc": "Hospital-grade electric bed 5 function with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-5-fowler-bed-300x300-jpg",
    "name": "FOWLER BED",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/FOWLER-BED-300x300.jpg",
    "shortDesc": "Hospital-grade fowler bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-6-fowler-bed-deluxe-300x300-jpg",
    "name": "FOWLER BED DELUXE",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/FOWLER-BED-DELUXE-300x300.jpg",
    "shortDesc": "Hospital-grade fowler bed deluxe with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-7-hospital-plain-bed-300x300-jpg",
    "name": "HOSPITAL PLAIN BED",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/HOSPITAL-PLAIN-BED-300x300.jpg",
    "shortDesc": "Hospital-grade hospital plain bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-8-icu-bed-hight-adjustable-300x300-jpg",
    "name": "ICU BED HIGHT ADJUSTABLE",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/ICU-BED-HIGHT-ADJUSTABLE-300x300.jpg",
    "shortDesc": "Hospital-grade icu bed hight adjustable with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-9-motorized-backrest-300x300-jpg",
    "name": "MOTORIZED BACKREST",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/MOTORIZED-BACKREST-300x300.jpg",
    "shortDesc": "Hospital-grade motorized backrest with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-10-semi-fowler-bed-300x300-jpg",
    "name": "SEMI FOWLER BED",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/SEMI-FOWLER-BED-300x300.jpg",
    "shortDesc": "Hospital-grade semi fowler bed with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  },
  {
    "id": "hospital-beds-11-semi-fowler-bed-deluxe-300x300-jpg",
    "name": "SEMI FOWLER BED DELUXE",
    "category": "hospital-beds",
    "categoryName": "HOSPITAL BEDS",
    "image": "/assests/products/hospital-beds-c/hospital-beds/SEMI-FOWLER-BED-DELUXE-300x300.jpg",
    "shortDesc": "Hospital-grade semi fowler bed deluxe with high durability and safety certification. Available for Pune & PCMC delivery.",
    "isRental": true,
    "isSale": true
  }
];

export default function HospitalBedsCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="hospital-beds"
      categoryTitle="HOSPITAL BEDS"
      products={hospitalBedsProductsList}
    />
  );
}
