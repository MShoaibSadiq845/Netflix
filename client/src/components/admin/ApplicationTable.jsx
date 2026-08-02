import { formatDate } from "../../utils/helpers";
import { Check, Mail, Reply, Trash2 } from "lucide-react";

export const ApplicationTable = ({
  applications,
  onReplyClick,
  onToggleRead,
  onDelete,
}) => {
  return (
    <div className="sv-card" style={{ overflow: "hidden" }}>
      <table className="sv-table">
        <thead>
          <tr>
            <th>Sender</th>
            <th>Contact Details</th>
            <th>Message</th>
            <th>Status</th>
            <th>Date Submitted</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications?.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ textAlign: "center", color: "#666", padding: "40px 0" }}>
                No support requests or applications found in database.
              </td>
            </tr>
          ) : (
            applications?.map((app) => {
              // Unread applications are highlighted with bold or subtle background
              const isUnread = !app.isRead;
              const statusColors = {
                pending: { bg: "rgba(245,158,11,0.15)", text: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" },
                read: { bg: "rgba(59,130,246,0.15)", text: "#3b82f6", border: "1px solid rgba(59,130,246,0.3)" },
                replied: { bg: "rgba(16,185,129,0.15)", text: "#10b981", border: "1px solid rgba(16,185,129,0.3)" },
              };
              const style = statusColors[app.status] || statusColors.pending;

              return (
                <tr
                  key={app._id}
                  style={{
                    background: isUnread ? "rgba(229,0,0,0.02)" : "transparent",
                    borderLeft: isUnread ? "3px solid #E50000" : "none",
                  }}
                >
                  <td style={{ fontWeight: isUnread ? 800 : 600, color: isUnread ? "#fff" : "#ccc" }}>
                    {app.userName}
                  </td>
                  <td>
                    <div style={{ fontSize: 12 }}>{app.userEmail}</div>
                    {app.phone && <div style={{ fontSize: 10, color: "#666", marginTop: 2 }}>{app.phone}</div>}
                  </td>
                  <td>
                    <div
                      style={{
                        maxWidth: 240,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontSize: 12,
                      }}
                      title={app.message}
                    >
                      {app.message}
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "2px 6px",
                        borderRadius: 4,
                        background: style.bg,
                        color: style.text,
                        border: style.border,
                        textTransform: "uppercase",
                      }}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td style={{ fontSize: 11, color: "#888" }}>
                    {formatDate(app.createdAt)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", alignItems: "center" }}>
                      {/* Mark read button */}
                      <button
                        onClick={() => onToggleRead(app._id)}
                        title={app.isRead ? "Mark as Unread" : "Mark as Read"}
                        style={{
                          background: "#1A1A1A",
                          border: "1px solid #262626",
                          borderRadius: 6,
                          width: 32,
                          height: 32,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: app.isRead ? "#888" : "#E50000",
                        }}
                      >
                        <Check size={14} />
                      </button>

                      {/* Reply button */}
                      <button
                        onClick={() => onReplyClick(app)}
                        title="Send custom email reply"
                        style={{
                          background: "#1A1A1A",
                          border: "1px solid #262626",
                          borderRadius: 6,
                          width: 32,
                          height: 32,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#10b981",
                        }}
                      >
                        <Reply size={14} />
                      </button>

                      {/* Delete button */}
                      <button
                        onClick={() => onDelete(app._id)}
                        title="Permanently delete application"
                        style={{
                          background: "rgba(239,68,68,0.1)",
                          border: "1px solid rgba(239,68,68,0.25)",
                          borderRadius: 6,
                          width: 32,
                          height: 32,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#ef4444",
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
