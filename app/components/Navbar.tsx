"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { allProducts } from "@/app/store/productsData";
import {
  MapPin,
  PhoneCall,
  Mail,
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  Home,
  ShoppingBag,
  CalendarClock,
  LayoutGrid,
  Info,
  Headphones,
  Bed,
  Activity,
  ShieldCheck,
  Stethoscope,
  Wind,
  Sparkles,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import "../css/navbar.css";

interface DropdownItem {
  name: string;
  desc?: string;
  href: string;
  icon: typeof Bed;
  badge?: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: typeof Home;
  active?: boolean;
  badge?: string;
  dropdown?: DropdownItem[];
}

const navLinks: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "About Us",
    href: "/about-us/",
    icon: Info,
  },
  {
    label: "Store",
    href: "/store/",
    icon: ShoppingBag,
  },
  {
    label: "Rentals",
    href: "/store/rentals/",
    icon: CalendarClock,
  },
  {
    label: "Product Category",
    href: "/store/air-bed/",
    icon: LayoutGrid,
    dropdown: [
      {
        name: "Air Beds",
        desc: "Bubble, Strips & Nimbus Mattresses",
        href: "/store/air-bed/",
        icon: Bed,
        badge: "Popular",
      },
      {
        name: "Hospital Beds",
        desc: "Manual & Motorized ICU Beds",
        href: "/store/hospital-beds/",
        icon: Bed,
        badge: "Rent / Buy",
      },
      {
        name: "Wheelchairs",
        desc: "Folding, Commode & Electric",
        href: "/store/wheel-chairs/",
        icon: Activity,
      },
      {
        name: "Commode Chairs",
        desc: "Commode Chairs & Toilet Raisers",
        href: "/store/commode/",
        icon: ShieldCheck,
      },
      {
        name: "Fall Prevention",
        desc: "Grab Bars, Mats & Shower Chairs",
        href: "/store/fall-prevention/",
        icon: ShieldCheck,
      },
      {
        name: "Oxygen & Respiratory",
        desc: "BiPAP, CPAP & Concentrators",
        href: "/store/oxygen-theraphy-respiratory/",
        icon: Wind,
      },
      {
        name: "ICU Setup",
        desc: "DVT Pumps, Suction & Tables",
        href: "/store/icu-set-up/",
        icon: Activity,
      },
      {
        name: "Walkers & Walking Sticks",
        desc: "Adult Walkers, Rollators & Sticks",
        href: "/store/walking-aids/",
        icon: ShieldCheck,
      },
    ],
  },

  {
    label: "Contact Us",
    href: "/contact-us/",
    icon: Headphones,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchBoxRef = useRef<HTMLFormElement>(null);

  // Live matching products for autocomplete search dropdown
  const matchingProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q || q.length < 2) return [];
    return allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          (p.shortDesc && p.shortDesc.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [searchQuery]);

  // Handle Search Submission (Navigates to /store/?q=...)
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    setIsSearchFocused(false);
    setMobileMenuOpen(false);
    router.push(`/store/?q=${encodeURIComponent(query)}`);
  };

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isLinkActive = (href: string, label?: string) => {
    if (!pathname || href === "#") return false;

    // Normalize paths by removing trailing slashes and lowercase
    const normPath = (pathname.replace(/\/$/, "") || "/").toLowerCase();
    const normHref = (href.replace(/\/$/, "") || "/").toLowerCase();

    // 1. Home link check
    if (normHref === "/" || normHref === "/nlhealthcarepune") {
      return normPath === "/" || normPath === "/nlhealthcarepune";
    }

    // 2. Rentals tab check: ONLY active if pathname specifically has "rentals"
    if (label === "Rentals" || normHref.includes("rentals")) {
      return normPath.includes("rentals");
    }

    // 3. If currently on Rentals page, "Product Category" or other tabs MUST NOT be active
    if (normPath.includes("rentals")) {
      return false;
    }

    // 4. Product Category link check: active on category pages (e.g. /store/hospital-beds)
    if (label === "Product Category" || normHref.includes("categories")) {
      return normPath.startsWith("/store/") && normPath !== "/store" && !normPath.includes("rentals");
    }

    // 5. Store link check: active on root /store
    if (label === "Store" || normHref === "/store" || normHref === "/store/") {
      return normPath === "/store";
    }

    return (
      normPath === normHref ||
      normPath === `/nlhealthcarepune${normHref}` ||
      normPath.startsWith(`${normHref}/`) ||
      normPath.endsWith(normHref)
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 35);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileDropdown = (label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* ── TOPBAR (Static at top, scrolls away smoothly without header jumping) ── */}
      <div className="topbar">
        <div className="container topbar-container">
          <div className="topbar-left">
            <span
              className="topbar-info-item"
              title="Survey No. 30, Laxmi Narayan Apartment, Velenkar Colony, Behind Laxmi Narayan Theatre, Swargate, Pune"
            >
              <MapPin size={13} className="topbar-info-icon" />
              <span>Survey No. 30, Laxmi Narayan Apartment, Velenkar Colony, Behind Laxmi Narayan Theatre, Swargate</span>
            </span>
          </div>

          <div className="topbar-right">
            <a href="tel:9422324446" className="topbar-info-item topbar-phone-link">
              <PhoneCall size={13} className="topbar-info-icon" />
              <span>
                <strong>9422324446</strong>
              </span>
            </a>

            <span className="topbar-divider" />

            <a href="mailto:tusharlahoti.nl@gmail.com" className="topbar-info-item">
              <Mail size={13} className="topbar-info-icon" />
              <span>tusharlahoti.nl@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── STICKY MAIN NAVBAR (Solidly fixed at top: 0 with zero jitter) ── */}
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        {/* ── MAIN NAVBAR ── */}
        <nav className="main-navbar">
          <div className="container navbar-container">
            {/* Brand Logo */}
            <Link href="/" className="navbar-brand" title="NL Healthcare Pune">
              <Image
                src="/assests/logo.png"
                alt="NL Healthcare Logo"
                width={75}
                height={70}
                className="navbar-brand-img"
                priority
              />

            </Link>

            {/* Desktop Nav Links */}
            <div className="navbar-nav-wrapper">
              <ul className="navbar-nav-list">
                {navLinks.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = isLinkActive(item.href, item.label);
                  return (
                    <li key={item.label} className="navbar-nav-item">
                      <Link
                        href={item.href}
                        className={`navbar-nav-link ${isActive ? "is-active" : ""}`}
                      >
                        <IconComponent size={16} className="nav-item-icon" />
                        <span className="nav-item-text">{item.label}</span>

                        {item.badge && (
                          <span className="nav-badge-pill">{item.badge}</span>
                        )}

                        {item.dropdown && (
                          <ChevronDown size={13} className="nav-dropdown-chevron" />
                        )}
                      </Link>

                      {item.dropdown && (
                        <div className="nav-mega-dropdown">
                          <div className="mega-dropdown-header">
                            <span className="mega-dropdown-title">
                              Browse {item.label}
                            </span>
                            <span className="mega-dropdown-sub">
                              Hospital-Grade &amp; Certified
                            </span>
                          </div>
                          <div className="mega-dropdown-grid">
                            {item.dropdown.map((subItem) => {
                              const SubIcon = subItem.icon;
                              return (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className="mega-dropdown-card"
                                >
                                  <div className="mega-card-icon-wrap">
                                    <SubIcon size={18} />
                                  </div>
                                  <div className="mega-card-content">
                                    <div className="mega-card-top">
                                      <span className="mega-card-name">
                                        {subItem.name}
                                      </span>
                                      {subItem.badge && (
                                        <span className="mega-card-badge">
                                          {subItem.badge}
                                        </span>
                                      )}
                                    </div>
                                    {subItem.desc && (
                                      <span className="mega-card-desc">
                                        {subItem.desc}
                                      </span>
                                    )}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mega-dropdown-footer">
                            <Link href="#" className="mega-dropdown-footer-link">
                              <Sparkles size={14} />
                              <span>Need assistance choosing equipment? Call our healthcare specialists</span>
                              <ArrowRight size={13} />
                            </Link>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Action Area: Search + Wishlist + Cart + Enquiry CTA */}
            <div className="navbar-actions-group">
              {/* Search Input with Live Autocomplete & Submit Handler */}
              <form
                ref={searchBoxRef}
                className="navbar-search-box"
                onSubmit={handleSearchSubmit}
              >
                <Search size={16} className="search-inline-icon" />
                <input
                  type="text"
                  placeholder="Search equipment, beds, monitors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="search-inline-input"
                  aria-label="Search medical products"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="search-clear-inline-btn"
                    title="Clear search"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
                <button
                  type="submit"
                  className="search-inline-btn"
                  title="Search"
                  aria-label="Submit search"
                >
                  <Search size={15} />
                </button>

                {/* Live Search Autocomplete Dropdown */}
                {isSearchFocused && searchQuery.trim().length >= 2 && (
                  <div className="navbar-search-dropdown">
                    {matchingProducts.length > 0 ? (
                      <>
                        <div className="navbar-search-dropdown-header">
                          <span>Matching Products ({matchingProducts.length})</span>
                        </div>
                        {matchingProducts.map((p) => (
                          <Link
                            key={p.id}
                            href={`/store/${p.category && p.category !== "all" ? p.category : "sales"}/${p.slug || p.id}/`}
                            onClick={() => {
                              setIsSearchFocused(false);
                              setSearchQuery("");
                            }}
                            className="navbar-search-dropdown-item"
                          >
                            <Image
                              src={p.image.startsWith("http") ? p.image : encodeURI(p.image)}
                              alt={p.name}
                              width={36}
                              height={36}
                              className="navbar-search-item-thumb"
                            />
                            <div className="navbar-search-item-info">
                              <span className="navbar-search-item-title">
                                {p.name}
                              </span>
                              <span className="navbar-search-item-cat">
                                {p.categoryLabel}
                              </span>
                            </div>
                            <ArrowRight size={13} className="navbar-search-item-arrow" />
                          </Link>
                        ))}

                        <button
                          type="button"
                          onClick={handleSearchSubmit}
                          className="navbar-search-all-btn"
                        >
                          <span>View all results for &ldquo;{searchQuery}&rdquo; in Store</span>
                          <ArrowRight size={13} />
                        </button>
                      </>
                    ) : (
                      <div className="navbar-search-no-results">
                        <p>No products matching &ldquo;{searchQuery}&rdquo;</p>
                        <button
                          type="button"
                          onClick={handleSearchSubmit}
                          className="navbar-search-all-btn"
                        >
                          Search across all catalog
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </form>



              {/* Hamburger Button for Mobile */}
              <button
                className={`navbar-hamburger-btn ${mobileMenuOpen ? "is-open" : ""}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>

        {/* ── MOBILE MENU DRAWER ── */}
        {mobileMenuOpen && (
          <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
            <div
              className="mobile-drawer-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Drawer Header: Logo + Close Cross Icon */}
              <div className="mobile-drawer-header">
                <Link
                  href="/"
                  className="mobile-drawer-logo"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Image
                    src="/assests/logo.png"
                    alt="NL Healthcare Logo"
                    width={54}
                    height={50}
                    className="mobile-header-logo-img"
                  />
                </Link>

                <button
                  type="button"
                  className="mobile-drawer-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile navigation menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="mobile-search-wrapper">
                <Search size={16} className="mobile-search-icon" />
                <input
                  type="text"
                  placeholder="Search products, equipment..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mobile-search-input"
                />
                <button
                  type="submit"
                  className="mobile-search-submit-btn"
                  aria-label="Search"
                >
                  <Search size={15} />
                </button>
              </form>

              {/* Mobile Links */}
              <ul className="mobile-nav-list">
                {navLinks.map((item) => {
                  const IconComponent = item.icon;
                  const isExpanded = mobileExpanded === item.label;
                  const isActive = isLinkActive(item.href, item.label);

                  return (
                    <li key={item.label} className="mobile-nav-item">
                      <div
                        className={`mobile-nav-row ${isActive ? "is-active" : ""}`}
                        onClick={() => {
                          if (item.dropdown) {
                            toggleMobileDropdown(item.label);
                          } else {
                            setMobileMenuOpen(false);
                          }
                        }}
                      >
                        <Link
                          href={item.href}
                          className="mobile-link-text-wrap"
                          onClick={(e) => {
                            if (item.dropdown) {
                              e.preventDefault();
                              toggleMobileDropdown(item.label);
                            } else {
                              setMobileMenuOpen(false);
                            }
                          }}
                        >
                          <IconComponent size={18} className="mobile-item-icon" />
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className="nav-badge-pill">{item.badge}</span>
                          )}
                        </Link>

                        {item.dropdown && (
                          <button
                            type="button"
                            className="mobile-expand-btn"
                            aria-label={`Toggle ${item.label} sub-items`}
                          >
                            <ChevronDown
                              size={16}
                              className={`mobile-chevron ${isExpanded ? "rotated" : ""}`}
                            />
                          </button>
                        )}
                      </div>

                      {item.dropdown && isExpanded && (
                        <ul className="mobile-submenu-list">
                          {item.dropdown.map((subItem) => {
                            const SubIcon = subItem.icon;
                            return (
                              <li key={subItem.name} className="mobile-submenu-item">
                                <Link
                                  href={subItem.href}
                                  className="mobile-submenu-link"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <SubIcon size={16} className="mobile-sub-icon" />
                                  <div className="mobile-sub-content">
                                    <span className="mobile-sub-name">
                                      {subItem.name}
                                    </span>
                                    {subItem.desc && (
                                      <span className="mobile-sub-desc">
                                        {subItem.desc}
                                      </span>
                                    )}
                                  </div>

                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Mobile Contacts & WhatsApp (In One Row) */}
              <div className="mobile-drawer-footer">
                <div className="mobile-footer-actions-row">
                  <a
                    href="https://wa.me/919422324446"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-footer-wa-btn"
                  >
                    <FaWhatsapp size={16} />
                    <span>WhatsApp</span>
                  </a>

                  <a href="tel:9422324446" className="mobile-footer-call-btn">
                    <PhoneCall size={15} />
                    <span>Call Helpline</span>
                  </a>
                </div>

                <div className="mobile-address-note">
                  <MapPin size={14} />
                  <span>Swargate, Pune – 411037</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
