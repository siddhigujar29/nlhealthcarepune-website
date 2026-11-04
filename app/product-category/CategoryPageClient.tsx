"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  PhoneCall,
  SlidersHorizontal,
  Check,
  ShoppingCart,
  MessageCircle,
} from "lucide-react";
import {
  allCategoryDefinitions,
  getCategoryData,
  CategoryProduct,
} from "@/app/store/categoryData";
import { allProducts } from "@/app/store/productsData";
import "@/app/css/category.css";

interface CategoryPageClientProps {
  categorySlug: string;
  categoryTitle?: string;
  categoryDescription?: string;
  products?: CategoryProduct[];
}

export default function CategoryPageClient({
  categorySlug,
  categoryTitle,
  categoryDescription,
  products: passedProducts,
}: CategoryPageClientProps) {
  const { category: defaultCategory, products: defaultProducts } = useMemo(
    () => getCategoryData(categorySlug),
    [categorySlug]
  );

  const initialProducts = useMemo(() => {
    if (passedProducts && passedProducts.length > 0) {
      return passedProducts;
    }
    // Fallback lookup from allProducts by category slug
    const fromCatalog = allProducts
      .filter((p) => p.category === categorySlug)
      .map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        categoryName: p.categoryLabel,
        image: p.image,
        shortDesc: p.shortDesc,
        isRental: p.isRental,
        isSale: p.isSale,
      }));
    if (fromCatalog.length > 0) {
      return fromCatalog;
    }
    return defaultProducts;
  }, [passedProducts, defaultProducts, categorySlug]);

  const [sortBy, setSortBy] = useState<string>("default");
  const [enquiryList, setEnquiryList] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<CategoryProduct | null>(null);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sorting products
  const sortedProducts = useMemo(() => {
    const list = [...initialProducts];
    if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [initialProducts, sortBy]);

  // Lock body scroll when drawer or modal is open
  useEffect(() => {
    if (isMobileDrawerOpen || quickViewProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileDrawerOpen, quickViewProduct]);

  // Enquiry Basket handler
  const toggleEnquiry = (productId: string, productName: string) => {
    setEnquiryList((prev) => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? `Removed "${productName}" from Enquiry` : `Added "${productName}" to Enquiry Basket`);
      return updated;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const categoryName = categoryTitle || defaultCategory?.name || categorySlug.replace(/-/g, " ").toUpperCase();

  return (
    <div className="cat-page-wrapper">
      {/* ── BREADCRUMB BAR ── */}
      <div className="cat-breadcrumb-bar">
        <div className="cat-container">
          <ul className="cat-breadcrumb-list">
            <li className="cat-breadcrumb-item">
              <Link href="/">Home</Link>
            </li>
            <li className="cat-breadcrumb-separator">/</li>
            <li className="cat-breadcrumb-item">
              <Link href="/store/">Store</Link>
            </li>
            <li className="cat-breadcrumb-separator">/</li>
            <li className="cat-breadcrumb-item">
              <Link href="/product-category/air-bed/">Product Categories</Link>
            </li>
            <li className="cat-breadcrumb-separator">/</li>
            <li className="cat-breadcrumb-item active">{categoryName}</li>
          </ul>
        </div>
      </div>

      <div className="cat-container">
        {/* ── TOP TOOLBAR: RESULTS COUNT & SORT ── */}
        <div className="cat-toolbar">
          <div className="cat-toolbar-left">
            <p className="cat-results-count">
              Showing all <strong>{sortedProducts.length}</strong> results
            </p>
          </div>

          <div className="cat-toolbar-right">
            {/* Mobile Category Drawer Trigger */}
            <button
              type="button"
              className="cat-mobile-filter-btn"
              onClick={() => setIsMobileDrawerOpen(true)}
            >
              <SlidersHorizontal size={15} />
              <span>Browse Categories</span>
            </button>

            {/* Sorting Select Dropdown */}
            <div className="cat-sort-wrapper">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cat-sort-select"
                aria-label="Shop order"
              >
                <option value="default">Default sorting</option>
                <option value="popularity">Sort by popularity</option>
                <option value="rating">Sort by average rating</option>
                <option value="latest">Sort by latest</option>
                <option value="name-asc">Sort by name: A to Z</option>
                <option value="name-desc">Sort by name: Z to A</option>
              </select>
            </div>
          </div>
        </div>

        {/* ── MAIN LAYOUT: LEFT PRODUCTS + RIGHT SIDEBAR ── */}
        <div className="cat-main-layout">
          {/* ══════════════════════════════════════════════════
              LEFT: PRODUCTS GRID
              ══════════════════════════════════════════════════ */}
          <main className="cat-products-area">
            {sortedProducts.length === 0 ? (
              <div
                style={{
                  background: "#ffffff",
                  padding: "48px 24px",
                  borderRadius: "14px",
                  textAlign: "center",
                  border: "1px solid #ede9f6",
                }}
              >
                <h3 style={{ color: "#1f0b3e", marginBottom: "8px" }}>No products found in this category</h3>
                <p style={{ color: "#6b7280", fontSize: "14px" }}>
                  Please explore our other categories or visit the Store catalog.
                </p>
                <Link
                  href="/store/"
                  style={{
                    display: "inline-block",
                    marginTop: "16px",
                    background: "#4c218d",
                    color: "#ffffff",
                    padding: "9px 20px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  Back to Store
                </Link>
              </div>
            ) : (
              <div className="cat-products-grid">
                {sortedProducts.map((prod) => {
                  const isInEnquiry = enquiryList.includes(prod.id);
                  return (
                    <article key={prod.id} className="cat-product-card">
                      {/* Product Image */}
                      <div
                        className="cat-card-img-wrap"
                        onClick={() => setQuickViewProduct(prod)}
                        title="Click to view details"
                      >
                        <Image
                          src={prod.image}
                          alt={prod.name}
                          width={260}
                          height={210}
                          className="cat-card-img"
                          priority
                        />
                      </div>

                      {/* Product Title (Uppercase) */}
                      <h2 className="cat-card-title">{prod.name}</h2>

                      {/* Action Buttons (Stacked: Read more on top, Add to Enquiry below) */}
                      <div className="cat-card-actions">
                        <button
                          type="button"
                          className="cat-btn-readmore"
                          onClick={() => setQuickViewProduct(prod)}
                        >
                          Read more
                        </button>
                        <button
                          type="button"
                          className={`cat-btn-enquiry ${isInEnquiry ? "in-enquiry" : ""}`}
                          onClick={() => toggleEnquiry(prod.id, prod.name)}
                        >
                          {isInEnquiry ? (
                            <>
                              <Check size={14} />
                              <span>Added to Enquiry</span>
                            </>
                          ) : (
                            <span>Add to Enquiry</span>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>

          {/* ══════════════════════════════════════════════════
              RIGHT: SIDEBAR (PRODUCT CATEGORIES)
              ══════════════════════════════════════════════════ */}
          <aside className={`cat-sidebar-wrap ${isMobileDrawerOpen ? "mobile-drawer-open" : ""}`}>
            <div className="cat-sidebar-card">
              {/* Mobile Drawer Header */}
              <div className="cat-drawer-mobile-header">
                <div className="cat-drawer-title">
                  <SlidersHorizontal size={18} />
                  <span>Product Categories</span>
                </div>
                <button
                  type="button"
                  className="cat-drawer-close-btn"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  aria-label="Close categories"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Sidebar Heading with dual accent line */}
              <div className="cat-sidebar-header">
                <h3 className="cat-sidebar-title">Product Categories</h3>
                <div className="cat-sidebar-accent-line" />
              </div>

              {/* Category Items List */}
              <ul className="cat-sidebar-list">
                {allCategoryDefinitions.map((item) => {
                  const isActive =
                    item.slug === categorySlug ||
                    item.id === categorySlug ||
                    item.aliases.includes(categorySlug);

                  return (
                    <li key={item.id} className="cat-sidebar-item">
                      <Link
                        href={`/product-category/${item.slug}/`}
                        className={`cat-sidebar-link ${isActive ? "is-active" : ""}`}
                        onClick={() => setIsMobileDrawerOpen(false)}
                      >
                        <span className="cat-sidebar-link-left">
                          <span className="cat-sidebar-diamond">❖</span>
                          <span className="cat-sidebar-name">{item.name}</span>
                        </span>
                        <span className="cat-sidebar-count">({item.count})</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* ── MOBILE BACKDROP ── */}
      {isMobileDrawerOpen && (
        <div
          className="cat-drawer-backdrop"
          onClick={() => setIsMobileDrawerOpen(false)}
        />
      )}

      {/* ── FLOATING ENQUIRY BASKET (Matching Green Cart with count) ── */}
      <button
        type="button"
        className="cat-floating-cart-btn"
        onClick={() => {
          showToast(`You have ${enquiryList.length} items in your enquiry list`);
        }}
        title="View Enquiry Cart"
        aria-label="View Enquiry Cart"
      >
        <ShoppingCart size={22} />
        {enquiryList.length > 0 && (
          <span className="cat-floating-cart-count">{enquiryList.length}</span>
        )}
      </button>

      {/* ── QUICK VIEW MODAL ("Read more" Click) ── */}
      {quickViewProduct && (
        <div
          className="cat-modal-backdrop"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="cat-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cat-modal-close"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="cat-modal-img-wrap">
              <Image
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                width={300}
                height={280}
                style={{ objectFit: "contain", maxHeight: "100%" }}
              />
            </div>

            <div className="cat-modal-details">
              <span className="cat-modal-category">
                NL Healthcare Pune &bull; {quickViewProduct.categoryName}
              </span>
              <h3 className="cat-modal-title">{quickViewProduct.name}</h3>
              <p className="cat-modal-desc">{quickViewProduct.shortDesc}</p>

              <div className="cat-modal-cta-row">
                <button
                  type="button"
                  className={`cat-btn-enquiry ${
                    enquiryList.includes(quickViewProduct.id) ? "in-enquiry" : ""
                  }`}
                  onClick={() => toggleEnquiry(quickViewProduct.id, quickViewProduct.name)}
                >
                  {enquiryList.includes(quickViewProduct.id)
                    ? "✓ Added to Enquiry Basket"
                    : "Add to Enquiry Basket"}
                </button>

                <a
                  href="tel:08380021916"
                  className="cat-modal-call-btn"
                >
                  <PhoneCall size={16} />
                  <span>Call Direct: 8380-021916</span>
                </a>

                <a
                  href={`https://wa.me/918380021916?text=${encodeURIComponent(
                    `Hello NL Healthcare, I am inquiring about: ${quickViewProduct.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cat-modal-wa-btn"
                >
                  <MessageCircle size={16} />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TOAST NOTIFICATION ── */}
      {toastMessage && <div className="cat-toast">{toastMessage}</div>}
    </div>
  );
}

