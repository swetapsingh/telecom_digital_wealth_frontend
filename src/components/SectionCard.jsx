function SectionCard({ title, children }) {
  return (
    <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-white">{title}</h3>
      {children}
    </div>
  );
}

export default SectionCard;
