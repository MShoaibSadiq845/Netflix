import { API_BASE_URL } from "../../utils/constants";
import { Eye, EyeOff } from "lucide-react";

export const VideoTable = ({ videos, onToggleVisibility }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {videos?.map((video) => (
        <div key={video._id} className="sv-card" style={{ padding: 20, display: "flex", flexDirection: "column", justify: "space-between", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 8, overflow: "hidden", background: "#000" }}>
              <img src={video.thumbnailUrl?.startsWith("/images") ? video.thumbnailUrl : `${API_BASE_URL}${video.thumbnailUrl}`} alt={video.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <span style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.15)", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, color: "#ccc" }}>
                {video.genre}
              </span>
            </div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{video.title}</h3>
              <p style={{ fontSize: 12, color: "#888", lineHeight: 1.5 }}>{video.description}</p>
            </div>
          </div>

          <button
            onClick={() => onToggleVisibility(video._id)}
            className="transition-smooth"
            style={{
              width: "100%", padding: "10px 0", borderRadius: 8, fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer",
              background: video.isVisible ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.12)",
              color: video.isVisible ? "#10b981" : "#f59e0b",
              border: video.isVisible ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(245,158,11,0.3)"
            }}
          >
            {video.isVisible ? (
              <>
                <Eye className="w-4 h-4" />
                <span>Visible on Platform</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4" />
                <span>Hidden from Users</span>
              </>
            )}
          </button>
        </div>
      ))}
    </div>
  );
};