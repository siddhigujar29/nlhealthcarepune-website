"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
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
    href: "/product-category/rentals/",
    icon: CalendarClock,
  },
  {
    label: "Product Category",
    href: "/product-category/air-bed/",
    icon: LayoutGrid,
    dropdown: [
      {
        name: "Air Beds",
        desc: "Bubble, Strips & Nimbus Mattresses",
        href: "/product-category/air-bed/",
        icon: Bed,
        badge: "Popular",
      },
      {
        name: "Hospital Beds",
        desc: "Manual & Motorized ICU Beds",
        href: "/product-category/hospital-beds/",
        icon: Bed,
        badge: "Rent / Buy",
      },
      {
        name: "Wheelchairs",
        desc: "Folding, Commode & Electric",
        href: "/product-category/wheel-chairs/",
        icon: Activity,
      },
      {
        name: "Commode Chairs",
        desc: "Commode Chairs & Toilet Raisers",
        href: "/product-category/commode/",
        icon: ShieldCheck,
      },
      {
        name: "Fall Prevention",
        desc: "Grab Bars, Mats & Shower Chairs",
        href: "/product-category/fall-prevention/",
        icon: ShieldCheck,
      },
      {
        name: "Oxygen & Respiratory",
        desc: "BiPAP, CPAP & Concentrators",
        href: "/product-category/oxygen-theraphy-respiratory/",
        icon: Wind,
      },
      {
        name: "ICU Setup",
        desc: "DVT Pumps, Suction & Tables",
        href: "/product-category/icu-set-up/",
        icon: Activity,
      },
      {
        name: "Walkers & Walking Sticks",
        desc: "Adult Walkers, Rollators & Sticks",
        href: "/product-category/walking-aids/",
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const isLinkActive = (href: string) => {
    if (!pathname || href === "#") return false;

    // Normalize paths by removing trailing slashes and lowercase
    const normPath = (pathname.replace(/\/$/, "") || "/").toLowerCase();
    const normHref = (href.replace(/\/$/, "") || "/").toLowerCase();

    // 1. Home link check
    if (normHref === "/" || normHref === "/nlhealthcarepune") {
      return normPath === "/" || normPath === "/nlhealthcarepune";
    }

    // 2. Rentals tab check: ONLY active if pathname specifically has "rentals"
    if (normHref.includes("rentals")) {
      return normPath.includes("rentals");
    }

    // 3. If currently on Rentals page, "Product Category" or other tabs MUST NOT be active
    if (normPath.includes("rentals")) {
      return false;
    }

    // 4. Product Category link check (active when on any product-category or category page, except rentals)
    if (normHref.includes("product-category") || normHref.includes("category")) {
      return (
        (normPath.includes("product-category") || normPath.includes("category")) &&
        !normPath.includes("rentals")
      );
    }

    // 5. Store link check
    if (normHref.includes("store")) {
      return normPath.includes("store") && !normPath.includes("rentals");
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

            <span className="topbar-divider" />

            <a href="tel:8380021916" className="topbar-info-item topbar-phone-link">
              <PhoneCall size={13} className="topbar-info-icon" />
              <span>
                <strong>8380-021916</strong> &nbsp;|&nbsp; 020 24420606
              </span>
            </a>

            <span className="topbar-divider" />

            <a href="mailto:satararoad.nl@gmail.com" className="topbar-info-item">
              <Mail size={13} className="topbar-info-icon" />
              <span>satararoad.nl@gmail.com</span>
            </a>
          </div>

          <div className="topbar-right">
            <div className="topbar-socials">
              <a
                href="https://wa.me/918380021916?text=Hello%20NL%20Healthcare,%20I%20would%20like%20to%20enquire%20about%20medical%20equipment"
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-btn wp"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={13} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-btn fb"
                title="Facebook"
                aria-label="Facebook"
              >
                <FaFacebookF size={12} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-btn tw"
                title="Twitter / X"
                aria-label="Twitter / X"
              >
                <FaXTwitter size={12} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="topbar-social-btn ig"
                title="Instagram"
                aria-label="Instagram"
              >
                <FaInstagram size={12} />
              </a>
            </div>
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
                const isActive = isLinkActive(item.href);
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
            {/* Search Input */}
            <form
              className="navbar-search-box"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <Search size={16} className="search-inline-icon" />
              <input
                type="text"
                placeholder="Search equipment, beds, monitors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-inline-input"
                aria-label="Search medical products"
              />
              <button
                type="submit"
                className="search-inline-btn"
                aria-label="Submit search"
              >
                <Search size={15} />
              </button>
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
            <div className="mobile-search-wrapper">
              <Search size={16} className="mobile-search-icon" />
              <input
                type="text"
                placeholder="Search products, equipment..."
                className="mobile-search-input"
              />
            </div>

            {/* Mobile Links */}
            <ul className="mobile-nav-list">
              {navLinks.map((item) => {
                const IconComponent = item.icon;
                const isExpanded = mobileExpanded === item.label;
                const isActive = isLinkActive(item.href);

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
                  href="https://wa.me/918380021916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-footer-wa-btn"
                >
                  <FaWhatsapp size={16} />
                  <span>WhatsApp</span>
                </a>

                <a href="tel:8380021916" className="mobile-footer-call-btn">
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
