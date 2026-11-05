import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import "../css/footer.css";

const footerNav = {
  "Quick Links": [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us/" },
    { name: "Rental Services", href: "/store/" },
    { name: "All Products", href: "/store/" },
    { name: "Contact & Support", href: "/contact-us/" },
  ],
  "Medical Categories": [
    { name: "Hospital Beds (Manual & Motorized)", href: "/product-category/hospital-beds/" },
    { name: "Wheelchairs & Mobility Aids", href: "/product-category/wheel-chairs/" },
    { name: "Oxygen Concentrators & BiPAP", href: "/product-category/oxygen-theraphy-respiratory/" },
    { name: "Digital BP & Pulse Monitors", href: "/store/" },
    { name: "Compressor & Mesh Nebulizers", href: "/store/" },
    { name: "Orthopaedic Belts & Supports", href: "/store/" },
  ],
};

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* ── MAIN FOOTER CONTENT ── */}
      <div className="footer-main-area">
        <div className="container">
          <div className="footer-columns-grid">
            {/* Brand Column */}
            <div className="footer-brand-col">
              <div className="footer-logo-badge">
                <Image
                  src="/assests/logo.png"
                  alt="NL Healthcare Logo"
                  width={140}
                  height={65}
                  className="footer-brand-logo"
                  priority
                />
              </div>

              <p className="footer-about-text">
                <strong>NL Healthcare Pune</strong> Trusted Partner in Healthcare Solutions
                From home healthcare to ICU units and physiotherapy gear —
                we’ve got the latest equipment to support every step of your health journey.
              </p>

              {/* Social Icons */}
              <div className="footer-social-wrapper">
                <span className="footer-social-label">FOLLOW US:</span>
                <div className="footer-social-links">
                  <a
                    href="https://wa.me/918380021916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-circle wa"
                    title="WhatsApp"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp size={15} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-circle fb"
                    title="Facebook"
                    aria-label="Facebook"
                  >
                    <FaFacebookF size={14} />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-circle tw"
                    title="Twitter / X"
                    aria-label="Twitter / X"
                  >
                    <FaXTwitter size={14} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-circle ig"
                    title="Instagram"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={14} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-circle yt"
                    title="YouTube"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Columns (Quick Links & Medical Categories) */}
            {Object.entries(footerNav).map(([heading, items]) => (
              <div key={heading} className="footer-links-col">
                <h4 className="footer-col-heading">
                  <span>{heading}</span>
                </h4>
                <ul className="footer-links-list">
                  {items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="footer-nav-link">
                        <ChevronRight size={13} className="link-chevron" />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* 4th Column: Location Map */}
            <div className="footer-links-col footer-map-col">
              <h4 className="footer-col-heading">
                <span>Location Map</span>
              </h4>
              <div className="footer-map-card">
                <div className="footer-map-iframe-wrap">
                  <iframe
                    title="NL Healthcare Pune Swargate Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04360395356!2d73.79292671561578!3d18.524616452286915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c069415777bd%3A0xb35a0f8eb28cf33!2sSwargate%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="footer-map-iframe"
                  />
                </div>
                <div className="footer-map-info">
                  <p className="footer-map-addr">
                    📍 Survey No. 30, Laxmi Narayan Apartment, Swargate, Pune - 411037
                  </p>
                  <a
                    href="https://maps.google.com/?q=Survey+No.+30,+Laxmi+Narayan+Apartment,+Swargate,+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-map-directions-btn"
                  >
                    <span>View on Google Maps</span>
                    <ChevronRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── COPYRIGHT & BOTTOM BAR ── */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <p className="footer-copyright-text">
            &copy; 2026 <strong className="brand-accent">NL Healthcare Pune</strong>. All Rights Reserved. Serving Pune for healthier living.
          </p>
        </div>
      </div>
    </footer>
  );
}
