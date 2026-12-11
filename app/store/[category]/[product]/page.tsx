import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  productDetailsMap,
  slugAliases,
} from "@/app/store/productDetailsData";
import { allProducts, getProductSlug } from "@/app/store/productsData";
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

  const addPair = (category: string, product: string) => {
    const key = `${category}/${product}`;
    if (!seen.has(key)) {
      seen.add(key);
      pairs.push({ category, product });
    }
  };

  // Build reverse map from canonical slug -> alias slugs
  const aliasesByTarget = new Map<string, string[]>();
  for (const [alias, target] of Object.entries(slugAliases)) {
    const list = aliasesByTarget.get(target) || [];
    list.push(alias);
    aliasesByTarget.set(target, list);
  }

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

    const aliasSlugs = aliasesByTarget.get(p.slug) || [];
    for (const cat of pCats) {
      addPair(cat, p.slug);
      for (const alias of aliasSlugs) {
        addPair(cat, alias);
      }
    }
  }

  // Ensure every StoreCatalog product link (/store/<cat>/<slug>/) is statically exported
  for (const prod of allProducts) {
    const cat = prod.category && prod.category !== "all" ? prod.category : "sales";
    const prodSlug = getProductSlug(prod);
    if (getProductBySlug(prodSlug)) {
      addPair(cat, prodSlug);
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

