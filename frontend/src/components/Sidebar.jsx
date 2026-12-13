import {
  ShieldCheck,
  LayoutDashboard,
  CreditCard,
  FileBarChart,
  Settings
} from "lucide-react";

export default function Sidebar() {
  const links = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: CreditCard, label: "Transactions" },
    { icon: FileBarChart, label: "Model Analytics" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-slate-800 bg-[#0c1423] min-h-screen p-5 hidden md:block">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-blue-600 p-2 rounded-xl">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h1 className="font-bold text-white">FraudGuard</h1>
          <p className="text-xs text-slate-500">Detection System</p>
        </div>
      </div>

      <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {links.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className={`flex items-center gap-3 p-3 rounded-xl text-sm ${
              active
                ? "bg-blue-600/15 text-blue-400 border border-blue-500/20"
                : "text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Icon size={18} />
            {label}
          </div>
        ))}
      </nav>

      <div className="mt-16 rounded-xl bg-slate-800/60 p-4">
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          Local ML Engine
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Predictions run on your machine.
        </p>
      </div>
    </aside>
  );
}
