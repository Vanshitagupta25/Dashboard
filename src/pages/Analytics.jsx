import {
  FiActivity,
  FiArrowUpRight,
  FiPieChart,
  FiUsers,
} from "react-icons/fi";
import Button from "../components/ui/Button.jsx";
import Layout from "../layout/layout.jsx";

const metrics = [
  {
    label: "Utilization",
    value: "82%",
    delta: "+5% vs last sprint",
    icon: FiPieChart,
    color: "text-indigo-500",
  },
  {
    label: "Hiring velocity",
    value: "28 days",
    delta: "-3 days vs target",
    icon: FiActivity,
    color: "text-emerald-500",
  },
  {
    label: "Headcount",
    value: "20",
    delta: "+2 MoM",
    icon: FiUsers,
    color: "text-blue-500",
  },
];

const focusAreas = [
  {
    title: "Engineering",
    progress: 76,
    note: "Backend team scaling for Q1 roadmap.",
  },
  {
    title: "Marketing",
    progress: 68,
    note: "Hiring senior brand designer & lifecycle lead.",
  },
  {
    title: "Sales",
    progress: 54,
    note: "Onboarding mid-market reps in Chicago.",
  },
];

export default function Analytics() {
  return (
    <Layout>
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-slate-400">
            Analytics
          </p>
          <h2 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">
            Workforce insights
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor capacity, hiring velocity, and engagement at a glance.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="gap-2 shadow-sm hover:shadow-md"
        >
          Export report <FiArrowUpRight />
        </Button>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="glass-panel group rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-3">
                <Icon className={`text-2xl ${metric.color}`} />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {metric.label}
                  </p>
                  <p className="text-3xl font-semibold text-slate-900 dark:text-white">
                    {metric.value}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-500">{metric.delta}</p>
            </div>
          );
        })}
      </section>

      <section className="glass-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">
              Capacity planning
            </p>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Team focus
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 shadow-sm dark:bg-amber-500/10 dark:text-amber-200">
            <FiActivity />
            Real-time sync
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl border border-slate-200/80 p-4 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {area.title}
              </p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Goal completion</span>
                  <span>{area.progress}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    style={{ width: `${area.progress}%` }}
                  />
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-500">{area.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">
                Engagement trend
              </p>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Pulse check
              </h3>
            </div>
            <span className="text-xs uppercase tracking-wide text-emerald-500">
              +1.8% this quarter
            </span>
          </div>
          <div className="mt-6 flex h-56 items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-500">
              Plug in your preferred chart library to render live data.
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <p className="text-sm font-semibold text-slate-500">Highlights</p>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            What changed this week
          </h3>
          <ul className="mt-4 space-y-4">
            <li className="rounded-2xl border border-slate-200/80 p-4 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
              Engineering squad launched feature freeze to prep for holiday
              volume.
            </li>
            <li className="rounded-2xl border border-slate-200/80 p-4 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
              Active headcount crossed 95% utilization with zero overtime
              breaches.
            </li>
            <li className="rounded-2xl border border-slate-200/80 p-4 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover;border-slate-600">
              All markets completed DEI training with 100% compliance.
            </li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
