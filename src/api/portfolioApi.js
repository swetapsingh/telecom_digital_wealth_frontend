import api from "./axios";

export const getPortfolio = (customerId) => {
  return api.get(`/portfolio/${customerId}`);
};
