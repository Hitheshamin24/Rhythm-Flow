import { Link } from "react-router-dom";
import { useDashboard } from "../../hooks/useDashboard";
import StatCard from "../components/StatCard";
import {
  Users,
  Banknote,
  Calendar,
  Activity,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const DashboardPage = () => {
  const {
    role,
    loading,
    error,
    totalStudents,
    activeStudents,
    feePercentage,
    monthlyRevenue,
    payments,
    weeklyAttendance,
    recentPayments,
    upcomingClasses,
    currentRate,
    diff,
    diffLabel,
  } = useDashboard();

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Dashboard
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Overview of students, attendance, and studio collections.
          </p>
        </div>
        {loading && (
          <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/20 px-3 py-1.5 rounded-lg w-fit">
            <Loader2 size={14} className="animate-spin" /> Syncing data...
          </div>
        )}
      </div>

      {error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
          <Activity size={16} /> {error}
        </div>
      )}

      {/* --- Top Stats Row --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <StatCard
          label="Total Students"
          value={String(totalStudents)}
          icon={<Users size={20} />}
          subtext={`${activeStudents} active this month`}
          trend={activeStudents >= totalStudents / 2 ? "up" : "down"}
          iconBg="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
        />

        {role === "owner" && (
          <StatCard
            label="Monthly Revenue"
            value={`₹${monthlyRevenue.toLocaleString("en-IN")}`}
            icon={<Banknote size={20} />}
            subtext={`${payments.paidCount || 0} paid / ${payments.total || 0} students`}
            trend="up"
            iconBg="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
          />
        )}

        <StatCard
          label="Classes Today"
          value={String(upcomingClasses.length)}
          icon={<Calendar size={20} />}
          subtext="Scheduled for today"
          trend="neutral"
          iconBg="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400"
        />

        <StatCard
          label="Attendance Rate"
          value={`${currentRate.toFixed(1)}%`}
          icon={<Activity size={20} />}
          subtext={diffLabel}
          trend={diff >= 0 ? "up" : "down"}
          iconBg="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
        />
      </div>

      {/* --- Charts Row --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Weekly Attendance */}
        <div className="lg:col-span-2 bg-white dark:bg-[#121216] rounded-2xl p-5 md:p-6 shadow-xs border border-slate-200 dark:border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                Weekly Attendance
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Students present per day
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 px-2.5 py-1 rounded-lg">
              This Week
            </span>
          </div>

          <div className="w-full">
            <ResponsiveContainer width="100%" height={272}>
              <BarChart data={weeklyAttendance} barGap={8}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--color-outline-variant)"
                  opacity={0.6}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "var(--color-on-surface-variant)",
                    fontWeight: 500,
                  }}
                  dy={10}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "var(--color-on-surface-variant)",
                    fontWeight: 500,
                  }}
                  dx={-8}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-surface-container-high)", opacity: 0.5 }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid var(--color-outline-variant)",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25)",
                    padding: "10px 14px",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    backgroundColor: "var(--color-surface-container-lowest)",
                    color: "var(--color-on-surface)",
                  }}
                />
                <Bar
                  dataKey="present"
                  name="Present"
                  radius={[6, 6, 0, 0]}
                  fill="#4f46e5"
                  maxBarSize={36}
                  animationDuration={900}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Finances Card (Donut) */}
        <div className="bg-white dark:bg-[#121216] rounded-2xl p-5 md:p-6 shadow-xs border border-slate-200 dark:border-zinc-800 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                Fee Collection
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Current month completion
              </p>
            </div>
          </div>

          {/* Donut Chart */}
          <div className="flex-1 flex items-center justify-center relative py-4">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(
                    #4f46e5 ${feePercentage * 3.6}deg,
                    var(--color-surface-container-highest) ${feePercentage * 3.6}deg
                  )`,
                  transform: "rotate(-90deg)",
                  transition: "background 0.8s ease-in-out",
                }}
              />
              <div className="absolute w-36 h-36 bg-white dark:bg-[#121216] rounded-full flex items-center justify-center" />
              <div className="relative flex flex-col items-center z-10">
                <span className="text-3xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
                  {feePercentage}%
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mt-0.5">
                  Collected
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-6 pt-3 border-t border-slate-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-500" />
              <span className="text-xs text-slate-600 dark:text-zinc-300 font-semibold">
                Paid
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-zinc-700" />
              <span className="text-xs text-slate-600 dark:text-zinc-300 font-semibold">
                Pending
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Bottom Row --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Payments */}
        <div className="bg-white dark:bg-[#121216] rounded-2xl p-5 md:p-6 shadow-xs border border-slate-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                Recent Payments
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Latest fee transactions
              </p>
            </div>
            <Link
              to="/dashboard/payments"
              className="p-2 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              title="View all payments"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="space-y-2">
            {recentPayments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400 dark:text-zinc-500">
                <Banknote size={28} className="opacity-40 mb-2" />
                <p className="text-xs font-medium">No recent payments recorded.</p>
              </div>
            ) : (
              recentPayments.map((payment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3.5 hover:bg-slate-50 dark:hover:bg-zinc-900/80 rounded-xl transition-colors border border-transparent hover:border-slate-200/70 dark:hover:border-zinc-800"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/60 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                      {payment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate">
                        {payment.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                        {payment.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <span
                      className={`block text-sm font-bold ${
                        payment.status === "success"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {payment.amount}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">
                      Received
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white dark:bg-[#121216] rounded-2xl p-5 md:p-6 shadow-xs border border-slate-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                Today&apos;s Schedule
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Active batches for today
              </p>
            </div>
            <Link
              to={role === "owner" ? "/dashboard/batches" : "/dashboard/attendance"}
              className="text-xs font-semibold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 px-3 py-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-zinc-800 transition-colors"
            >
              See All
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingClasses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400 dark:text-zinc-500">
                <Briefcase size={28} className="opacity-40 mb-2" />
                <p className="text-xs font-medium">No batches scheduled today.</p>
              </div>
            ) : (
              upcomingClasses.map((cls, index) => (
                <div
                  key={index}
                  className="relative flex items-center gap-4 p-4 rounded-xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all group overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-200 dark:bg-zinc-700 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-400 transition-colors" />

                  <div className="min-w-20 pl-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {cls.time}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mt-0.5">
                      Time
                    </p>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mb-1.5 truncate">
                      {cls.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-slate-600 dark:text-zinc-300 flex items-center gap-1.5 bg-white dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-slate-200 dark:border-zinc-800">
                        <Users size={12} className="text-slate-400 dark:text-zinc-500" />
                        {cls.students}
                      </span>
                      <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15 px-2 py-0.5 rounded-md border border-indigo-200/60 dark:border-indigo-500/20">
                        {cls.instructor}
                      </span>
                    </div>
                  </div>

                  <div className="text-slate-300 dark:text-zinc-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
