import api from "./axios";

// Recharge wallet
export const rechargeWallet = (data) => {
  return api.post("/usage/recharge", data);
};

// Consume/use telecom services
export const consumeUsage = (data) => {
  return api.put("/usage/consume", data);
};

// Get usage summary
export const getUsageSummary = (customerId) => {
  return api.get(`/usage/${customerId}`);
};
