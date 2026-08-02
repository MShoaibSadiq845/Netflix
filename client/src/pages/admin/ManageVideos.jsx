import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { fetchAdminVideosApi, toggleVideoVisibilityApi, uploadVideoApi } from "../../services/adminService";
import { VideoTable } from "../../components/admin/VideoTable";
import { VideoUploadModal } from "../../components/admin/VideoUploadModal";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { Loader } from "../../components/common/Loader";
import { Film } from "lucide-react";
import toast from "react-hot-toast";

export const ManageVideos = () => {
  const { data: videos, loading, refetch } = useFetch(fetchAdminVideosApi);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggleVisibility = async (videoId) => {
    try {
      await toggleVideoVisibilityApi(videoId);
      toast.success("Movie catalog visibility updated");
      refetch();
    } catch {
      toast.error("Action failed");
    }
  };

  const handleUpload = async (formData) => {
    try {
      await uploadVideoApi(formData);
      toast.success("Content uploaded and added to database!");
      setIsModalOpen(false);
      refetch();
    } catch {
      toast.error("Video file upload failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", display: "flex" }}>
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Area */}
      <main style={{ marginLeft: 240, flex: 1, padding: "48px 60px" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1F1F1F", paddingBottom: 24, marginBottom: 36 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900 }}>Platform Video Catalog</h1>
            <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Add new titles, edit metadata details, or hide active platform content.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="sv-btn-red"
            style={{ padding: "12px 24px", borderRadius: 8, display: "flex", alignItems: "center", gap: 8, background: "#a855f7" }}
            onMouseEnter={e => e.target.style.background = "#9333ea"}
            onMouseLeave={e => e.target.style.background = "#a855f7"}
          >
            <Film className="w-4 h-4" />
            <span>Add New Movie</span>
          </button>
        </div>

        {/* Video Grid */}
        <div className="animate-fade-in">
          <VideoTable videos={videos} onToggleVisibility={handleToggleVisibility} />
        </div>

      </main>

      <VideoUploadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleUpload} />
    </div>
  );
};