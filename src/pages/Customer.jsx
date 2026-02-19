import { useEffect, useState } from "react";
import { getCustomerProfile } from "../api/customerApi";
import { getUsageSummary } from "../api/usageApi";
import { useAuth } from "../auth/AuthContext";
import SectionCard from "../components/SectionCard";

function Customer() {
  const [customer, setCustomer] = useState(null);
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
        const [customerRes, usageRes] = await Promise.all([
          getCustomerProfile(),
          getUsageSummary(customerId)
        ]);
        setCustomer(customerRes.data);
        setUsageSummary(usageRes.data.data);
      } catch (err) {
        console.error("Failed to load customer data:", err);
        setError("Failed to load customer data");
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

  if (!customer) return null;

  return (
    <div className="space-y-6">
      {/* Customer Information */}
      <SectionCard title="Customer Profile">
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500">Customer ID</p>
            <p className="font-semibold">{customer.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold">{customer.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="font-semibold">
              {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : "N/A"}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Wallet Balance (Read-Only) */}
      <SectionCard title="Wallet Balance">
        <div>
          <p className="text-3xl font-bold text-accent">
            ₹ {walletBalance}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Current wallet balance (read-only)
          </p>
          <p className="text-xs text-gray-400 mt-3">
            💡 To recharge or view usage history, visit the Wallet page
          </p>
        </div>
      </SectionCard>
    </div>
  );
}

export default Customer;
