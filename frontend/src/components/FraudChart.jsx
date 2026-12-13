import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function FraudChart({ data }) {
  const COLORS = ["#10b981", "#ef4444"];

  return (
    <div className="bg-[#111c2e] border border-slate-800 rounded-2xl p-5 h-[340px]">
      <h3 className="font-semibold text-white">
        Transaction Distribution
      </h3>

      <p className="text-xs text-slate-500 mt-1">
        Currently analyzed transactions
      </p>

      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={5}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: "#0c1423",
              border: "1px solid #334155",
              borderRadius: "12px",
              color: "#fff"
            }}
          />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
