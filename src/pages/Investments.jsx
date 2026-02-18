import SectionCard from "../components/SectionCard";

function Investments() {
  const plans = [
    { id: 1, name: "Growth Plan", min: 1000, returns: "8%" },
    { id: 2, name: "Balanced Plan", min: 2000, returns: "10%" },
  ];

  const myInvestments = [
    { id: 1, plan: "Growth Plan", amount: 5000, status: "ACTIVE" },
  ];

  return (
    <div className="space-y-6">
      {/* Available Plans */}
      <SectionCard title="Available Investment Plans">
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="flex justify-between items-center border p-4 rounded"
            >
              <div>
                <p className="font-semibold">{plan.name}</p>
                <p className="text-sm text-gray-500">
                  Min: ₹{plan.min} · Returns: {plan.returns}
                </p>
              </div>
              <button className="bg-accent text-white px-4 py-1 rounded hover:bg-blue-600">
                Invest
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* My Investments */}
      <SectionCard title="My Investments">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500 text-left">
              <th className="pb-2">Plan</th>
              <th className="pb-2">Amount</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {myInvestments.map((inv) => (
              <tr key={inv.id} className="border-b last:border-none">
                <td className="py-2">{inv.plan}</td>
                <td className="py-2">₹ {inv.amount}</td>
                <td className="py-2">{inv.status}</td>
                <td className="py-2">
                  <button className="text-red-500 hover:underline">
                    Redeem
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}

export default Investments;
