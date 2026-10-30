"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "../css/navbar.css";

const navLinks = [
  { label: "Home", href: "/", active: true },
  {
    label: "Store",
    href: "#",
    dropdown: [
      "Hospital Furniture",
      "Mobility Aids",
      "Patient Care",
      "Orthopaedic",
      "Diagnostic Equipment",
      "Respiratory Care",
    ],
  },
  { label: "RENTALS", href: "#" },
  {
    label: "Product Category",
    href: "#",
    dropdown: [
      "Hospital Beds",
      "Wheelchairs",
      "Walkers & Crutches",
      "BP Monitors",
      "Nebulizers",
      "Pulse Oximeters",
    ],
  },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ── Topbar ── */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-left">
            <span className="topbar-info-item">
              <MapPin size={18} strokeWidth={2} />
              Survey No. 30, Laxmi Narayan Apartment, Velenkar Colony, Behind Laxmi Narayan Theatre, Swargate
            </span>
            <span className="topbar-divider" />
            <span className="topbar-info-item">
              <Phone size={18} strokeWidth={2} />
              8380-021916 &nbsp;|&nbsp; 020 24420606
            </span>
            <span className="topbar-divider" />
            <span className="topbar-info-item">
              <Mail size={18} strokeWidth={2} />
              satararoad.nl@gmail.com
            </span>
          </div>

          <div className="topbar-right">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              className="topbar-social-icon topbar-fb" title="Facebook" id="topbar-fb-link">
              <FaFacebookF size={12} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
              className="topbar-social-icon topbar-tw" title="Twitter / X" id="topbar-tw-link">
              <FaXTwitter size={12} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="topbar-social-icon topbar-ig" title="Instagram" id="topbar-ig-link">
              <FaInstagram size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Navbar — single row: Logo | Nav Links | Search | Actions ── */}
      <nav className="navbar">
        <div className="container navbar-inner">

          {/* Logo */}
          <Link href="/" className="navbar-logo">
            <Image
              src="/assests/logo.png"
              alt="NL Healthcare Logo"
              width={80}
              height={100}
              priority
            />
          </Link>

          {/* Nav Menu Links — centered absolutely in navbar */}
          <div className="navbar-center">
            <ul className="nav-menu-list" id="nav-menu-list">
              {navLinks.map((link) => (
                <li key={link.label} className="nav-menu-item">
                  <Link href={link.href}
                    className={`nav-menu-link${link.active ? " active" : ""}`}>
                    {link.label}
                    {link.dropdown && (
                      <span className="nav-dropdown-icon">
                        <ChevronDown size={12} strokeWidth={2.5} />
                      </span>
                    )}
                  </Link>
                  {link.dropdown && (
                    <div className="nav-dropdown">
                      {link.dropdown.map((item) => (
                        <Link key={item} href="#" className="nav-dropdown-link">
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Search */}
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search products..."
              id="navbar-search-input"
            />
            <button className="navbar-search-btn" id="navbar-search-btn">
              <Search size={17} strokeWidth={2.5} />
            </button>
          </div>

         

          {/* Hamburger */}
          <button className="hamburger" id="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  );
}
