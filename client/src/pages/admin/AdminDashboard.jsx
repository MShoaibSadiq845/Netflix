import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import { fetchAllUsersApi, fetchAdminVideosApi } from "../../services/adminService";
import { fetchAllApplicationsApi } from "../../services/applicationService";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { Users, PlayCircle, ShieldCheck, MessageSquare } from "lucide-react";
import { Loader } from "../../components/common/Loader";

export const AdminDashboard = () => {
  const { data: users, loading: usersLoading } = useFetch(fetchAllUsersApi);
  const { data: videos, loading: videosLoading } = useFetch(fetchAdminVideosApi);
  const { data: applications, loading: appsLoading } = useFetch(fetchAllApplicationsApi);

  if (usersLoading || videosLoading || appsLoading) return <Loader />;

  // Calculate metrics
  const totalUsers = users?.length || 0;
  const subscribedUsers = users?.filter(u => u.isSubscribed).length || 0;
  const totalVideos = videos?.length || 0;
  const unreadApps = applications?.filter(a => !a.isRead).length || 0;

  const stats = [
    { label: "Total Registered Users", value: totalUsers, icon: Users, color: "#a855f7" },
    { label: "Active Subscriptions", value: subscribedUsers, icon: ShieldCheck, color: "#10b981" },
    { label: "Total Video Titles", value: totalVideos, icon: PlayCircle, color: "#3b82f6" },
    { label: "Unread Applications", value: unreadApps, icon: MessageSquare, color: "#ef4444" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", display: "flex" }}>
      {/* Sidebar Nav */}
      <AdminSidebar />

      {/* Main Admin Area */}
      <main style={{ marginLeft: 240, flex: 1, padding: "48px 60px" }}>
        
        {/* Header */}
        <div style={{ borderBottom: "1px solid #1F1F1F", paddingBottom: 24, marginBottom: 36 }}>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>Super Admin Control Panel</h1>
          <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Manage OTT platform user permissions, billing records, and catalog content visibility.</p>
        </div>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 40 }}>
          {stats.map((s, idx) => (
            <div key={idx} className="sv-stat-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>{s.label}</p>
                <p style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{s.value}</p>
              </div>
              <div style={{
                width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                background: `${s.color}15`, border: `1px solid ${s.color}35`
              }}>
                <s.icon style={{ width: 22, height: 22, color: s.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Lists */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {/* Recent Users */}
          <div className="sv-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Recent Users</h3>
            <table className="sv-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Subscription</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {users?.slice(0, 5).map((u) => (
                  <tr key={u._id}>
                    <td style={{ fontWeight: 600, color: "#fff" }}>{u.name}</td>
                    <td>{u.isSubscribed ? "Active" : "None"}</td>
                    <td>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                        background: u.isBlocked ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                        color: u.isBlocked ? "#ef4444" : "#10b981"
                      }}>
                        {u.isBlocked ? "Blocked" : "Active"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recent Video Uploads */}
          <div className="sv-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Recent Catalog Updates</h3>
            <table className="sv-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Genre</th>
                  <th>Visibility</th>
                </tr>
              </thead>
              <tbody>
                {videos?.slice(0, 5).map((v) => (
                  <tr key={v._id}>
                    <td style={{ fontWeight: 600, color: "#fff" }}>{v.title}</td>
                    <td>{v.genre}</td>
                    <td>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                        background: v.isVisible ? "rgba(59,130,246,0.15)" : "rgba(245,158,11,0.15)",
                        color: v.isVisible ? "#3b82f6" : "#f59e0b"
                      }}>
                        {v.isVisible ? "Visible" : "Hidden"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="sv-card" style={{ padding: 24, marginTop: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Recent Support &amp; Contact Form Submissions</h3>
            <Link to="/admin/applications" style={{ fontSize: 12, color: "#E50000", fontWeight: 600, textDecoration: "none" }}>
              View All Applications →
            </Link>
          </div>
          <table className="sv-table">
            <thead>
              <tr>
                <th>Sender</th>
                <th>Email</th>
                <th>Message</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications?.slice(0, 5).map((app) => (
                <tr key={app._id}>
                  <td style={{ fontWeight: 600, color: "#fff" }}>{app.userName}</td>
                  <td>{app.userEmail}</td>
                  <td>
                    <div style={{ maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {app.message}
                    </div>
                  </td>
                  <td>
                    <span style={{
                      fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                      background: app.status === "replied" ? "rgba(16,185,129,0.15)" : app.status === "read" ? "rgba(59,130,246,0.15)" : "rgba(245,158,11,0.15)",
                      color: app.status === "replied" ? "#10b981" : app.status === "read" ? "#3b82f6" : "#f59e0b",
                      textTransform: "uppercase"
                    }}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
              {applications?.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center", color: "#666", padding: "16px 0" }}>
                    No applications submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};