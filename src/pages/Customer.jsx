import { useEffect, useState } from "react";
import { getCustomer, getCustomerWallet } from "../api/customerApi";
import SectionCard from "../components/SectionCard";

function Customer() {
  const [customer, setCustomer] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // ⚠️ TEMPORARY SECURITY BYPASS FOR UI DEMO
    // ⚠️ ENABLE REAL AUTH BEFORE PRODUCTION
    
    // 🔒 REAL BACKEND CALL (COMMENTED FOR MVP DEMO)
    // const fetchData = async () => {
    //   try {
    //     const customerRes = await getCustomer(1); // customerId later dynamic
    //     const walletRes = await getCustomerWallet(1);
    //     setCustomer(customerRes.data);
    //     setWallet(walletRes.data);
    //   } catch (err) {
    //     setError("Failed to load customer data");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchData();

    // 🟢 TEMPORARY: Mock data for demo
    setTimeout(() => {
      setCustomer({
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        phoneNumber: "+1-234-567-8900",
        createdAt: "2025-01-15",
      });
      setWallet({
        balance: 2500,
        currency: "INR",
      });
      setLoading(false);
    }, 600); // Simulate network delay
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

  if (!customer) return null;

  return (
    <div className="space-y-6">
      {/* Customer Information */}
      <SectionCard title="Customer Profile">
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-semibold">{customer.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold">{customer.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="font-semibold">{customer.phoneNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="font-semibold">{customer.createdAt}</p>
          </div>
        </div>
      </SectionCard>

      {/* Wallet Balance (Read-Only) */}
      <SectionCard title="Wallet Balance">
        <div>
          <p className="text-3xl font-bold text-accent">
            ₹ {wallet?.balance || 0}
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
