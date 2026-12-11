"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Filter,
  X,
  Check,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  PhoneCall,
  ShoppingBag,
  Eye,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  CalendarClock,
  Layers,
  ArrowRight,
  LayoutGrid,
  Package,
  Tag,
  Tags,
  Bed,
  BedDouble,
  Wind,
  Activity,
  ShieldAlert,
  HeartPulse,
  Footprints,
  Armchair,
  CircleDot,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  allProducts,
  salesProducts,
  rentalsProducts,
  airBedProducts,
  commodeProducts,
  electricWheelChairProducts,
  fallPreventionProducts,
  hospitalBedsProducts,
  hospitalBedsManualProducts,
  hospitalBedsMoterisedProducts,
  icuSetUpProducts,
  oxygenTheraphyRespiratoryProducts,
  physioTheraphyProducts,
  walkerProducts,
  walkingAidsProducts,
  walkingStickProducts,
  wheelChairWithCommodeProducts,
  wheelChairsProducts,
  wheelChairsManualProducts,
  wheelChairsMoterisedProducts,
  productCategories,
  sidebarFeaturedProducts,
  productTags,
  Product,
  getProductSlug,
} from "./productsData";

// Direct mapping of categories to their exact folder products
const categoryProductsMap: Record<string, Product[]> = {
  all: salesProducts,
  sales: salesProducts,
  rentals: rentalsProducts,
  "air-bed": airBedProducts,
  commode: commodeProducts,
  "electric-wheel-chair": electricWheelChairProducts,
  "fall-prevention": fallPreventionProducts,
  "hospital-beds": hospitalBedsProducts,
  "hospital-beds-manual": hospitalBedsManualProducts,
  "hospital-beds-moterised": hospitalBedsMoterisedProducts,
  "icu-set-up": icuSetUpProducts,
  "oxygen-theraphy-respiratory": oxygenTheraphyRespiratoryProducts,
  "physio-theraphy": physioTheraphyProducts,
  walker: walkerProducts,
  "walking-aids": walkingAidsProducts,
  "walking-stick": walkingStickProducts,
  "wheel-chair-with-commode": wheelChairWithCommodeProducts,
  "wheel-chairs": wheelChairsProducts,
  "wheel-chairs-manual": wheelChairsManualProducts,
  "wheel-chairs-moterised": wheelChairsMoterisedProducts,
};

const getProductHref = (prod: Product) => {
  const cat = prod.category && prod.category !== "all" ? prod.category : "sales";
  return `/store/${cat}/${getProductSlug(prod)}/`;
};

// Helper: Icon for each category item
const getCategoryIcon = (id: string) => {
  switch (id) {
    case "all":
      return Layers;
    case "air-bed":
      return BedDouble;
    case "commode":
      return Armchair;
    case "electric-wheel-chair":
      return CircleDot;
    case "fall-prevention":
      return ShieldAlert;
    case "hospital-beds":
    case "hospital-beds-manual":
    case "hospital-beds-moterised":
      return Bed;
    case "icu-setup":
      return HeartPulse;
    case "oxygen-respiratory":
      return Wind;
    case "physio-therapy":
      return Activity;
    case "rentals":
      return CalendarClock;
    case "sales":
      return ShoppingBag;
    case "walker":
    case "walking-aids":
    case "walking-stick":
      return Footprints;
    case "wheel-chair-with-commode":
    case "wheel-chairs":
    case "wheel-chairs-manual":
    case "wheel-chairs-moterised":
      return CircleDot;
    default:
      return Layers;
  }
};

export interface StoreCatalogProps {
  initialCategory?: string;
  initialTag?: string;
}

