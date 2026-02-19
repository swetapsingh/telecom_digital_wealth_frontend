import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { getPlans, investInPlan, getCustomerInvestments, redeemInvestment } from "../api/investmentApi";
import toast from "react-hot-toast";
import SectionCard from "../components/SectionCard";

function Investments() {
  const [plans, setPlans] = useState([]);
  const [myInvestments, setMyInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [investmentAmounts, setInvestmentAmounts] = useState({});
  const [processingInvest, setProcessingInvest] = useState({});
  const [processingRedeem, setProcessingRedeem] = useState({});
  const { customerId } = useAuth();

  useEffect(() => {
    fetchData();
  }, [customerId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [plansRes, investmentsRes] = await Promise.all([
        getPlans(),
        getCustomerInvestments(customerId)
      ]);
      
      setPlans(plansRes.data);
      setMyInvestments(investmentsRes.data);
    } catch (err) {
      console.error("Failed to load investment data:", err);
      toast.error("Failed to load investment data");
    } finally {
      setLoading(false);
    }
  };

  const handleInvest = async (planId, minAmount) => {
    const amount = investmentAmounts[planId];
    
    if (!amount || parseFloat(amount) < minAmount) {
      toast.error(`Minimum investment amount is ₹${minAmount}`);
      return;
    }

    setProcessingInvest({ ...processingInvest, [planId]: true });
    try {
      const res = await investInPlan({
        customerId: parseInt(customerId),
        planId: planId,
        amount: parseFloat(amount)
      });

      if (res.data) {
        toast.success("Investment successful!");
        setInvestmentAmounts({ ...investmentAmounts, [planId]: "" });
        fetchData(); // Refresh data
      }
    } catch (err) {
      console.error("Investment error:", err);
      toast.error(err.response?.data?.message || "Investment failed");
    } finally {
      setProcessingInvest({ ...processingInvest, [planId]: false });
    }
  };

  const handleRedeem = async (investmentId) => {
    if (!window.confirm("Are you sure you want to redeem this investment?")) {
      return;
    }

    setProcessingRedeem({ ...processingRedeem, [investmentId]: true });
    try {
      const res = await redeemInvestment(investmentId);

      if (res.data) {
        toast.success("Investment redeemed successfully!");
        fetchData(); // Refresh data
      }
    } catch (err) {
      console.error("Redemption error:", err);
      toast.error(err.response?.data?.message || "Redemption failed");
    } finally {
      setProcessingRedeem({ ...processingRedeem, [investmentId]: false });
    }
  };

  const getPlanName = (planId) => {
    const plan = plans.find(p => p.id === planId);
    return plan ? plan.planName : "Unknown Plan";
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
      {/* Available Plans */}
      <SectionCard title="Available Investment Plans">
        <div className="space-y-4">
          {plans.length > 0 ? (
            plans.map((plan) => (
              <div
                key={plan.id}
                className="flex justify-between items-center border p-4 rounded"
              >
                <div className="flex-1">
                  <p className="font-semibold">{plan.planName}</p>
                  <p className="text-sm text-gray-500">
                    Min: ₹{plan.minAmount} · Interest: {plan.interestRate}% · Duration: {plan.durationMonths} months
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    placeholder="Amount"
                    className="border px-3 py-1 rounded w-32"
                    value={investmentAmounts[plan.id] || ""}
                    onChange={(e) => setInvestmentAmounts({
                      ...investmentAmounts,
                      [plan.id]: e.target.value
                    })}
                    min={plan.minAmount}
                  />
                  <button 
                    className="bg-accent text-white px-4 py-1 rounded hover:bg-blue-600 disabled:opacity-50"
                    onClick={() => handleInvest(plan.id, plan.minAmount)}
                    disabled={processingInvest[plan.id]}
                  >
                    {processingInvest[plan.id] ? "Processing..." : "Invest"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No investment plans available</p>
          )}
        </div>
      </SectionCard>

      {/* My Investments */}
      <SectionCard title="My Investments">
        {myInvestments.length > 0 ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-gray-500 text-left">
                <th className="pb-2">Plan</th>
                <th className="pb-2">Amount</th>
                <th className="pb-2">Date</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {myInvestments.map((inv) => (
                <tr key={inv.id} className="border-b last:border-none">
                  <td className="py-2">{getPlanName(inv.planId)}</td>
                  <td className="py-2">₹ {inv.amount}</td>
                  <td className="py-2">
                    {inv.investmentDate ? new Date(inv.investmentDate).toLocaleDateString() : "N/A"}
                  </td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      inv.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-2">
                    {inv.status === "ACTIVE" ? (
                      <button 
                        className="text-red-500 hover:underline disabled:opacity-50"
                        onClick={() => handleRedeem(inv.id)}
                        disabled={processingRedeem[inv.id]}
                      >
                        {processingRedeem[inv.id] ? "Processing..." : "Redeem"}
                      </button>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No investments yet</p>
        )}
      </SectionCard>
    </div>
  );
}

export default Investments;
