import { Routes, Route } from "react-router-dom";
import { Home } from "../pages/client/Home";
import { Browse } from "../pages/client/Browse";
import { MovieDetails } from "../pages/client/MovieDetails";
import { WatchStream } from "../pages/client/WatchStream";
import { SubscriptionPlans } from "../pages/client/SubscriptionPlans";
import { Profile } from "../pages/client/Profile";
import { Support } from "../pages/client/Support";
import { LoginForm } from "../components/auth/LoginForm";
import { SignupForm } from "../components/auth/SignupForm";
import { AdminDashboard } from "../pages/admin/AdminDashboard";
import { ManageUsers } from "../pages/admin/ManageUsers";
import { ManageVideos } from "../pages/admin/ManageVideos";
import { ManageApplications } from "../pages/admin/ManageApplications";
import { NotFound } from "../pages/NotFound";
import { ProtectedRoute } from "../components/common/ProtectedRoute";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/plans" element={<SubscriptionPlans />} />
      <Route path="/support" element={<Support />} />

      {/* Auth Routes */}
      <Route path="/login" element={<div className="min-h-[80vh] flex items-center justify-center p-4"><LoginForm /></div>} />
      <Route path="/signup" element={<div className="min-h-[80vh] flex items-center justify-center p-4"><SignupForm /></div>} />

      {/* User Protected Routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      <Route path="/watch/:id" element={
        <ProtectedRoute requireSubscription>
          <WatchStream />
        </ProtectedRoute>
      } />

      {/* Super Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute adminOnly>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute adminOnly>
          <ManageUsers />
        </ProtectedRoute>
      } />
      <Route path="/admin/videos" element={
        <ProtectedRoute adminOnly>
          <ManageVideos />
        </ProtectedRoute>
      } />
      <Route path="/admin/applications" element={
        <ProtectedRoute adminOnly>
          <ManageApplications />
        </ProtectedRoute>
      } />

      {/* Fallback 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};