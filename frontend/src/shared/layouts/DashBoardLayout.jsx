import Sidebar from "../components/Sidebar";
import { Calendar, Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const DashboardLayout = ({ children }) => {
  const studioName = localStorage.getItem("studioName") || "Studio";
  const role = localStorage.getItem("role") || "owner";
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const fullDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const shortDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        <header className="shrink-0 z-20 h-16 w-full px-4 md:px-8 border-b border-slate-200 dark:border-zinc-800 bg-white/85 dark:bg-[#0c0c0f]/85 backdrop-blur-md flex items-center justify-between">
          <div className="pl-12 md:pl-0 flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm md:text-base font-semibold tracking-tight text-slate-900 dark:text-zinc-100 truncate max-w-[180px] sm:max-w-xs md:max-w-md">
                  {studioName}
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-label-sm font-medium capitalize bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-500/20">
                  {role}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-zinc-400 hidden sm:block">
                Studio management workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 md:gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 text-xs font-medium text-slate-600 dark:text-zinc-300">
              <Calendar size={14} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span className="md:hidden">{shortDate}</span>
              <span className="hidden md:inline whitespace-nowrap">{fullDate}</span>
            </div>

            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200/80 dark:hover:bg-zinc-800 border border-slate-200/80 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50 dark:bg-[#09090b]">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
