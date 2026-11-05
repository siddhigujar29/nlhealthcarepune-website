import React, { Suspense } from "react";
import type { Metadata } from "next";
import StoreCatalog from "./StoreCatalog";
import "../css/store.css";

export const metadata: Metadata = {
  title: "Sale Products | NL Healthcare Pune - Medical Equipment Catalog",
  description:
    "Browse NL Healthcare's sale products and equipment catalog in Pune. Hospital beds (manual & motorized), air beds, wheelchairs, oxygen concentrators, and patient home care accessories on purchase and flexible rental.",
  keywords: [
    "hospital bed rental pune",
    "oxygen concentrator rent pune",
    "wheelchair purchase pune",
    "air bed nimbus pune",
    "medical equipment store pune",
    "commode chair pune",
    "ICU setup equipment",
  ],
};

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

