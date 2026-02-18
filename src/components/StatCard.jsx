function StatCard({ title, value, subtitle }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow card-hover">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-semibold mt-1">{value}</h3>
      {subtitle && (
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      )}
    </div>
  );
}

export default StatCard;
