import "../css/banner.css";

export function MissionSection() {
  return (
    <section className="mission-section">
      <div className="container">
        <div className="mission-inner">
          <span className="mission-emoji">💚</span>
          <h2 className="mission-title">
            ✨ Experience{" "}
            <span className="orange">Trusted Comfort,</span>
            <br />
            <span className="green">Embrace Compassionate Care</span>
          </h2>
          <p className="mission-desc">
            At NL Healthcare Pune, we understand that every patient deserves dignity,
            comfort, and the best medical support. Our mission is to provide premium,
            hospital-grade healthcare products that bring healing right to your home —
            with love, care, and professional expertise.
          </p>
          <div className="mission-btns">
            <button className="mission-btn-primary" id="mission-products-btn">
              🛒 Explore Products
            </button>
            <button className="mission-btn-outline" id="mission-contact-btn">
              📞 Talk to an Expert
            </button>
          </div>

          <div className="mission-stats">
            <div className="mission-stat">
              <div className="mission-stat-num">10K+</div>
              <div className="mission-stat-label">Happy Customers</div>
            </div>
            <div className="mission-stat">
              <div className="mission-stat-num">500+</div>
              <div className="mission-stat-label">Products</div>
            </div>
            <div className="mission-stat">
              <div className="mission-stat-num">14+</div>
              <div className="mission-stat-label">Years Experience</div>
            </div>
            <div className="mission-stat">
              <div className="mission-stat-num">50+</div>
              <div className="mission-stat-label">Brands</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  const features = [
    {
      icon: "🏆",
      iconClass: "orange",
      title: "Trusted & Secure",
      desc: "Over 14 years of delivering genuine, certified medical equipment to thousands of families.",
    },
    {
      icon: "🤝",
      iconClass: "purple",
      title: "Personalized Service",
      desc: "Our expert team helps you choose the right equipment tailored to your specific healthcare needs.",
    },
    {
      icon: "✅",
      iconClass: "blue",
      title: "Authentic Products",
      desc: "100% genuine products from authorized brands with full warranty and after-sales support.",
    },
    {
      icon: "🚀",
      iconClass: "green",
      title: "Express Delivery",
      desc: "Same-day delivery within Pune. Fast and reliable shipping across Maharashtra.",
    },
  ];

  return (
    <section className="why-section">
      <div className="container">
        <div className="section-header" style={{ textAlign: "center", marginBottom: "0" }}>
          <div
            className="section-badge"
            style={{ marginBottom: "10px", display: "inline-flex" }}
          >
            ⭐ Why Choose Us
          </div>
          <h2 className="section-title">
            WHY CHOOSE{" "}
            <span className="highlight">NL HEALTHCARE</span>
          </h2>
          <p className="section-subtitle">
            We go beyond selling products — we provide complete healthcare solutions
            with expertise, care, and commitment.
          </p>
        </div>

        <div className="why-grid">
          {features.map((f, i) => (
            <div className="why-card" key={i} id={`why-card-${i}`}>
              <div className={`why-icon ${f.iconClass}`}>{f.icon}</div>
              <h3 className="why-title">{f.title}</h3>
              <p className="why-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABannerSection() {
  return (
    <section className="cta-banner-section">
      <div className="container">
        <div className="cta-banner-inner">
          <div className="cta-banner-text">
            <h2>
              <span className="cta-banner-emoji">💛</span> Caring for a Loved
              One?
            </h2>
            <p>
              Get expert guidance on the right medical equipment for home care.
              We offer free consultation and doorstep demos in Pune.
            </p>
          </div>
          <button className="cta-banner-btn" id="cta-consult-btn">
            📞 Book Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
