function StatCard({ title, value, subtitle }) {
  return (
    <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-xl shadow-lg card-hover">
      <p className="text-sm text-[#94A3B8]">{title}</p>
      <h3 className="text-2xl font-semibold mt-1 text-white">{value}</h3>
      {subtitle && (
        <p className="text-xs text-[#64748B] mt-1">{subtitle}</p>
      )}
    </div>
  );
}

export default StatCard;
