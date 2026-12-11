import type { MetadataRoute } from "next";
import { getAllCategorySlugs } from "@/app/store/categoryData";
import { productDetailsMap } from "@/app/store/productDetailsData";

export const dynamic = "force-static";

const BASE_URL = "https://nlhealthcarepune.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/store/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about-us/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact-us/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = getAllCategorySlugs().map(
    (slug) => ({
      url: `${BASE_URL}/store/${slug}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const productRoutes: MetadataRoute.Sitemap = Object.values(
    productDetailsMap
  ).map((product) => ({
    url: `${BASE_URL}/product/${product.slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}



