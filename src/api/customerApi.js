import api from "./axios";

export const getCustomer = (customerId) => {
  return api.get(`/customers/${customerId}`);
};

export const getCustomerWallet = (customerId) => {
  return api.get(`/customers/${customerId}/wallet`);
};
