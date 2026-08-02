import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../common/Button";
import { User, Mail, Lock } from "lucide-react";

export const SignupForm = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: Yup.object({
      name: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email address").required("Email is required"),
      password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await signup(values);
        navigate("/login");
      } catch {
        // Handled in context toast
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div style={{
      width: "100%", maxWidth: 420, padding: 36, background: "#141414", border: "1px solid #1F1F1F", borderRadius: 16,
      boxShadow: "0 12px 40px rgba(0, 0, 0, 0.55)", display: "flex", flexDirection: "column", gap: 24
    }}>
      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <img src="/images/1.png" alt="StreamVibe" style={{ height: 44 }} />
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: "0.01em" }}>Create your account</h2>
        <p style={{ fontSize: 12, color: "#666" }}>Register to start your 7-day free trial</p>
      </div>

      <form onSubmit={formik.handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Name */}
        <div>
          <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Full Name</label>
          <div style={{ position: "relative" }}>
            <User className="w-4 h-4 text-[#555]" style={{ position: "absolute", left: 14, top: 15 }} />
            <input
              name="name"
              onChange={formik.handleChange}
              value={formik.values.name}
              placeholder="John Doe"
              className="sv-input"
              style={{ paddingLeft: 42 }}
            />
          </div>
          {formik.touched.name && formik.errors.name && (
            <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div>
          <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Email Address</label>
          <div style={{ position: "relative" }}>
            <Mail className="w-4 h-4 text-[#555]" style={{ position: "absolute", left: 14, top: 15 }} />
            <input
              name="email"
              type="email"
              onChange={formik.handleChange}
              value={formik.values.email}
              placeholder="you@example.com"
              className="sv-input"
              style={{ paddingLeft: 42 }}
            />
          </div>
          {formik.touched.email && formik.errors.email && (
            <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div>
          <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Password</label>
          <div style={{ position: "relative" }}>
            <Lock className="w-4 h-4 text-[#555]" style={{ position: "absolute", left: 14, top: 15 }} />
            <input
              name="password"
              type="password"
              onChange={formik.handleChange}
              value={formik.values.password}
              placeholder="••••••••"
              className="sv-input"
              style={{ paddingLeft: 42 }}
            />
          </div>
          {formik.touched.password && formik.errors.password && (
            <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.password}</span>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="sv-btn-red"
          disabled={formik.isSubmitting}
          style={{ width: "100%", padding: "14px 0", borderRadius: 8, justifyContent: "center", border: "none", cursor: "pointer", marginTop: 12 }}
        >
          {formik.isSubmitting ? "Registering..." : "Register Now"}
        </button>
      </form>

      <p style={{ textAlign: "center", fontSize: 12, color: "#666" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#E50000", fontWeight: 700, textDecoration: "none" }}
          onMouseEnter={e => e.target.style.textDecoration = "underline"}
          onMouseLeave={e => e.target.style.textDecoration = "none"}>
          Log In
        </Link>
      </p>
    </div>
  );
};