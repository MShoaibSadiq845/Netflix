import { useFetch } from "../../hooks/useFetch";
import { fetchAllUsersApi, toggleBlockUserApi } from "../../services/adminService";
import { UserTable } from "../../components/admin/UserTable";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { Loader } from "../../components/common/Loader";
import toast from "react-hot-toast";

export const ManageUsers = () => {
  const { data: users, loading, refetch } = useFetch(fetchAllUsersApi);

  const handleToggleBlock = async (userId) => {
    try {
      await toggleBlockUserApi(userId);
      toast.success("User account permission modified");
      refetch();
    } catch {
      toast.error("Failed to alter user permission status");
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
          <h1 style={{ fontSize: 28, fontWeight: 900 }}>User Management Panel</h1>
          <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Block or restore user access to OTT content resources based on user status.</p>
        </div>

        {/* User Table container */}
        <div className="animate-fade-in">
          <UserTable users={users} onToggleBlock={handleToggleBlock} />
        </div>

      </main>
    </div>
  );
};