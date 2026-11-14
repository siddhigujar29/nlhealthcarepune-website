import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  getAllCategorySlugs,
  getCategoryData,
} from "@/app/store/categoryData";
import StoreCatalog from "@/app/store/StoreCatalog";
import "@/app/css/store.css";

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
    `Explore hospital-grade ${slug} equipment, hospital beds, and patient recovery supplies in Pune & PCMC. Certified medical equipment on rent and sale.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://nlhealthcarepune.com/store/${slug}/`,
    },
  };
}

export default async function StoreCategoryPage({ params }: PageProps) {
  const { category: slug } = await params;

  return (
    <div className="store-page-wrapper">
      <Suspense
        fallback={
          <div
            style={{
              minHeight: "60vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#4c218d",
              fontWeight: 600,
            }}
          >
            Loading Healthcare Catalog...
          </div>
        }
      >
        <StoreCatalog initialCategory={slug} />
      </Suspense>
    </div>
  );
}

