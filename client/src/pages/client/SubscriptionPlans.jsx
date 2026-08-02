import { useState } from "react";
import { SUBSCRIPTION_PLANS } from "../../utils/constants";
import { PlanCard } from "../../components/subscription/PlanCard";
import { CardDetailsModal } from "../../components/subscription/CardDetailsModal";
import { activateFreeTrialApi, activatePlanApi } from "../../services/subscriptionService";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export const SubscriptionPlans = () => {
  const { user, fetchProfile, isSubscribed } = useAuth();
  const navigate = useNavigate();
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showTrialExpiredModal, setShowTrialExpiredModal] = useState(false);

  const handleFreeTrial = async () => {
    if (!user) {
      toast.error("Please log in to activate your free trial");
      navigate("/login");
      return;
    }

    try {
      const res = await activateFreeTrialApi();
      toast.success(res.message || "1-Day Free Trial activated successfully!");
      await fetchProfile();
    } catch (err) {
      const status = err.response?.status;
      const data = err.response?.data;

      if (status === 403 && data?.trialExpired) {
        // Trial is over — show blocking modal
        setShowTrialExpiredModal(true);
        return;
      }

      if (status === 400 && data?.trialActive) {
        toast.success("Your free trial is still active! Enjoy StreamVibe.");
        return;
      }

      toast.error(data?.message || "Trial activation failed");
    }
  };

  const handleSelectPlan = (plan) => {
    if (!user) {
      toast.error("Please log in to select a plan");
      navigate("/login");
      return;
    }

    if (plan.mode === "trial") {
      // Check client-side first for fast feedback, server validates authoritatively
      if (user?.hasUsedTrial) {
        const now = new Date();
        const expired = !user?.trialExpiresAt || new Date(user.trialExpiresAt) < now;
        if (expired) {
          setShowTrialExpiredModal(true);
          return;
        }
        toast.success("Your free trial is still active! Enjoy StreamVibe.");
        return;
      }
      handleFreeTrial();
    } else {
      setSelectedPlan(plan);
      setIsModalOpen(true);
    }
  };

  const handlePaymentSubmit = async (paymentData) => {
    try {
      // Send plan name, price, durationDays, and card info to server
      const payload = {
        ...paymentData,
        planName: selectedPlan.name,
        price: selectedPlan.price,
        durationDays: billing === "monthly" ? 30 : 365,
      };
      await activatePlanApi(payload);
      toast.success(`${selectedPlan.name} Plan Activated Successfully!`);
      setIsModalOpen(false);
      fetchProfile();
    } catch (err) {
      toast.error(err.response?.data?.message || "Payment activation failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", padding: "64px 48px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8, letterSpacing: "-0.01em" }}>Choose the plan that's right for you</h1>
            <p style={{ fontSize: 13, color: "#888" }}>Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences.</p>
          </div>
          <div style={{ background: "#141414", border: "1px solid #1F1F1F", borderRadius: 10, padding: 4, display: "flex" }}>
            {["monthly", "yearly"].map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                style={{
                  background: billing === b ? "#1A1A1A" : "transparent",
                  color: billing === b ? "#fff" : "#888",
                  border: "none",
                  borderRadius: 7,
                  padding: "8px 16px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  textTransform: "capitalize",
                  transition: "all 0.2s"
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Plans Grid */}
        <div id="plans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(285px, 1fr))", gap: 24 }}>
          {SUBSCRIPTION_PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billing={billing}
              onSelect={handleSelectPlan}
              isCurrent={user?.subscriptionPlan === plan.name && isSubscribed}
            />
          ))}
        </div>

        {/* Free Trial CTA Banner */}
        <section style={{ position: "relative", borderRadius: 16, overflow: "hidden", minHeight: 180, display: "flex", alignItems: "center" }}>
          <img src="/images/17.png" alt="CTA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,0.55)" }} />
          <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "36px 48px" }}>
            <div>

            </div>
            <button
              onClick={handleFreeTrial}
              className="sv-btn-red"
              style={{ fontSize: 14, padding: "14px 28px", borderRadius: 10, whiteSpace: "nowrap", flexShrink: 0, letterSpacing: "0.01em", border: "none", cursor: "pointer" }}
            >
              Start a Free Trial
            </button>
          </div>
        </section>

      </div>

      <CardDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
        onSubmit={handlePaymentSubmit}
      />

      {/* Trial Expired Blocking Modal */}
      {showTrialExpiredModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(6px)"
        }}>
          <div style={{
            background: "#141414", border: "1px solid #2a2a2a",
            borderRadius: 16, padding: "40px 36px",
            maxWidth: 440, width: "90%", textAlign: "center"
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏰</div>
            <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 12, color: "#fff" }}>Your Free Trial is Over</h2>
            <p style={{ fontSize: 13, color: "#888", lineHeight: 1.7, marginBottom: 28 }}>
              Your free trial has expired. To continue enjoying unlimited access to all movies and shows, please subscribe to one of our plans.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button
                onClick={() => setShowTrialExpiredModal(false)}
                style={{
                  background: "transparent", border: "1px solid #333",
                  color: "#888", padding: "11px 22px", borderRadius: 8,
                  fontSize: 13, fontWeight: 600, cursor: "pointer"
                }}
              >
                Dismiss
              </button>
              <button
                onClick={() => { setShowTrialExpiredModal(false); document.getElementById('plans-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="sv-btn-red"
                style={{ padding: "11px 22px", borderRadius: 8, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer" }}
              >
                View Subscription Plans
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};