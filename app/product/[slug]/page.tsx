import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getAllProductSlugs,
} from "@/app/store/productDetailsData";
import ProductDetailClient from "./ProductDetailClient";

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

  const title = `${product.title} - NL Healthcare Pune`;
  const desc =
    product.features && product.features.length > 0
      ? product.features.join(" ")
      : `Buy or rent ${product.title} in Pune & PCMC. Certified hospital-grade quality with doorstep delivery.`;

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}

