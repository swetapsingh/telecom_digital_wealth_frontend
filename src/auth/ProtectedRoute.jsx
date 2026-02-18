import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ children }) {
  // ⚠️ TEMPORARY SECURITY BYPASS FOR UI DEMO
  // ⚠️ ENABLE REAL AUTH BEFORE PRODUCTION
  
  // 🔒 REAL JWT CHECK (COMMENTED FOR MVP DEMO)
  // const { token } = useAuth();
  // if (!token) {
  //   return <Navigate to="/login" />;
  // }

  // 🟢 TEMPORARY: Allow all access for demo
  return children;
}

export default ProtectedRoute;
