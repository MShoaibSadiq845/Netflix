import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/* ─── Reusable small helpers ─── */
const StarRating = ({ value = 4.5, max = 5 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
    {Array.from({ length: max }).map((_, i) => (
      <span
        key={i}
        style={{
          fontSize: 12,
          color: i < Math.floor(value) ? "#FF8C00" : i < value ? "#FF8C00" : "#333",
          opacity: i === Math.floor(value) && value % 1 !== 0 ? 0.5 : 1,
        }}
      >
        ★
      </span>
    ))}
    <span style={{ fontSize: 11, color: "#888", marginLeft: 4 }}>{value}</span>
  </div>
);

const CarouselNav = ({ dots = 3, active = 0 }) => (
  <div className="sv-carousel-nav">
    <button className="sv-carousel-btn">
      <img src="/images/12.png" alt="prev" style={{ width: 16, height: 16, objectFit: "contain" }} />
    </button>
    <div style={{ display: "flex", gap: 4, padding: "0 4px" }}>
      {Array.from({ length: dots }).map((_, i) => (
        <span
          key={i}
          style={{
            width: i === active ? 16 : 8,
            height: 4,
            borderRadius: 99,
            background: i === active ? "#E50000" : "#2a2a2a",
            transition: "width 0.3s",
          }}
        />
      ))}
    </div>
    <button className="sv-carousel-btn">
      <img src="/images/13.png" alt="next" style={{ width: 16, height: 16, objectFit: "contain" }} />
    </button>
  </div>
);

export const Home = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);
  const [billing, setBilling] = useState("monthly");
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout, isSubscribed, isAdmin } = useAuth();
  const handleLogout = () => { logout(); navigate("/login"); };

  const categories = [
    { name: "Action", image: "/images/7.png" },
    { name: "Adventure", image: "/images/8.png" },
    { name: "Comedy", image: "/images/9.png" },
    { name: "Drama", image: "/images/10.png" },
    { name: "Horror", image: "/images/11.png" },
    { name: "Genres", image: "/images/7.png" },
  ];

  const faqs = [
    { id: "01", q: "What is StreamVibe?", a: "StreamVibe is a premium streaming service that lets you watch movies, shows, and exclusive content on demand from any device." },
    { id: "02", q: "How much does StreamVibe cost?", a: "Plans start from $9.99/month. We offer Basic, Standard, and Premium plans with flexible subscription durations." },
    { id: "03", q: "What content is available on StreamVibe?", a: "A vast library of blockbuster movies, hit TV series, documentaries, and exclusive StreamVibe originals." },
    { id: "04", q: "How can I watch StreamVibe?", a: "Watch on Smart TVs, Laptops, Phones, Tablets, Gaming Consoles, and VR Headsets – anytime, anywhere." },
    { id: "05", q: "How do I sign up for StreamVibe?", a: 'Click "Start Free Trial" and follow the simple registration steps. No credit card required for the trial.' },
    { id: "06", q: "What is the StreamVibe free trial?", a: "Enjoy full platform access completely free for 7 days – no commitment, cancel anytime." },
    { id: "07", q: "How do I contact StreamVibe customer support?", a: "Reach out via our Support tab, email, or live chat available 24/7 for premium subscribers." },
    { id: "08", q: "What are the StreamVibe payment methods?", a: "We accept Visa, Mastercard, PayPal, and other major online payment methods securely." },
  ];

  const plans = [
    {
      name: "Basic Plan",
      priceMonthly: "$9.99",
      priceYearly: "$99.99",
      desc: "Enjoy an extensive library of movies and shows, featuring a range of content including recently released titles.",
    },
    {
      name: "Standard Plan",
      priceMonthly: "$12.99",
      priceYearly: "$129.99",
      desc: "Access to a wider selection of movies and shows, including most new releases and exclusive StreamVibe content.",
    },
    {
      name: "Premium Plan",
      priceMonthly: "$14.99",
      priceYearly: "$149.99",
      desc: "Access to the widest selection of movies and shows, including all new releases and Offline Viewing.",
    },
  ];

  const heroImages = [
    19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
    29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
    39, 40, 41, 42, 43, 44, 45, 46, 47, 48,
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", fontFamily: "Inter, sans-serif" }}>

      {/* ══════════════ 1. HERO ══════════════ */}
      <section style={{ position: "relative", minHeight: "88vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* Mosaic poster grid background */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(10, 1fr)",
              gap: 4,
              padding: 4,
              transform: "rotate(-5deg) scale(1.15)",
              transformOrigin: "center",
              opacity: 0.35,
            }}
          >
            {heroImages.map((n) => (
              <div key={n} style={{ borderRadius: 8, overflow: "hidden", aspectRatio: "2/3", background: "#1a1a1a" }}>
                <img src={`/images/${n}.png`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
          {/* Dark gradient overlays */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0F0F0F 0%, transparent 30%, transparent 70%, #0F0F0F 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(15,15,15,0.5) 0%, transparent 30%, transparent 60%, #0F0F0F 100%)" }} />
        </div>

        {/* Embedded Navbar on Home */}
        <header style={{ position: "relative", zIndex: 20, padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <img src="/images/1.png" alt="StreamVibe" style={{ height: 30 }} />
            <span style={{ fontSize: 17, fontWeight: 800, color: "#fff", letterSpacing: "0.01em" }}>StreamVibe</span>
          </Link>

          {/* Nav Pill */}
          <div className="sv-nav-pill">
            <NavLink to="/" end className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Home</NavLink>
            <NavLink to="/browse" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Movies &amp; Shows</NavLink>
            <NavLink to="/support" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Support</NavLink>
            <NavLink to="/plans" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Subscriptions</NavLink>
          </div>

          {/* Icons + Auth */}
          <div className="sv-navbar-desktop-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="sv-icon-btn">
              <img src="/images/2.png" alt="Search" style={{ width: 18, height: 18, objectFit: "contain" }} />
            </button>
            <button className="sv-icon-btn">
              <img src="/images/3.png" alt="Notifications" style={{ width: 18, height: 18, objectFit: "contain" }} />
            </button>
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {isAdmin ? (
                  <span style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, letterSpacing: "0.05em" }}>ADMIN</span>
                ) : isSubscribed ? (
                  <span style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)", color: "#4ade80", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>{(user.subscriptionPlan || "PREMIUM").toUpperCase()}</span>
                ) : (
                  <span style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", color: "#fbbf24", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>FREE USER</span>
                )}
                {isAdmin && (
                  <Link to="/admin" style={{ fontSize: 12, fontWeight: 700, color: "#a78bfa", background: "rgba(139,92,246,0.1)", padding: "6px 12px", borderRadius: 8, border: "1px solid rgba(139,92,246,0.25)", textDecoration: "none" }}>
                    Admin Panel
                  </Link>
                )}
                <Link to="/profile" style={{ display: "flex", alignItems: "center", gap: 8, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, padding: "6px 14px", color: "#fff", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(229,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#E50000" }}>
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  {user.name?.split(" ")[0]}
                </Link>
                <button onClick={handleLogout} className="sv-icon-btn" title="Logout" style={{ width: "auto", padding: "0 12px", gap: 6, fontSize: 12, fontWeight: 600, color: "#999" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <Link to="/login" style={{ padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#ccc", background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, textDecoration: "none" }}>Sign In</Link>
                <Link to="/signup" className="sv-btn-red" style={{ padding: "8px 16px", fontSize: 13, borderRadius: 8, textDecoration: "none" }}>Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button className="sv-navbar-mobile-toggle" onClick={() => setMenuOpen(true)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Backdrop */}
          <div className={`sv-mobile-drawer-backdrop ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />

          {/* Mobile Drawer */}
          <div className={`sv-mobile-drawer ${menuOpen ? "open" : ""}`}>
            <button className="sv-mobile-drawer-close" onClick={() => setMenuOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="sv-mobile-drawer-links">
              <NavLink to="/" end className={({ isActive }) => `sv-mobile-drawer-link${isActive ? " active" : ""}`} onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink to="/browse" className={({ isActive }) => `sv-mobile-drawer-link${isActive ? " active" : ""}`} onClick={() => setMenuOpen(false)}>Movies &amp; Shows</NavLink>
              <NavLink to="/support" className={({ isActive }) => `sv-mobile-drawer-link${isActive ? " active" : ""}`} onClick={() => setMenuOpen(false)}>Support</NavLink>
              <NavLink to="/plans" className={({ isActive }) => `sv-mobile-drawer-link${isActive ? " active" : ""}`} onClick={() => setMenuOpen(false)}>Subscriptions</NavLink>
            </div>

            <div className="sv-mobile-drawer-actions">
              {user ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {/* User Profile */}
                  <Link to="/profile" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: 10, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(229,0,0,0.2)", border: "1px solid rgba(229,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#E50000" }}>
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.name}</span>
                  </Link>

                  {/* Sub status */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 8px" }}>
                    <span style={{ fontSize: 12, color: "#888" }}>Status:</span>
                    {isAdmin ? (
                      <span style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>ADMIN</span>
                    ) : isSubscribed ? (
                      <span style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)", color: "#4ade80", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>{(user.subscriptionPlan || "PREMIUM").toUpperCase()}</span>
                    ) : (
                      <span style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", color: "#fbbf24", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>FREE USER</span>
                    )}
                  </div>

                  {isAdmin && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)} style={{ display: "block", textAlign: "center", fontSize: 13, fontWeight: 700, color: "#a78bfa", background: "rgba(139,92,246,0.1)", padding: "10px", borderRadius: 8, border: "1px solid rgba(139,92,246,0.25)", textDecoration: "none" }}>
                      Admin Panel
                    </Link>
                  )}

                  <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="sv-btn-dark" style={{ width: "100%", justifyContent: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <Link to="/login" onClick={() => setMenuOpen(false)} style={{ display: "block", textAlign: "center", padding: "12px", fontSize: 13, fontWeight: 600, color: "#ccc", background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, textDecoration: "none" }}>
                    Sign In
                  </Link>
                  <Link to="/signup" onClick={() => setMenuOpen(false)} className="sv-btn-red" style={{ display: "block", textAlign: "center", padding: "12px", fontSize: 13, borderRadius: 8, textDecoration: "none" }}>
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Hero Center Content */}
        <div style={{ position: "relative", zIndex: 20, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px 24px" }}>

          <h1 className="translate-y-15" style={{ fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 900, lineHeight: 1.1, maxWidth: 700, marginBottom: 20, letterSpacing: "-0.02em" }}>
            The Best Streaming Experience
          </h1>
          <p className="translate-y-15" style={{ fontSize: 14, color: "#888", maxWidth: 520, lineHeight: 1.7, marginBottom: 32 }}>
            StreamVibe is the best streaming experience for watching your favorite movies and shows on demand, anytime, anywhere. You can also download your favorites to enjoy offline.
          </p>
          <Link
            to="/browse"
            className="sv-btn-red translate-y-[40px]"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              fontSize: 15,
              fontWeight: "600",
              padding: "12px 24px",
              borderRadius: 10,
              textDecoration: "none",
              letterSpacing: "0.01em",
              maxWidth: "100%",
              boxSizing: "border-box"
            }}
          >
            <img
              src="/images/5.png"
              alt="Play"
              style={{ width: 22, height: 22, objectFit: "contain", opacity: 0.9, flexShrink: 0 }}
            />
            <span style={{ whiteSpace: "nowrap" }}>Start Watching Now</span>
            <img
              src="/images/6.png"
              alt="→"
              style={{ width: 16, height: 16, objectFit: "contain", flexShrink: 0 }}
            />
          </Link>
        </div>
      </section>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 48px", display: "flex", flexDirection: "column", gap: 80 }}>

        {/* 2. CATEGORIES */}
        <section>
          <div className="sv-section-header">
            <div>
              <h2 className="sv-section-title" style={{ fontSize: 24 }}>Explore our wide variety of categories</h2>
              <p className="sv-section-subtitle">Whether you're looking for a comedy to make you laugh, a drama to make you think, or a documentary...</p>
            </div>
            <CarouselNav dots={3} active={0} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 16 }}>
            {categories.map((cat, idx) => (
              <Link key={idx} to="/browse" style={{ textDecoration: "none" }}>
                <div className="sv-card" style={{ padding: 16, cursor: "pointer", borderRadius: 12 }}>
                  <div style={{ borderRadius: 8, overflow: "hidden", marginBottom: 12, background: "#0a0a0a" }}>
                    <img
                      src={cat.image}
                      alt={cat.name}
                      style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block", transition: "transform 0.3s" }}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.06)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{cat.name}</span>
                    <img src="/images/6.png" alt="→" style={{ width: 14, height: 14, objectFit: "contain", opacity: 0.6 }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. DEVICES (Replaced with /images/81.png) */}
        <section>
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>We Provide you streaming experience across various devices.</h2>
            <p style={{ fontSize: 13, color: "#888" }}>With StreamVibe, you can enjoy your favorite movies and TV shows anytime, anywhere.</p>
          </div>

          <div style={{ width: "100%", overflow: "hidden", borderRadius: 12 }}>
            <img
              src="/images/81.png"
              alt="StreamVibe Devices Support"
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 12, objectFit: "cover" }}
            />
          </div>
        </section>

        {/* 4. FAQ */}
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Frequently Asked Questions</h2>
              <p style={{ fontSize: 13, color: "#888" }}>Got questions? We've got answers! Check out our FAQ section to find answers to the most common questions.</p>
            </div>
            <Link to="/support" className="sv-btn-red" style={{ textDecoration: "none", fontSize: 12, padding: "10px 20px", borderRadius: 8, whiteSpace: "nowrap" }}>
              Ask a Question
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(285px, 1fr))", gap: 16 }}>
            {faqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="sv-card"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                style={{ padding: 20, cursor: "pointer", userSelect: "none", transition: "border-color 0.2s" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ background: "#1A1A1A", color: "#888", fontSize: 11, fontFamily: "monospace", padding: "4px 8px", borderRadius: 6, flexShrink: 0 }}>{faq.id}</span>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{faq.q}</h4>
                  </div>
                  <span style={{ fontSize: 20, color: "#888", flexShrink: 0 }}>{openFaq === idx ? "−" : "+"}</span>
                </div>
                {openFaq === idx && (
                  <p style={{ fontSize: 12, color: "#888", marginTop: 14, paddingTop: 14, borderTop: "1px solid #1F1F1F", lineHeight: 1.7, paddingLeft: 44 }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. PRICING */}
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Choose the plan that's right for you</h2>
              <p style={{ fontSize: 13, color: "#888" }}>Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences.</p>
            </div>
            <div style={{ background: "#141414", border: "1px solid #1F1F1F", borderRadius: 10, padding: 4, display: "flex", gap: 0 }}>
              {["monthly", "yearly"].map((b) => (
                <button key={b} onClick={() => setBilling(b)} style={{ background: billing === b ? "#1A1A1A" : "transparent", color: billing === b ? "#fff" : "#888", border: "none", borderRadius: 7, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize", transition: "all 0.2s" }}>
                  {b.charAt(0).toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(285px, 1fr))", gap: 20 }}>
            {plans.map((plan, i) => (
              <div key={i} className="sv-card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{plan.name}</h3>
                  <p style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>{plan.desc}</p>
                </div>
                <div>
                  <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20, marginBottom: 16 }}>
                    <span style={{ fontSize: 32, fontWeight: 900 }}>{billing === "monthly" ? plan.priceMonthly : plan.priceYearly}</span>
                    <span style={{ fontSize: 12, color: "#888", fontWeight: 400 }}>/{billing === "monthly" ? "month" : "year"}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Link to="/plans" style={{ flex: 1, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, padding: "11px 0", fontSize: 12, fontWeight: 600, color: "#fff", textAlign: "center", textDecoration: "none", display: "block" }}>
                      Start Free Trial
                    </Link>
                    <Link to="/plans" className="sv-btn-red" style={{ flex: 1, borderRadius: 8, fontSize: 12, justifyContent: "center", textDecoration: "none" }}>
                      Choose Plan
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FREE TRIAL CTA */}
        <section style={{ position: "relative", borderRadius: 16, overflow: "hidden", minHeight: 180, display: "flex", alignItems: "center" }}>
          <img src="/images/17.png" alt="CTA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,0.55)" }} />
          <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "36px 48px" }}>
            <div>

            </div>
            <Link to="/plans" className="sv-btn-red" style={{ fontSize: 14, padding: "14px 28px", borderRadius: 10, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0, letterSpacing: "0.01em" }}>
              Start a Free Trial
            </Link>
          </div>
        </section>
      </main>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer style={{ borderTop: "1px solid #1F1F1F", background: "#141414", padding: "48px 48px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 32, paddingBottom: 40, borderBottom: "1px solid #1F1F1F" }}>
            {[
              { title: "Home", links: ["Categories", "Devices", "Pricing", "FAQ"] },
              { title: "Movies", links: ["Genres", "Trending", "New Release", "Popular"] },
              { title: "Shows", links: ["Genres", "Trending", "New Release", "Popular"] },
              { title: "Support", links: ["Contact Us"] },
              { title: "Subscription", links: ["Plans", "Features"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 16 }}>{col.title}</h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" style={{ color: "#888", fontSize: 12, textDecoration: "none" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 16 }}>Connect With Us</h4>
              <div style={{ display: "flex", gap: 8 }}>
                {[14, 15, 16].map((n) => (
                  <button key={n} className="sv-icon-btn" style={{ width: 36, height: 36 }}>
                    <img src={`/images/${n}.png`} alt="social" style={{ width: 16, height: 16, objectFit: "contain" }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 0", fontSize: 12, color: "#555" }}>
            <span>@2023 streamvib, All Rights Reserved</span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Terms of Use", "Privacy Policy", "Cookie Policy"].map((t) => (
                <a key={t} href="#" style={{ color: "#555", textDecoration: "none" }}>{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};