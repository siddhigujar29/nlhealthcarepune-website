"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, User, Phone, Mail, FileText, Sparkles } from "lucide-react";

const INQUIRY_TOPICS = [
  "Hospital Beds & ICU Setup",
  "Oxygen & Respiratory Care",
  "Wheelchairs & Mobility Aids",
  "Turnkey Hospital (MGPS / Modular OT)",
  "Equipment Rental Plan",
  "General Support",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    subject: "Hospital Beds & ICU Setup",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Please provide your name and contact phone number.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="modern-form-wrapper">
      <div className="form-card-top-accent" />

      <div className="form-card-header">
        <div className="form-card-title-group">
          <div className="form-header-badge">
            <Sparkles size={12} />
            <span>FAST RESPONSE INQUIRY</span>
          </div>
          <h3 className="form-card-title">Send Us An Inquiry</h3>
          <p className="form-card-subtitle">
            Fill in the details below — our medical engineering team will reach out within 15–30 minutes.
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="form-success-banner">
          <div className="success-icon-wrap">
            <CheckCircle2 size={26} />
          </div>
          <div className="success-text-group">
            <h4 className="success-title">Thank You, {formData.name}!</h4>
            <p className="success-desc">
              Your inquiry regarding <strong>{formData.subject}</strong> has been received. Our Pune medical coordinator will call you at <strong>{formData.phone}</strong> shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  area: "",
                  subject: "Hospital Beds & ICU Setup",
                  message: "",
                });
              }}
              className="success-reset-btn"
            >
              Submit Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="modern-form-body">
        
          {/* 2. Personal Information Fields */}
          <div className="form-row-2col">
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Full Name <span>*</span>
              </label>
              <div className="input-with-icon">
                <User size={15} className="input-field-icon" />
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Dr. Patil / Amit Shinde"
                  className="modern-form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-phone" className="form-label">
                Mobile Number <span>*</span>
              </label>
              <div className="input-with-icon">
                <Phone size={15} className="input-field-icon" />
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  className="modern-form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-row-2col">
            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email Address <span className="label-optional">(Optional)</span>
              </label>
              <div className="input-with-icon">
                <Mail size={15} className="input-field-icon" />
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@hospital.com"
                  className="modern-form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-area" className="form-label">
                Pune Location / Area <span className="label-optional">(Optional)</span>
              </label>
              <div className="input-with-icon">
                <span className="input-field-tag">📍</span>
                <input
                  id="contact-area"
                  type="text"
                  placeholder="e.g. Kothrud, Aundh, Swargate..."
                  className="modern-form-input"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 3. Message / Notes */}
          <div className="form-group">
            <label htmlFor="contact-message" className="form-label">
              Detailed Requirements or Specific Equipment
            </label>
            <div className="input-with-icon textarea-wrap">
              <FileText size={15} className="input-field-icon textarea-icon" />
              <textarea
                id="contact-message"
                placeholder="Mention equipment specs, rental duration, or hospital project details..."
                className="modern-form-textarea"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
          </div>

          {/* 4. Action & Security Guarantee */}
          <div className="form-action-wrap">
            <button
              type="submit"
              disabled={isSubmitting}
              className="modern-submit-btn"
            >
              {isSubmitting ? (
                <span>Sending Your Inquiry...</span>
              ) : (
                <>
                  <Send size={15} />
                  <span>Send Message &amp; Request Callback</span>
                </>
              )}
            </button>

            <div className="form-trust-guarantee">
              <span>🔒 100% Confidential • We never spam • Average response time &lt; 20 mins</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
