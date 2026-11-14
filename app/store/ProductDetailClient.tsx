"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ShoppingCart,
  Maximize2,
  X,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import type { ProductDetail } from "@/app/store/productDetailsData";
import "@/app/css/product-detail.css";

interface Props {
  product: ProductDetail;
}

// 19 Product Categories matching live website counts
const SIDEBAR_CATEGORIES = [
  { name: "AIR BED", slug: "air-bed", count: 3 },
  { name: "COMMODE", slug: "commode", count: 6 },
  { name: "ELECTRIC WHEEL CHAIR", slug: "electric-wheel-chair", count: 1 },
  { name: "FALL PREVENTION", slug: "fall-prevention", count: 7 },
  { name: "HOSPITAL BEDS", slug: "hospital-beds", count: 11 },
  { name: "HOSPITAL BEDS MANUAL", slug: "hospital-beds-manual", count: 8 },
  { name: "HOSPITAL BEDS MOTERISED", slug: "hospital-beds-moterised", count: 3 },
  { name: "ICU SET UP", slug: "icu-set-up", count: 7 },
  { name: "OXYGEN THERAPHY & RESPIRATORY", slug: "oxygen-theraphy-respiratory", count: 9 },
  { name: "PHYSIO THERAPHY", slug: "physio-theraphy", count: 1 },
  { name: "RENTALS", slug: "rentals", count: 44 },
  { name: "SALES", slug: "sales", count: 51 },
  { name: "WALKER", slug: "walker", count: 4 },
  { name: "WALKING AIDS", slug: "walking-aids", count: 9 },
  { name: "WALKING STICK", slug: "walking-stick", count: 5 },
  { name: "WHEEL CHAIR WITH COMMODE", slug: "wheel-chair-with-commode", count: 3 },
  { name: "WHEEL CHAIRS", slug: "wheel-chairs", count: 11 },
  { name: "WHEEL CHAIRS MANUAL", slug: "wheel-chairs-manual", count: 4 },
  { name: "WHEEL CHAIRS MOTERISED", slug: "wheel-chairs-moterised", count: 2 },
];

// Featured Products Widget (matching screenshot)
const SIDEBAR_FEATURED_PRODUCTS = [
  {
    name: "ELECTRIC WHEEL CHAIR",
    slug: "electric-wheel-chair",
    image: "/assests/products/rental-roducts/WHEEL-CHAIR-ELECTRIC-HERO-300x300.jpg",
  },
  {
    name: "OVER BED TABLE ADJUSTABLE",
    slug: "over-bed-table-adjustable",
    image: "/assests/products/rental-roducts/OVER-BED-TABLE-ADJUSTABLE.jpg",
  },
  {
    name: "FOOD TABLE-FULL S.S",
    slug: "food-table-full-s-s",
    image: "/assests/products/rental-roducts/FOOD-TABLE-FULL-S.S.jpg",
  },
  {
    name: "DELIVERY COT",
    slug: "delivery-coat",
    image: "/assests/products/rental-roducts/DELIVERY-COAT.jpg",
  },
  {
    name: "HOSPITAL PLAIN BED",
    slug: "hospital-plain-bed",
    image: "/assests/products/rental-roducts/HOSPITAL-PLAIN-BED.jpg",
  },
];

// Product Tags Widget
const SIDEBAR_TAGS = [
  "AIR BEDS",
  "BEDS",
  "COMMODE",
  "ELECTRIC BEDS",
  "FALL PREVENTION",
  "HOSPITAL BEDS",
  "ICU SETUP",
  "OXYGEN",
  "PHYSIO THERAPHY",
  "RENTALS",
  "RESPIRATORY",
  "SALES",
  "STICKS",
  "WALKER",
  "WHEEL CHAIRS",
];

const safeImg = (src: string) => {
  if (!src) return "/assests/products/rental-roducts/AIR-BED-BUBBLE-TYPE-300x300.jpg";
  return encodeURI(src);
};

