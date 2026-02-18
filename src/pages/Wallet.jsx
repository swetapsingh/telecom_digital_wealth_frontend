import SectionCard from "../components/SectionCard";

function Wallet() {
  const walletBalance = 2450;

  const usageHistory = [
    { id: 1, type: "Recharge", amount: 500, date: "2026-02-10" },
    { id: 2, type: "Usage", amount: -120, date: "2026-02-12" },
    { id: 3, type: "Usage", amount: -80, date: "2026-02-14" },
  ];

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
          />
          <button className="bg-accent text-white px-6 py-2 rounded hover:bg-blue-600 transition">
            Recharge
          </button>
        </div>
      </SectionCard>

      {/* Usage History */}
      <SectionCard title="Usage History">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-2">Type</th>
              <th className="pb-2">Amount</th>
              <th className="pb-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {usageHistory.map((item) => (
              <tr key={item.id} className="border-b last:border-none">
                <td className="py-2">{item.type}</td>
                <td
                  className={`py-2 ${
                    item.amount < 0 ? "text-red-500" : "text-green-600"
                  }`}
                >
                  ₹ {item.amount}
                </td>
                <td className="py-2">{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}

export default Wallet;
