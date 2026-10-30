import Image from "next/image";
import Link from "next/link";
import "../css/footer.css";

const footerLinks = {
  "Quick Links": [
    "Home",
    "About Us",
    "Products",
    "Categories",
    "Blog",
    "Contact Us",
  ],
  "Categories": [
    "Hospital Beds",
    "Wheelchairs & Walkers",
    "BP Monitors",
    "Nebulizers",
    "Orthopaedic Supports",
    "Rehabilitation",
  ],
  "Customer Support": [
    "Track Your Order",
    "Return Policy",
    "Shipping Info",
    "FAQ",
    "Privacy Policy",
    "Terms & Conditions",
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand column */}
          <div className="footer-col">
            <div className="footer-brand-logo">
              <Image
                src="/assests/logo.png"
                alt="NL Healthcare Logo"
                width={130}
                height={60}
                style={{ height: "60px", width: "auto" }}
              />
            </div>
            <p className="footer-desc">
              NL Healthcare Pune is your trusted partner for high-quality medical
              equipment, accessories, and home healthcare solutions. We bring
              hospital-grade care to your home with ease, comfort & compassion.
            </p>

            {/* Newsletter */}
            <div className="footer-newsletter">
              <p>📬 Subscribe for latest offers & health tips!</p>
              <div className="newsletter-form">
                <input
                  type="email"
                  placeholder="Your email address"
                  id="footer-newsletter-email"
                />
                <button id="footer-subscribe-btn">Subscribe</button>
              </div>
            </div>

            {/* Social */}
            <div className="footer-social">
              <a href="#" className="footer-social-btn fb" title="Facebook" id="footer-fb">f</a>
              <a href="#" className="footer-social-btn ig" title="Instagram" id="footer-ig">📷</a>
              <a href="#" className="footer-social-btn yt" title="YouTube" id="footer-yt">▶</a>
              <a href="#" className="footer-social-btn wa" title="WhatsApp" id="footer-wa">💬</a>
              <a href="#" className="footer-social-btn tw" title="Twitter" id="footer-tw">𝕏</a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div className="footer-col" key={heading}>
              <h4>{heading}</h4>
              <ul className="footer-links">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            padding: "28px 0",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div className="footer-contact-item">
            <div className="footer-contact-icon">📍</div>
            <div className="footer-contact-text">
              <strong>Our Address</strong>
              Shop No. 12, NL Complex, FC Road,
              <br />
              Pune – 411005, Maharashtra
            </div>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">📞</div>
            <div className="footer-contact-text">
              <strong>Call Us</strong>
              +91 98765 43210
              <br />
              +91 87654 32109
            </div>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">⏰</div>
            <div className="footer-contact-text">
              <strong>Working Hours</strong>
              Mon – Sat: 9:00 AM – 8:00 PM
              <br />
              Sunday: 10:00 AM – 6:00 PM
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="footer-bottom">
        <div className="container">
          <p className="footer-copy">
            © 2024 <span>NL Healthcare Pune</span>. All Rights Reserved. Made
            with ❤️ for better healthcare.
          </p>
          <div className="footer-bottom-links">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Use</Link>
            <Link href="#">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
