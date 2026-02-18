import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // API Gateway URL (change later)
  headers: {
    "Content-Type": "application/json",
  },
});

// ⚠️ TEMPORARY SECURITY BYPASS FOR UI DEMO
// ⚠️ ENABLE REAL AUTH BEFORE PRODUCTION

// 🔒 JWT attachment (COMMENTED FOR MVP DEMO)
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("jwt");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// 🔒 Auto logout on 401 (COMMENTED FOR MVP DEMO)
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem("jwt");
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );

export default api;
