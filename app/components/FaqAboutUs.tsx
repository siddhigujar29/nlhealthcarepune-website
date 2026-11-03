"use client";

import React, { useState } from "react";
import {
  Wind,
  BedDouble,
  Bell,
  Sparkles,
  Send,
  Package,
  Layers,
  Plus,
  Minus,
} from "lucide-react";

interface SolutionItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  points?: string[];
  note?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const solutionsData: SolutionItem[] = [
  {
    id: "mgps",
    num: "01",
    title: "Medical Gas Pipeline Systems (MGPS)",
    desc: "We provide complete design, supply, and installation of centralized medical gas systems — including oxygen, vacuum, compressed air, and other medical gases — strictly adhering to international safety and quality standards.",
    icon: Wind,
  },
  {
    id: "modular-ot",
    num: "02",
    title: "Modular Operation Theaters",
    desc: "Our state-of-the-art modular OTs feature:",
    points: [
      "Integrated wall panels",
      "Laminar airflow systems",
      "HEPA filters",
      "Anti-bacterial surfaces",
      "Seamless construction",
    ],
    note: "These features ensure optimal infection control and surgical efficiency.",
    icon: BedDouble,
  },
  {
    id: "nurse-call",
    num: "03",
    title: "Nurse Call Systems",
    desc: "We implement intelligent nurse call systems that:",
    points: [
      "Improve patient-nurse communication",
      "Enhance emergency response times",
      "Offer real-time patient monitoring",
    ],
    note: "Ideal for high-performance hospital environments.",
    icon: Bell,
  },
  {
    id: "laundry",
    num: "04",
    title: "Hospital Laundry Systems",
    desc: "We offer industrial-grade hospital laundry solutions built for:",
    points: [
      "High hygiene standards",
      "Efficient infection control",
      "Cost-effective operation",
    ],
    icon: Sparkles,
  },
  {
    id: "pts",
    num: "05",
    title: "Pneumatic Tube System (PTS)",
    desc: "Our pneumatic tube systems enable secure and high-speed transport of:",
    points: [
      "Lab samples",
      "Medical documents",
      "Small medical supplies",
    ],
    note: "across departments and floors within healthcare facilities.",
    icon: Send,
  },
  {
    id: "cssd",
    num: "06",
    title: "Central Sterile Supply Department (CSSD)",
    desc: "We design and install fully compliant CSSDs to support the sterilization, storage, and distribution of surgical instruments, ensuring safe and sterile operations at all times.",
    icon: Package,
  },
  {
    id: "curtain-wall",
    num: "07",
    title: "Curtain Track Systems & Wall Guards",
    desc: "Durable, hospital-grade installations for:",
    points: [
      "Privacy curtain track systems",
      "Protective wall guards",
    ],
    note: "These systems enhance patient comfort and infrastructure longevity.",
    icon: Layers,
  },
];

export default function CoreSolutionsAccordion() {
  // First item open by default
  const [openIds, setOpenIds] = useState<string[]>(["mgps"]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="solutions-accordion-wrapper" role="region" aria-label="Core Solutions FAQ">
      {solutionsData.map((item) => {
        const isOpen = openIds.includes(item.id);
        const IconComponent = item.icon;

        return (
          <div
            key={item.id}
            className={`solution-accordion-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="solution-accordion-trigger"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-content-${item.id}`}
            >
              <div className="trigger-left">
                <div className="trigger-icon-wrap">
                  <IconComponent size={18} />
                </div>
                <span className="trigger-num">{item.num}</span>
                <h3 className="trigger-title">{item.title}</h3>
              </div>

              <div className="trigger-toggle-btn" aria-hidden="true">
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </div>
            </button>

            {isOpen && (
              <div
                id={`faq-content-${item.id}`}
                className="solution-accordion-content"
                role="region"
              >
                <div className="content-inner">
                  <p className="content-desc">{item.desc}</p>

                  {item.points && (
                    <ul className="content-points-list">
                      {item.points.map((pt, idx) => (
                        <li key={idx} className="content-point-item">
                          <span className="point-bullet" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.note && <p className="content-note">{item.note}</p>}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
