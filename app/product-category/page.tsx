import React from "react";
import type { Metadata } from "next";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";

export const metadata: Metadata = {
  title: "Product Categories - NL Healthcare Pune",
  description:
    "Explore all product categories: hospital beds, wheelchairs, air beds, oxygen equipment, and mobility aids in Pune & PCMC.",
};

export default function ProductCategoryIndexPage() {
  return <CategoryPageClient categorySlug="air-bed" />;
}

