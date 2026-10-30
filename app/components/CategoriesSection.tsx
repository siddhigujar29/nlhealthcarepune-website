import Link from "next/link";
import "../css/categories.css";

const categories = [
  { icon: "🛏️", name: "Hospital Beds" },
  { icon: "♿", name: "Wheelchairs" },
  { icon: "🦽", name: "Walkers" },
  { icon: "❤️", name: "BP Monitors" },
  { icon: "🫁", name: "Nebulizers" },
  { icon: "🩸", name: "Pulse Oximeter" },
  { icon: "🔬", name: "Glucose Meter" },
  { icon: "🦷", name: "Orthopaedic" },
  { icon: "🧴", name: "Patient Care" },
  { icon: "🩹", name: "Wound Care" },
  { icon: "🛁", name: "Commode Chairs" },
  { icon: "🏋️", name: "Rehabilitation" },
];

export default function CategoriesSection() {
  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🏥 Browse By Category</div>
          <h2 className="section-title">
            Explore Our Most{" "}
            <span className="highlight">Trusted Healthcare</span> Categories
          </h2>
          <p className="section-subtitle">
            Find exactly what you need — from hospital beds and mobility aids to
            diagnostic tools and patient care essentials.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((cat, i) => (
            <Link href="#" key={cat.name} className="category-card" id={`cat-card-${i}`}>
              <div className="cat-card-icon-wrap">
                <span>{cat.icon}</span>
              </div>
              <div className="cat-card-name">{cat.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
