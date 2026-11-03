import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Headphones,
  Building2,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Clock,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import ContactForm from "./ContactForm";
import "../css/contact.css";

export const metadata: Metadata = {
  title: "Contact Us | NL Healthcare Pune - Branches & Support Locations",
  description:
    "Get in touch with NL Healthcare Pune. Visit our 4 branch locations across Pune: Swargate (Regd Office), Aundh, Satara Road, and Ruby Hall Main. Call +91 83800 21469.",
};

interface BranchDetail {
  num: string;
  id: string;
  name: string;
  tag: string;
  accent: "station-purple" | "station-amber";
  address: string;
  phones: string[];
  email: string;
  mapUrl: string;
}

const branches: BranchDetail[] = [
  {
    num: "01",
    id: "regd-office",
    name: "Regd Office",
    tag: "Headquarters • Swargate",
    accent: "station-purple",
    address:
      "Survey No. 30, Laxmi Narayan Apartment, Velenkar Colony, Behind Laxmi Narayan Theatre, Swargate, Pune 411009",
    phones: ["8380-021916", "020 24420606", "9372664492"],
    email: "satararoad.nl@gmail.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Laxmi+Narayan+Apartment+Swargate+Pune+411009",
  },
  {
    num: "02",
    id: "aundh-branch",
    name: "Aundh Branch",
    tag: "West Pune Location",
    accent: "station-amber",
    address:
      "Shop No-4, Kings Square, Next to Indian Bank, Opposite Medipoint Hospital, New DP Road, Aundh, Pune 411007",
    phones: ["8380021467", "8380021468"],
    email: "aundhnlhealthcare@gmail.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kings+Square+New+DP+Road+Aundh+Pune+411007",
  },
  {
    num: "03",
    id: "satara-rd-branch",
    name: "Satara Rd Branch",
    tag: "Modi Plaza • Mukund Nagar",
    accent: "station-purple",
    address:
      "Shop No – 1, Modi Plaza, Laxmi – Narayan Theater Chowk, Satara Road, Mukund Nagar, Swargate, Pune-411009",
    phones: ["8380006105", "7722081464"],
    email: "panchami.nlhealthcare01@gmail.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Modi+Plaza+Satara+Road+Swargate+Pune+411009",
  },
  {
    num: "04",
    id: "ruby-hall-main",
    name: "Ruby Hall Main",
    tag: "Hospital & Clinical Desk",
    accent: "station-amber",
    address:
      "Ground Floor, Cancer Building, Ruby Hall Main, Pune-411009",
    phones: ["8380021470", "8380021469"],
    email: "sales.holisticllp@gmail.com",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ruby+Hall+Clinic+Pune+411009",
  },
];

