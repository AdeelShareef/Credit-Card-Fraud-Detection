export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue"
}) {
  const colors = {
    blue: "bg-blue-500/10 text-blue-400",
    red: "bg-red-500/10 text-red-400",
    green: "bg-emerald-500/10 text-emerald-400",
    purple: "bg-purple-500/10 text-purple-400",
  };

  return (
    <div className="bg-[#111c2e] border border-slate-800 rounded-2xl p-5">
      <div className="flex justify-between items-start">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`p-2 rounded-xl ${colors[color]}`}>
          <Icon size={19} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-white mt-5">{value}</h2>
      <p className="text-xs text-slate-500 mt-2">{subtitle}</p>
    </div>
  );
}
