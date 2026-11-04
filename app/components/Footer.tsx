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
    { name: "Customer Testimonials", href: "#" },
    { name: "Contact & Support", href: "/contact-us/" },
  ],
  "Medical Categories": [
    { name: "Hospital Beds (Manual & Motorized)", href: "#" },
    { name: "Wheelchairs & Mobility Aids", href: "#" },
    { name: "Oxygen Concentrators & BiPAP", href: "#" },
    { name: "Digital BP & Pulse Monitors", href: "#" },
    { name: "Compressor & Mesh Nebulizers", href: "#" },
    { name: "Orthopaedic Belts & Supports", href: "#" },
  ],
  "Customer Support": [
    { name: "Rental Agreement Guide", href: "#" },
    { name: "Doorstep Setup & Demonstration", href: "#" },
    { name: "Fast Shipping & Returns", href: "#" },
    { name: "Frequently Asked Questions", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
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

            {/* Navigation Columns */}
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
