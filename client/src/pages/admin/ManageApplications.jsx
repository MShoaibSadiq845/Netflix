import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import {
  fetchAllApplicationsApi,
  toggleReadApplicationApi,
  deleteApplicationApi,
  replyToApplicationApi,
} from "../../services/applicationService";
import { ApplicationTable } from "../../components/admin/ApplicationTable";
import { ReplyModal } from "../../components/admin/ReplyModal";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { Loader } from "../../components/common/Loader";
import toast from "react-hot-toast";

export const ManageApplications = () => {
  const { data: applications, loading, refetch } = useFetch(fetchAllApplicationsApi);
  const [selectedApp, setSelectedApp] = useState(null);
  const [isReplyOpen, setIsReplyOpen] = useState(false);

  const handleToggleRead = async (id) => {
    try {
      const res = await toggleReadApplicationApi(id);
      toast.success(res.message);
      refetch();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application permanently?")) {
      return;
    }
    try {
      const res = await deleteApplicationApi(id);
      toast.success(res.message);
      refetch();
    } catch (err) {
      toast.error("Failed to delete application");
    }
  };

  const handleReplyClick = (app) => {
    setSelectedApp(app);
    setIsReplyOpen(true);
  };

  const handleSendReply = async (id, message) => {
    try {
      const res = await replyToApplicationApi(id, message);
      // 207 = DB updated but email delivery failed (SMTP misconfigured)
      if (res?.emailError) {
        toast.error(`Reply saved, but email delivery failed: ${res.emailError}. Check SMTP config.`);
      } else {
        toast.success("Response email sent and saved successfully!");
      }
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send email reply");
      throw err;
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", display: "flex" }}>
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Content Area */}
      <main style={{ marginLeft: 240, flex: 1, padding: "48px 60px" }}>
        
        {/* Header */}
        <div style={{ borderBottom: "1px solid #1F1F1F", paddingBottom: 24, marginBottom: 36 }}>
          <h1 style={{ fontSize: 28, fontWeight: 900 }}>Support Requests &amp; Applications</h1>
          <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
            Monitor and respond to support tickets, user feedback, and member applications.
          </p>
        </div>

        {/* Applications Table */}
        <div className="animate-fade-in">
          <ApplicationTable
            applications={applications}
            onReplyClick={handleReplyClick}
            onToggleRead={handleToggleRead}
            onDelete={handleDelete}
          />
        </div>

        {/* Reply Modal */}
        {selectedApp && (
          <ReplyModal
            isOpen={isReplyOpen}
            onClose={() => {
              setIsReplyOpen(false);
              setSelectedApp(null);
            }}
            application={selectedApp}
            onSubmit={handleSendReply}
          />
        )}

      </main>
    </div>
  );
};
