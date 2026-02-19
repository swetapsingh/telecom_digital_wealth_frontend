import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("jwt"));
  const [customerId, setCustomerId] = useState(localStorage.getItem("customerId"));
  const [customerEmail, setCustomerEmail] = useState(localStorage.getItem("customerEmail"));

  const login = (jwtToken, id, email) => {
    localStorage.setItem("jwt", jwtToken);
    localStorage.setItem("customerId", id);
    localStorage.setItem("customerEmail", email);
    setToken(jwtToken);
    setCustomerId(id);
    setCustomerEmail(email);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("customerId");
    localStorage.removeItem("customerEmail");
    setToken(null);
    setCustomerId(null);
    setCustomerEmail(null);
  };

  const isAuthenticated = () => {
    return !!token;
  };

  return (
    <AuthContext.Provider value={{ 
      token, 
      customerId, 
      customerEmail, 
      login, 
      logout, 
      isAuthenticated 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