export default function StoreCatalog({ initialCategory, initialTag }: StoreCatalogProps = {}) {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => searchParams.get("category") || initialCategory || "all"
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(
    () => searchParams.get("tag") || initialTag || null
  );
  const [searchQuery, setSearchQuery] = useState<string>(() => searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState<string>("default");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(20);

  // Sync with URL query parameters or prop changes
  useEffect(() => {
    const cat = searchParams.get("category") || initialCategory;
    const tag = searchParams.get("tag") || initialTag;
    const q = searchParams.get("q");

    if (q) {
      setSearchQuery(q);
      setSelectedCategory("all");
      setSelectedTag(null);
      setCurrentPage(1);
    } else if (cat) {
      setSelectedCategory(cat);
      setSelectedTag(null);
    } else if (tag) {
      setSelectedTag(tag);
      setSelectedCategory("all");
    }
  }, [searchParams, initialCategory, initialTag]);

  // Toggle State for Sidebar Accordions (Categories, Products, Tags)
  const [openSections, setOpenSections] = useState({
    categories: true,
    products: true,
    tags: true,
  });

  const toggleSection = (section: "categories" | "products" | "tags") => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Enquiry Basket (Stores product IDs)
  const [enquiryList, setEnquiryList] = useState<string[]>([]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showEnquiryBar, setShowEnquiryBar] = useState<boolean>(true);
  const enquiryBarTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide floating enquiry bar after 5 seconds on page load/visit or refresh
  useEffect(() => {
    setShowEnquiryBar(true);
    if (enquiryBarTimerRef.current) {
      clearTimeout(enquiryBarTimerRef.current);
    }
    enquiryBarTimerRef.current = setTimeout(() => {
      setShowEnquiryBar(false);
    }, 5000);

    return () => {
      if (enquiryBarTimerRef.current) {
        clearTimeout(enquiryBarTimerRef.current);
      }
    };
  }, []);

  // Sync Enquiry Basket from localStorage
  useEffect(() => {
    const syncEnquiry = () => {
      try {
        const stored = localStorage.getItem("nl_enquiry_list");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setEnquiryList(parsed);
        } else {
          setEnquiryList([]);
        }
      } catch {
        // ignore
      }
    };
    syncEnquiry();
    const handleEnquiryUpdate = () => {
      setTimeout(() => {
        syncEnquiry();
      }, 0);
    };
    window.addEventListener("nl_enquiry_updated", handleEnquiryUpdate);
    window.addEventListener("storage", handleEnquiryUpdate);
    return () => {
      window.removeEventListener("nl_enquiry_updated", handleEnquiryUpdate);
      window.removeEventListener("storage", handleEnquiryUpdate);
    };
  }, []);

  // Handle Enquiry Toggle
  const toggleEnquiry = (productId: string) => {
    const exists = enquiryList.includes(productId);
    const updated = exists
      ? enquiryList.filter((id) => id !== productId)
      : [...enquiryList, productId];

    setEnquiryList(updated);

    try {
      localStorage.setItem("nl_enquiry_list", JSON.stringify(updated));
    } catch {
      // ignore
    }

    const prod = allProducts.find((p) => p.id === productId);
    if (!exists && prod) {
      showToast(`Added "${prod.name}" to Enquiry List`);
      // Show enquiry bar again for 5 seconds when item is added
      setShowEnquiryBar(true);
      if (enquiryBarTimerRef.current) {
        clearTimeout(enquiryBarTimerRef.current);
      }
      enquiryBarTimerRef.current = setTimeout(() => {
        setShowEnquiryBar(false);
      }, 5000);
    } else if (exists && prod) {
      showToast(`Removed "${prod.name}" from Enquiry List`);
    }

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

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result: Product[] = [];

    // Use exact category products map (default "all" -> 51 sale products)
    if (selectedCategory && categoryProductsMap[selectedCategory]) {
      result = [...categoryProductsMap[selectedCategory]];
    } else {
      result = [...salesProducts];
    }

    // Filter by Tag
    if (selectedTag) {
      const tagSource = selectedCategory === "all" ? allProducts : result;
      result = tagSource.filter((p) => p.tags.includes(selectedTag));
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const searchSource = selectedCategory === "all" ? allProducts : result;
      result = searchSource.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "rentals") {
      result.sort((a, b) => (b.isRental ? 1 : 0) - (a.isRental ? 1 : 0));
    } else if (sortBy === "sales") {
      result.sort((a, b) => (b.isSale ? 1 : 0) - (a.isSale ? 1 : 0));
    }

    return result;
  }, [selectedCategory, selectedTag, searchQuery, sortBy]);

  // Pagination Slice
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  // Lock body scroll when mobile drawers or modal are open
  useEffect(() => {
    if (isMobileFilterOpen || quickViewProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileFilterOpen, quickViewProduct]);

  const displayedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 380, behavior: "smooth" });
  };

  const resetAllFilters = () => {
    setSelectedCategory("all");
    setSelectedTag(null);
    setSearchQuery("");
    setSortBy("default");
    setCurrentPage(1);
  };

  // WhatsApp Enquiry Link Generation
  const enquiryProducts = allProducts.filter((p) => enquiryList.includes(p.id));
  const waEnquiryText = useMemo(() => {
    if (enquiryProducts.length === 0) {
      return "Hello NL Healthcare, I am inquiring about medical equipment in Pune.";
    }
    const names = enquiryProducts.map((p, i) => `${i + 1}. ${p.name}`).join("\n");
    return encodeURIComponent(
      `Hello NL Healthcare, I would like to inquire about rental and purchase rates for the following products in Pune:\n\n${names}\n\nPlease share price details and delivery timeframe.`
    );
  }, [enquiryProducts]);

  // ── Dynamic Title & Category UI Determination ──
  const activeCategoryObj = useMemo(() => {
    if (!selectedCategory || selectedCategory === "all") return null;
    return productCategories.find((c) => c.id === selectedCategory) || null;
  }, [selectedCategory]);

  const activeTitle = useMemo(() => {
    if (searchQuery.trim()) {
      return `Search: "${searchQuery.trim()}"`;
    }
    if (selectedTag) {
      return selectedTag;
    }
    if (activeCategoryObj) {
      return activeCategoryObj.name;
    }
    return "Sale Products";
  }, [searchQuery, selectedTag, activeCategoryObj]);

  const activeSubtitle = useMemo(() => {
    if (searchQuery.trim()) {
      return `Showing ${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"} matching your search query across all healthcare departments.`;
    }
    if (selectedTag) {
      return `Showing ${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"} tagged under "${selectedTag}". Available for immediate purchase and flexible rental in Pune & PCMC.`;
    }
    if (activeCategoryObj) {
      return `Explore certified, hospital-grade ${activeCategoryObj.name.toLowerCase()} equipment with sanitized quality, available for purchase and flexible rental across Pune & PCMC.`;
    }
    return "Explore 50+ hospital beds, patient monitors, oxygen devices, and mobility aids available for immediate purchase or flexible monthly rental across Pune & PCMC.";
  }, [searchQuery, selectedTag, activeCategoryObj, filteredProducts.length]);

  const activeBadgeLabel = useMemo(() => {
    if (searchQuery.trim()) return "SEARCH RESULTS";
    if (selectedTag) return `TAG: ${selectedTag}`;
    if (activeCategoryObj) return `CATEGORY: ${activeCategoryObj.name}`;
    return "HEALTHCARE STORE";
  }, [searchQuery, selectedTag, activeCategoryObj]);

  const ActiveIcon = useMemo(() => {
    if (activeCategoryObj) {
      return getCategoryIcon(activeCategoryObj.id);
    }
    if (selectedTag) {
      return Tag;
    }
    if (searchQuery.trim()) {
      return Search;
    }
    return Layers;
  }, [activeCategoryObj, selectedTag, searchQuery]);

  return (
    <div className="store-catalog-root">
      {/* ── TOAST NOTIFICATION ── */}
      {toastMessage && (
        <div className="store-toast-banner">
          <CheckCircle2 size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── DYNAMIC HERO STRIP: DISPLAYS SELECTED TITLE & PROPER UI ── */}
      <section className="store-hero-strip">
        <div className="store-container">
          <div className="store-breadcrumb">
            <Link href="/" className="crumb-link">Home</Link>
            <span className="crumb-sep">›</span>
            {selectedCategory === "rentals" ? (
              <span className="current">Rentals</span>
            ) : activeCategoryObj || selectedTag || searchQuery.trim() ? (
              <>
                <Link href="/store/" className="crumb-btn" title="View Store">
                  Store
                </Link>
                <span className="crumb-sep">›</span>
                <span className="current">{activeTitle}</span>
              </>
            ) : (
              <span className="current">Store</span>
            )}
          </div>

          <div className="store-title-row">
            <div className="store-title-left">
              {/* Category Name Heading with Badges next to it in the same row */}
              <div className="store-heading-group">
                <h1 className="store-page-heading">{activeTitle}</h1>
                <div className="store-title-badge-wrap">
                  <span className="store-title-pill">
                    <ActiveIcon size={13} className="pill-icon" />
                    <span>{activeBadgeLabel}</span>
                  </span>
                  <span className="store-count-pill">
                    {filteredProducts.length} {filteredProducts.length === 1 ? "Item" : "Items"} Available
                  </span>
                </div>
              </div>

              <div className="store-title-bar"></div>
              <p className="store-page-sub">{activeSubtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN STORE LAYOUT (LEFT SIDEBAR + RIGHT PRODUCTS) ── */}
      <div className="store-container">
        <div className="store-main-layout">
          {/* ══════════════════════════════════════════════════
              LEFT SIDEBAR:
              1. PRODUCT CATEGORIES (Accordion Toggle + Icons)
              2. PRODUCTS (Accordion Toggle + Icons)
              3. PRODUCT TAGS (Accordion Toggle + Icons)
              ══════════════════════════════════════════════════ */}
          <aside
            className={`store-left-sidebar ${isMobileFilterOpen ? "mobile-drawer-open" : ""}`}
          >
            <div className="sidebar-mobile-header">
              <div className="mobile-header-title">
                <Filter size={18} />
                <span>Categories &amp; Filters</span>
              </div>
              <button
                type="button"
                className="sidebar-close-btn"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close categories"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* 1. PRODUCT CATEGORIES WIDGET (TOGGLE SHOW / HIDE) */}
            <div className="sidebar-widget widget-categories">
              <button
                type="button"
                onClick={() => toggleSection("categories")}
                className="widget-toggle-header"
                aria-expanded={openSections.categories}
              >
                <div className="widget-header-title-group">
                  <span className="widget-header-icon-wrap icon-purple">
                    <LayoutGrid size={15} />
                  </span>
                  <h3 className="widget-title">PRODUCT CATEGORIES</h3>
                </div>
                <ChevronDown
                  size={16}
                  className={`widget-chevron ${openSections.categories ? "chevron-open" : ""}`}
                />
              </button>

              {openSections.categories && (
                <div className="widget-content-body">
                  <ul className="category-filter-list">
                    {productCategories.map((cat) => {
                      const isActive = selectedCategory === cat.id;
                      const CatIcon = getCategoryIcon(cat.id);

                      return (
                        <li key={cat.id} className="category-filter-item">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCategory(cat.id);
                              setSelectedTag(null);
                              setCurrentPage(1);
                              setIsMobileFilterOpen(false);
                            }}
                            className={`category-filter-btn ${isActive ? "is-active" : ""}`}
                          >
                            <span className="cat-icon-wrap">
                              <CatIcon size={13} className="cat-item-icon" />
                            </span>
                            <span className="cat-name">{cat.name}</span>
                            <span className="cat-count">({cat.count})</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* 2. PRODUCTS WIDGET (TOGGLE SHOW / HIDE) */}
            <div className="sidebar-widget widget-featured-products">
              <button
                type="button"
                onClick={() => toggleSection("products")}
                className="widget-toggle-header"
                aria-expanded={openSections.products}
              >
                <div className="widget-header-title-group">
                  <span className="widget-header-icon-wrap icon-amber">
                    <Package size={15} />
                  </span>
                  <h3 className="widget-title">PRODUCTS</h3>
                </div>
                <ChevronDown
                  size={16}
                  className={`widget-chevron ${openSections.products ? "chevron-open" : ""}`}
                />
              </button>

              {openSections.products && (
                <div className="widget-content-body">
                  <div className="featured-mini-list">
                    {sidebarFeaturedProducts.map((prod) => (
                      <div key={prod.id} className="featured-mini-card">
                        <div className="mini-card-thumb">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            width={54}
                            height={54}
                            className="mini-thumb-img"
                          />
                        </div>
                        <div className="mini-card-info">
                          <span className="mini-category">{prod.category}</span>
                          <h4 className="mini-title">{prod.name}</h4>
                          <div className="mini-actions">
                            <button
                              type="button"
                              onClick={() => {
                                const fullProd = allProducts.find((p) => p.id === prod.id);
                                if (fullProd) setQuickViewProduct(fullProd);
                              }}
                              className="mini-quick-view-btn"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. PRODUCT TAGS WIDGET (TOGGLE SHOW / HIDE) */}
            <div className="sidebar-widget widget-tags">
              <button
                type="button"
                onClick={() => toggleSection("tags")}
                className="widget-toggle-header"
                aria-expanded={openSections.tags}
              >
                <div className="widget-header-title-group">
                  <span className="widget-header-icon-wrap icon-purple">
                    <Tags size={15} />
                  </span>
                  <h3 className="widget-title">PRODUCT TAGS</h3>
                </div>
                <ChevronDown
                  size={16}
                  className={`widget-chevron ${openSections.tags ? "chevron-open" : ""}`}
                />
              </button>

              {openSections.tags && (
                <div className="widget-content-body">
                  <div className="product-tags-cloud">
                    {productTags.map((tag) => {
                      const isSelected = selectedTag === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            setSelectedTag(isSelected ? null : tag);
                            setCurrentPage(1);
                            setIsMobileFilterOpen(false);
                          }}
                          className={`tag-cloud-pill ${isSelected ? "tag-active" : ""}`}
                        >
                          <Tag size={10} className="tag-inner-icon" />
                          <span>{tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 4. SIDEBAR CLINICAL ASSISTANCE CARD */}
            <div className="sidebar-consult-card">
              <div className="consult-icon-box">
                <PhoneCall size={20} />
              </div>
              <h4 className="consult-title">Need Equipment Advice?</h4>
              <p className="consult-desc">
                Speak directly with our clinical equipment specialist to choose the right bed, oxygen flow, or wheelchair.
              </p>
              <a href="tel:8380021916" className="consult-phone-link">
                Call: 8380-021916
              </a>
              <a
                href="https://wa.me/918380021916?text=Hello%20NL%20Healthcare%2C%20I%20need%20assistance%20choosing%20medical%20equipment."
                target="_blank"
                rel="noopener noreferrer"
                className="consult-wa-btn"
              >
                <FaWhatsapp size={14} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </aside>

          {/* Backdrop for mobile drawer */}
          {isMobileFilterOpen && (
            <div
              className="sidebar-backdrop"
              onClick={() => setIsMobileFilterOpen(false)}
            />
          )}

          {/* ══════════════════════════════════════════════════
              RIGHT COLUMN: PRODUCTS CATALOG & TOOLBAR
              ══════════════════════════════════════════════════ */}
          <main className="store-right-catalog">
            {/* Catalog Top Toolbar */}
            <div className="catalog-toolbar">
              <div className="toolbar-left">
                <span className="results-count-text">
                  Showing{" "}
                  <strong>
                    {filteredProducts.length === 0
                      ? 0
                      : (currentPage - 1) * itemsPerPage + 1}
                    –
                    {Math.min(currentPage * itemsPerPage, filteredProducts.length)}
                  </strong>{" "}
                  of <strong>{filteredProducts.length}</strong> results
                </span>

                {/* Mobile Filter Toggle Button */}
                <button
                  type="button"
                  className="mobile-filter-trigger-btn"
                  onClick={() => setIsMobileFilterOpen(true)}
                >
                  <SlidersHorizontal size={15} />
                  <span>Filters &amp; Categories</span>
                  {(selectedCategory !== "all" || selectedTag || searchQuery) && (
                    <span className="filter-active-dot" />
                  )}
                </button>
              </div>

              <div className="toolbar-right">
                {/* Search in products */}
                <div className="toolbar-search-box">
                  <Search size={15} className="toolbar-search-icon" />
                  <input
                    type="text"
                    placeholder="Search in products..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="toolbar-search-input"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="search-clear-btn"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                {/* Sort Dropdown */}
                <div className="toolbar-sort-box">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="toolbar-sort-select"
                    aria-label="Sort products"
                  >
                    <option value="default">Default sorting</option>
                    <option value="name-asc">Sort by name: A to Z</option>
                    <option value="name-desc">Sort by name: Z to A</option>
                    <option value="rentals">Rentals first</option>
                    <option value="sales">Sales first</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filters Bar */}
            {(selectedCategory !== "all" || selectedTag || searchQuery) && (
              <div className="active-filters-strip">
                <span className="active-filters-label">Active Filters:</span>
                {selectedCategory !== "all" && (
                  <span className="filter-badge">
                    Category: {productCategories.find((c) => c.id === selectedCategory)?.name || selectedCategory}
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className="filter-badge-remove"
                    >
                      ×
                    </button>
                  </span>
                )}

                {selectedTag && (
                  <span className="filter-badge">
                    Tag: {selectedTag}
                    <button
                      type="button"
                      onClick={() => setSelectedTag(null)}
                      className="filter-badge-remove"
                    >
                      ×
                    </button>
                  </span>
                )}

                {searchQuery && (
                  <span className="filter-badge">
                    &quot;{searchQuery}&quot;
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="filter-badge-remove"
                    >
                      ×
                    </button>
                  </span>
                )}

                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="reset-all-filters-btn"
                >
                  <RotateCcw size={12} />
                  <span>Reset All</span>
                </button>
              </div>
            )}

            {/* Products Grid (4-Column Layout as in Screenshot) */}
            {displayedProducts.length === 0 ? (
              <div className="no-products-state">
                <div className="no-products-icon">
                  <ShoppingBag size={42} />
                </div>
                <h3>No medical products found</h3>
                <p>
                  No products match your current filter selections. Try clearing your search or switching categories.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="no-products-reset-btn"
                >
                  Show All 36 Products
                </button>
              </div>
            ) : (
              <div className="store-products-grid">
                {displayedProducts.map((product) => {
                  const isEnquired = enquiryList.includes(product.id);

                  return (
                    <div key={product.id} className="store-product-card">
                      {/* Card Top Image Wrap */}
                      <div className="product-image-wrap">
                        <Link href={getProductHref(product)} prefetch={false} className="image-inner">
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={280}
                            height={280}
                            className="product-img"
                            loading="lazy"
                          />
                        </Link>

                        {/* Quick View Floating Action */}
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="product-hover-view-btn"
                          title="Quick View"
                        >
                          <Eye size={15} />
                          <span>Quick View</span>
                        </button>
                      </div>

                      {/* Card Body */}
                      <div className="product-card-body">
                        <span className="product-kicker">
                          {product.categoryLabel}
                        </span>

                        <h3 className="product-title" title={product.name}>
                          <Link href={getProductHref(product)} prefetch={false}>
                            {product.name}
                          </Link>
                        </h3>


                        {/* Dual Action Buttons (Side by Side in ONE ROW - Requested by User) */}
                        <div className="product-card-actions">
                          <Link
                            href={getProductHref(product)}
                            prefetch={false}
                            className="btn-read-more"
                          >
                            Read more
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleEnquiry(product.id)}
                            className={`btn-add-enquiry ${isEnquired ? "btn-enquired-active" : ""}`}
                          >
                            {isEnquired ? (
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
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="store-pagination-wrapper">
                <nav className="pagination-nav" aria-label="Catalog pages">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="pagination-btn pagination-arrow"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    const isCurrent = page === currentPage;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        className={`pagination-btn ${isCurrent ? "pagination-current" : ""}`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="pagination-btn pagination-arrow"
                    aria-label="Next Page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </nav>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ── FLOATING ENQUIRY BAR (When 1+ items added) ── */}
      {enquiryList.length > 0 && showEnquiryBar && (
        <aside className="floating-enquiry-bar" aria-label="Enquiry summary bar">
          <div className="enquiry-bar-container">
            <div className="enquiry-bar-left">
              <div className="enquiry-count-badge">{enquiryList.length}</div>
              <div>
                <strong>{enquiryList.length} {enquiryList.length === 1 ? "Item" : "Items"} in Enquiry List</strong>
                <p className="enquiry-bar-sub">Ready to receive instant rental &amp; purchase pricing in Pune.</p>
              </div>
            </div>

            <div className="enquiry-bar-actions">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open_enquiry_drawer"))}
                className="btn-view-enquiry"
              >
                <span>Review Items</span>
              </button>

              <a
                href={`https://wa.me/918380021916?text=${waEnquiryText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-submit-enquiry"
              >
                <FaWhatsapp size={16} />
                <span>Instant WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </aside>
      )}

      {/* ── QUICK VIEW PRODUCT MODAL ── */}
      {quickViewProduct && (
        <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
          <div
            className="quick-view-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              className="quick-view-close"
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <div className="quick-view-grid">
              <div className="quick-view-img-col">
                <Image
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  width={340}
                  height={340}
                  className="quick-modal-img"
                />
              </div>

              <div className="quick-view-info-col">
                <span className="quick-modal-cat">{quickViewProduct.categoryLabel}</span>
                <h3 className="quick-modal-title">{quickViewProduct.name}</h3>

                <div className="quick-modal-badges">
                  {quickViewProduct.isRental && (
                    <span className="quick-badge badge-rent">Rental Available</span>
                  )}
                  {quickViewProduct.isSale && (
                    <span className="quick-badge badge-sale">Outright Purchase</span>
                  )}
                  <span className="quick-badge badge-pune">Fast Pune Dispatch</span>
                </div>

                <p className="quick-modal-desc">{quickViewProduct.shortDesc}</p>

                {quickViewProduct.spec && (
                  <div className="quick-modal-specs">
                    <strong>Technical Specification:</strong>
                    <p>{quickViewProduct.spec}</p>
                  </div>
                )}

                <div className="quick-modal-features">
                  <div className="feature-line">
                    <ShieldCheck size={16} className="text-purple" />
                    <span>100% Hospital-grade sterilized and calibrated before delivery</span>
                  </div>
                  <div className="feature-line">
                    <Truck size={16} className="text-amber" />
                    <span>Free doorstep demonstration &amp; installation by qualified technician</span>
                  </div>
                </div>

                <div className="quick-modal-actions">
                  <button
                    type="button"
                    onClick={() => {
                      toggleEnquiry(quickViewProduct.id);
                      setQuickViewProduct(null);
                    }}
                    className="modal-enquiry-btn"
                  >
                    {enquiryList.includes(quickViewProduct.id)
                      ? "✓ Added to Enquiry"
                      : "Add to Enquiry List"}
                  </button>

                  <a
                    href={`https://wa.me/918380021916?text=${encodeURIComponent(
                      `Hello NL Healthcare, I want to inquire about availability and pricing for: ${quickViewProduct.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-wa-btn"
                  >
                    <FaWhatsapp size={16} />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
