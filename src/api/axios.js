import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8090", // API Gateway URL
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔒 JWT AUTHENTICATION - PRODUCTION READY

// Request Interceptor: Attach JWT token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwt");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle authentication errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and redirect to login
      localStorage.removeItem("jwt");
      localStorage.removeItem("customerId");
      localStorage.removeItem("customerEmail");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
