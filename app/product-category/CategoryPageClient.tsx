"use client";

import React, { Suspense } from "react";
import StoreCatalog from "@/app/store/StoreCatalog";
import type { CategoryProduct } from "@/app/store/categoryData";
import "@/app/css/store.css";

interface CategoryPageClientProps {
  categorySlug: string;
  categoryTitle?: string;
  categoryDescription?: string;
  products?: CategoryProduct[];
}

export default function CategoryPageClient({
  categorySlug,
}: CategoryPageClientProps) {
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
        <StoreCatalog initialCategory={categorySlug} />
      </Suspense>
    </div>
  );
}
