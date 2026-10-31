"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Bed,
  Activity,
  Wind,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import "../css/hero.css";

const slides = [
  {
    id: 1,
    image: "/assets/website-images/banner-walker.png",
    title: "Bringing Hospital-Grade Care Home",
    subtitle: "Rent or Buy with Ease",
    tag: "Respiratory & Patient Care",
    href: "#",
  },
  {
    id: 2,
    image: "/website-images/banner-electric-wheelchair.png",
    title: "Freedom in Every Step",
    subtitle: "Rent or Own with Confidence",
    tag: "Mobility & Wheelchairs",
    href: "#",
  },
  {
    id: 3,
    image: "/website-images/banner-medical-air-bed.png",
    title: "Get The Best Equipment",
    subtitle: "Rent or Buy – Upgrade Your Care",
    tag: "ICU & Diagnostics",
    href: "#",
  },
];

const categoriesData = [
  {
    id: "beds",
    name: "Hospital Beds & Furniture",
    icon: Bed,
    badge: "Rent / Buy",
    color: "#5c2ba8",
    subcategories: [
      "Motorized ICU Beds",
      "Semi-Fowler Beds",
      "Air Mattresses",
      "Overbed Tables",
    ],
  },
  {
    id: "mobility",
    name: "Wheelchairs & Mobility",
    icon: Activity,
    badge: "Popular",
    color: "#059669",
    subcategories: [
      "Folding Wheelchairs",
      "Electric Wheelchairs",
      "Commode Chairs",
      "Adult Walkers",
    ],
  },
  {
    id: "respiratory",
    name: "Respiratory & Oxygen",
    icon: Wind,
    badge: "24/7 Delivery",
    color: "#d97706",
    subcategories: [
      "Oxygen Concentrators",
      "BiPAP & CPAP Units",
      "Mesh Nebulizers",
      "Oxygen Cylinders",
    ],
  },
  {
    id: "diagnostics",
    name: "Patient Monitoring",
    icon: Stethoscope,
    badge: "Certified",
    color: "#2563eb",
    subcategories: [
      "Multipara Monitors",
      "Digital BP Monitors",
      "Pulse Oximeters",
      "Suction Machines",
    ],
  },
  {
    id: "ortho",
    name: "Orthopaedic Supports",
    icon: ShieldCheck,
    badge: "Best Care",
    color: "#dc2626",
    subcategories: [
      "Lumbar Belts",
      "Knee Braces",
      "Cervical Collars",
      "Walking Crutches",
    ],
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-slide effect (every 4.5 seconds)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section className="hero-section">
      {/* ── 1. TOP PANORAMIC BANNER (Compact & Slightly Reduced Size) ── */}
      <div className="container top-banner-container">
        <div className="top-banner-card">
          <Image
            src="/assests/website-image/nl_healthcare_cover-img.jpg"
            alt="NL Healthcare - Heal in Utmost Comfort and Family Care"
            width={1200}
            height={50}
            priority
            className="top-banner-img"
            sizes="(max-width: 1200px) 100vw, 1180px"
          />
        </div>
      </div>

      {/* ── 2. TWO-COLUMN HERO (Left: Interactive Slider | Right: Categories & Subcategories) ── */}
      <div className="container hero-main-container">
        <div className="hero-split-grid">
          {/* ── LEFT: SLIDER ── */}
          <div
            className="hero-slider-wrap"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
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
                      width={1024}
                      height={682}
                      priority={idx === 0}
                      className="slide-image"
                      sizes="(max-width: 900px) 100vw, 60vw"
                    />
                  </Link>
                </div>
              ))}
            </div>

            {/* Slider Navigation Arrows */}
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

            {/* Bottom Slider Controls */}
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
              <div className="slider-counter">
                <span>0{currentSlide + 1}</span> / 0{slides.length}
              </div>
            </div>
          </div>

          {/* ── RIGHT: CATEGORIES & SUBCATEGORIES ── */}
          <div className="hero-categories-wrap">
            <div className="categories-card">
              {/* Card Header */}
              <div className="categories-header">
                <div className="categories-title-wrap">
                  <div className="cat-icon-badge">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h3 className="categories-title">Medical Categories</h3>
                    <p className="categories-subtitle">Buy or Rent Hospital-Grade Equipment</p>
                  </div>
                </div>
                <Link href="#" className="categories-view-all">
                  <span>View All</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Categories & Subcategories List */}
              <div className="categories-accordion-list">
                {categoriesData.map((cat, idx) => {
                  const IconComp = cat.icon;
                  const isSelected = activeCategory === idx;

                  return (
                    <div
                      key={cat.id}
                      className={`cat-accordion-item ${isSelected ? "is-open" : ""}`}
                      onMouseEnter={() => setActiveCategory(idx)}
                    >
                      <div
                        className="cat-item-header"
                        onClick={() => setActiveCategory(idx)}
                      >
                        <div className="cat-header-left">
                          <div
                            className="cat-item-icon-box"
                            style={{
                              backgroundColor: isSelected
                                ? cat.color
                                : "rgba(92, 43, 168, 0.08)",
                              color: isSelected ? "#ffffff" : cat.color,
                            }}
                          >
                            <IconComp size={16} />
                          </div>
                          <span className="cat-item-name">{cat.name}</span>
                        </div>
                        <div className="cat-header-right">
                          <span className="cat-item-badge">{cat.badge}</span>
                          <ChevronRight
                            size={14}
                            className={`cat-arrow ${isSelected ? "rotated" : ""}`}
                          />
                        </div>
                      </div>

                      {/* Subcategories Tags */}
                      <div className="cat-subcategories-body">
                        <div className="subcat-tags-grid">
                          {cat.subcategories.map((sub) => (
                            <Link key={sub} href="#" className="subcat-pill">
                              <span>{sub}</span>
                              <ArrowRight size={11} className="subcat-arrow" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Card Footer: Quick Booking Helpline */}
              <div className="categories-footer-strip">
                <div className="cat-footer-info">
                  <PhoneCall size={14} className="cat-phone-icon" />
                  <span>
                    Need immediate equipment in Pune? Call:{" "}
                    <strong>+91 83800 21469</strong>
                  </span>
                </div>
                <Link href="#" className="cat-enquire-btn">
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
