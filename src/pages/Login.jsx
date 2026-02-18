import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/authApi";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // ⚠️ TEMPORARY SECURITY BYPASS FOR UI DEMO
    // ⚠️ ENABLE REAL AUTH BEFORE PRODUCTION
    
    // 🔒 REAL BACKEND LOGIN (COMMENTED FOR MVP DEMO)
    // try {
    //   const res = await loginUser({ email, password });
    //   login(res.data.token); // token from gateway
    //   toast.success("Login successful!");
    //   navigate("/dashboard");
    // } catch (err) {
    //   toast.error(err.response?.data?.message || "Login failed");
    // } finally {
    //   setLoading(false);
    // }

    // 🟢 TEMPORARY FAKE LOGIN (ANY CREDENTIALS WORK)
    setTimeout(() => {
      login("FAKE_JWT_TOKEN");
      toast.success("Login successful!");
      navigate("/dashboard");
      setLoading(false);
    }, 500); // Simulate network delay
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-center mb-6">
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
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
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
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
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
