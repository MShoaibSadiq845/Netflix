import { useAuth } from "../../hooks/useAuth";
import { formatDate } from "../../utils/helpers";
import { User, ShieldCheck, Clock, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export const Profile = () => {
  const { user, isSubscribed, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", padding: "64px 48px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
        
        <h1 style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.01em" }}>My Profile &amp; Account</h1>

        <div className="sv-card" style={{ padding: 40, display: "flex", flexDirection: "column", gap: 32 }}>
          {/* User Details */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{
              width: 72, height: 72, background: "rgba(229,0,0,0.15)", border: "1px solid rgba(229,0,0,0.3)",
              borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, fontWeight: 900, color: "#E50000"
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>{user?.name}</h2>
              <p style={{ fontSize: 13, color: "#666", marginTop: 2 }}>{user?.email}</p>
            </div>
          </div>

          {/* Account Sub Status */}
          <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 32 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#888", marginBottom: 16 }}>Subscription Overview</h3>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: "#141414", border: "1px solid #1F1F1F", borderRadius: 12, padding: "20px 24px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <ShieldCheck style={{ width: 28, height: 28, color: isSubscribed ? "#10b981" : "#f59e0b" }} />
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>
                    {isSubscribed ? `${user?.subscriptionPlan || "Premium"} Plan` : "No Active Subscription"}
                  </h4>
                  <p style={{ fontSize: 11, color: "#666", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>Expires: {user?.subscriptionExpiresAt ? formatDate(user.subscriptionExpiresAt) : "N/A"}</span>
                  </p>
                </div>
              </div>
              <Link to="/plans" className="sv-btn-red" style={{ fontSize: 13, padding: "10px 20px", borderRadius: 8, textDecoration: "none" }}>
                Manage Subscription
              </Link>
            </div>
          </div>

          {/* Settings / Actions */}
          <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 32, display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleLogout}
              className="sv-btn-dark"
              style={{ padding: "12px 24px", color: "#E50000", border: "1px solid rgba(229,0,0,0.25)" }}
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out Account</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};