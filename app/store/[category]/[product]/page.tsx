import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  productDetailsMap,
} from "@/app/store/productDetailsData";
import { allCategoryDefinitions } from "@/app/store/categoryData";
import { getProductSeoMetadata } from "@/app/seo/seoKeywords";
import ProductDetailClient from "@/app/store/ProductDetailClient";

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  const catSlugs = new Set(allCategoryDefinitions.map((c) => c.slug));
  const pairs: { category: string; product: string }[] = [];
  const seen = new Set<string>();

  for (const p of Object.values(productDetailsMap)) {
    const pCats = (p.categories || [])
      .map((c) =>
        c
          .toLowerCase()
          .replace(/[–—]/g, "-")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
      )
      .filter((c) => catSlugs.has(c));

    // Fallback if none matched
    if (pCats.length === 0) {
      pCats.push("sales");
    }

    for (const cat of pCats) {
      const key = `${cat}/${p.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        pairs.push({
          category: cat,
          product: p.slug,
        });
      }
    }
  }

  return pairs;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, product: productSlug } = await params;
  const product = getProductBySlug(productSlug);

  if (!product) {
    return {
      title: "Product Not Found | NL Healthcare Pune",
    };
  }

  const baseMetadata = getProductSeoMetadata(product);
  return {
    ...baseMetadata,
    alternates: {
      canonical: `https://nlhealthcarepune.com/store/${category}/${product.slug}/`,
    },
  };
}

export default async function StoreProductPage({ params }: PageProps) {
  const { product: productSlug } = await params;
  const product = getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
    "image": product.image.startsWith("http")
      ? product.image
      : `https://nlhealthcarepune.com${product.image.startsWith("/") ? "" : "/"}${product.image}`,
    "description":
      product.features && product.features.length > 0
        ? product.features.join(". ")
        : `Buy or rent ${product.title} in Pune & PCMC. Certified hospital-grade quality with same-day doorstep delivery by NL Healthcare Pune.`,
    "brand": {
      "@type": "Brand",
      "name": "NL Healthcare Pune",
    },
    "offers": {
      "@type": "Offer",
      "url": `https://nlhealthcarepune.com/product/${product.slug}/`,
      "priceCurrency": "INR",
      "price": product.displayPrice
        ? product.displayPrice.replace(/[^0-9]/g, "") || "999"
        : "999",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "NL Healthcare Pune",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <main className="product-page-main">
        <ProductDetailClient product={product} />
      </main>
    </>
  );
}

