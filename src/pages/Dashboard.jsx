import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPortfolio } from "../api/portfolioApi";
import { getUsageSummary } from "../api/usageApi";
import { useAuth } from "../auth/AuthContext";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";

function Dashboard() {
  const [data, setData] = useState(null);
  const [usageSummary, setUsageSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { customerId } = useAuth();

  // Calculate wallet balance from usage summary
  const walletBalance = usageSummary 
    ? (usageSummary.totalRecharged || 0) - (usageSummary.totalUsed || 0)
    : 0;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [portfolioRes, usageRes] = await Promise.all([
          getPortfolio(customerId),
          getUsageSummary(customerId)
        ]);
        setData(portfolioRes.data);
        setUsageSummary(usageRes.data.data);
      } catch (err) {
        console.error("Failed to load portfolio:", err);
        setError("Failed to load portfolio data");
      } finally {
        setLoading(false);
      }
    };
    
    if (customerId) {
      fetchData();
    }
  }, [customerId]);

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
      <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white p-6 rounded-xl shadow-lg border border-[#1E293B]">
        <h1 className="text-2xl font-bold mb-2">Welcome to Your Dashboard</h1>
        <p className="text-[#94A3B8]">
          Manage your telecom services, wallet, and investments all in one place
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Wallet Balance"
          value={`₹ ${walletBalance}`}
          subtitle="Available balance"
        />
        <StatCard
          title="Total Recharge"
          value={`₹ ${data.totalRecharge || 0}`}
          subtitle="All-time recharge"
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
        <h2 className="text-xl font-semibold mb-4 text-white">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Customer Profile Card */}
          <Link to="/customer" className="block">
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-l-4 border-l-[#38BDF8] card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">My Profile</h3>
                <span className="text-2xl">👤</span>
              </div>
              <p className="text-[#94A3B8] text-sm mb-4">
                View your customer information and account details
              </p>
              <button className="text-[#38BDF8] font-medium text-sm hover:text-[#0EA5E9] transition">
                View Profile →
              </button>
            </div>
          </Link>

          {/* Wallet Card */}
          <Link to="/wallet" className="block">
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-l-4 border-l-[#10B981] card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">Wallet</h3>
                <span className="text-2xl">💳</span>
              </div>
              <p className="text-[#94A3B8] text-sm mb-4">
                Recharge your wallet and view usage history
              </p>
              <button className="text-[#38BDF8] font-medium text-sm hover:text-[#0EA5E9] transition">
                Manage Wallet →
              </button>
            </div>
          </Link>

          {/* Investments Card */}
          <Link to="/investments" className="block">
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-l-4 border-l-[#A855F7] card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">Investments</h3>
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-[#94A3B8] text-sm mb-4">
                Explore plans, invest, and manage your portfolio
              </p>
              <button className="text-[#38BDF8] font-medium text-sm hover:text-[#0EA5E9] transition">
                View Investments →
              </button>
            </div>
          </Link>
        </div>
      </div>

      {/* Detailed sections */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-white">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionCard title="Telecom Usage Summary">
            <div className="space-y-3">
              <p className="text-[#94A3B8] text-sm">
                Total Recharged: ₹ {data.totalRecharge || 0}
              </p>
              <p className="text-[#94A3B8] text-sm">
                Current Wallet Balance: ₹ {walletBalance}
              </p>
              <div className="pt-3 border-t border-[#1E293B]">
                <Link 
                  to="/wallet" 
                  className="text-[#38BDF8] font-medium text-sm hover:text-[#0EA5E9] transition inline-flex items-center"
                >
                  View detailed usage →
                </Link>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Investment Overview">
            <div className="space-y-3">
              <p className="text-[#94A3B8] text-sm">
                Active Investment Plans: {data.activePlans || 0}
              </p>
              <p className="text-[#94A3B8] text-sm">
                Total Invested: ₹ {data.totalInvestment || 0}
              </p>
              <div className="pt-3 border-t border-[#1E293B]">
                <Link 
                  to="/investments" 
                  className="text-[#38BDF8] font-medium text-sm hover:text-[#0EA5E9] transition inline-flex items-center"
                >
                  Manage investments →
                </Link>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Activity Tips */}
      <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-xl">
        <h3 className="font-semibold text-white mb-2">💡 Quick Tips</h3>
        <ul className="text-sm text-[#94A3B8] space-y-1">
          <li>• Keep your wallet balance above ₹500 for uninterrupted service</li>
          <li>• Review your investment plans regularly for optimal returns</li>
          <li>• Check your data usage to avoid extra charges</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
