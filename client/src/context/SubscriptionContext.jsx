import { createContext, useContext, useState } from "react";
import { SUBSCRIPTION_PLANS } from "../utils/constants";
import { activatePlanApi, activateFreeTrialApi } from "../services/subscriptionService";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

const SubscriptionContext = createContext();

export const SubscriptionProvider = ({ children }) => {
  const { fetchProfile } = useAuth();
  const [loading, setLoading] = useState(false);

  const subscribeToPlan = async (paymentData) => {
    setLoading(true);
    try {
      await activatePlanApi(paymentData);
      toast.success("Subscription updated successfully!");
      await fetchProfile();
    } catch (err) {
      toast.error(err.response?.data?.message || "Payment failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const startTrial = async () => {
    setLoading(true);
    try {
      await activateFreeTrialApi();
      await fetchProfile();
    } catch (err) {
      toast.error(err.response?.data?.message || "Trial activation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SubscriptionContext.Provider value={{ plans: SUBSCRIPTION_PLANS, subscribeToPlan, startTrial, loading }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => useContext(SubscriptionContext);