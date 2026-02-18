import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../auth/AuthContext";

function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-primary text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold tracking-wide">
        Telecom Wealth
      </h1>

      <div className="flex gap-6 text-sm items-center">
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
          className="bg-accent px-4 py-1 rounded hover:bg-blue-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
