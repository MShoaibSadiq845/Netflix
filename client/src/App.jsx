import { BrowserRouter, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { AppRoutes } from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";

// Wrapper that conditionally shows Navbar/Footer
const Layout = () => {
  const location = useLocation();
  // Home page has its own embedded nav/footer (Figma design)
  const isHome = location.pathname === "/";
  // Admin pages use their own sidebar layout
  const isAdmin = location.pathname.startsWith("/admin");
  // Auth pages: minimal chrome
  const isAuth = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", display: "flex", flexDirection: "column" }}>
      {!isHome && !isAdmin && <Navbar />}
      <main style={{ flex: 1 }}>
        <AppRoutes />
      </main>
      {!isHome && !isAdmin && !isAuth && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#141414",
              color: "#f8fafc",
              border: "1px solid #262626",
              borderRadius: "10px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
              fontSize: "13px",
            },
            success: { iconTheme: { primary: "#E50000", secondary: "#141414" } },
            error:   { iconTheme: { primary: "#ef4444", secondary: "#141414" } },
          }}
        />
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}