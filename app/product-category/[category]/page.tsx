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

  const description =
    category?.description ||
    `Explore hospital-grade ${slug} equipment, hospital beds, and patient recovery supplies in Pune & PCMC.`;

  return {
    title,
    description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  return <CategoryPageClient categorySlug={slug} />;
}

