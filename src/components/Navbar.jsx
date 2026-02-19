import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../auth/AuthContext";
import logo from "../assets/logo.jpg";

function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-[#0B1220] text-white px-6 py-4 flex justify-between items-center shadow-lg border-b border-[#1E293B]">
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="TW Platform Logo"
          className="h-10 w-auto object-contain"
        />
        <span className="text-white font-semibold text-lg tracking-wide">
          Telecom Wealth
        </span>
      </div>

      <div className="flex gap-6 text-sm items-center">
        {/* Show Login/Register when NOT logged in */}
        {!token && (
          <>
            <Link 
              to="/login" 
              className="bg-[#38BDF8] text-[#0B1220] px-4 py-2 rounded-md font-medium hover:bg-[#0EA5E9] transition"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="bg-white border border-[#38BDF8] text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-[#38BDF8] hover:text-white transition"
            >
              Register
            </Link>
          </>
        )}

        {/* Show Dashboard/Profile/Wallet/Investments/Logout when logged in */}
        {token && (
          <>
            <Link to="/dashboard" className="hover:text-accent transition">
              Dashboard
            </Link>
            <Link to="/customer" className="hover:text-accent transition">
              Profile
            </Link>
            <Link to="/wallet" className="hover:text-accent transition">
              Wallet
            </Link>
            <Link to="/investments" className="hover:text-accent transition">
              Investments
            </Link>
            <button
              onClick={handleLogout}
              className="bg-[#38BDF8] text-[#0B1220] px-4 py-2 rounded-md font-medium hover:bg-[#0EA5E9] transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
