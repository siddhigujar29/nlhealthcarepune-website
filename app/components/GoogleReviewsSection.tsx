"use client";

import React from "react";
import Script from "next/script";
import "../css/google-reviews.css";

export default function GoogleReviewsSection() {
  return (
    <section
      className="google-reviews-section"
      aria-label="Google Customer Reviews"
    >
      <div className="google-reviews-container">
        {/* Elfsight Google Reviews | Untitled Google Reviews */}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />
        <div
          className="elfsight-app-280bcf8b-d8bd-4f1d-a108-f6121c23c833"
          data-elfsight-app-lazy
        />
      </div>
    </section>
  );
}
