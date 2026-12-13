import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export default function TransactionTable({ transactions = [] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch =
        String(tx.id).includes(search) ||
        String(tx.amount).includes(search);

      const matchesFilter =
        filter === "All" || tx.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [transactions, search, filter]);

  return (
    <div className="bg-[#111c2e] border border-slate-800 rounded-2xl p-5">
      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-5">
        <div>
          <h3 className="font-semibold text-white">
            Recent Transactions
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Model prediction results
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-[#0c1423] border border-slate-700 rounded-lg px-3">
            <Search size={15} className="text-slate-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-24 text-white"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#0c1423] border border-slate-700 rounded-lg px-2 text-sm text-slate-300"
          >
            <option>All</option>
            <option>Fraud</option>
            <option>Legitimate</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase text-slate-500 border-b border-slate-800">
            <tr>
              <th className="py-3">ID</th>
              <th>Time</th>
              <th>Amount</th>
              <th>Fraud Score</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((tx) => (
              <tr key={tx.id} className="border-b border-slate-800/70">
                <td className="py-4 text-slate-300">#{tx.id}</td>
                <td className="text-slate-400">{tx.time}</td>
                <td className="text-white">${tx.amount.toFixed(2)}</td>
                <td className="text-slate-300">
                  {tx.fraud_probability.toFixed(2)}%
                </td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    tx.status === "Fraud"
                      ? "bg-red-500/10 text-red-400"
                      : "bg-emerald-500/10 text-emerald-400"
                  }`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-10 text-slate-500">
                  No matching transactions.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
