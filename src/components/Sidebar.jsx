import { FiBarChart2, FiGrid, FiUsers } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: FiGrid, exact: true },
  { to: "/employee", label: "Employee Data", icon: FiUsers },
  { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
];

const baseLinkStyles =
  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500";

export default function Sidebar() {
  return (
    <aside className="glass-panel border-b border-slate-200/80 px-4 py-4 dark:border-slate-800/80 lg:fixed lg:inset-y-0 lg:w-72 lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
      <div className="flex items-center gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            FactWise
          </p>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            Workforce Portal
          </p>
        </div>
      </div>

      <nav className="mt-6 flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                [
                  baseLinkStyles,
                  isActive
                    ? "bg-blue-600/10 text-blue-700 ring-1 ring-blue-500/30 dark:bg-blue-500/20 dark:text-blue-100"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/70",
                ].join(" ")
              }
            >
              <Icon className="text-lg" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-8 rounded-2xl border border-dashed border-slate-200/80 p-4 dark:border-slate-800">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Pro tip
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Use filters and quick search inside the Employee Dashboard to refine
          your team view instantly.
        </p>
      </div>
    </aside>
  );
}
