import api from "./axios";

// Get customer profile from JWT token
export const getCustomerProfile = () => {
  return api.get("/customers/profile");
};

// Get customer by ID
export const getCustomer = (customerId) => {
  return api.get(`/customers/${customerId}`);
};

// Get customer wallet balance
export const getCustomerWallet = (customerId) => {
  return api.get(`/customers/${customerId}/wallet`);
};