export default function ProductDetailClient({ product }: Props) {
  const [enquiryList, setEnquiryList] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);

  // Sync Enquiry list with localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("nl_enquiry_list");
      if (saved) {
        setEnquiryList(JSON.parse(saved));
      }
    } catch {
      // LocalStorage not available or parse error
    }
  }, []);

  // Close image zoom on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsZoomOpen(false);
      }
    };
    if (isZoomOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomOpen]);

  const toggleEnquiry = (slug: string, name: string) => {
    const exists = enquiryList.includes(slug);
    const next = exists ? enquiryList.filter((s) => s !== slug) : [...enquiryList, slug];

    setEnquiryList(next);

    try {
      localStorage.setItem("nl_enquiry_list", JSON.stringify(next));
    } catch {
      // LocalStorage fallback
    }

    showToast(exists ? `Removed "${name}" from enquiry` : `Added "${name}" to Enquiry Basket`);

    // Dispatch event asynchronously so it doesn't trigger setState in FloatingEnquiryWidget during render
    setTimeout(() => {
      window.dispatchEvent(new Event("nl_enquiry_updated"));
    }, 0);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const isEnquired = enquiryList.includes(product.slug);

  // Fallback features if empty
  const displayFeatures =
    product.features && product.features.length > 0
      ? product.features
      : [
          "a) High-grade durable build with hospital sanitization.",
          "b) Certified for patient comfort, rehabilitation & safety.",
          "c) Available for immediate purchase or flexible monthly rental across Pune & PCMC.",
        ];

  // Primary category for breadcrumb
  const primaryCategory =
    product.categories && product.categories.length > 0
      ? product.categories[0]
      : "Medical Equipment";

  const primaryCategorySlug = primaryCategory.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="pdetail-page-wrapper">
      {/* ── BREADCRUMB BAR ── */}
      <nav className="pdetail-breadcrumb-bar" aria-label="Breadcrumb">
        <div className="pdetail-breadcrumb-container">
          <ul className="pdetail-breadcrumb-list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li className="pdetail-breadcrumb-sep">›</li>
            <li>
              <Link href="/store/">Store</Link>
            </li>
            <li className="pdetail-breadcrumb-sep">›</li>
            <li>
              <Link href={`/store/${primaryCategorySlug}/`}>
                {primaryCategory}
              </Link>
            </li>
            <li className="pdetail-breadcrumb-sep">›</li>
            <li className="pdetail-breadcrumb-current" aria-current="page">
              {product.title}
            </li>
          </ul>
        </div>
      </nav>

      <div className="pdetail-container">
        <div className="pdetail-layout-grid">
          {/* ══════════════════════════════════════════════════
              LEFT COLUMN: PRODUCT SHOWCASE & RELATED PRODUCTS
              ══════════════════════════════════════════════════ */}
          <main className="pdetail-main-content">
            {/* ── PRODUCT SHOWCASE CARD ── */}
            <div className="pdetail-showcase-card">
              {/* Left Sub-column: Large Image Box with Zoom + Add to Enquiry Button below */}
              <div className="pdetail-left-col">
                <div className="pdetail-gallery-wrap">
                  <Image
                    src={safeImg(product.image)}
                    alt={product.title}
                    width={420}
                    height={420}
                    className="pdetail-main-img"
                    priority
                  />
                  <button
                    type="button"
                    className="pdetail-zoom-btn"
                    onClick={() => setIsZoomOpen(true)}
                    title="Expand image"
                    aria-label="Expand image"
                  >
                    <Maximize2 size={16} />
                  </button>
                </div>

                {/* Big Orange Add to Enquiry Button (Below the Image as requested) */}
                <button
                  type="button"
                  className={`pdetail-btn-enquiry ${isEnquired ? "in-enquiry" : ""}`}
                  onClick={() => toggleEnquiry(product.slug, product.title)}
                >
                  {isEnquired ? (
                    <>
                      <Check size={18} />
                      <span>Added to Enquiry</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} />
                      <span>Add to Enquiry</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Sub-column: Title, Features, Price, Categories */}
              <div className="pdetail-info-wrap">
                <h1 className="pdetail-product-title">{product.title}</h1>

                {/* Features (Directly from live site: a) ..., b) ...) */}
                <div className="pdetail-features-box">
                  {displayFeatures.map((feat, idx) => (
                    <p key={idx} className="pdetail-feature-line">
                      <CheckCircle2 size={15} className="pdetail-feature-icon" />
                      <span>{feat}</span>
                    </p>
                  ))}
                </div>

                {/* Price Display */}
                {product.displayPrice ? (
                  <div className="pdetail-price-box">
                    <p className="pdetail-price-text">
                      {product.displayPrice}
                    </p>
                  </div>
                ) : (
                  <div className="pdetail-price-box">
                    <p className="pdetail-price-text">
                      <strong>Contact for Best Price &amp; Rental Quote</strong>
                    </p>
                  </div>
                )}

                {/* Categories & Tags Metadata */}
                <div className="pdetail-meta-list">
                  {product.categories && product.categories.length > 0 && (
                    <div className="pdetail-meta-row">
                      <span className="pdetail-meta-label">Categories:</span>
                      {product.categories.map((cat, idx) => {
                        const cSlug = cat.toLowerCase().replace(/\s+/g, "-");
                        return (
                          <span key={cat}>
                            <Link
                              href={`/product-category/${cSlug}/`}
                              className="pdetail-meta-link"
                            >
                              {cat}
                            </Link>
                            {idx < product.categories.length - 1 && ", "}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {product.tags && product.tags.length > 0 && (
                    <div className="pdetail-meta-row">
                      <span className="pdetail-meta-label">Tags:</span>
                      {product.tags.map((tag, idx) => (
                        <span key={tag}>
                          <Link
                            href={`/store?tag=${encodeURIComponent(tag)}`}
                            className="pdetail-meta-link"
                          >
                            {tag}
                          </Link>
                          {idx < product.tags.length - 1 && ", "}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── RELATED PRODUCTS SECTION ── */}
            {product.relatedProducts && product.relatedProducts.length > 0 && (
              <section className="pdetail-related-section">
                <h2 className="pdetail-related-heading">Related products</h2>
                <div className="pdetail-related-grid">
                  {product.relatedProducts.slice(0, 4).map((rel) => {
                    const isRelEnquired = enquiryList.includes(rel.slug);

                    return (
                      <div key={rel.slug} className="pdetail-rel-card">
                        <Link
                          href={`/product/${rel.slug}/`}
                          className="pdetail-rel-img-link"
                        >
                          <Image
                            src={safeImg(rel.image)}
                            alt={rel.title}
                            width={220}
                            height={220}
                            className="pdetail-rel-img"
                            loading="lazy"
                          />
                        </Link>

                        <Link
                          href={`/product/${rel.slug}/`}
                          className="pdetail-rel-title"
                          title={rel.title}
                        >
                          {rel.title}
                        </Link>

                        <div className="pdetail-rel-actions">
                          <Link
                            href={`/product/${rel.slug}/`}
                            className="pdetail-rel-btn-readmore"
                          >
                            Read more
                          </Link>
                          <button
                            type="button"
                            className={`pdetail-rel-btn-enquiry ${isRelEnquired ? "in-enquiry" : ""}`}
                            onClick={() => toggleEnquiry(rel.slug, rel.title)}
                          >
                            {isRelEnquired ? (
                              <>
                                <Check size={13} />
                                <span>Added</span>
                              </>
                            ) : (
                              <span>Add to Enquiry</span>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </main>

          {/* ══════════════════════════════════════════════════
              RIGHT COLUMN: SIDEBAR (Matching Reference UI)
              ══════════════════════════════════════════════════ */}
          <aside className="pdetail-sidebar">
            {/* Widget 1: PRODUCT CATEGORIES */}
            <div className="pdetail-widget-card">
              <h3 className="pdetail-widget-title">PRODUCT CATEGORIES</h3>
              <ul className="pdetail-cat-list">
                {SIDEBAR_CATEGORIES.map((cat) => (
                  <li key={cat.slug} className="pdetail-cat-item">
                    <Link
                      href={`/store/${cat.slug}/`}
                      className="pdetail-cat-link"
                    >
                      <span className="pdetail-cat-left">
                        <span className="pdetail-cat-bullet">❖</span>
                        <span>{cat.name}</span>
                      </span>
                      <span className="pdetail-cat-count">({cat.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Widget 2: PRODUCTS (Featured) */}
            <div className="pdetail-widget-card">
              <h3 className="pdetail-widget-title">PRODUCTS</h3>
              <div className="pdetail-featured-list">
                {SIDEBAR_FEATURED_PRODUCTS.map((feat) => (
                  <Link
                    key={feat.slug}
                    href={`/product/${feat.slug}/`}
                    className="pdetail-feat-item"
                  >
                    <div className="pdetail-feat-img-wrap">
                      <Image
                        src={safeImg(feat.image)}
                        alt={feat.name}
                        width={50}
                        height={50}
                        className="pdetail-feat-img"
                      />
                    </div>
                    <span className="pdetail-feat-title">{feat.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Widget 3: PRODUCT TAGS */}
            <div className="pdetail-widget-card">
              <h3 className="pdetail-widget-title">PRODUCT TAGS</h3>
              <div className="pdetail-tags-cloud">
                {SIDEBAR_TAGS.map((tag) => (
                  <Link
                    key={tag}
                    href={`/store?tag=${encodeURIComponent(tag)}`}
                    className="pdetail-tag-pill"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>



      {/* ── TOAST NOTIFICATION ── */}
      {toastMessage && (
        <div className="pdetail-toast" role="status">
          {toastMessage}
        </div>
      )}

      {/* ── IMAGE LIGHTBOX MODAL (Single Cross Icon) ── */}
      {isZoomOpen && (
        <div
          className="pdetail-modal-backdrop"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="pdetail-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={safeImg(product.image)}
              alt={product.title}
              width={700}
              height={700}
              className="pdetail-modal-img"
            />
            {/* Modal Corner Close Button - Only 1 Cross Icon */}
            <button
              type="button"
              className="pdetail-modal-close"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close image preview"
              title="Close (Esc)"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

