import Link from "next/link";
import "../css/products.css";

type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  badge?: "HOT" | "NEW" | "SALE";
  emoji: string;
};

type ProductsSectionProps = {
  title: string;
  subtitle?: string;
  products: Product[];
  bgClass?: string;
  cols?: 4 | 5;
  sectionId?: string;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="stars">
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function ProductsSection({
  title,
  subtitle,
  products,
  bgClass = "",
  cols = 5,
  sectionId = "",
}: ProductsSectionProps) {
  return (
    <section className={`products-section ${bgClass}`} id={sectionId}>
      <div className="container">
        <div className="section-header-row">
          <div className="section-header-left">
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <Link href="#" className="view-all-btn" id={`view-all-${sectionId}`}>
            View All →
          </Link>
        </div>

        <div className={`products-grid${cols === 4 ? " four-col" : ""}`}>
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              id={`product-${product.id}`}
            >
              {/* Badge */}
              {product.badge && (
                <div className="product-card-badge">
                  <span
                    className={
                      product.badge === "HOT"
                        ? "badge-hot"
                        : product.badge === "NEW"
                        ? "badge-new"
                        : "badge-sale"
                    }
                  >
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="product-img-wrap">
                <div
                  style={{
                    fontSize: "72px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    minHeight: "140px",
                  }}
                >
                  {product.emoji}
                </div>
                <div className="product-actions-overlay">
                  <button className="product-action-icon" title="Wishlist">🤍</button>
                  <button className="product-action-icon" title="Quick View">👁️</button>
                  <button className="product-action-icon" title="Compare">⚖️</button>
                </div>
              </div>

              {/* Info */}
              <div className="product-info">
                <div className="product-category-tag">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <StarRating rating={product.rating} />
                  <span className="rating-count">({product.reviews})</span>
                </div>
                <div className="product-price-row">
                  <div>
                    <div className="product-price">{product.price}</div>
                    {product.originalPrice && (
                      <div className="product-price-original">
                        {product.originalPrice}
                      </div>
                    )}
                  </div>
                  <button className="add-to-cart-btn" id={`cart-btn-${product.id}`}>
                    🛒 Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Pre-configured product lists ===== */
export const bestSellingProducts: Product[] = [
  { id: 1, name: "Fowler Bed with ABS Panel – Hospital Grade", category: "Hospital Beds", price: "₹18,500", originalPrice: "₹22,000", rating: 5, reviews: 128, badge: "HOT", emoji: "🛏️" },
  { id: 2, name: "Manual Wheelchair – Foldable Lightweight", category: "Mobility Aids", price: "₹6,200", originalPrice: "₹7,500", rating: 4, reviews: 94, badge: "HOT", emoji: "♿" },
  { id: 3, name: "Omron BP Monitor Digital – Upper Arm", category: "Diagnostics", price: "₹2,150", originalPrice: "₹2,800", rating: 5, reviews: 210, badge: "NEW", emoji: "❤️" },
  { id: 4, name: "Philips Respironics Nebulizer Compressor", category: "Respiratory", price: "₹3,400", originalPrice: "₹4,200", rating: 4, reviews: 76, emoji: "🫁" },
  { id: 5, name: "Rollator Walker – Foldable with Seat", category: "Mobility Aids", price: "₹4,800", originalPrice: "₹5,500", rating: 5, reviews: 62, badge: "SALE", emoji: "🦽" },
];

export const featuredProducts: Product[] = [
  { id: 6, name: "Air Mattress – Anti Decubitus with Pump", category: "Patient Care", price: "₹4,200", originalPrice: "₹5,000", rating: 5, reviews: 88, badge: "NEW", emoji: "🛌" },
  { id: 7, name: "Commode Chair – Adjustable Height", category: "Mobility Aids", price: "₹1,850", originalPrice: "₹2,200", rating: 4, reviews: 55, emoji: "🪑" },
  { id: 8, name: "Pulse Oximeter – Fingertip SpO2 Monitor", category: "Diagnostics", price: "₹850", originalPrice: "₹1,100", rating: 5, reviews: 182, badge: "HOT", emoji: "🩸" },
  { id: 9, name: "Cervical Collar – Soft Foam Support", category: "Orthopaedic", price: "₹320", originalPrice: "₹450", rating: 4, reviews: 41, emoji: "🦷" },
];

export const premiumProducts: Product[] = [
  { id: 10, name: "CPAP Machine – ResMed AirSense 10", category: "Respiratory", price: "₹42,000", originalPrice: "₹48,000", rating: 5, reviews: 34, badge: "NEW", emoji: "💨" },
  { id: 11, name: "ECG Machine – 12 Lead Portable", category: "Cardiac Care", price: "₹28,500", originalPrice: "₹34,000", rating: 5, reviews: 19, emoji: "💓" },
  { id: 12, name: "Glucose Monitor – Freestyle Libre 3", category: "Diagnostics", price: "₹3,850", originalPrice: "₹4,500", rating: 5, reviews: 146, badge: "HOT", emoji: "🔬" },
  { id: 13, name: "Electric Hospital Bed – ICU Grade", category: "Hospital Beds", price: "₹65,000", originalPrice: "₹75,000", rating: 5, reviews: 12, emoji: "🏥" },
];

export const guestProducts: Product[] = [
  { id: 14, name: "Examination Table – Foldable", category: "Furniture", price: "₹8,500", originalPrice: "₹10,000", rating: 4, reviews: 28, emoji: "🩺" },
  { id: 15, name: "Elbow Crutches – Adjustable Aluminium", category: "Mobility Aids", price: "₹980", originalPrice: "₹1,200", rating: 4, reviews: 67, badge: "SALE", emoji: "🦯" },
  { id: 16, name: "Steam Inhaler – Vaporizer Face Mask", category: "Respiratory", price: "₹750", originalPrice: "₹950", rating: 4, reviews: 93, emoji: "💧" },
  { id: 17, name: "Lumbar Support Belt – Magnetic", category: "Orthopaedic", price: "₹680", originalPrice: "₹850", rating: 4, reviews: 112, badge: "NEW", emoji: "🎽" },
  { id: 18, name: "Blood Pressure Wrist Monitor", category: "Diagnostics", price: "₹1,650", originalPrice: "₹2,000", rating: 4, reviews: 78, emoji: "⌚" },
];
