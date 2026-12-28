"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { rentalsProducts } from "@/app/store/data/rentals";
import { getProductSlug } from "@/app/store/productsData";

// Infinite seamless loop clone of 43 rental products
const infiniteRentalProducts = [...rentalsProducts, ...rentalsProducts];
import {
  ChevronLeft,
  ChevronRight,
  Bed,
  Wind,
  Activity,
  ShieldAlert,
  BedDouble,
  HeartPulse,
  Footprints,
  Armchair,
  CircleDot,
  Menu,
  PhoneCall,
  ArrowRight,
  Sparkles,
  Clock,
  Heart,
  ShoppingBag,
  Package,
  ShieldCheck,
  Truck,
  RotateCcw,
  Lock,
  Stethoscope,
  Pill,
  Star,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import "../css/hero.css";

// â”€â”€ 1. MAIN BANNER SLIDES (Center Showcase) â”€â”€
const slides = [
  {
    id: 1,
    image: "/assests/website-image/banner_img2.png",
    title: "Bringing Hospital-Grade Care Home",
    subtitle: "Rent or Buy with Ease in Pune",
    href: "/store/icu-set-up/",
  },
  {
    id: 2,
    image: "/assests/website-image/banner_img3.png",
    title: "Freedom In Every Step",
    subtitle: "Rent or Own with Confidence",
    href: "/store/wheel-chairs/",
  },
  {
    id: 3,
    image: "/assests/website-image/banner_img1.png",
    title: "Get The Best Equipments",
    subtitle: "Upgrade Your Care with Certified Gear",
    href: "/store/hospital-beds/",
  },
];

// â”€â”€ 2. ALL PRODUCTS CATEGORIES (Left Catalog Sidebar) â”€â”€
const categories = [
  {
    id: "fall-prevention",
    name: "FALL PREVENTION",
    href: "/store/fall-prevention/",
    icon: ShieldAlert,
    subcategories: [],
  },
  {
    id: "oxygen-respiratory",
    name: "OXYGEN THERAPY & RESPIRATORY",
    href: "/store/oxygen-theraphy-respiratory/",
    icon: Wind,
    badge: "24/7 Delivery",
    subcategories: [],
  },
  {
    id: "air-bed",
    name: "AIR BED",
    href: "/store/air-bed/",
    icon: BedDouble,
    subcategories: [],
  },
  {
    id: "icu-setup",
    name: "ICU SET UP",
    href: "/store/icu-set-up/",
    icon: HeartPulse,
    badge: "Essential",
    subcategories: [],
  },
  {
    id: "physio-therapy",
    name: "PHYSIO THERAPY",
    href: "/store/physio-theraphy/",
    icon: Activity,
    subcategories: [],
  },
  {
    id: "hospital-beds",
    name: "HOSPITAL BEDS",
    href: "/store/hospital-beds/",
    icon: Bed,
    subcategories: [
      {
        name: "HOSPITAL BEDS",
        href: "/store/hospital-beds/",
      },
      {
        name: "MOTERISED",
        href: "/store/hospital-beds-moterised/",
      },
      {
        name: "HOSPITAL BEDS MANUAL",
        href: "/store/hospital-beds-manual/",
      },
    ],
  },
  {
    id: "walking-aids",
    name: "WALKING AIDS",
    href: "/store/walking-aids/",
    icon: Footprints,
    subcategories: [
      {
        name: "WALKER",
        href: "/store/walker/",
      },
      {
        name: "WALKING STICK",
        href: "/store/walking-stick/",
      },
    ],
  },
  {
    id: "commode",
    name: "COMMODE",
    href: "/store/commode/",
    icon: Armchair,
    subcategories: [],
  },
  {
    id: "wheel-chairs",
    name: "WHEEL CHAIRS",
    href: "/store/wheel-chairs/",
    icon: CircleDot,
    subcategories: [
      {
        name: "WHEEL CHAIRS MANUAL",
        href: "/store/wheel-chairs-manual/",
      },
      {
        name: "WHEEL CHAIRS MOTERISED",
        href: "/store/wheel-chairs-moterised/",
      },
      {
        name: "WHEEL CHAIR WITH COMMODE",
        href: "/store/wheel-chair-with-commode/",
      },
    ],
  },
];

// â”€â”€ 3. PROMOTIONAL CARDS (Below Hero Section) â”€â”€
const promoCards = [
  {
    id: "walkers",
    title: "WALKERS",
    tagline: "Lightweight & Wheeled Walkers for Easy Mobility",
    badgeColor: "#e07b00",
    image: "/assests/website-image/banner-walker.png",
    href: "/store/walker/",
    actionText: "Shop Walkers",
  },
  {
    id: "electric-wheelchair",
    title: "ELECTRIC WHEEL CHAIR",
    tagline: "Motorised Convenience for Smooth Independence",
    badgeColor: "#059669",
    image: "/assests/website-image/banner-electric-wheelchair.png",
    href: "/store/wheel-chairs-moterised/",
    actionText: "Shop Wheelchairs",
  },
  {
    id: "air-beds",
    title: "MEDICAL AIR BEDS",
    tagline: "Anti-Bedsore Alternating Pressure Mattresses",
    badgeColor: "#2563eb",
    image: "/assests/website-image/banner-medical-air-bed.png",
    href: "/store/air-bed/",
    actionText: "Shop Air Beds",
  },
];

// ── 4. EXPLORE OUR MOST TRUSTED HEALTHCARE CATEGORIES ──
const trustedCategories = [
  {
    id: "hospital-beds",
    name: "HOSPITAL BEDS",
    productCount: "11 Products",
    image: "/assests/website-image/categories/SEMI-FOWLER-BED.jpg",
    href: "/store/hospital-beds/",
    badgeColor: "#5c2ba8",
  },
  {
    id: "icu-setup",
    name: "ICU SET UP",
    productCount: "7 Products",
    image: "/assests/website-image/categories/DVT-PUMP.jpg",
    href: "/store/icu-set-up/",
    badgeColor: "#e07b00",
  },
  {
    id: "physio-therapy",
    name: "PHYSIO THERAPHY",
    productCount: "1 Product",
    image: "/assests/website-image/categories/CPM.jpg",
    href: "/store/physio-theraphy/",
    badgeColor: "#059669",
  },
  {
    id: "wheel-chairs",
    name: "WHEEL CHAIRS",
    productCount: "11 Products",
    image: "/assests/website-image/categories/SLEEPING-WHEEL-CHAIR-WITH-COMMODEs.jpg",
    href: "/store/wheel-chairs/",
    badgeColor: "#2563eb",
  },
  {
    id: "walking-aids",
    name: "WALKING AIDS",
    productCount: "9 Products",
    image: "/assests/website-image/categories/WALKER-PLAIN-IMP.png",
    href: "/store/walking-aids/",
    badgeColor: "#dc2626",
  },
];

// â”€â”€ 5. BEST SELLING PRODUCTS (Top Performing Healthcare Gear) â”€â”€
const bestSellingProducts = [
  {
    id: "over-bed-table-adjustable",
    name: "OVER BED TABLE ADJUSTABLE",
    category: "Hospital Furniture",
    badge: "Popular",
    image: "/assests/products/best-selling-products/OVER-BED-TABLE-ADJUSTABLE.jpg",
    href: "/product/over-bed-table-adjustable/",
  },
  {
    id: "food-table-full-ss",
    name: "FOOD TABLE-FULL S.S",
    category: "Stainless Steel",
    badge: "Best Seller",
    image: "/assests/products/best-selling-products/FOOD-TABLE-FULL-S.S.jpg",
    href: "/product/food-table-full-s-s/",
  },
  {
    id: "saline-stand-pc-plain",
    name: "SALINE STAND P.C - PLAIN",
    category: "Patient Support",
    badge: "Essential",
    image: "/assests/products/best-selling-products/SALINE-STAND-P.C-PLAIN.jpg",
    href: "/product/saline-stand-p-c-plain/",
  },
  {
    id: "electric-suction-machine-nl-7a-23b",
    name: "ELECTRIC SUCTION MACHINE NL-7A-23B",
    category: "ICU & Respiratory",
    badge: "Top Rated",
    image: "/assests/products/best-selling-products/ELECTRIC-SUCTION-MACHINE-NL-7A-23B.png",
    href: "/product/electric-suction-machine-nl-7a-23b/",
  },
  {
    id: "suction-machine-7a-23d",
    name: "SUCTION MACHINE - 7A 23D",
    category: "Medical Suction",
    badge: "Hospital Grade",
    image: "/assests/products/best-selling-products/SUCTION-MACHINE-7A-23D.png",
    href: "/product/suction-machine-7a-23d/",
  },
];

// â”€â”€ 6. FEATURED PRODUCTS (Hospital Grade & Certified Gear) â”€â”€
const featuredProducts = [
  {
    id: "anti-skid-mat",
    name: "ANTI SKID MAT PER Sq. ft.",
    category: "Safety & Flooring",
    badge: "Featured",
    image: "/assests/products/featured-products/ANTI-SKID-MAT-PER-Sq.-ft-300x300.jpg",
    href: "/product/anti-skid-mat-per-sq-ft/",
  },
  {
    id: "electric-bed-5-function",
    name: "ELECTRIC BED ( 5 FUNCTION )",
    category: "Motorised ICU Bed",
    badge: "Hospital Grade",
    image: "/assests/products/featured-products/ELECTRIC-BED-5-FUNCTION--300x300.jpg",
    href: "/product/electric-bed-5-function/",
  },
  {
    id: "electric-bed-3-function",
    name: "ELECTRIC BED ( 3 FUNCTION )",
    category: "Motorised Bed",
    badge: "Popular Rental",
    image: "/assests/products/featured-products/ELECTRIC-BED-3-FUNCTION-s-300x300.jpg",
    href: "/product/electric-bed-3-function/",
  },
  {
    id: "suction-machine-7a-23d-featured",
    name: "SUCTION MACHINE - 7A 23D",
    category: "Medical Suction",
    badge: "Certified",
    image: "/assests/products/featured-products/SUCTION-MACHINE-7A-23D-300x300.png",
    href: "/product/suction-machine-7a-23d/",
  },
];

// â”€â”€ 7. WHY CHOOSE NL HEALTHCARE â”€â”€
const whyChooseReasons = [
  {
    num: "01",
    title: "Trusted & Secure Services",
    desc: "Your health and privacy are always protected with hospital-grade certified protocols.",
    icon: Lock,
    iconBg: "linear-gradient(135deg, #4c218d 0%, #6432af 100%)",
    glowColor: "rgba(76, 33, 141, 0.32)",
    tag: "100% Protected",
  },
  {
    num: "02",
    title: "Personalized Support",
    desc: "Dedicated healthcare guidance and equipment setup tailored to your specific recovery needs.",
    icon: Stethoscope,
    iconBg: "linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)",
    glowColor: "rgba(13, 148, 136, 0.32)",
    tag: "Clinical Guidance",
  },
  {
    num: "03",
    title: "Healthcare Products",
    desc: "From essential home supplies to advanced medical solutions, ICU beds, and respiratory gear.",
    icon: Pill,
    iconBg: "linear-gradient(135deg, #e07b00 0%, #f59e0b 100%)",
    glowColor: "rgba(224, 123, 0, 0.32)",
    tag: "Hospital Grade",
  },
  {
    num: "04",
    title: "Customer-Centric Approach",
    desc: "Your satisfaction and well-being are our top priorities at every stage of patient care.",
    icon: Star,
    iconBg: "linear-gradient(135deg, #7b45cc 0%, #905fe6 100%)",
    glowColor: "rgba(123, 69, 204, 0.32)",
    tag: "Top Rated in Pune",
  },
];

// â”€â”€ 8. RENTAL PRODUCTS (Flexible & Sanitized Equipment for Rent) â”€â”€
// 8. RENTAL PRODUCTS: Imported directly from @/app/store/data/rentals (43 products)



// â”€â”€ 9. PREMIUM SELECTIONS (High-End Respiratory & Diagnostic Equipment) â”€â”€
const premiumSelections = [
  {
    id: "nebulizer-403-m",
    name: "NEBULIZER - 403 M",
    category: "Respiratory Care",
    badge: "Certified",
    image: "/assests/products/premium-selections/NEBULIZER-403-M.jpg",
    href: "/product/nebulizer-403-m/",
  },
  {
    id: "pulse-oxymeter-finger",
    name: "PULSE OXYMETER - FINGER",
    category: "Diagnostic & Monitor",
    badge: "Accurate",
    image: "/assests/products/premium-selections/PULS-OXYMETER-FINGER.jpg",
    href: "/product/pulse-oxymeter-finger/",
  },
  {
    id: "pulse-oxymeter-cms-6000",
    name: "PULSE OXYMETER - CMS 6000",
    category: "Patient Monitoring",
    badge: "Hospital Grade",
    image: "/assests/products/premium-selections/PULS-OXYMETER-CMS-6000.jpg",
    href: "/product/pulse-oxymeter-cms-6000/",
  },
  {
    id: "c-pap-machine",
    name: "C - PAP MACHINE",
    category: "Sleep Therapy",
    badge: "Premium Care",
    image: "/assests/products/premium-selections/C-PAP-MACHINE.jpg",
    href: "/product/c-pap-machine/",
  },
  {
    id: "bipap-machine",
    name: "BIPAP MACHINE",
    category: "Critical Respiratory",
    badge: "Top Rated",
    image: "/assests/products/premium-selections/BIPAP-MACHINE.jpg",
    href: "/product/bipap-machine/",
  },
];

// ── 11. CATALOG SHOWCASE (Featured, On Sale & All Products - Tri-Column) ──
const featuredShowcase = [
  {
    id: "fs-1",
    name: "ELECTRIC BED ( 5 FUNCTION )",
    category: "Motorised ICU Bed",
    image: "/assests/products/featured-products/ELECTRIC-BED-5-FUNCTION--300x300.jpg",
    href: "/product/electric-bed-5-function/",
  },
  {
    id: "fs-2",
    name: "SUCTION MACHINE - 7A 23D",
    category: "Medical Suction",
    image: "/assests/products/featured-products/SUCTION-MACHINE-7A-23D-300x300.png",
    href: "/product/suction-machine-7a-23d/",
  },
  {
    id: "fs-3",
    name: "OXYGEN MACHINE / CONCENTRATER 5 LTR",
    category: "Oxygen Therapy",
    image: "/assests/products/featured-products/OXYGEN-CONCENTRATER1.jpg",
    href: "/product/oxygen-concentrator-5-ltr/",
  },
  {
    id: "fs-4",
    name: "ANTI SKID MAT PER Sq. ft.",
    category: "Safety & Fall Prevention",
    image: "/assests/products/featured-products/ANTI-SKID-MAT-PER-Sq.-ft-300x300.jpg",
    href: "/product/anti-skid-mat/",
  },
  {
    id: "fs-5",
    name: "ELECTRIC BED ( 3 FUNCTION )",
    category: "Motorised Bed",
    image: "/assests/products/featured-products/ELECTRIC-BED-3-FUNCTION-s-300x300.jpg",
    href: "/product/electric-bed-3-function/",
  },
];

const onSaleShowcase = [
  {
    id: "os-1",
    name: "WHEEL CHAIR COMMODE - 692",
    category: "Commode Wheelchairs",
    image: "/assests/products/sale-products/WHEEL-CHAIR-COMMODE-692-300x300.jpg",
    href: "/product/wheel-chair-commode-692/",
  },
  {
    id: "os-2",
    name: "AIR BED BUBBLE TYPE",
    category: "Anti-Bedsore Mattress",
    image: "/assests/products/sale-products/AIR-BED-BUBBLE-TYPE-300x300.jpg",
    href: "/product/air-bed-bubble-type/",
  },
  {
    id: "os-3",
    name: "TOILET SAFETY RAILLING",
    category: "Bathroom Fall Safety",
    image: "/assests/products/sale-products/TOILET-SAFETY-RAILLINGS-1-300x300.jpg",
    href: "/product/toilet-safety-raillings/",
  },
  {
    id: "os-4",
    name: "WHEEL CHAIR SLEEPING ALLUMINIUM",
    category: "Reclining Wheelchair",
    image: "/assests/products/wheel-chairs-c/wheel-chairs/WHEEL-CHAIR-SLEEPING-ALLUMINIUM-1-300x300.jpg",
    href: "/product/wheel-chair-sleeping-alluminium/",
  },
  {
    id: "os-5",
    name: "WALKER PLAIN - IMP",
    category: "Mobility & Walking",
    image: "/assests/products/sale-products/WALKER-PLAIN-IMP-300x300.jpg",
    href: "/product/walker-plain-imp/",
  },
];

const allProductsShowcase = [
  {
    id: "ap-1",
    name: "AIR BED NIMBUS TYPE",
    category: "Pressure Relief Mattress",
    image: "/assests/products/rental-roducts/AIR-BED-NIMBUS-TYPE.jpg",
    href: "/product/air-bed-nimbus-type/",
  },
  {
    id: "ap-2",
    name: "DVT PUMP SLEEVES ONLY ( NEW )",
    category: "Circulation & DVT Therapy",
    image: "/assests/products/DVT-PUMP-SLEEVES-ONLY-NEW-.jpg",
    href: "/product/dvt-pump-sleeves-only/",
  },
  {
    id: "ap-3",
    name: "QUADRIPOD STICK - IMP",
    category: "Walking & Stability Aids",
    image: "/assests/products/QUADRIPOD-STICK-IMP-300x300.jpg",
    href: "/product/quadripod-stick-imp/",
  },
  {
    id: "ap-4",
    name: "SHOWER STOOL WITH BACKREST",
    category: "Patient Hygiene & Bath",
    image: "/assests/products/SHOWER-STOOL-WITH-BACKREST-e1754976792375-300x300.jpg",
    href: "/product/shower-stool-with-backrest/",
  },
  {
    id: "ap-5",
    name: "PULSE OXYMETER - FINGER",
    category: "Diagnostic & Vital Check",
    image: "/assests/products/premium-selections/PULS-OXYMETER-FINGER.jpg",
    href: "/product/pulse-oxymeter-finger/",
  },
];

// ── 12. FREQUENTLY ASKED QUESTIONS (SEO & AI Search / GEO) ──
const homeFaqItems = [
  {
    question: "Where can I get hospital beds on rent or purchase in Pune and PCMC?",
    answer:
      "NL Healthcare Pune (nlhealthcarepune.com) provides manual Fowler beds, Semi-Fowler beds, electric 3-function and 5-function ICU beds, plain hospital beds, and motorized backrests on both monthly rent and outright purchase. Visit our Swargate store or order online for same-day delivery and setup across Pune and PCMC.",
  },
  {
    question: "How fast does NL Healthcare Pune deliver and install equipment at home?",
    answer:
      "We offer express same-day doorstep delivery and technician installation across Swargate, Satara Road, Katraj, Kothrud, Karve Nagar, Sinhagad Road, Baner, Balewadi, Aundh, Wakad, Hinjawadi, Hadapsar, Viman Nagar, Kharadi, Pimpri, and Chinchwad. For urgent dispatch, call +91 9422324446 or 020 24420606.",
  },
  {
    question: "What oxygen and home ICU equipment is available on rent?",
    answer:
      "You can rent or buy 5-litre oxygen concentrators, jumbo (5 ft) and medium (3 ft) oxygen cylinders, BiPAP and CPAP machines, multipara patient monitors, electric suction machines, DVT pumps with sleeves, pulse oximeters, nebulizers, saline stands, and adjustable over-bed food tables for complete home ICU care.",
  },
  {
    question: "Do you provide wheelchairs, walkers, and commode chairs on rent or sale?",
    answer:
      "Yes. We stock folding manual wheelchairs, lightweight aluminium wheelchairs, electric and motorised wheelchairs, reclining sleeping wheelchairs, commode wheelchairs, plain and wheeled walkers, rollator walkers, elbow crutches, tripod/quadripod sticks, commode chairs, commode raisers, shower stools, and bathroom grab bars.",
  },
  {
    question: "Are anti-bedsore air beds and physiotherapy CPM machines available?",
    answer:
      "Yes. We supply bubble-type, strip-type, and Nimbus-type anti-bedsore air mattresses for bedridden patients, along with Continuous Passive Motion (CPM) physiotherapy machines and fall-prevention products like anti-skid mats and toilet safety railings.",
  },
  {
    question: "Does NL Healthcare handle turnkey hospital projects like MGPS and Modular OT?",
    answer:
      "Yes. In addition to home healthcare equipment rental and sales, NL Healthcare Pune designs and executes turnkey hospital infrastructure including Medical Gas Pipeline Systems (MGPS), Modular Operation Theaters (OT), CSSD sterilization units, nurse call systems, and pneumatic tube systems.",
  },
  {
    question: "How do I book medical equipment or check rental pricing?",
    answer:
      "Browse our Store or Rentals catalog, click 'Add to Enquiry' to submit your requirement through the Enquiry Cart, fill out the Contact Us form, or call/WhatsApp +91 9422324446. Our team is available 7 days a week from our Swargate, Pune center (Survey No. 30, Laxmi Narayan Apartment, behind Laxminarayan Theatre, Pune 411037).",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<number | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const rentalScrollRef = useRef<HTMLDivElement>(null);
  const [isRentalHovered, setIsRentalHovered] = useState(false);
  const isRentalHoveredRef = useRef(false);

  useEffect(() => {
    isRentalHoveredRef.current = isRentalHovered;
  }, [isRentalHovered]);

  // Continuous smooth auto-scrolling (infinite marquee glide)
  useEffect(() => {
    const el = rentalScrollRef.current;
    if (!el) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    const speed = 40; // 40 pixels per second (smooth, comfortable gliding speed)

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isRentalHoveredRef.current && el) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          } else {
            el.scrollLeft += speed * dt;
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollRental = (direction: "left" | "right") => {
    const el = rentalScrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".rental-product-card");
    const step = card ? (card.offsetWidth + 14) * 2 : 460;
    const half = el.scrollWidth / 2;

    if (direction === "left") {
      if (el.scrollLeft <= 20 && half > 0) {
        el.scrollLeft += half;
      }
      el.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      if (half > 0 && el.scrollLeft >= half - 20) {
        el.scrollLeft -= half;
      }
      el.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Automatic slide rotation stopped as requested â€” manual control via arrows and dots

  return (
    <>
      {/* ========================================================
          1. HERO SECTION
          ======================================================== */}
      <section className="hero-section">
        {/* {/* â”€â”€ TOP PANORAMIC BANNER ( * */}

        {/* <div className="top-banner-container">
          <div className="top-banner-card">
            <Image
              src="/assests/website-image/nl_healthcare_cover-img.jpg"
              alt="NL Healthcare - Heal in Utmost Comfort and Family Care"
              width={2172}
              height={380}
              priority
              className="top-banner-img"
              sizes="(max-width: 1200px) 100vw, 1150px"
            />
          </div>
        </div> */}
        {/* â”€â”€ TWO-COLUMN HERO GRID (Sidebar Left | Slider Right) â”€â”€ */}
        <div className="hero-main-container">
          <div className="hero-split-grid">
            {/* â”€â”€ LEFT: ALL PRODUCTS / CATEGORIES SIDEBAR â”€â”€ */}
            <aside
              className="hero-categories-sidebar"
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Sidebar Header */}
              <div className="sidebar-header">
                <div className="sidebar-header-title">
                  <Menu size={18} className="sidebar-header-icon" />
                  <span>All Products</span>
                </div>
                <span className="sidebar-badge">{categories.length} Depts</span>
              </div>

              {/* Category List */}
              <nav className="sidebar-nav">
                <ul className="sidebar-list">
                  {categories.map((cat, idx) => {
                    const IconComp = cat.icon;
                    const hasSubmenu = cat.subcategories.length > 0;
                    const isHovered = hoveredCategory === idx;
                    const isMobileOpen = mobileExpandedCat === idx;

                    return (
                      <li
                        key={cat.id}
                        className={`sidebar-item ${hasSubmenu ? "has-children" : ""} ${isHovered ? "is-hovered" : ""
                          }`}
                        onMouseEnter={() => setHoveredCategory(idx)}
                      >
                        <div className="sidebar-item-row">
                          <Link href={cat.href} className="sidebar-item-link">
                            <span className="cat-icon-wrap">
                              <IconComp size={15} />
                            </span>
                            <span className="cat-label">{cat.name}</span>
                          </Link>


                          {hasSubmenu && (
                            <button
                              type="button"
                              className="submenu-trigger-btn"
                              aria-label={`Toggle ${cat.name} subcategories`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setMobileExpandedCat(isMobileOpen ? null : idx);
                              }}
                            >
                              <ChevronRight
                                size={14}
                                className={`chevron-indicator ${isMobileOpen ? "is-open" : ""
                                  }`}
                              />
                            </button>
                          )}
                        </div>

                        {/* Desktop Hover Flyout Dropdown Menu */}
                        {hasSubmenu && (
                          <div className="sidebar-flyout-menu">
                            <ul className="flyout-sublist">
                              {cat.subcategories.map((sub) => (
                                <li key={sub.name} className="flyout-subitem">
                                  <Link href={sub.href} className="flyout-sublink">
                                    {sub.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Mobile Expandable Accordion Submenu */}
                        {hasSubmenu && isMobileOpen && (
                          <div className="sidebar-mobile-sublist">
                            {cat.subcategories.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                className="mobile-sublink"
                              >
                                <span>{sub.name}</span>
                                <ArrowRight size={12} />
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* â”€â”€ RIGHT: MAIN BANNER SLIDER â”€â”€ */}
            <div className="hero-slider-wrap">
              <div className="slider-viewport">
                {slides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className={`slide-item ${idx === currentSlide ? "active-slide" : ""}`}
                    aria-hidden={idx !== currentSlide}
                  >
                    <Link href={slide.href} className="slide-link">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        width={1536}
                        height={1024}
                        priority={idx === 0}
                        className="slide-image"
                        sizes="(max-width: 1080px) 100vw, 80vw"
                      />
                    </Link>
                  </div>
                ))}
              </div>

              {/* Slider Arrows */}
              <button
                type="button"
                onClick={prevSlide}
                className="slider-arrow prev"
                aria-label="Previous slide"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="slider-arrow next"
                aria-label="Next slide"
              >
                <ChevronRight size={22} />
              </button>

              {/* Bottom Pagination & Counter */}
              <div className="slider-controls-bar">
                <div className="slider-dots">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`slider-dot ${idx === currentSlide ? "active" : ""}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ========================================================
          8. RENTAL PRODUCTS SECTION - Interactive Scroller
          (Showcases all 43 rental products from rental-roducts folder)
          ======================================================== */}
      <section className="rental-products-section">
        <div className="rental-products-container">
          {/* Header Row */}
          <div className="rental-products-header">
            <div className="rental-header-left">
              <h2 className="rental-products-title">Rental Products</h2>
              <div className="rental-decor-bar"></div>
            </div>

            <div className="rental-header-right">


              <Link href="/store/rentals/" className="rental-products-view-all">
                <span>View All Rentals</span>
                <ArrowRight size={14} className="view-all-arrow" />
              </Link>
            </div>
          </div>

          {/* Interactive Products Scroller Track with Seamless Infinite Auto-scrolling */}
          <div className="rental-scroller-track-wrapper">
            <button
              type="button"
              onClick={() => scrollRental("left")}
              onMouseEnter={() => setIsRentalHovered(true)}
              onMouseLeave={() => setIsRentalHovered(false)}
              className="rental-floating-arrow rental-floating-prev"
              aria-label="Previous products"
            >
              <ChevronLeft size={22} />
            </button>

            <div
              className="rental-products-scroller"
              ref={rentalScrollRef}
              onMouseEnter={() => setIsRentalHovered(true)}
              onMouseLeave={() => setIsRentalHovered(false)}
              onTouchStart={() => setIsRentalHovered(true)}
              onTouchEnd={() => {
                setTimeout(() => setIsRentalHovered(false), 1500);
              }}
            >
              {infiniteRentalProducts.map((product, idx) => (
                <div key={`${product.id}-slide-${idx}`} className="rental-product-card">
                  <Link href={`/product/${getProductSlug(product)}/`} className="rental-card-link">
                    {/* Product Image Wrapper - No badge per requirements */}
                    <div className="rental-card-img-wrap">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={280}
                        height={280}
                        className="rental-card-img"
                        sizes="(max-width: 768px) 50vw, 220px"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="rental-card-info">
                      <span className="rental-card-category">{product.categoryLabel || "RENTAL"}</span>
                      <h3 className="rental-card-name" title={product.name}>
                        {product.name}
                      </h3>

                      {/* Action Button */}
                      <div className="rental-card-action">
                        <span className="rental-card-btn">
                          READ MORE
                          <ArrowRight size={13} className="btn-arrow" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRental("right")}
              onMouseEnter={() => setIsRentalHovered(true)}
              onMouseLeave={() => setIsRentalHovered(false)}
              className="rental-floating-arrow rental-floating-next"
              aria-label="Next products"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>
      {/* ========================================================
          2. FEATURED PROMO BANNERS SECTION
          (Walkers, Electric Wheelchair, Medical Air Beds)
          ======================================================== */}
      <section className="hero-promo-section">
        <div className="promo-section-container">
          {/* Section Eyebrow Header */}
          <div className="promo-section-header">
            <div className="promo-header-left">
              <div className="promo-eyebrow-pill">
                <Sparkles size={13} />
                <span>Popular Solutions • Buy or Rent</span>
              </div>
              <h3 className="promo-main-heading">
                Explore Essential Healthcare Equipment
              </h3>
            </div>
            <div className="promo-header-right">
              <span className="promo-highlight-tag">
                <Clock size={13} />
                Same-Day Delivery Available in Pune
              </span>
            </div>
          </div>

          {/* 3 Promo Banners Grid */}
          <div className="promo-cards-grid">
            {promoCards.map((card) => (
              <div key={card.id} className="promo-banner-card">
                <Link href={card.href} className="promo-card-link">
                  {/* Banner Image Container */}
                  <div className="promo-image-box">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={1536}
                      height={1024}
                      className="promo-banner-img"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />


                  </div>

                  {/* Card Bottom Action Bar */}
                  <div className="promo-card-footer">
                    <div className="promo-footer-info">
                      <h4 className="promo-footer-title">{card.title}</h4>
                      <p className="promo-footer-subtitle">{card.tagline}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. EXPLORE OUR MOST TRUSTED HEALTHCARE CATEGORIES
          (Hospital Beds, ICU Setup, Physio Therapy, Wheelchairs, Walking Aids)
          ======================================================== */}
      <section className="trusted-categories-section">
        <div className="trusted-categories-container">
          {/* Section Header */}
          <div className="trusted-categories-header">
            <h2 className="trusted-categories-title">
              Explore Our Most Trusted Healthcare Categories
            </h2>
            <p className="trusted-categories-subtitle">
              From mobility aids to home care essentials, find the right products to care for your loved ones &mdash; all in one trusted place.
            </p>
          </div>

          {/* 5-Column Categories Grid */}
          <div className="trusted-categories-grid">
            {trustedCategories.map((item) => (
              <div key={item.id} className="trusted-cat-card">
                <Link href={item.href} className="trusted-cat-link">
                  {/* Category Image Box */}
                  <div className="trusted-cat-img-wrap">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={420}
                      height={420}
                      className="trusted-cat-img"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    />
                  </div>

                  {/* Category Info */}
                  <div className="trusted-cat-info">
                    <h3 className="trusted-cat-name">{item.name}</h3>
                    <span className="trusted-cat-count">{item.productCount}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. EXPERIENCE TRUSTED COMFORT, EMBRACE COMPASSIONATE CARE
          (Clean & Ultra-Professional Split Section with Rich Shapes)
          ======================================================== */}
      <section className="comfort-care-section">
        {/* Rich & Professional Medical Background Shapes */}
        <div className="comfort-care-bg-shapes" aria-hidden="true">
          {/* Ambient Glow Orbs (Royal Purple & Subtle Cyan â€” Strictly NO Orange) */}
          <div className="comfort-orb comfort-orb-left"></div>
          <div className="comfort-orb comfort-orb-right"></div>
          <div className="comfort-orb comfort-orb-center"></div>

          {/* SVG Waves & Medical Tech Geometry */}
          <svg
            className="comfort-bg-svg-waves"
            viewBox="0 0 1440 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="comfortWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4c218d" stopOpacity="0.045" />
                <stop offset="50%" stopColor="#7b45cc" stopOpacity="0.065" />
                <stop offset="100%" stopColor="#4c218d" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="comfortWaveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6432af" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0.035" />
              </linearGradient>
              <linearGradient id="comfortStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7b45cc" stopOpacity="0" />
                <stop offset="30%" stopColor="#5c2ba8" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#6432af" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#7b45cc" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Smooth Layered Wave Paths */}
            <path
              d="M0,75 C320,155 560,20 880,105 C1160,180 1320,60 1440,110 L1440,460 L0,460 Z"
              fill="url(#comfortWaveGrad1)"
            />
            <path
              d="M0,185 C280,95 620,230 980,135 C1220,65 1360,175 1440,140 L1440,460 L0,460 Z"
              fill="url(#comfortWaveGrad2)"
            />
            {/* Elegant Dashed Dynamic Line */}
            <path
              d="M0,135 C340,45 680,205 1020,105 C1240,40 1380,125 1440,105"
              stroke="url(#comfortStrokeGrad)"
              strokeWidth="1.75"
              strokeDasharray="6 8"
            />
          </svg>

          {/* Architectural Geometry / Radar Precision Rings */}
          <div className="comfort-geom-ring comfort-ring-left">
            <span className="comfort-geom-cross">+</span>
          </div>
          <div className="comfort-geom-ring comfort-ring-right">
            <span className="comfort-geom-cross">+</span>
          </div>
        </div>

        <div className="comfort-care-container">
          <div className="comfort-care-grid">
            {/* Left Column: Heading, Description & Action Buttons */}
            <div className="comfort-left-col">
              <span className="comfort-eyebrow">OUR COMMITMENT TO YOUR CARE</span>

              <h2 className="comfort-heading">
                Experience Trusted Comfort, Embrace Compassionate Care
              </h2>

              <p className="comfort-description">
                Whether you&apos;re looking for temporary support or long-term solutions, choose to rent or purchase with complete confidence.
                Our hospital-grade equipment ensures your home becomes a true space for healing &mdash; safe, supportive, and serene.
              </p>

              {/* Action Buttons */}
              <div className="comfort-actions-wrap">
                <Link href="/store/sales/" className="comfort-btn purchase-btn">
                  <ShoppingBag size={18} className="btn-icon" />
                  <span className="btn-text">Purchase Equipments</span>
                  <ArrowRight size={16} className="btn-arrow" />
                </Link>

                <Link href="/store/rentals/" className="comfort-btn rent-btn">
                  <Package size={18} className="btn-icon" />
                  <span className="btn-text">Rent Equipments</span>
                  <ArrowRight size={16} className="btn-arrow" />
                </Link>
              </div>

              {/* Specialist Assistance Line */}
              <div className="comfort-helpline">
                <PhoneCall size={14} className="helpline-icon" />
                <span className="helpline-text">
                  Need expert guidance choosing between buying or renting? Call our specialist:{" "}
                  <a href="tel:+918380021469" className="helpline-link">+91 9422324446</a>
                </span>
              </div>
            </div>

            {/* Right Column: Clean Architectural Features (01, 02, 03, 04 - Vivaanta Style) */}
            <div className="comfort-right-col">
              <div className="comfort-features-list">
                {/* 01 */}
                <div className="comfort-feature-item">
                  <span className="comfort-feature-num">01</span>
                  <div className="comfort-feature-icon-badge">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="comfort-feature-body">
                    <h3 className="comfort-feature-title">100% Sanitized & Hospital-Tested</h3>
                    <p className="comfort-feature-desc">
                      Every bed, monitor, and respiratory unit undergoes clinical hygiene and safety verification before delivery.
                    </p>
                  </div>
                </div>

                {/* 02 - Featured Highlight */}
                <div className="comfort-feature-item is-featured">
                  <span className="comfort-feature-num">02</span>
                  <div className="comfort-feature-icon-badge">
                    <Truck size={20} />
                  </div>
                  <div className="comfort-feature-body">
                    <h3 className="comfort-feature-title">Same-Day Pune & PCMC Delivery</h3>
                    <p className="comfort-feature-desc">
                      Prompt doorstep transport and on-site assembly handled by certified biomedical specialists across Pune.
                    </p>
                  </div>
                </div>

                {/* 03 */}
                <div className="comfort-feature-item">
                  <span className="comfort-feature-num">03</span>
                  <div className="comfort-feature-icon-badge">
                    <Sparkles size={20} />
                  </div>
                  <div className="comfort-feature-body">
                    <h3 className="comfort-feature-title">Free In-Home Demo & Setup</h3>
                    <p className="comfort-feature-desc">
                      Hands-on walkthrough for patient families on equipment controls, ergonomics, and safety standards.
                    </p>
                  </div>
                </div>

                {/* 04 */}
                <div className="comfort-feature-item">
                  <span className="comfort-feature-num">04</span>
                  <div className="comfort-feature-icon-badge">
                    <RotateCcw size={20} />
                  </div>
                  <div className="comfort-feature-body">
                    <h3 className="comfort-feature-title">Flexible Rentals & Instant Returns</h3>
                    <p className="comfort-feature-desc">
                      Transparent monthly extensions, zero hidden charges, and hassle-free pickup whenever care is complete.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. BEST SELLING PRODUCTS SECTION
          (Over Bed Table, Food Table SS, Saline Stand, Electric Suction Machine, Suction Machine 7A 23D)
          ======================================================== */}
      <section className="best-sellers-section">
        <div className="best-sellers-container">
          {/* Header Row */}
          <div className="best-sellers-header">
            <h2 className="best-sellers-title">
              Best Selling Products
            </h2>

            <Link href="/store/sales/" className="best-sellers-view-all">
              <span>View All Products</span>
              <ArrowRight size={14} className="view-all-arrow" />
            </Link>
          </div>

          {/* 5-Column Products Grid */}
          <div className="best-sellers-grid">
            {bestSellingProducts.map((product) => (
              <div key={product.id} className="best-seller-card">
                <Link href={product.href} className="best-seller-card-link">
                  {/* Logo-Shaped Badge */}

                  {/* Product Image Wrapper */}
                  <div className="best-seller-img-wrap">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="best-seller-img"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="best-seller-info">
                    <span className="best-seller-category">{product.category}</span>
                    <h3 className="best-seller-name" title={product.name}>
                      {product.name}
                    </h3>

                    {/* Attractive Action Button */}
                    <div className="best-seller-action">
                      <span className="best-seller-btn">
                        READ MORE
                        <ArrowRight size={14} className="btn-arrow" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          6. FEATURED PRODUCTS SECTION
          (Anti Skid Mat, Electric Bed 5 Function, Electric Bed 3 Function, Suction Machine 7A 23D)
          ======================================================== */}
      <section className="featured-products-section">
        <div className="featured-products-container">
          {/* Header Row */}
          <div className="featured-products-header">
            <h2 className="featured-products-title">
              Featured Products
            </h2>

            <Link href="/store/sales/" className="featured-products-view-all">
              <span>View All Products</span>
              <ArrowRight size={14} className="view-all-arrow" />
            </Link>
          </div>

          {/* 4-Column Horizontal Cards Grid */}
          <div className="featured-products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="featured-product-card">
                <Link href={product.href} className="featured-card-link">
                  {/* Left Side: Product Image */}
                  <div className="featured-card-img-wrap">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={320}
                      height={320}
                      className="featured-card-img"
                      sizes="(max-width: 768px) 40vw, 25vw"
                    />
                  </div>

                  {/* Right Side: Product Details */}
                  <div className="featured-card-body">
                    <h3 className="featured-card-name" title={product.name}>
                      {product.name}
                    </h3>
                    <span className="featured-card-category">{product.category}</span>

                    <span className="featured-card-action">
                      READ MORE
                      <ArrowRight size={12} className="card-arrow" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          7. WHY CHOOSE NL HEALTHCARE SECTION
          (Distinct Architectural Flow â€” Non-Card UI)
          ======================================================== */}
      <section className="why-choose-section">
        <div className="why-choose-container">
          {/* Header Row */}
          <div className="why-choose-header">
            <span className="why-choose-eyebrow">THE NL HEALTHCARE DIFFERENCE</span>
            <h2 className="why-choose-title">WHY CHOOSE NL HEALTHCARE</h2>
            <p className="why-choose-subtitle">
              From hospital-grade equipment to compassionate in-home setup, discover what sets our patient care apart.
            </p>
          </div>

          {/* 4 Architectural Feature Pillars (Unified Flow â€” NOT generic detached cards) */}
          <div className="why-choose-pillars-wrap">
            <div className="why-choose-pillars-grid">
              {whyChooseReasons.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.num} className="why-choose-pillar">
                    <span className="pillar-num">{item.num}</span>

                    {/* Circular Icon Orb with Ambient Glow */}
                    <div
                      className="pillar-icon-pod"
                      style={{
                        background: item.iconBg,
                        boxShadow: `0 8px 22px -4px ${item.glowColor}`,
                      }}
                    >
                      <IconComponent size={26} className="pillar-icon" />
                    </div>

                    <h3 className="pillar-title">{item.title}</h3>
                    <p className="pillar-desc">{item.desc}</p>
                    <span className="pillar-tag">{item.tag}</span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Trust Assurance Bar */}
            <div className="why-choose-trust-bar">
              <div className="trust-item">
                <CheckCircle2 size={16} className="trust-icon" />
                <span>100% Sanitized & Hospital-Tested</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} className="trust-icon" />
                <span>Same-Day Express Pune Delivery</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} className="trust-icon" />
                <span>Free In-Home Demo & Training</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} className="trust-icon" />
                <span>Zero-Hassle Rentals & Pickup</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ========================================================
          9. PREMIUM SELECTIONS SECTION
          (Nebulizer 403 M, Pulse Ox Finger, Pulse Ox CMS 6000, C-PAP, BiPAP)
          ======================================================== */}
      <section className="premium-selections-section">
        <div className="premium-selections-container">
          {/* Header Row */}
          <div className="premium-selections-header">
            <div className="premium-header-left">
              <h2 className="premium-selections-title">Premium Selections</h2>
              <div className="premium-decor-bar"></div>
            </div>

            <Link href="/store/" className="premium-selections-view-all">
              <span>View All Selections</span>
              <ArrowRight size={14} className="view-all-arrow" />
            </Link>
          </div>

          {/* 5-Column Products Grid */}
          <div className="premium-selections-grid">
            {premiumSelections.map((product) => (
              <div key={product.id} className="premium-product-card">
                <Link href={product.href} className="premium-card-link">
                  {/* Badge */}
                  <span className="premium-card-badge">{product.badge}</span>

                  {/* Product Image Wrapper */}
                  <div className="premium-card-img-wrap">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="premium-card-img"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="premium-card-info">
                    <span className="premium-card-category">{product.category}</span>
                    <h3 className="premium-card-name" title={product.name}>
                      {product.name}
                    </h3>

                    {/* Action Button */}
                    <div className="premium-card-action">
                      <span className="premium-card-btn">
                        READ MORE
                        <ArrowRight size={14} className="btn-arrow" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          10. CARING FOR A LOVED ONE? (Expert Guidance & Direct Consultation - Architectural Strip)
          ======================================================== */}
      <section className="caring-banner-section" aria-label="Caring for a Loved One Consultation">
        {/* Top Decorative Gradient Accent Line */}
        <div className="caring-top-accent" aria-hidden="true" />

        <div className="caring-banner-container">
          <div className="caring-banner-layout">
            {/* Left Narrative & Trust Pillars */}
            <div className="caring-narrative-col">
              <h2 className="caring-title">
                Caring for a <span className="caring-title-accent">Loved One?</span>
              </h2>

              <p className="caring-subtitle">
                Choosing the right medical equipment for home recovery or senior care can feel overwhelming.
                Our Pune healthcare specialists provide one-on-one compassionate guidance to match your doctor&apos;s recommendations with comfort, safety, and care.
              </p>
            </div>

            {/* Right Action & Direct Contact Column */}
            <div className="caring-actions-col">
              <div className="caring-action-header">
                <div className="caring-status-indicator">
                  <span className="caring-pulse-dot" />
                  <span className="caring-status-text">Specialists Online • Quick Response</span>
                </div>
                <span className="caring-prompt-text">
                  Need help deciding between renting or buying?
                </span>
              </div>

              <div className="caring-actions-group">
                <a
                  href="https://wa.me/918380021469?text=Hello%20NL%20Healthcare%2C%20I%20need%20expert%20guidance%20on%20medical%20equipment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caring-whatsapp-btn"
                  title="Chat with our specialist on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="whatsapp-svg" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+918380021469"
                  className="caring-phone-btn"
                  title="Call NL Healthcare Pune"
                >
                  <PhoneCall size={16} className="phone-svg" />
                  <span>+91 9422324446</span>
                </a>
              </div>

              <div className="caring-reassurance-note">
                <ShieldCheck size={14} className="reassurance-icon" />
                <span>100% Free Guidance • Serving Pune &amp; PCMC • Zero Obligation</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ========================================================
          11. TRI-COLUMN CATALOG SHOWCASE SECTION
          (Featured Products | On Sale Products | All Products)
          ======================================================== */}
      <section className="catalog-showcase-section" aria-label="Product Catalog Highlights">
        <div className="catalog-showcase-container">
          <div className="catalog-showcase-grid">
            {/* Column 1: Featured Products */}
            <div className="catalog-showcase-col">
              <div className="showcase-col-header">
                <div className="showcase-col-title-wrap">
                  <h3 className="showcase-col-title">Featured Products</h3>
                  <span className="showcase-col-bar purple-bar" />
                </div>
                <Link href="/store/sales/" className="showcase-view-more">
                  <span>View All</span>
                  <ArrowRight size={12} className="showcase-view-arrow" />
                </Link>
              </div>

              <div className="showcase-items-list">
                {featuredShowcase.map((item) => (
                  <Link key={item.id} href={item.href} className="showcase-item-row">
                    <div className="showcase-thumb-wrap">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="showcase-thumb-img"
                      />
                    </div>
                    <div className="showcase-item-details">
                      <h4 className="showcase-item-name" title={item.name}>
                        {item.name}
                      </h4>
                      <span className="showcase-item-cat">{item.category}</span>
                    </div>
                    <ChevronRight size={14} className="showcase-item-arrow" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 2: On Sale Products */}
            <div className="catalog-showcase-col">
              <div className="showcase-col-header">
                <div className="showcase-col-title-wrap">
                  <h3 className="showcase-col-title">On Sale Products</h3>
                  <span className="showcase-col-bar orange-bar" />
                </div>
                <Link href="/store/sales/" className="showcase-view-more">
                  <span>View All</span>
                  <ArrowRight size={12} className="showcase-view-arrow" />
                </Link>
              </div>

              <div className="showcase-items-list">
                {onSaleShowcase.map((item) => (
                  <Link key={item.id} href={item.href} className="showcase-item-row">
                    <div className="showcase-thumb-wrap">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="showcase-thumb-img"
                      />
                    </div>
                    <div className="showcase-item-details">
                      <h4 className="showcase-item-name" title={item.name}>
                        {item.name}
                      </h4>
                      <span className="showcase-item-cat">{item.category}</span>
                    </div>
                    <ChevronRight size={14} className="showcase-item-arrow" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: All Products */}
            <div className="catalog-showcase-col">
              <div className="showcase-col-header">
                <div className="showcase-col-title-wrap">
                  <h3 className="showcase-col-title">All Products</h3>
                  <span className="showcase-col-bar amber-bar" />
                </div>
                <Link href="/store/icu-set-up/" className="showcase-view-more">
                  <span>View All</span>
                  <ArrowRight size={12} className="showcase-view-arrow" />
                </Link>
              </div>

              <div className="showcase-items-list">
                {allProductsShowcase.map((item) => (
                  <Link key={item.id} href={item.href} className="showcase-item-row">
                    <div className="showcase-thumb-wrap">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="showcase-thumb-img"
                      />
                    </div>
                    <div className="showcase-item-details">
                      <h4 className="showcase-item-name" title={item.name}>
                        {item.name}
                      </h4>
                      <span className="showcase-item-cat">{item.category}</span>
                    </div>
                    <ChevronRight size={14} className="showcase-item-arrow" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          12. FREQUENTLY ASKED QUESTIONS SECTION (Above Footer)
          ======================================================== */}
      <section className="home-faq-section" aria-label="Frequently Asked Questions">
        <div className="home-faq-container">
          <div className="home-faq-header">
            <span className="home-faq-pill">
              <HelpCircle size={13} />
              <span>Frequently Asked Questions</span>
            </span>
            <h2 className="home-faq-title">
              Common Questions About Medical Equipment Rental &amp; Sales in Pune
            </h2>
            <p className="home-faq-subtitle">
              Quick answers about hospital beds on rent, oxygen concentrators, wheelchairs, home ICU setups, and same-day delivery across Pune &amp; PCMC.
            </p>
          </div>

          <div className="home-faq-grid">
            {homeFaqItems.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <article
                  key={faq.question}
                  className={`home-faq-card ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span className="home-faq-q-wrap">
                      <span className="home-faq-num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="home-faq-question">{faq.question}</h3>
                    </span>
                    <ChevronDown
                      size={18}
                      className={`home-faq-chevron ${isOpen ? "rotated" : ""}`}
                    />
                  </button>
                  <div
                    className="home-faq-answer-wrap"
                    style={{ display: isOpen ? "block" : "none" }}
                  >
                    <p className="home-faq-answer">{faq.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <style>{`
          .home-faq-section {
            width: 100%;
            background: #f7f4fb;
            border-top: 1px solid rgba(76, 33, 141, 0.08);
            padding: 38px 0 46px;
          }
          .home-faq-container {
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            padding: 0 24px;
          }
          .home-faq-header {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 24px;
          }
          .home-faq-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #efe8fb;
            color: #4c218d;
            font-size: 11.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            padding: 5px 12px;
            border-radius: 9999px;
            margin-bottom: 10px;
          }
          .home-faq-title {
            font-size: 22px;
            font-weight: 800;
            color: #170d2b;
            margin: 0 0 8px;
            line-height: 1.28;
            letter-spacing: -0.3px;
          }
          .home-faq-subtitle {
            font-size: 13.5px;
            color: #5c516e;
            margin: 0;
            line-height: 1.55;
          }
          .home-faq-grid {
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .home-faq-card {
            background: #ffffff;
            border: 1px solid #e7dff3;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(31, 11, 62, 0.04);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .home-faq-card.is-open {
            border-color: #4c218d;
            box-shadow: 0 8px 20px rgba(76, 33, 141, 0.09);
          }
          .home-faq-trigger {
            width: 100%;
            background: transparent;
            padding: 15px 18px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            text-align: left;
            cursor: pointer;
          }
          .home-faq-q-wrap {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 0;
          }
          .home-faq-num {
            flex-shrink: 0;
            width: 28px;
            height: 28px;
            border-radius: 8px;
            background: #f3ecfc;
            color: #4c218d;
            font-size: 11.5px;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .home-faq-card.is-open .home-faq-num {
            background: #4c218d;
            color: #ffffff;
          }
          .home-faq-question {
            margin: 0;
            font-size: 14.5px;
            font-weight: 700;
            color: #1a1226;
            line-height: 1.4;
          }
          .home-faq-chevron {
            flex-shrink: 0;
            color: #6d5b88;
            transition: transform 0.22s ease, color 0.22s ease;
          }
          .home-faq-chevron.rotated {
            transform: rotate(180deg);
            color: #ea580c;
          }
          .home-faq-answer-wrap {
            padding: 0 18px 16px 58px;
          }
          .home-faq-answer {
            margin: 0;
            font-size: 13.5px;
            color: #4b425c;
            line-height: 1.62;
          }
          @media (max-width: 768px) {
            .home-faq-section {
              padding: 28px 0 34px;
            }
            .home-faq-container {
              padding: 0 16px;
            }
            .home-faq-title {
              font-size: 18px;
            }
            .home-faq-trigger {
              padding: 13px 14px;
            }
            .home-faq-question {
              font-size: 13.5px;
            }
            .home-faq-answer-wrap {
              padding: 0 14px 14px 14px;
            }
          }
        `}</style>
      </section>
    </>
  );
}
