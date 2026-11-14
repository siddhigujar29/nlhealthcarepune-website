import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getAllProductSlugs,
} from "@/app/store/productDetailsData";
import { getProductSeoMetadata } from "@/app/seo/seoKeywords";
import ProductDetailClient from "@/app/store/ProductDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProductSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | NL Healthcare Pune",
    };
  }

  return getProductSeoMetadata(product);
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <main className="product-page-main">
        <ProductDetailClient product={product} />
      </main>
    </>
  );
}
