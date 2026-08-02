import { useFormik } from "formik";
import * as Yup from "yup";
import { CreditCard, X } from "lucide-react";

export const CardDetailsModal = ({ isOpen, onClose, selectedPlan, onSubmit }) => {
  const formik = useFormik({
    initialValues: {
      cardHolderName: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
    },
    validationSchema: Yup.object({
      cardHolderName: Yup.string().required("Cardholder name is required"),
      cardNumber: Yup.string().matches(/^[0-9]{16}$/, "Card number must be 16 digits").required("Card number is required"),
      expiryDate: Yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "MM/YY format required").required("Expiry date is required"),
      cvv: Yup.string().matches(/^[0-9]{3,4}$/, "CVV must be 3-4 digits").required("CVV is required"),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }}>
      <div className="sv-card" style={{ width: "100%", maxWidth: 440, padding: 32, position: "relative", background: "#141414", border: "1px solid #262626" }}>
        
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: "absolute", top: 20, right: 20, background: "transparent", border: "none",
          color: "#999", cursor: "pointer"
        }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "#999"}>
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <div style={{ width: 36, height: 36, background: "rgba(229,0,0,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justify: "center" }}>
            <CreditCard className="w-5 h-5 text-[#E50000]" />
          </div>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Activate {selectedPlan?.name} Plan</h2>
            <p style={{ fontSize: 11, color: "#666" }}>Secure logic-based test transaction</p>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Cardholder Name */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Cardholder Name</label>
            <input
              name="cardHolderName"
              onChange={formik.handleChange}
              value={formik.values.cardHolderName}
              placeholder="John Doe"
              className="sv-input"
            />
            {formik.touched.cardHolderName && formik.errors.cardHolderName && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.cardHolderName}</span>
            )}
          </div>

          {/* Card Number */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Card Number (16 Digits)</label>
            <input
              name="cardNumber"
              maxLength="16"
              onChange={formik.handleChange}
              value={formik.values.cardNumber}
              placeholder="4000123456789010"
              className="sv-input"
            />
            {formik.touched.cardNumber && formik.errors.cardNumber && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.cardNumber}</span>
            )}
          </div>

          {/* Expiry & CVV */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Expiry (MM/YY)</label>
              <input
                name="expiryDate"
                onChange={formik.handleChange}
                value={formik.values.expiryDate}
                placeholder="12/28"
                className="sv-input"
              />
              {formik.touched.expiryDate && formik.errors.expiryDate && (
                <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.expiryDate}</span>
              )}
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>CVV</label>
              <input
                name="cvv"
                type="password"
                maxLength="4"
                onChange={formik.handleChange}
                value={formik.values.cvv}
                placeholder="123"
                className="sv-input"
              />
              {formik.touched.cvv && formik.errors.cvv && (
                <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.cvv}</span>
              )}
            </div>
          </div>

          {/* Pricing Info */}
          <div style={{ background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8, padding: 16, marginTop: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 4 }}>
              <span>Duration</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>{selectedPlan?.period === "year" ? "365 Days" : "30 Days"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#888" }}>
              <span>Total Price</span>
              <span style={{ color: "#E50000", fontWeight: 800 }}>${selectedPlan?.price}</span>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="sv-btn-red" style={{ width: "100%", padding: "14px 0", borderRadius: 8, justifyContent: "center", border: "none", cursor: "pointer", marginTop: 12 }}>
            Confirm &amp; Pay ${selectedPlan?.price}
          </button>
        </form>
      </div>
    </div>
  );
};