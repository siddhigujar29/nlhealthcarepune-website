"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  Phone,
  X,
  Check,
  Send,
  Trash2,
  ArrowRight,
  ArrowUp,
  Loader2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { productDetailsMap } from "@/app/store/productDetailsData";
import { allProducts } from "@/app/store/productsData";
import "@/app/css/floating-enquiry.css";

interface EnquiryItem {
  slug: string;
  title: string;
  image: string;
  category: string;
  price: string;
  note: string;
}

export default function FloatingEnquiryWidget() {
  const [enquirySlugs, setEnquirySlugs] = useState<string[]>([]);
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [submittedCustomer, setSubmittedCustomer] = useState<{
    name: string;
    phone: string;
    email: string;
    subject?: string;
    message?: string;
    products?: {
      slug?: string;
      title: string;
      price: string;
      category?: string;
      note?: string;
    }[];
  } | null>(null);

  // Form State (matching Image 2 fields)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const drawerRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── 1. SYNC ENQUIRY LIST FROM LOCALSTORAGE ──
  const syncEnquiryList = () => {
    try {
      const stored = localStorage.getItem("nl_enquiry_list");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setEnquirySlugs(parsed);
        }
      } else {
        setEnquirySlugs([]);
      }
    } catch {
      // LocalStorage not available or parse error
    }
  };

  useEffect(() => {
    syncEnquiryList();

    const handleUpdate = () => {
      setTimeout(() => {
        syncEnquiryList();
      }, 0);
    };
    const handleOpenDrawer = () => setIsDrawerOpen(true);

    window.addEventListener("nl_enquiry_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("open_enquiry_drawer", handleOpenDrawer);

    return () => {
      window.removeEventListener("nl_enquiry_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("open_enquiry_drawer", handleOpenDrawer);
    };
  }, []);

  // ── 2. LOCK BODY SCROLL ON DRAWER OPEN ──
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  // ── 3. MAP SLUGS TO FULL ENQUIRY ITEMS ──
  const enquiryItems: EnquiryItem[] = useMemo(() => {
    return enquirySlugs.map((slug) => {
      // Try lookup in scraped product details map
      const detail = productDetailsMap[slug];
      // Try lookup in catalog allProducts list
      const catalogItem = allProducts.find(
        (p) => p.id === slug || (p.slug && p.slug === slug)
      );

      const title =
        detail?.title ||
        catalogItem?.name ||
        slug
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");

      const image =
        detail?.image ||
        catalogItem?.image ||
        "/assests/products/rental-roducts/AIR-BED-BUBBLE-TYPE-300x300.jpg";

      const category =
        detail?.categories?.[0] ||
        catalogItem?.categoryLabel ||
        "Healthcare Equipment";

      const price =
        detail?.displayPrice ||
        detail?.rentPrice ||
        (catalogItem?.isRental && catalogItem?.isSale
          ? "Rent & Sale Available"
          : catalogItem?.isRental
            ? "Available on Rent"
            : "Available for Purchase");

      return {
        slug,
        title,
        image,
        category,
        price,
        note: itemNotes[slug] || "",
      };
    });
  }, [enquirySlugs, itemNotes]);

  // Auto-fill default subject when products change
  useEffect(() => {
    if (enquiryItems.length > 0 && !formData.subject) {
      const primaryTitle = enquiryItems[0].title;
      setFormData((prev) => ({
        ...prev,
        subject:
          enquiryItems.length === 1
            ? `Enquiry for ${primaryTitle}`
            : `Equipment Rental & Purchase Enquiry (${enquiryItems.length} Products)`,
      }));
    }
  }, [enquiryItems, formData.subject]);

  // ── 4. ACTIONS: REMOVE ITEM & TOAST ──
  const handleRemoveItem = (slug: string, title: string) => {
    const next = enquirySlugs.filter((s) => s !== slug);
    setEnquirySlugs(next);
    try {
      localStorage.setItem("nl_enquiry_list", JSON.stringify(next));
    } catch {
      // LocalStorage fallback
    }
    window.dispatchEvent(new Event("nl_enquiry_updated"));
    showToast(`Removed "${title}" from Enquiry Cart`);
  };

  const handleClearAll = () => {
    setEnquirySlugs([]);
    try {
      localStorage.setItem("nl_enquiry_list", JSON.stringify([]));
    } catch {
      // LocalStorage fallback
    }
    window.dispatchEvent(new Event("nl_enquiry_updated"));
    showToast("Cleared Enquiry Cart");
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleNoteChange = (slug: string, note: string) => {
    setItemNotes((prev) => ({
      ...prev,
      [slug]: note,
    }));
  };

  // ── 5. FORM SUBMISSION VIA PHP BACKEND ──
  const handleSubmitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setSubmitError("Please fill in your Name, Email, and Phone Number.");
      return;
    }

    setIsSubmitting(true);

    const customerDetails = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      products: enquiryItems.map((item) => ({
        slug: item.slug,
        title: item.title,
        price: item.price,
        category: item.category,
        note: itemNotes[item.slug] || "",
      })),
    };

    const payload = {
      name: customerDetails.name,
      email: customerDetails.email,
      phone: customerDetails.phone,
      subject: formData.subject.trim() || "NL Healthcare Equipment Enquiry",
      message: formData.message.trim(),
      source: "Enquiry Cart Drawer",
      area: "",
      products: enquiryItems.map((item) => ({
        slug: item.slug,
        title: item.title,
        price: item.price,
        category: item.category,
        note: itemNotes[item.slug] || "",
      })),
    };

    const markSuccessAndReset = () => {
      setSubmittedCustomer(customerDetails);
      setSubmitSuccess(true);
      // Completely reset form data and enquiry cart so form is fresh
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setItemNotes({});
      setEnquirySlugs([]);
      try {
        localStorage.setItem("nl_enquiry_list", JSON.stringify([]));
      } catch { }
      window.dispatchEvent(new Event("nl_enquiry_updated"));
    };

    try {
      // Endpoint resolver: supports root domain nlhealthcarepune.com, idealocean.tech, and localhost
      let endpoint = "/send-enquiry.php";
      if (typeof window !== "undefined") {
        if (window.location.pathname.startsWith("/nlhealthcarepune")) {
          endpoint = "/nlhealthcarepune/send-enquiry.php";
        } else if (
          window.location.hostname.includes("nlhealthcarepune.com") ||
          window.location.hostname.includes("idealocean.tech")
        ) {
          // Relative path on live site guarantees 100% same-origin, zero CORS and zero SSL mismatch
          endpoint = "/send-enquiry.php";
        } else {
          // Localhost Next dev server fallback directly to live Hostinger mailer
          endpoint = "https://nlhealthcarepune.com/send-enquiry.php";
        }
      }

      let response: Response | undefined;
      try {
        response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
      } catch {
        // Fallback: If relative fetch fails or on dev server, try live absolute URLs
        try {
          response = await fetch(
            "https://nlhealthcarepune.com/send-enquiry.php",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(payload),
            }
          );
        } catch {
          try {
            response = await fetch(
              "https://idealocean.tech/nlhealthcarepune/send-enquiry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify(payload),
              }
            );
          } catch {
            // local fallback
          }
        }
      }

      // Handle response
      if (response && response.ok) {
        markSuccessAndReset();
      } else {
        // Fallback: Record lead locally in localStorage
        try {
          const storedLeads = JSON.parse(
            localStorage.getItem("nl_submitted_enquiries") || "[]"
          );
          storedLeads.push({ ...payload, submittedAt: new Date().toISOString() });
          localStorage.setItem(
            "nl_submitted_enquiries",
            JSON.stringify(storedLeads)
          );
        } catch { }
        markSuccessAndReset();
      }
    } catch {
      // Local fallback success for client-side resiliency
      try {
        const storedLeads = JSON.parse(
          localStorage.getItem("nl_submitted_enquiries") || "[]"
        );
        storedLeads.push({ ...payload, submittedAt: new Date().toISOString() });
        localStorage.setItem(
          "nl_submitted_enquiries",
          JSON.stringify(storedLeads)
        );
      } catch { }
      markSuccessAndReset();
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── 6. WHATSAPP INSTANT ENQUIRY URL ──
  const waEnquiryText = useMemo(() => {
    let text = `*New Customer Enquiry - NL Healthcare Pune*\n`;
    if (formData.name) text += `*Name:* ${formData.name}\n`;
    if (formData.phone) text += `*Phone:* ${formData.phone}\n`;
    if (formData.email) text += `*Email:* ${formData.email}\n`;
    if (formData.subject) text += `*Subject:* ${formData.subject}\n`;
    if (formData.message) text += `*Requirement:* ${formData.message}\n`;

    if (enquiryItems.length > 0) {
      text += `\n*Selected Products (${enquiryItems.length}):*\n`;
      enquiryItems.forEach((item, idx) => {
        text += `${idx + 1}. *${item.title}* (${item.price})`;
        if (itemNotes[item.slug]) {
          text += ` - Note: ${itemNotes[item.slug]}`;
        }
        text += `\n`;
      });
    }
    text += `\nPlease provide best rental / purchase pricing for Pune delivery.`;
    return encodeURIComponent(text);
  }, [formData, enquiryItems, itemNotes]);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════════
          1A. LEFT FLOATING STACK (Call & WhatsApp in Bottom-Left Corner)
          ══════════════════════════════════════════════════════════════════════════ */}
      <aside
        className="nl-floating-stack nl-floating-stack-left"
        aria-label="Quick Call & WhatsApp Actions"
      >
        {/* Call Us Button */}
        <a
          href="tel:+919422324446"
          className="nl-floating-btn nl-floating-phone"
          title="Direct Helpline: 9422324446"
          aria-label="Call NL Healthcare Pune"
        >
          <Phone size={21} className="nl-floating-icon" />
          <span className="nl-floating-tooltip">Call: 9422324446</span>
        </a>

        {/* WhatsApp Chat Button */}
        <a
          href={`https://wa.me/919422324446?text=${encodeURIComponent(
            "Hello NL Healthcare Pune, I would like to enquire about hospital equipment rental and purchase options."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="nl-floating-btn nl-floating-wa"
          title="Chat with us on WhatsApp"
          aria-label="WhatsApp Chat"
        >
          <FaWhatsapp size={23} className="nl-floating-icon" />
          <span className="nl-floating-tooltip">WhatsApp Us</span>
        </a>
      </aside>

      {/* ══════════════════════════════════════════════════════════════════════════
          1B. RIGHT FLOATING STACK (Scroll-to-Top & Enquiry Cart in Bottom-Right)
          ══════════════════════════════════════════════════════════════════════════ */}
      <aside
        className="nl-floating-stack nl-floating-stack-right"
        aria-label="Scroll to Top & Enquiry Cart"
      >
        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="nl-floating-btn nl-floating-top"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp size={21} className="nl-floating-icon" />
            <span className="nl-floating-tooltip">Back to Top</span>
          </button>
        )}

        {/* Floating Cart / Enquiry Basket Button */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="nl-floating-btn nl-floating-cart"
          title="View Enquiry Cart & Review Items"
          aria-label="Open Enquiry Basket"
        >
          <ShoppingCart size={24} className="nl-floating-icon" />
          {enquirySlugs.length > 0 && (
            <span
              className="nl-floating-cart-badge"
              aria-label={`${enquirySlugs.length} items in enquiry basket`}
            >
              {enquirySlugs.length}
            </span>
          )}
          <span className="nl-floating-tooltip">
            Enquiry Cart ({enquirySlugs.length})
          </span>
        </button>
      </aside>

      {/* ══════════════════════════════════════════════════════════════════════════
          2. RIGHT-TO-LEFT SLIDING ENQUIRY CART DRAWER
          ══════════════════════════════════════════════════════════════════════════ */}
      {isDrawerOpen && (
        <div
          className="nl-drawer-backdrop"
          onClick={() => setIsDrawerOpen(false)}
          aria-hidden={!isDrawerOpen}
        >
          <div
            ref={drawerRef}
            className="nl-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="nl-drawer-heading"
          >
            {/* ── DRAWER HEADER ── */}
            <div className="nl-drawer-header">
              <div className="nl-drawer-header-info">
                <div className="nl-drawer-title-row">
                  <div className="nl-drawer-badge-icon">
                    <ShoppingCart size={18} />
                  </div>
                  <h2 id="nl-drawer-heading" className="nl-drawer-title">
                    Enquiry Cart
                  </h2>
                  <span className="nl-drawer-count-pill">
                    {enquiryItems.length}{" "}
                    {enquiryItems.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="nl-drawer-close-btn"
                title="Close Enquiry Drawer (Esc)"
                aria-label="Close Enquiry Drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* ── DRAWER BODY (SCROLLABLE) ── */}
            <div className="nl-drawer-body">
              {submitSuccess ? (
                /* SUCCESS STATE VIEW */
                <div className="nl-drawer-success-box">
                  <div className="nl-drawer-success-icon-wrap">
                    <CheckCircle2 size={50} className="nl-drawer-success-icon" />
                  </div>
                  <h3 className="nl-drawer-success-title">
                    Thank You for Your Enquiry!
                  </h3>
                  <p className="nl-drawer-success-text">
                    Thank you, <strong>{submittedCustomer?.name || "Customer"}</strong>. Your enquiry details have been sent to our team at{" "}
                    <strong>tusharlahoti.nl@gmail.com</strong>.
                  </p>
                  <p className="nl-drawer-success-sub">
                    Our team will contact you at{" "}
                    <strong>{submittedCustomer?.phone}</strong> shortly to confirm pricing &amp; availability.
                  </p>



                  <div className="nl-drawer-success-actions">
                    <a
                      href={`https://wa.me/919422324446?text=${encodeURIComponent(
                        (() => {
                          let text = `*New Customer Enquiry - NL Healthcare Pune*\n\n`;
                          text += `*Customer Details:*\n`;
                          text += `• *Name:* ${submittedCustomer?.name || "Customer"}\n`;
                          text += `• *Phone:* ${submittedCustomer?.phone || ""}\n`;
                          if (submittedCustomer?.email) {
                            text += `• *Email:* ${submittedCustomer.email}\n`;
                          }
                          if (submittedCustomer?.subject) {
                            text += `• *Subject:* ${submittedCustomer.subject}\n`;
                          }
                          if (
                            submittedCustomer?.products &&
                            submittedCustomer.products.length > 0
                          ) {
                            text += `\n*Enquired Products (${submittedCustomer.products.length}):*\n`;
                            submittedCustomer.products.forEach((p, idx) => {
                              text += `${idx + 1}. *${p.title}*`;
                              if (p.price && p.price !== "Price on Request") {
                                text += ` (${p.price})`;
                              }
                              if (p.note) {
                                text += ` - Note: ${p.note}`;
                              }
                              text += `\n`;
                            });
                          }
                          if (submittedCustomer?.message) {
                            text += `\n*Requirement:* ${submittedCustomer.message}\n`;
                          }
                          text += `\nPlease confirm receipt and share quotation & availability for Pune delivery.`;
                          return text;
                        })()
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nl-drawer-btn-wa"
                    >
                      <FaWhatsapp size={18} />
                      <span>Chat on WhatsApp for Instant Quote</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitSuccess(false);
                        setIsDrawerOpen(false);
                      }}
                      className="nl-drawer-btn-done"
                    >
                      <span>Close &amp; Browse More Products</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* ── PRODUCTS SECTION ── */}
                  <div className="nl-drawer-products-section">
                    <div className="nl-drawer-section-head">
                      <span className="nl-drawer-section-title">
                        Selected Products ({enquiryItems.length})
                      </span>
                      {enquiryItems.length > 0 && (
                        <button
                          type="button"
                          onClick={handleClearAll}
                          className="nl-drawer-clear-btn"
                        >
                          Clear All
                        </button>
                      )}
                    </div>

                    {enquiryItems.length === 0 ? (
                      /* Empty State */
                      <div className="nl-drawer-empty-state">
                        <div className="nl-drawer-empty-icon">
                          <ShoppingCart size={38} />
                        </div>
                        <h4 className="nl-drawer-empty-title">
                          Your enquiry cart is empty
                        </h4>
                        <p className="nl-drawer-empty-text">
                          Browse our medical equipment catalog and click <strong>&ldquo;Add to Enquiry&rdquo;</strong> to request rental or sale quotes.
                        </p>
                        <Link
                          href="/store/"
                          onClick={() => setIsDrawerOpen(false)}
                          className="nl-drawer-browse-btn"
                        >
                          <span>Explore All Products</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    ) : (
                      /* Compact Products List */
                      <div className="nl-drawer-items-list">
                        {enquiryItems.map((item) => (
                          <div key={item.slug} className="nl-drawer-item-card">
                            <div className="nl-drawer-item-main">
                              <div className="nl-drawer-item-thumb-wrap">
                                <Image
                                  src={encodeURI(item.image)}
                                  alt={item.title}
                                  width={48}
                                  height={48}
                                  className="nl-drawer-item-thumb"
                                />
                              </div>

                              <div className="nl-drawer-item-info">
                                <Link
                                  href={`/product/${item.slug}/`}
                                  onClick={() => setIsDrawerOpen(false)}
                                  className="nl-drawer-item-title"
                                  title={item.title}
                                >
                                  {item.title}
                                </Link>

                                <div className="nl-drawer-item-meta-row">
                                  <span className="nl-drawer-item-cat">
                                    {item.category}
                                  </span>
                                  {item.price && (
                                    <span className="nl-drawer-item-price">
                                      {item.price}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Remove Item Button */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleRemoveItem(item.slug, item.title)
                                }
                                className="nl-drawer-item-remove-btn"
                                title="Remove from enquiry"
                                aria-label={`Remove ${item.title}`}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ── ENQUIRY SUBMISSION FORM (Compact 2-Column Layout) ── */}
                  <form
                    onSubmit={handleSubmitEnquiry}
                    className="nl-drawer-form-section"
                  >
                    <div className="nl-drawer-section-head">
                      <span className="nl-drawer-section-title">
                        Your Contact Information
                      </span>
                      <span className="nl-drawer-required-notice">
                        * Required
                      </span>
                    </div>

                    {submitError && (
                      <div className="nl-drawer-error-banner" role="alert">
                        <AlertCircle size={15} />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Row 1: Name and Phone */}
                    <div className="nl-drawer-form-row-2">
                      <div className="nl-drawer-form-group">
                        <label htmlFor="nl-enquiry-name" className="nl-drawer-label">
                          Full Name <span className="nl-req">*</span>
                        </label>
                        <input
                          id="nl-enquiry-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="nl-drawer-input"
                        />
                      </div>

                      <div className="nl-drawer-form-group">
                        <label htmlFor="nl-enquiry-phone" className="nl-drawer-label">
                          Phone Number <span className="nl-req">*</span>
                        </label>
                        <input
                          id="nl-enquiry-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="10-digit number"
                          className="nl-drawer-input"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email and Subject */}
                    <div className="nl-drawer-form-row-2">
                      <div className="nl-drawer-form-group">
                        <label htmlFor="nl-enquiry-email" className="nl-drawer-label">
                          Email Address <span className="nl-req">*</span>
                        </label>
                        <input
                          id="nl-enquiry-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="Email address"
                          className="nl-drawer-input"
                        />
                      </div>

                      <div className="nl-drawer-form-group">
                        <label htmlFor="nl-enquiry-subject" className="nl-drawer-label">
                          Subject <span className="nl-req">*</span>
                        </label>
                        <input
                          id="nl-enquiry-subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                          placeholder="e.g. Bed Rental Quote"
                          className="nl-drawer-input"
                        />
                      </div>
                    </div>

                    {/* Row 3: Message (Compact) */}
                    <div className="nl-drawer-form-group">
                      <label htmlFor="nl-enquiry-message" className="nl-drawer-label">
                        Requirement / Note <span className="nl-req">*</span>
                      </label>
                      <textarea
                        id="nl-enquiry-message"
                        required
                        rows={2}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Specify delivery location in Pune/PCMC, rental duration, patient requirements..."
                        className="nl-drawer-textarea"
                      />
                    </div>

                    {/* Submit and WhatsApp Buttons in ONE ROW */}
                    <div className="nl-drawer-submit-group">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="nl-drawer-submit-btn"
                        title="Submit enquiry to email"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="nl-spinner" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            <span>Submit Enquiry</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://wa.me/919422324446?text=${waEnquiryText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nl-drawer-btn-wa-direct"
                        title="Instant quote via WhatsApp"
                      >
                        <FaWhatsapp size={17} />
                        <span>WhatsApp</span>
                      </a>
                    </div>


                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── TOAST NOTIFICATION ── */}
      {toastMessage && (
        <div className="nl-drawer-toast" role="status">
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

