import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPortfolio } from "../api/portfolioApi";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // ⚠️ TEMPORARY SECURITY BYPASS FOR UI DEMO
    // ⚠️ ENABLE REAL AUTH BEFORE PRODUCTION
    
    // 🔒 REAL BACKEND CALL (COMMENTED FOR MVP DEMO)
    // const fetchData = async () => {
    //   try {
    //     const res = await getPortfolio(1); // customerId later dynamic
    //     setData(res.data);
    //   } catch (err) {
    //     setError("Failed to load portfolio data");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchData();

    // 🟢 TEMPORARY: Mock data for demo
    setTimeout(() => {
      setData({
        walletBalance: 2500,
        usageSummary: "3.5 GB",
        activePlans: 2,
        totalInvestment: 15000,
        usageDetails: "Calls & data usage healthy. Current cycle usage is optimal.",
        investmentDetails: "Long-term growth plans active. Portfolio performing well.",
      });
      setLoading(false);
    }, 800); // Simulate network delay
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded">
        {error}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-blue-700 text-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">Welcome to Your Dashboard</h1>
        <p className="text-blue-100">
          Manage your telecom services, wallet, and investments all in one place
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Wallet Balance"
          value={`₹ ${data.walletBalance || 0}`}
          subtitle="Available balance"
        />
        <StatCard
          title="Data Usage"
          value={data.usageSummary || "N/A"}
          subtitle="Current cycle"
        />
        <StatCard
          title="Active Plans"
          value={data.activePlans || 0}
          subtitle="Investment plans"
        />
        <StatCard
          title="Total Investment"
          value={`₹ ${data.totalInvestment || 0}`}
          subtitle="Current portfolio"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Customer Profile Card */}
          <Link to="/customer" className="block">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-blue-500 card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">My Profile</h3>
                <span className="text-2xl">👤</span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                View your customer information and account details
              </p>
              <button className="text-accent font-medium text-sm hover:underline">
                View Profile →
              </button>
            </div>
          </Link>

          {/* Wallet Card */}
          <Link to="/wallet" className="block">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-green-500 card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">Wallet</h3>
                <span className="text-2xl">💳</span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Recharge your wallet and view usage history
              </p>
              <button className="text-accent font-medium text-sm hover:underline">
                Manage Wallet →
              </button>
            </div>
          </Link>

          {/* Investments Card */}
          <Link to="/investments" className="block">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-purple-500 card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">Investments</h3>
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Explore plans, invest, and manage your portfolio
              </p>
              <button className="text-accent font-medium text-sm hover:underline">
                View Investments →
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* Detailed sections */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionCard title="Telecom Usage Summary">
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">
                {data.usageDetails || "No usage data available"}
              </p>
              <div className="pt-3 border-t">
                <Link 
                  to="/wallet" 
                  className="text-accent font-medium text-sm hover:underline inline-flex items-center"
                >
                  View detailed usage →
                </Link>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Investment Overview">
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">
                {data.investmentDetails || "No investment data available"}
              </p>
              <div className="pt-3 border-t">
                <Link 
                  to="/investments" 
                  className="text-accent font-medium text-sm hover:underline inline-flex items-center"
                >
                  Manage investments →
                </Link>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Activity Tips */}
      <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-2">💡 Quick Tips</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Keep your wallet balance above ₹500 for uninterrupted service</li>
          <li>• Review your investment plans regularly for optimal returns</li>
          <li>• Check your data usage to avoid extra charges</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
