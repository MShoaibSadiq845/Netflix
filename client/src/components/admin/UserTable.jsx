export const UserTable = ({ users, onToggleBlock }) => {
  return (
    <div className="sv-card" style={{ overflow: "hidden" }}>
      <table className="sv-table">
        <thead>
          <tr>
            <th>User Name</th>
            <th>Email Address</th>
            <th>Role</th>
            <th>Subscription Status</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((u) => (
            <tr key={u._id}>
              <td style={{ fontWeight: 700, color: "#fff" }}>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <span style={{
                  fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4,
                  background: u.role === "admin" ? "rgba(168,85,247,0.15)" : "#1c1c1c",
                  color: u.role === "admin" ? "#a855f7" : "#888",
                  border: u.role === "admin" ? "1px solid rgba(168,85,247,0.3)" : "1px solid #262626"
                }}>
                  {u.role.toUpperCase()}
                </span>
              </td>
              <td>
                <span style={{
                  fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4,
                  background: u.isSubscribed ? "rgba(16,185,129,0.15)" : "#1c1c1c",
                  color: u.isSubscribed ? "#10b981" : "#555",
                  border: u.isSubscribed ? "1px solid rgba(16,185,129,0.3)" : "1px solid #262626"
                }}>
                  {u.isSubscribed ? (u.subscriptionPlan || "ACTIVE") : "INACTIVE"}
                </span>
              </td>
              <td style={{ textAlign: "right" }}>
                {u.role !== "admin" && (
                  <button
                    onClick={() => onToggleBlock(u._id)}
                    className="transition-smooth"
                    style={{
                      fontSize: 11, fontWeight: 700, padding: "6px 14px", borderRadius: 6, cursor: "pointer",
                      background: u.isBlocked ? "rgba(16,185,129,0.15)" : "rgba(229,0,0,0.1)",
                      color: u.isBlocked ? "#10b981" : "#E50000",
                      border: u.isBlocked ? "1px solid rgba(16,185,129,0.35)" : "1px solid rgba(229,0,0,0.3)",
                    }}
                  >
                    {u.isBlocked ? "Unblock Account" : "Block User"}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};