import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/authApi";
import { getCustomerProfile } from "../api/customerApi";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      console.log("Attempting login with:", { email });
      
      // Step 1: Login and get JWT token
      const loginRes = await loginUser({ email, password });
      
      console.log("Login response:", loginRes);
      
      if (loginRes.data.success) {
        const jwtToken = loginRes.data.data; // JWT token from response
        
        // Temporarily store token to use for profile request
        localStorage.setItem("jwt", jwtToken);
        
        // Step 2: Fetch customer profile using JWT token
        const profileRes = await getCustomerProfile();
        const profile = profileRes.data;
        
        console.log("Profile fetched:", profile);
        
        // Step 3: Store all auth data in context
        login(jwtToken, profile.id, profile.email);
        
        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(loginRes.data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error details:", {
        message: err.message,
        response: err.response,
        status: err.response?.status,
        data: err.response?.data
      });
      
      // More specific error messages
      if (err.code === "ERR_NETWORK") {
        toast.error("Network error! Check if backend is running on port 8090");
      } else if (err.response?.status === 0) {
        toast.error("CORS error! Backend is blocking the request");
      } else {
        toast.error(err.response?.data?.message || "Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        {/* Logo at top - Paytm/GPay style */}
        <div className="flex justify-center mb-8">
          <img 
            src={logo} 
            alt="Telecom Wealth Platform" 
            className="h-40 w-80 object-contain"
          />
        </div>
        
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Login to Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 placeholder-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 placeholder-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent text-white py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-accent cursor-pointer hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
