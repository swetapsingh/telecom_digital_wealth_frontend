import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { rechargeWallet, getUsageSummary } from "../api/usageApi";
import toast from "react-hot-toast";
import SectionCard from "../components/SectionCard";

function Wallet() {
  const [rechargeAmount, setRechargeAmount] = useState("");
  const [usageSummary, setUsageSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recharging, setRecharging] = useState(false);
  const { customerId } = useAuth();

  // Calculate wallet balance from usage summary
  const walletBalance = usageSummary 
    ? (usageSummary.totalRecharged || 0) - (usageSummary.totalUsed || 0)
    : 0;

  useEffect(() => {
    fetchWalletData();
  }, [customerId]);

  const fetchWalletData = async () => {
    try {
      setLoading(true);
      const usageRes = await getUsageSummary(customerId);
      setUsageSummary(usageRes.data.data);
    } catch (err) {
      console.error("Failed to load wallet data:", err);
      toast.error("Failed to load wallet data");
    } finally {
      setLoading(false);
    }
  };

  const handleRecharge = async () => {
    if (!rechargeAmount || parseFloat(rechargeAmount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setRecharging(true);
    try {
      const res = await rechargeWallet({
        customerId: parseInt(customerId),
        amount: parseFloat(rechargeAmount)
      });

      if (res.data.success) {
        toast.success("Wallet recharged successfully!");
        setRechargeAmount("");
        fetchWalletData(); // Refresh wallet data
      } else {
        toast.error(res.data.message || "Recharge failed");
      }
    } catch (err) {
      console.error("Recharge error:", err);
      toast.error(err.response?.data?.message || "Recharge failed");
    } finally {
      setRecharging(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Balance */}
      <SectionCard title="Wallet Balance">
        <p className="text-2xl font-semibold">₹ {walletBalance}</p>
      </SectionCard>

      {/* Recharge */}
      <SectionCard title="Recharge Wallet">
        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Enter amount"
            className="border px-3 py-2 rounded w-full"
            value={rechargeAmount}
            onChange={(e) => setRechargeAmount(e.target.value)}
            min="1"
          />
          <button 
            className="bg-accent text-white px-6 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
            onClick={handleRecharge}
            disabled={recharging}
          >
            {recharging ? "Processing..." : "Recharge"}
          </button>
        </div>
      </SectionCard>

      {/* Usage Summary */}
      <SectionCard title="Usage Summary">
        {usageSummary ? (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Recharged:</span>
              <span className="font-semibold text-green-600">₹ {usageSummary.totalRecharged || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Used:</span>
              <span className="font-semibold text-red-500">₹ {usageSummary.totalUsed || 0}</span>
            </div>
            <div className="flex justify-between pt-3 border-t">
              <span className="text-gray-600">Current Balance:</span>
              <span className="font-semibold text-accent">₹ {walletBalance}</span>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No usage data available</p>
        )}
      </SectionCard>
    </div>
  );
}

export default Wallet;
