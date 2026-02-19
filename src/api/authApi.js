import api from "./axios";

// Register new customer
export const registerUser = (data) => {
  return api.post("/auth/register", data);
};

// Login customer
export const loginUser = (credentials) => {
  return api.post("/auth/login", credentials);
};
