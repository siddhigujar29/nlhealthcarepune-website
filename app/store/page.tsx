import React, { Suspense } from "react";
import type { Metadata } from "next";
import StoreCatalog from "./StoreCatalog";
import { getSeoMetadata } from "@/app/seo/seoKeywords";
import "../css/store.css";

export const metadata: Metadata = getSeoMetadata("store");

export default function StorePage() {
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
        <StoreCatalog />
      </Suspense>
    </div>
  );
}

