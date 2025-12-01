import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { PiMoonStars, PiSunDim, PiUserCircle } from "react-icons/pi";
import Button from "./ui/Button.jsx";
import { useTheme } from "../context/ThemeProvider.jsx";

const pageMap = {
  "/": "Dashboard Overview",
  "/employee": "Employee Dashboard",
  "/analytics": "Analytics & Insights",
};

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const pageTitle = useMemo(
    () => pageMap[location.pathname] ?? "FactWise Dashboard",
    [location.pathname]
  );

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/70 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            FactWise
          </p>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            {pageTitle}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            aria-pressed={theme === "dark"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <PiMoonStars className="text-lg transition-transform duration-200 group-hover:-rotate-6" />
            ) : (
              <PiSunDim className="text-lg transition-transform duration-200 group-hover:rotate-6" />
            )}
          </Button>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                People Ops
              </p>
              <p>Alex Morgan</p>
            </div>
            <PiUserCircle className="text-3xl text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
