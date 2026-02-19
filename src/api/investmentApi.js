import api from "./axios";

// Get all investment plans
export const getPlans = () => {
  return api.get("/plans");
};

// Create new investment plan (Admin)
export const createPlan = (planData) => {
  return api.post("/plans", planData);
};

// Make investment
export const investInPlan = (data) => {
  return api.post("/invest", data);
};

// Get customer investments
export const getCustomerInvestments = (customerId) => {
  return api.get(`/investments/${customerId}`);
};

// Redeem investment
export const redeemInvestment = (investmentId) => {
  return api.post(`/redeem/${investmentId}`);
};
