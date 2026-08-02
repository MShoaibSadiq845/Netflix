import React, { useState } from "react";
import toast from "react-hot-toast";
import { submitApplicationApi } from "../../services/applicationService";

export const Support = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    agree: false,
  });

  const faqs = [
    { id: "01", q: "What is StreamVibe?", a: "StreamVibe is a streaming service that allows you to watch movies and shows on demand." },
    { id: "02", q: "How much does StreamVibe cost?", a: "Plans start from $9.99/month with flexible subscription options." },
    { id: "03", q: "What content is available on StreamVibe?", a: "A vast library of movies, series, documentaries, and exclusive releases." },
    { id: "04", q: "How can I watch StreamVibe?", a: "Watch on Smart TVs, Laptops, Phones, Tablets, and Gaming Consoles." },
    { id: "05", q: "How do I sign up for StreamVibe?", a: "Click on 'Start Free Trial' and follow the simple registration steps." },
    { id: "06", q: "What is the StreamVibe free trial?", a: "Get full access completely free for your initial trial period." },
    { id: "07", q: "How do I contact StreamVibe customer support?", a: "Reach out via our Support tab or live customer care." },
    { id: "08", q: "What are the StreamVibe payment methods?", a: "We accept Visa, Mastercard, PayPal, and online card payments." },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!formData.agree) {
      toast.error("You must agree to the Terms of Use and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitApplicationApi({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });

      toast.success(res.message || "We have received your application and will review it as soon as possible.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        agree: false,
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", padding: "clamp(24px, 5vw, 64px) clamp(16px, 4vw, 48px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(285px, 1fr))", gap: "clamp(32px, 5vw, 64px)" }}>
        
        {/* Left Side: Contact Form */}
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8, letterSpacing: "-0.01em" }}>Welcome to our support</h1>
          <p style={{ fontSize: 13, color: "#888", marginBottom: 36, lineHeight: 1.6 }}>
            We are here to help you with any questions or issues you may have. Fill out the form below and our team will get back to you shortly.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 16 }}>
              <div>
                <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                  className="sv-input"
                />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Last Name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  className="sv-input"
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="sv-input"
              />
            </div>

            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Phone Number</label>
              <input
                type="text"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="sv-input"
              />
            </div>

            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Message</label>
              <textarea
                placeholder="Describe your question or issue in detail..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="sv-input"
                style={{ height: 100, resize: "none" }}
              />
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <input
                type="checkbox"
                id="agree"
                checked={formData.agree}
                onChange={e => setFormData({ ...formData, agree: e.target.checked })}
                style={{ marginTop: 3, cursor: "pointer" }}
              />
              <label htmlFor="agree" style={{ fontSize: 12, color: "#aaa", lineHeight: 1.5, cursor: "pointer" }}>
                I agree to the Terms of Use and Privacy Policy of StreamVibe.
              </label>
            </div>

            <button type="submit" disabled={submitting} className="sv-btn-red" style={{ padding: "14px 0", borderRadius: 8, justifyContent: "center", border: "none", cursor: "pointer", marginTop: 12, opacity: submitting ? 0.6 : 1 }}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Right Side: FAQ Accordion */}
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 28 }}>Frequently Asked Questions</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {faqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="sv-card"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                style={{ padding: 20, cursor: "pointer", userSelect: "none" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ background: "#1A1A1A", color: "#888", fontSize: 11, padding: "4px 8px", borderRadius: 6 }}>{faq.id}</span>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{faq.q}</h4>
                  </div>
                  <span style={{ fontSize: 20, color: "#888" }}>{openFaq === idx ? "−" : "+"}</span>
                </div>
                {openFaq === idx && (
                  <p style={{ fontSize: 12, color: "#888", marginTop: 14, paddingTop: 14, borderTop: "1px solid #1F1F1F", lineHeight: 1.7, paddingLeft: 44 }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
