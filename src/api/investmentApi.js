import api from "./axios";

export const getPlans = () => {
  return api.get("/plans");
};

export const investInPlan = (data) => {
  return api.post("/invest", data);
};

export const redeemInvestment = (data) => {
  return api.post("/redeem", data);
};

export const getMyInvestments = (customerId) => {
  return api.get(`/investments/${customerId}`);
};
