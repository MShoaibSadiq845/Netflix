import { createContext, useState, useEffect } from "react";
import { loginApi, registerApi, getProfileApi } from "../services/authService";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("ott_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const data = await getProfileApi();
      setUser(data);
      localStorage.setItem("ott_user", JSON.stringify(data));
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("ott_token");
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    try {
      const data = await loginApi(credentials);
      localStorage.setItem("ott_token", data.token);
      localStorage.setItem("ott_user", JSON.stringify(data));
      setUser(data);
      toast.success(`Welcome back, ${data.name}!`);
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
      throw err;
    }
  };

  const signup = async (userData) => {
    try {
      const data = await registerApi(userData);
      localStorage.setItem("ott_token", data.token);
      localStorage.setItem("ott_user", JSON.stringify(data));
      setUser(data);
      toast.success("Account created successfully!");
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("ott_token");
    localStorage.removeItem("ott_user");
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        fetchProfile,
        isAdmin: user?.role === "admin",
        isSubscribed: Boolean(
          user?.isSubscribed &&
            user?.subscriptionExpiresAt &&
            new Date(user.subscriptionExpiresAt) > new Date()
        ),
        hasActiveAccess: Boolean(
          (user?.isSubscribed &&
            user?.subscriptionExpiresAt &&
            new Date(user.subscriptionExpiresAt) > new Date()) ||
          (user?.isSubscribed &&
            user?.trialExpiresAt &&
            new Date(user.trialExpiresAt) > new Date())
        ),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};