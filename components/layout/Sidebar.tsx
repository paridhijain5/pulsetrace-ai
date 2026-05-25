import {
  LayoutDashboard,
  Activity,
  AlertTriangle,
  Bot,
  BarChart3,
} from "lucide-react";

const navItems = [
  {
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    label: "Monitoring",
    icon: Activity,
  },
  {
    label: "Incidents",
    icon: AlertTriangle,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "Assistant",
    icon: Bot,
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
      fixed
      left-0
      top-0
      h-screen
      w-[280px]
      border-r
      border-zinc-800
      bg-zinc-950
      flex
      flex-col
      z-50
      "
    >
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          PulseTrace
        </h1>

        <p className="text-sm text-zinc-500 mt-2">
          Incident Intelligence Platform
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-4
              rounded-2xl
              text-zinc-400
              hover:bg-zinc-900
              hover:text-white
              transition-all
              duration-300
              text-lg
              "
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}