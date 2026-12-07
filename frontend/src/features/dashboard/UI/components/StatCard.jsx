import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const StatCard = ({
  label,
  value,
  icon,
  subtext,
  trend = "neutral",
  iconBg = "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  chart,
}) => {
  return (
    <div className="group relative overflow-hidden bg-white dark:bg-[#121216] border border-slate-200 dark:border-zinc-800 rounded-2xl p-5 hover:border-slate-300 dark:hover:border-zinc-700 transition-all duration-200 shadow-xs hover:shadow-md hover:shadow-slate-200/40 dark:hover:shadow-black/30">
      {/* Header */}
      <div className="flex justify-between items-start gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-zinc-400 uppercase">
            {label}
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight truncate">
            {value}
          </h3>
        </div>

        <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center border border-slate-200/60 dark:border-zinc-800 ${iconBg}`}>
          {icon}
        </div>
      </div>

      {/* Optional mini chart */}
      {chart && <div className="mt-4 h-20">{chart}</div>}

      {/* Footer */}
      {(subtext || trend) && (
        <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center gap-1.5">
          {trend === "up" && (
            <ArrowUpRight size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          )}
          {trend === "down" && (
            <ArrowDownRight size={14} className="text-rose-600 dark:text-rose-400 shrink-0" />
          )}

          <p
            className={`text-xs font-medium truncate ${
              trend === "up"
                ? "text-emerald-600 dark:text-emerald-400"
                : trend === "down"
                ? "text-rose-600 dark:text-rose-400"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            {subtext}
          </p>
        </div>
      )}
    </div>
  );
};

export default StatCard;
