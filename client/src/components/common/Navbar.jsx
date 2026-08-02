import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";

export const Navbar = () => {
  const { user, logout, isSubscribed, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className="sv-navbar" style={{ padding: "12px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
        <img src="/images/1.png" alt="StreamVibe" style={{ height: 32 }} />
        <span style={{ fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "0.02em" }}>StreamVibe</span>
      </Link>

      {/* Center Nav Pill */}
      <div className="sv-nav-pill" style={{ gap: 4 }}>
        <NavLink to="/" end className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Home</NavLink>
        <NavLink to="/browse" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Movies &amp; Shows</NavLink>
        <NavLink to="/support" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Support</NavLink>
        <NavLink to="/plans" className={({ isActive }) => `sv-nav-item${isActive ? " active" : ""}`}>Subscriptions</NavLink>
      </div>

      {/* Right Side */}
      <div className="sv-navbar-desktop-actions" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="sv-icon-btn">
          <img src="/images/2.png" alt="Search" style={{ width: 18, height: 18, objectFit: "contain" }} />
        </button>
        <button className="sv-icon-btn">
          <img src="/images/3.png" alt="Notifications" style={{ width: 18, height: 18, objectFit: "contain" }} />
        </button>

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Subscription Badge */}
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
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(229,0,0,0.2)", border: "1px solid rgba(229,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#E50000" }}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span>{user.name?.split(" ")[0]}</span>
            </Link>

            <button onClick={handleLogout} className="sv-icon-btn" title="Logout" style={{ width: "auto", padding: "0 12px", gap: 6, fontSize: 12, fontWeight: 600, color: "#999" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span>Logout</span>
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <Link to="/login" style={{ padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#ccc", background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, textDecoration: "none", transition: "color 0.2s" }}>
              Sign In
            </Link>
            <Link to="/signup" className="sv-btn-red" style={{ padding: "8px 16px", fontSize: 13, borderRadius: 8, textDecoration: "none" }}>
              Sign Up
            </Link>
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
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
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
    </nav>
  );
};