import api from "./api";

export const activateFreeTrialApi = async () => {
  const response = await api.post("/subscriptions/free-trial");
  return response.data;
};

export const activatePlanApi = async (paymentData) => {
  const response = await api.post("/subscriptions/activate", paymentData);
  return response.data;
};