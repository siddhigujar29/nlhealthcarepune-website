import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  MapPin,
  HeartPulse,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import CoreSolutionsAccordion from "../components/FaqAboutUs";
import "../css/about.css";

export const metadata: Metadata = {
  title: "About Us | NL Healthcare Pune - Healthcare Solutions & Infrastructure",
  description:
    "Founded in 2012, NL Healthcare is a pioneering joint venture between the Nyati Group and the Lahoti Group, delivering advanced healthcare infrastructure, medical equipment, and turnkey hospital solutions in Pune and across India.",
};

const keyCollaborations = [
  {
    num: "01",
    tag: "District Authority",
    authority: "Pune Zilla Parishad",
    desc: "Supplied advanced cancer screening devices to support early diagnosis and treatment.",
  },
  {
    num: "02",
    tag: "Municipal Corporation",
    authority: "Pune Municipal Corporation",
    desc: "Delivered sonography machines and cancer screening devices as part of the city's public health enhancement programs.",
  },
  {
    num: "03",
    tag: "Civil Healthcare",
    authority: "Satara Civil Hospital",
    desc: "Executed a turnkey supply of hospital equipment and furniture, tailored to meet regional healthcare demands.",
  },
];

const governmentHospitals = [
  {
    num: "01",
    state: "Bihar",
    name: "Government Hospital, Bhojpur, Bihar",
    detail: "Supplied turnkey project (PTS, OT, LAUNDRY, CSSD, ETC)",
  },
  {
    num: "02",
    state: "Bihar",
    name: "Government Hospital, Munger, Bihar",
  },
  {
    num: "03",
    state: "Bihar",
    name: "Government Hospital, Jalgaon, Bihar",
  },
  {
    num: "04",
    state: "Maharashtra",
    name: "Government Hospital, Satara",
    status: "Upcoming Project",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page-wrap">
      {/* ── 1. HERO BANNER (Image Background with Transparent Overlay) ── */}
      <section className="about-hero-section">
        <div className="about-hero-bg-wrapper">
          <Image
            src="/assests/website-image/about-us.png"
            alt="NL Healthcare Medical Infrastructure"
            fill
            priority
            quality={90}
            className="about-hero-bg-image"
          />
          <div className="about-hero-overlay" />
        </div>

        <div className="about-container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About NL Healthcare</h1>
            <p className="about-hero-subtitle">
              Pioneering hospital-grade healthcare infrastructure, turnkey medical engineering, and trusted home recovery solutions in Pune and across India.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. OUR STORY & STRATEGIC VENTURE (Authentic Content from Old Site) ── */}
      <section className="about-story-section">
        <div className="about-container">
          <div className="about-story-grid">
            <div className="story-left-col">
              <span className="story-lead-badge">
                <HeartPulse size={13} />
                <span>ABOUT NL HEALTHCARE</span>
              </span>

              <h2 className="story-heading">
                A Strategic Union of <span>Engineering Excellence</span> &amp; Clinical Expertise
              </h2>

              <div className="story-paragraphs">
                <p className="story-p">
                  Founded in <strong>2012</strong>, <strong>NL Healthcare</strong> is a leading name in the <strong>Healthcare Solutions &amp; Medical Equipment</strong> industry, proudly headquartered in <strong>Pune, Maharashtra, India</strong>. As a trusted provider of healthcare infrastructure, we are dedicated to delivering <strong>innovation, quality, and accessibility</strong> to both institutions and individuals.
                </p>

                <p className="story-p">
                  <strong>NL Healthcare</strong> is a pioneering venture born from the strategic collaboration between two renowned entities — the <strong>Nyati Group</strong> and the <strong>Lahoti Group</strong>. This partnership merges the Nyati Group’s extensive expertise in <strong>construction, hospitality, and healthcare infrastructure</strong> with the Lahoti Group’s strong background in <strong>surgical equipment and healthcare solutions</strong>.
                </p>
              </div>
            </div>

            {/* Right Side Full Image Showcase */}
            <div className="story-right-col">
              <div className="story-image-card">
                <div className="story-image-frame">
                  <Image
                    src="/assests/website-image/about-us-section.png"
                    alt="NL Healthcare Medical Solutions & Equipment"
                    width={1774}
                    height={887}
                    className="story-main-img"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>


          {/* Full-width Paragraph Displayed Under Image & Story Grid */}
          <div className="story-bottom-fullwidth">
            <p className="story-p story-p-fullwidth">
              Operating under the unified brand name <strong>&quot;NL Healthcare&quot;</strong>, the company is focused on providing <strong>cutting-edge healthcare products and turnkey solutions</strong> designed to meet the highest standards of functionality and reliability. Our offerings are available on both <strong>purchase and rental</strong> bases, making quality healthcare more <strong>accessible and affordable</strong> for a wide range of clients.
            </p>
          </div>
        </div>
       
      </section >


    {/* ── 3. OUR FOUNDING GROUPS (UNIQUE NON-CARD ARCHITECTURAL DUAL-PILLAR HERITAGE) ── */ }
    < section className
      = "founding-heritage-section" >
      <div className="about-container">
        <div className="section-header-center">
          <span className="section-eyebrow">LEADERSHIP &amp; STRATEGIC ALLIANCE</span>
          <h2 className="section-title">OUR FOUNDING GROUPS</h2>
          <p className="section-subtitle fullwidth-subtitle">
            The strategic convergence of two industry leaders, combining monumental construction &amp; infrastructure capability with over a decade of clinical surgical equipment leadership.
          </p>
        </div>

        {/* Architectural Non-Card Split Stream (Strictly Authentic Text from Old Site, No Added Extra Data) */}
        <div className="heritage-stream-wrapper">
          <div className="heritage-stream-grid">
            {/* Pillar 01: The Nyati Group */}
            <div className="heritage-stream-col nyati-stream">
              <span className="heritage-watermark-num">01</span>

              <div className="heritage-col-header">
                <div className="heritage-icon-disc">
                  <Building2 size={22} />
                </div>
                <div className="heritage-title-meta">
                  <span className="heritage-domain-tag">INFRASTRUCTURE &amp; SCALE</span>
                  <h3 className="heritage-group-heading">The Nyati Group</h3>
                  <p className="heritage-leader-line">
                    Led by <strong>Mr. Nitin Nyati</strong>
                  </p>
                </div>
              </div>

              <div className="heritage-col-body">
                <p className="heritage-narrative">
                  The <strong>Nyati Group</strong>, led by <strong>Mr. Nitin Nyati</strong>, has established a strong reputation for excellence across <strong>contracting, building construction, hospitality, and healthcare sectors</strong>.
                </p>
              </div>
            </div>

            {/* Central Divider Pillar */}
            <div className="heritage-center-junction">
              <div className="junction-line-top" />
              <div className="junction-dot" />
              <div className="junction-line-bottom" />
            </div>

            {/* Pillar 02: The Lahoti Group */}
            <div className="heritage-stream-col lahoti-stream">
              <span className="heritage-watermark-num">02</span>

              <div className="heritage-col-header">
                <div className="heritage-icon-disc">
                  <Stethoscope size={22} />
                </div>
                <div className="heritage-title-meta">
                  <span className="heritage-domain-tag">SURGICAL &amp; CLINICAL NETWORK</span>
                  <h3 className="heritage-group-heading">The Lahoti Group</h3>
                  <p className="heritage-leader-line">
                    Under the leadership of <strong>Mr. Tushar Lahoti</strong>
                  </p>
                </div>
              </div>

              <div className="heritage-col-body">
                <p className="heritage-narrative">
                  The <strong>Lahoti Group</strong>, under the leadership of <strong>Mr. Tushar Lahoti</strong>, brings over a decade of experience in supplying high-quality <strong>surgical equipment</strong> to renowned hospitals such as <strong>Ruby Hall Clinic, Jehangir Hospital, Deenanath Mangeshkar Hospital, Sancheti Hospital</strong>, and many others across <strong>Pune and PCMC</strong>, operating under the brand <strong>Doctor &amp; Patient World</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Non-Card Convergence Strip: Authentic 2012 Alliance Text */}
          <div className="heritage-convergence-strip">
            <div className="convergence-accent-bar" />
            <div className="convergence-inner">
              <div className="convergence-lead-icon">
                <ShieldCheck size={26} />
              </div>
              <div className="convergence-text-block">
                <h4 className="convergence-title">
                  The Foundation of NL Healthcare (2012)
                </h4>
                <p className="convergence-desc">
                  In <strong>2012</strong>, the collaboration between these two industry leaders led to the formation of <strong>NL Healthcare</strong> — a company now serving a diverse and growing client base with <strong>innovative healthcare infrastructure and medical equipment solutions</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section >

    {/* ── 4. OUR CORE SOLUTIONS (INTERACTIVE FAQ-STYLE ACCORDION) ── */ }
    < section className = "core-solutions-section" >
      <div className="about-container">
        <div className="section-header-center">
          <span className="section-eyebrow">HOSPITAL INFRASTRUCTURE</span>
          <h2 className="section-title">OUR CORE SOLUTIONS</h2>
          <p className="section-subtitle fullwidth-subtitle">
            NL Healthcare offers a comprehensive suite of advanced healthcare infrastructure solutions, designed to meet the needs of modern medical facilities. Our offerings are tailored for hospitals, nursing homes, physiotherapy clinics, and government institutions alike.
          </p>
        </div>

        <CoreSolutionsAccordion />
      </div>
      </section >

    {/* ── 5. GOVERNMENT PROJECTS & COLLABORATIONS (UNIQUE EDITORIAL MILESTONE STREAM — STRICTLY NO CARDS) ── */ }
    < section className = "gov-projects-section" >
      <div className="about-container">
        <div className="section-header-center">
          <span className="section-eyebrow">PUBLIC HEALTHCARE CONTRIBUTION</span>
          <h2 className="section-title">OUR GOVERNMENT PROJECTS &amp; COLLABORATIONS</h2>
          <p className="section-subtitle fullwidth-subtitle">
            NL Healthcare is proud to contribute to India&apos;s public healthcare system through its involvement in several prestigious government healthcare initiatives. Our turnkey projects and equipment supplies span across multiple districts and states, reinforcing our commitment to accessible, high-quality healthcare infrastructure.
          </p>
        </div>

        {/* Unique Non-Card Architectural Civic Track */}
        <div className="civic-milestone-grid">
          {/* Stream 1: Key Government Collaborations */}
          <div className="civic-stream stream-purple">
            <div className="civic-stream-header">
              <div className="civic-stream-icon">
                <MapPin size={20} />
              </div>
              <div>
                <span className="civic-stream-kicker">MUNICIPAL &amp; DISTRICT LEVEL</span>
                <h3 className="civic-stream-title">Key Government Collaborations</h3>
              </div>
            </div>

            <div className="civic-timeline">
              <div className="civic-timeline-track" />

              {keyCollaborations.map((collab) => (
                <div key={collab.num} className="civic-timeline-node">
                  <div className="timeline-marker">
                    <span className="marker-num">{collab.num}</span>
                  </div>
                  <div className="timeline-body">
                    <div className="timeline-head-row">
                      <h4 className="timeline-authority">{collab.authority}</h4>
                      <span className="timeline-badge">{collab.tag}</span>
                    </div>
                    <p className="timeline-desc">{collab.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stream 2: Government Medical Colleges & Hospitals */}
          <div className="civic-stream stream-amber">
            <div className="civic-stream-header">
              <div className="civic-stream-icon">
                <Building2 size={20} />
              </div>
              <div>
                <span className="civic-stream-kicker">STATE MEDICAL INSTITUTIONS</span>
                <h3 className="civic-stream-title">Government Medical Colleges &amp; Hospitals</h3>
              </div>
            </div>

            <div className="civic-timeline">
              <div className="civic-timeline-track" />

              {governmentHospitals.map((hosp) => (
                <div key={hosp.num} className="civic-timeline-node">
                  <div className="timeline-marker">
                    <span className="marker-num">{hosp.num}</span>
                  </div>
                  <div className="timeline-body">
                    <div className="timeline-head-row">
                      <h4 className="timeline-authority">{hosp.name}</h4>
                      {hosp.status ? (
                        <span className="timeline-badge badge-upcoming">{hosp.status}</span>
                      ) : (
                        <span className="timeline-badge">{hosp.state}</span>
                      )}
                    </div>
                    {hosp.detail && <p className="timeline-desc">{hosp.detail}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </section >

    {/* ── 6. DUAL HEALTHCARE GATEWAY (UNIQUE INTERACTIVE LAUNCHPAD UI) ── */ }
    < section className = "unique-cta-gateway-section" >
      {/* Subtle architectural ambient glows */ }
      < div className = "gateway-ambient-glow glow-left" />
        <div className="gateway-ambient-glow glow-right" />

        <div className="about-container">
          

          {/* Unifying Central Hotline Strip */}
          <div className="gateway-hotline-bar">
            <div className="hotline-left">
              <div className="hotline-icon-disc">
                <PhoneCall size={18} />
              </div>
              <div>
                <h4 className="hotline-title">Need Immediate Assistance or Emergency Equipment Dispatch?</h4>
                <p className="hotline-subtitle">Direct Pune Coordination Helpline • Available 7 Days a Week</p>
              </div>
            </div>

            <div className="hotline-actions">
              <a href="tel:+918380021469" className="hotline-call-btn">
                <PhoneCall size={15} />
                <span>+91 83800 21469</span>
              </a>
              <a href="tel:02024420606" className="hotline-landline-btn">
                <span>020 24420606</span>
              </a>
            </div>
          </div>
        </div>
      </section >
    </div >
  );
}
