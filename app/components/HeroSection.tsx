"use client";
import "../css/hero.css";

const sidebarCategories = [
  { icon: "🛏️", label: "Hospital Beds" },
  { icon: "♿", label: "Wheelchairs" },
  { icon: "🦽", label: "Walkers & Crutches" },
  { icon: "💉", label: "Diagnostics" },
  { icon: "🫁", label: "Respiratory Care" },
  { icon: "❤️", label: "BP Monitors" },
  { icon: "🦷", label: "Orthopaedic" },
  { icon: "🔬", label: "Medical Devices" },
  { icon: "🧴", label: "Patient Care" },
  { icon: "🩺", label: "Doctor Equipment" },
  { icon: "🏥", label: "Hospital Supplies" },
  { icon: "💊", label: "Health Accessories" },
];

export default function HeroSection() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-grid container" style={{ padding: "0 20px" }}>
          {/* Sidebar */}
          <aside className="hero-categories">
            <div className="hero-cat-title">
              <span>☰</span> All Categories
            </div>
            <ul className="hero-cat-list">
              {sidebarCategories.map((cat) => (
                <li key={cat.label}>
                  <a href="#">
                    <span className="cat-icon">{cat.icon}</span>
                    {cat.label}
                    <span className="arrow">›</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Banner */}
          <div className="hero-banner">
            <div className="hero-banner-decoration" />
            <div className="hero-banner-decoration2" />
            <div className="hero-banner-content">
              <span className="hero-badge">🏥 Trusted Since 2010</span>
              <p className="hero-tagline">HEAL IN UTMOST COMFORT AND</p>
              <h1 className="hero-title">
                FAMILY <span>CARE</span>
              </h1>
              <p className="hero-subtitle">
                Bringing Hospital-Grade Healthcare Home
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: "13.5px",
                  marginBottom: "22px",
                  lineHeight: 1.6,
                }}
              >
                Premium medical equipment, accessories & mobility aids —
                <br />
                delivered to your doorstep with care & compassion.
              </p>
              <div className="hero-actions">
                <button className="hero-btn-primary" id="hero-shop-now-btn">
                  🛒 Shop Now
                </button>
                <button className="hero-btn-secondary" id="hero-rentbuy-btn">
                  📦 Rent or Buy Today
                </button>
              </div>
            </div>
          </div>

          {/* Right promo cards */}
          <div className="hero-right">
            <div className="hero-promo-card" id="hero-promo-1">
              <span className="hero-promo-icon">🚚</span>
              <div className="hero-promo-text">
                <h4>Free Home Delivery</h4>
                <p>On orders above ₹999. Pan Pune delivery available.</p>
                <span className="promo-tag">FREE SHIPPING</span>
              </div>
            </div>
            <div className="hero-promo-card" id="hero-promo-2">
              <span className="hero-promo-icon">🏥</span>
              <div className="hero-promo-text">
                <h4>Hospital Grade Products</h4>
                <p>Certified, verified & trusted medical equipment.</p>
                <span className="promo-tag">CERTIFIED</span>
              </div>
            </div>
            <div className="hero-promo-card" id="hero-promo-3">
              <span className="hero-promo-icon">🔧</span>
              <div className="hero-promo-text">
                <h4>Rent & Buy Options</h4>
                <p>Flexible rental plans for short-term healthcare needs.</p>
                <span className="promo-tag">FLEXIBLE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Strip */}
        <div className="hero-info-strip">
          <div className="container">
            <div className="hero-info-item">
              <span className="info-icon">✅</span>
              <span>100% Genuine Products</span>
            </div>
            <div className="hero-info-item">
              <span className="info-icon">🚚</span>
              <span>Same Day Delivery in Pune</span>
            </div>
            <div className="hero-info-item">
              <span className="info-icon">🔄</span>
              <span>Easy Returns & Exchange</span>
            </div>
            <div className="hero-info-item">
              <span className="info-icon">📞</span>
              <span>24/7 Customer Support</span>
            </div>
            <div className="hero-info-item">
              <span className="info-icon">💳</span>
              <span>Secure Payment Gateway</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