export default function ContactPage() {
  return (
    <div className="contact-page-wrap">
      {/* ── 1. HERO BANNER (Same Transparent Overlay & Background as About Us) ── */}
      <section className="contact-hero-section">
        <div className="contact-hero-bg-wrapper">
          <Image
            src="/assests/website-image/about-us.png"
            alt="NL Healthcare Medical Solutions Pune"
            fill
            priority
            quality={90}
            className="contact-hero-bg-image"
          />
          <div className="contact-hero-overlay" />
        </div>

        <div className="contact-container">
          <div className="contact-hero-content">
           


            <h1 className="contact-hero-title">
              Get in Touch with NL Healthcare
            </h1>
            <p className="contact-hero-subtitle">
              We are here to help you from our multiple Pune locations. Reach out for turnkey hospital infrastructure, surgical apparatus, or home medical equipment rentals.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. QUICK CHANNELS CARDS (Clean Strip) ── */}
      <section className="quick-channels-section">
        <div className="contact-container">
          <div className="quick-channels-grid">
            <a href="tel:+918380021469" className="quick-channel-card">
              <div className="channel-icon-wrap channel-purple">
                <Phone size={20} />
              </div>
              <div className="channel-meta">
                <span className="channel-kicker">DIRECT HELPLINE</span>
                <h3 className="channel-title">+91 83800 21469</h3>
                <p className="channel-desc">Available 7 Days a Week • Pune &amp; PCMC</p>
              </div>
            </a>

            <a
              href="https://wa.me/918380021469?text=Hello%20NL%20Healthcare%2C%20I%20would%20like%20to%20inquire%20about%20medical%20equipment."
              target="_blank"
              rel="noopener noreferrer"
              className="quick-channel-card"
            >
              <div className="channel-icon-wrap channel-green">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <div className="channel-meta">
                <span className="channel-kicker">WHATSAPP CHAT</span>
                <h3 className="channel-title">Chat on WhatsApp</h3>
                <p className="channel-desc">Quick Equipment Consultation &amp; Photos</p>
              </div>
            </a>

            <a href="mailto:satararoad.nl@gmail.com" className="quick-channel-card">
              <div className="channel-icon-wrap channel-amber">
                <Mail size={20} />
              </div>
              <div className="channel-meta">
                <span className="channel-kicker">OFFICIAL EMAIL</span>
                <h3 className="channel-title">satararoad.nl@gmail.com</h3>
                <p className="channel-desc">Turnkey Proposals &amp; Formal Queries</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── 3. NL BRANCHES ADDRESS & CONTACT DETAILS (UNIQUE ARCHITECTURAL DIRECTORY - NO CARDS) ── */}
      <section className="branches-section">
        <div className="contact-container">
          <div className="section-head-center">
            <span className="section-tag-eyebrow">PUNE &amp; PCMC NETWORK</span>
            <h2 className="section-heading-main">NL BRANCHES ADDRESS &amp; CONTACT DETAILS</h2>
            <p className="section-subtitle-main">
              Visit our established physical centers across Pune for in-person medical equipment inspection, live demonstration, and turnkey infrastructure consultation.
            </p>
          </div>

          {/* Unique Non-Card Architectural Branch Directory */}
          <div className="branch-directory-showcase">
            {branches.map((branch) => (
              <div key={branch.id} className={`branch-station ${branch.accent}`}>
                <div className="station-top-meta">
                  <span className="station-num">{branch.num}</span>
                  <span className="station-tag">{branch.tag}</span>
                </div>

                <div className="station-header">
                  <div className="station-icon">
                    <Building2 size={18} />
                  </div>
                  <h3 className="station-name">{branch.name}</h3>
                </div>

                <div className="station-body">
                  <div className="station-info-row">
                    <MapPin size={15} className="station-info-icon" />
                    <p className="station-address">{branch.address}</p>
                  </div>

                  <div className="station-contacts">
                    {branch.phones.map((phone, idx) => (
                      <a
                        key={idx}
                        href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                        className="station-contact-link"
                      >
                        <Phone size={13} className="contact-icon-phone" />
                        <span>{phone}</span>
                      </a>
                    ))}

                    <a href={`mailto:${branch.email}`} className="station-contact-link link-email">
                      <Mail size={13} className="contact-icon-mail" />
                      <span>{branch.email}</span>
                    </a>
                  </div>
                </div>

                <div className="station-action-bar">
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="station-direction-btn"
                  >
                    <span>Get Directions in Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── 5. SEND US A MESSAGE SECTION (ATTRACTIVE MODERN HEALTHCARE CONSOLE) ── */}
      <section className="message-form-section">
        <div className="contact-container">
          <div className="message-form-grid">
            {/* Left Guidance & Trust Highlights */}
            <div className="form-guidance-col">
             
              <h2 className="guidance-heading">
                Send Us a Message
              </h2>

              <p className="guidance-desc">
                Whether you need immediate patient home recovery equipment in Pune, or want to consult on turnkey hospital infrastructure (MGPS, Modular OT, CSSD), our certified clinical specialists are here to assist.
              </p>

              {/* Visual Value Cards */}
              <div className="guidance-cards-stack">
                <div className="guidance-feature-card">
                  <div className="feature-icon-badge badge-amber">
                    <Truck size={17} />
                  </div>
                  <div className="feature-card-content">
                    <h4 className="feature-card-title">Express Same-Day Pune Dispatch</h4>
                    <p className="feature-card-desc">
                      Fast doorstep delivery &amp; technician setup for hospital beds, oxygen concentrators, and wheelchairs across Pune &amp; PCMC.
                    </p>
                  </div>
                </div>

                <div className="guidance-feature-card">
                  <div className="feature-icon-badge badge-purple">
                    <Building2 size={17} />
                  </div>
                  <div className="feature-card-content">
                    <h4 className="feature-card-title">Turnkey Hospital Feasibility</h4>
                    <p className="feature-card-desc">
                      Free preliminary site evaluation and technical drawings for centralized gas pipelines (MGPS) and cleanroom surgical theaters.
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct Hotline & WhatsApp Quick Connect */}
              <div className="guidance-live-contact-box">
                <div className="live-status-pill">
                  <span className="live-pulse-dot" />
                  <span>Live Coordination Desk • Available 7 Days a Week</span>
                </div>

                <div className="live-contact-actions">
                  <a href="tel:+918380021469" className="live-action-btn btn-call">
                    <PhoneCall size={16} />
                    <div className="live-btn-meta">
                      <span className="action-btn-kicker">Urgent Dispatch</span>
                      <strong className="action-btn-value">+91 83800 21469</strong>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/918380021469?text=Hello%20NL%20Healthcare%2C%20I%20want%20to%20inquire%20about%20medical%20equipment."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-action-btn btn-whatsapp"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <div className="live-btn-meta">
                      <span className="action-btn-kicker">WhatsApp Chat</span>
                      <strong className="action-btn-value">Instant Reply</strong>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Modern Interactive Form */}
            <ContactForm />
          </div>
        </div>
      </section>
      {/* ── 4. INTERACTIVE MAP SECTION ("FIND US") ── */}
      <section className="map-showcase-section">
        <div className="contact-container">
          <div className="map-showcase-wrapper">
            <div className="map-showcase-header">
              <div className="map-header-left">
                <div className="map-header-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="map-header-title">FIND US IN PUNE</h3>
                  <p className="map-header-subtitle">
                    Centralized across Swargate, Satara Road, Aundh, and Ruby Hall Clinic
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=NL+Healthcare+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="map-header-btn"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="map-iframe-container">
              <iframe
                title="NL Healthcare Pune Locations"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04360395356!2d73.79292671561578!3d18.524616452286915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c069415777bd%3A0xb35a0f8eb28cf33!2sSwargate%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
}
