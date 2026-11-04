import React from "react";
import type { Metadata } from "next";
import {
  getAllCategorySlugs,
  getCategoryData,
} from "@/app/store/categoryData";
import CategoryPageClient from "@/app/product-category/CategoryPageClient";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({
    category: slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const { category } = getCategoryData(slug);

  const title =
    category?.metaTitle ||
    `Product categories: ${slug ? slug.replace(/-/g, " ").toUpperCase() : "PRODUCTS"} - NL Healthcare Pune`;

  return {
    title,
    description: category?.description || `Explore ${slug} products at NL Healthcare Pune.`,
  };
}

export default async function CategoryAliasPage({ params }: PageProps) {
  const { category: slug } = await params;
  return <CategoryPageClient categorySlug={slug} />;
}

