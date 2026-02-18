import api from "./axios";

export const rechargeWallet = (data) => {
  return api.post("/usage/recharge", data);
};

export const consumeUsage = (data) => {
  return api.post("/usage/consume", data);
};

export const getUsageHistory = (customerId) => {
  return api.get(`/usage/${customerId}`);
};
