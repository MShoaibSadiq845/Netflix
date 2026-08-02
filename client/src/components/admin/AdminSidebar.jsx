import { NavLink, Link } from "react-router-dom";
import { Users, Film, LayoutDashboard, ArrowLeft, MessageSquare } from "lucide-react";

export const AdminSidebar = () => {
  return (
    <div style={{
      width: 240, height: "100vh", background: "#141414", borderRight: "1px solid #1F1F1F",
      position: "fixed", top: 0, left: 0, padding: "28px 0", display: "flex", flexDirection: "column",
      justifyContent: "space-between", zIndex: 40
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        {/* Brand */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 24px", textDecoration: "none" }}>
          <img src="/images/1.png" alt="Logo" style={{ height: 26 }} />
          <span style={{ fontSize: 16, fontWeight: 900, color: "#fff", letterSpacing: "0.02em" }}>StreamVibe</span>
          <span style={{ background: "rgba(168,85,247,0.15)", color: "#a855f7", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>ADMIN</span>
        </Link>

        {/* Navigation */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `sv-admin-sidebar-item${isActive ? " active" : ""}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) => `sv-admin-sidebar-item${isActive ? " active" : ""}`}
          >
            <Users className="w-4 h-4" />
            <span>Manage Users</span>
          </NavLink>

          <NavLink
            to="/admin/videos"
            className={({ isActive }) => `sv-admin-sidebar-item${isActive ? " active" : ""}`}
          >
            <Film className="w-4 h-4" />
            <span>Video Library</span>
          </NavLink>

          <NavLink
            to="/admin/applications"
            className={({ isActive }) => `sv-admin-sidebar-item${isActive ? " active" : ""}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Manage Applications</span>
          </NavLink>
        </nav>
      </div>

      {/* Return to platform link */}
      <div style={{ padding: "0 20px" }}>
        <Link to="/" style={{
          display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 8,
          background: "#1A1A1A", border: "1px solid #262626", color: "#ccc", fontSize: 13, fontWeight: 600,
          textDecoration: "none", transition: "all 0.2s"
        }} onMouseEnter={e => e.target.style.background = "#222"} onMouseLeave={e => e.target.style.background = "#1A1A1A"}>
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Panel</span>
        </Link>
      </div>
    </div>
  );
};
