import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";
import type { CategoryProduct } from "@/app/store/categoryData";

export const metadata: Metadata = {
  title: "Product categories: AIR BED - NL Healthcare Pune",
  description:
    "Explore high-quality medical air mattresses and alternating pressure ripple beds designed for bedsore prevention and patient comfort in Pune.",
};

// ══════════════════════════════════════════════════════════════════════════
// AIR BED PRODUCTS & IMAGES (Folder: public/assests/products/air-bed/)
// ══════════════════════════════════════════════════════════════════════════
export const airBedProductsList: CategoryProduct[] = [
  {
    id: "air-bed-bubble-type",
    name: "AIR BED BUBBLE TYPE",
    category: "air-bed",
    categoryName: "AIR BED",
    image: "/assests/products/air-bed/AIR-BED-BUBBLE-TYPE-300x300.jpg",
    shortDesc:
      "Hospital-grade alternating bubble pressure mattress with quiet electric pump. Designed for bedsore prevention and long-duration patient comfort.",
    isRental: true,
    isSale: true,
  },
  {
    id: "air-bed-nimbus-type",
    name: "AIR BED NIMBUS TYPE",
    category: "air-bed",
    categoryName: "AIR BED",
    image: "/assests/products/air-bed/AIR-BED-NIMBUS-TYPE.png",
    shortDesc:
      "Advanced dynamic pressure redistribution air mattress for high-dependency ICU patients. Multi-zone auto adjustment for active pressure relief.",
    isRental: true,
    isSale: true,
  },
  {
    id: "air-bed-strips-type",
    name: "AIR BED STRIPS TYPE",
    category: "air-bed",
    categoryName: "AIR BED",
    image: "/assests/products/air-bed/AIR-BED-STRIPS-TYPE-300x300.jpg",
    shortDesc:
      "Heavy-duty tubular alternating strip air mattress with individual replaceable strip cells for hospital wards and home patient recovery.",
    isRental: true,
    isSale: true,
  },
];

export default function AirBedCategoryPage() {
  return (
    <CategoryPageClient
      categorySlug="air-bed"
      categoryTitle="AIR BED"
      products={airBedProductsList}
    />
  );
}
