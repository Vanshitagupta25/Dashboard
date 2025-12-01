import { FiClock, FiTrendingUp, FiUserPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import Layout from "../layout/layout.jsx";

const overviewStats = [
  {
    label: "Total Employees",
    value: "20",
    delta: "+2 new hires this month",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    label: "Active Employees",
    value: "19",
    delta: "95% active workforce",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    label: "Inactive Employees",
    value: "1",
    delta: "No pending exits",
    accent: "from-rose-500 to-orange-500",
  },
];

const activities = [
  {
    title: "Performance cycle launched",
    time: "2 hours ago",
    detail: "Managers notified to submit reviews",
  },
  {
    title: "Marketing onboarding",
    time: "Yesterday",
    detail: "3 new teammates joined LA office",
  },
  {
    title: "Payroll locked",
    time: "Monday",
    detail: "Salary payouts scheduled for Friday",
  },
];

const pipeline = [
  {
    role: "Senior Frontend Engineer",
    stage: "Final interview",
    candidates: 2,
  },
  {
    role: "Product Marketing Lead",
    stage: "Offer shared",
    candidates: 1,
  },
  {
    role: "People Operations Partner",
    stage: "Screening",
    candidates: 4,
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Layout>
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-slate-400">
            Overview
          </p>
          <h2 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">
            People snapshot
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Quick view of headcount, engagement, and current initiatives.
          </p>
        </div>
        <Button
          className="gap-2 shadow-blue-600/30 hover:shadow-lg"
          onClick={() => navigate("/employee")}
        >
          Manage employees
        </Button>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {overviewStats.map((stat) => (
          <div
            key={stat.label}
            className={`group rounded-3xl bg-gradient-to-br ${stat.accent} p-[1px] shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl`}
          >
            <div className="flex h-full flex-col justify-between rounded-3xl bg-white/95 p-6 ring-1 ring-white/30 dark:bg-slate-900/90">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                {stat.label}
              </p>
              <p className="mt-3 text-4xl font-semibold text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                {stat.delta}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">Insights</p>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Engagement pulse
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm dark:bg-emerald-500/10 dark:text-emerald-200">
              <FiTrendingUp />
              Stable
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            84% of employees reported being highly aligned with quarterly
            objectives.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 p-4 transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Tenure
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                3.2 yrs
              </p>
              <p className="text-xs text-slate-500">Average across org</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 p-4 transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Attrition
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                4.1%
              </p>
              <p className="text-xs text-slate-500">YoY decrease</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 p-4 transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Satisfaction
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                4.6/5
              </p>
              <p className="text-xs text-slate-500">Latest pulse check</p>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <FiClock className="text-2xl text-blue-500" />
            <div>
              <p className="text-sm font-semibold text-slate-500">Updates</p>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Recent activity
              </h3>
            </div>
          </div>
          <ul className="mt-4 space-y-4">
            {activities.map((activity) => (
              <li
                key={activity.title}
                className="rounded-2xl border border-slate-200/80 px-4 py-3 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {activity.title}
                </p>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  {activity.time}
                </p>
                <p className="text-sm text-slate-500">{activity.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">
              Hiring pipeline
            </p>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Open roles snapshot
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm dark:bg-indigo-500/10 dark:text-indigo-200">
            <FiUserPlus /> 3 priority roles
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {pipeline.map((role) => (
            <div
              key={role.role}
              className="rounded-2xl border border-slate-200/80 p-4 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {role.role}
              </p>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                {role.stage}
              </p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
                {role.candidates}
              </p>
              <p className="text-sm text-slate-500">candidates in stage</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
