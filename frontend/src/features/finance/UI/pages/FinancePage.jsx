import { useFinance } from "../../hooks/useFinance";
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Trash2,
  Loader2,
  IndianRupee,
  AlertTriangle,
  Wallet,
  TrendingUp,
  Calendar,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const FinancePage = () => {
  const {
    summary,
    monthly,
    initialLoading,
    graphLoading,
    adding,
    form,
    setForm,
    showAddModal,
    setShowAddModal,
    deleting,
    showDeleteModal,
    setShowDeleteModal,
    selectedExpense,
    toggleConfirm,
    setToggleConfirm,
    selectedMonth,
    setSelectedMonth,
    error,
    monthsRange,
    handleMonthChange,
    handleAddExpense,
    openDeleteModal,
    handleConfirmDelete,
    chartDataMulti,
    monthIncome,
    monthExpenses,
    monthProfit,
    monthOptions,
    activeIndex,
    profitPercent,
  } = useFinance();

  return (
    <div className="space-y-6 pb-8">
      {/* --- Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Financial Overview
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1.5">
            <Calendar size={14} />
            Track your studio&apos;s health, income, and expenses.
          </p>
        </div>

        {/* --- Range Toggle --- */}
        <div className="relative flex bg-slate-200/70 dark:bg-zinc-900 p-1 rounded-xl w-full md:w-auto min-w-[280px] border border-slate-200 dark:border-zinc-800">
          <div
            className="absolute top-1 bottom-1 left-1 bg-white dark:bg-zinc-800 rounded-lg shadow-xs border border-slate-200/60 dark:border-zinc-700 transition-all duration-200 ease-out"
            style={{
              width: "calc((100% - 0.5rem) / 3)",
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          {monthOptions.map((m) => (
            <button
              key={m}
              onClick={() => handleMonthChange(m)}
              className={`relative z-10 flex-1 py-2 text-xs font-semibold transition-colors text-center uppercase tracking-wide ${
                monthsRange === m
                  ? "text-slate-900 dark:text-zinc-100"
                  : "text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200"
              }`}
            >
              {m} Months
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
          <AlertTriangle size={16} /> {error}
        </div>
      )}

      {initialLoading ? (
        <div className="flex justify-center py-28">
          <Loader2 size={34} className="animate-spin text-indigo-600 dark:text-indigo-400" />
        </div>
      ) : (
        summary && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {/* Projected Income */}
              <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between h-36">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Projected Income
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1.5 tracking-tight">
                    ₹{summary.totalExpected.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/20 w-fit px-2.5 py-1 rounded-lg">
                  <IndianRupee size={12} strokeWidth={2.5} />
                  Total Fees
                </div>
              </div>

              {/* Collected */}
              <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between h-36">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Collected
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1.5 tracking-tight">
                    ₹{summary.totalCollected.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/20 w-fit px-2.5 py-1 rounded-lg">
                  <ArrowUpRight size={13} /> Received
                </div>
              </div>

              {/* Expenses */}
              <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between h-36">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Expenses
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1.5 tracking-tight">
                    ₹{summary.totalExpenses.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200/70 dark:border-rose-500/20 w-fit px-2.5 py-1 rounded-lg">
                  <ArrowDownRight size={13} /> Outgoing
                </div>
              </div>

              {/* Net Profit */}
              <div className="bg-linear-to-br from-indigo-600 to-violet-600 p-5 rounded-2xl shadow-md shadow-indigo-600/20 flex flex-col justify-between h-36 text-white relative overflow-hidden">
                <div className="absolute -bottom-4 -right-4 text-white/15 transform rotate-12 pointer-events-none">
                  <TrendingUp size={76} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                    Net Profit
                  </p>
                  <p className="text-2xl md:text-3xl font-bold mt-1.5 tracking-tight">
                    ₹{monthProfit.toLocaleString()}
                  </p>
                </div>

                <div className="relative z-10">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-xs border border-white/15 ${
                      profitPercent >= 0 ? "text-emerald-200" : "text-rose-200"
                    }`}
                  >
                    {profitPercent >= 0 ? "+" : ""}
                    {profitPercent}% margin
                  </span>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Left Chart */}
              <div className="lg:col-span-2 bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 md:p-6 shadow-xs">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100 flex items-center gap-2.5">
                    <div className="bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/20 p-2 rounded-lg text-indigo-600 dark:text-indigo-400">
                      <TrendingUp size={16} />
                    </div>
                    Financial Trends
                  </h3>
                  {graphLoading && (
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg">
                      <Loader2 size={12} className="animate-spin" /> Updating...
                    </span>
                  )}
                </div>

                <div
                  className={`h-80 w-full min-w-0 transition-opacity duration-300 ${
                    graphLoading ? "opacity-50" : "opacity-100"
                  }`}
                >
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart
                      data={chartDataMulti}
                      margin={{ top: 10, right: 10, left: -16, bottom: 0 }}
                      barGap={6}
                      onClick={(data) => {
                        if (data && data.activeLabel) {
                          const month = monthly.find(
                            (m) => m.label === data.activeLabel
                          );
                          if (month) setSelectedMonth(month);
                        }
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="var(--color-outline-variant)"
                        opacity={0.6}
                      />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fontSize: 11,
                          fill: "var(--color-on-surface-variant)",
                          fontWeight: 600,
                        }}
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fontSize: 11,
                          fill: "var(--color-on-surface-variant)",
                          fontWeight: 600,
                        }}
                        dx={-6}
                      />
                      <Tooltip
                        cursor={{
                          fill: "var(--color-surface-container-high)",
                          opacity: 0.5,
                        }}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid var(--color-outline-variant)",
                          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25)",
                          padding: "10px 14px",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          backgroundColor: "var(--color-surface-container-lowest)",
                          color: "var(--color-on-surface)",
                        }}
                        itemStyle={{
                          fontSize: "12px",
                          fontWeight: "600",
                          padding: "2px 0",
                        }}
                      />
                      <Legend
                        wrapperStyle={{ paddingTop: "20px" }}
                        iconType="circle"
                        formatter={(value) => (
                          <span className="text-slate-600 dark:text-zinc-400 font-semibold text-xs ml-1">
                            {value}
                          </span>
                        )}
                      />
                      <Bar
                        dataKey="Income"
                        name="Income"
                        fill="#10b981"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={28}
                        animationDuration={800}
                      />
                      <Bar
                        dataKey="Expenses"
                        name="Expenses"
                        fill="#f43f5e"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={28}
                        animationDuration={800}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right Chart (Monthly Details) */}
              <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 md:p-6 shadow-xs flex flex-col h-full">
                <div className="mb-5">
                  <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                    {selectedMonth?.label || "This Month"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    Monthly performance breakdown
                  </p>
                </div>

                <div className="flex flex-col gap-3 flex-1 justify-center">
                  {/* Income */}
                  <div className="flex justify-between items-center p-4 rounded-xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Income
                      </p>
                      <p className="text-xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
                        ₹{monthIncome.toLocaleString()}
                      </p>
                    </div>
                    <div className="h-9 w-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/70 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Expenses */}
                  <div className="flex justify-between items-center p-4 rounded-xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Expenses
                      </p>
                      <p className="text-xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
                        ₹{monthExpenses.toLocaleString()}
                      </p>
                    </div>
                    <div className="h-9 w-9 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400">
                      <ArrowDownRight size={18} />
                    </div>
                  </div>

                  {/* Profit */}
                  <div className="relative overflow-hidden flex justify-between items-center p-4 rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/70 dark:bg-indigo-500/10">
                    <div className="relative z-10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        Net Profit
                      </p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
                        ₹{monthProfit.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right relative z-10">
                      <p
                        className={`text-sm font-bold ${
                          profitPercent >= 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {profitPercent >= 0 ? "+" : ""}
                        {profitPercent}%
                      </p>
                      <p className="text-[10px] font-semibold text-slate-500 dark:text-zinc-400 uppercase">
                        Margin
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Expense List */}
            <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                    Recent Expenses
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    Detailed list of outgoing studio payments.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors shadow-sm shadow-indigo-600/20 flex items-center justify-center gap-1.5"
                >
                  <Plus size={15} /> Add Expense
                </button>
              </div>

              {summary.expenses.length === 0 ? (
                <div className="py-16 flex flex-col items-center justify-center text-slate-400 dark:text-zinc-500">
                  <div className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 rounded-2xl mb-3">
                    <Wallet size={26} className="opacity-50" />
                  </div>
                  <p className="text-xs font-medium">
                    No expenses recorded for this period.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50/80 dark:bg-zinc-900/40 border-b border-slate-200 dark:border-zinc-800">
                        <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                          Title
                        </th>
                        <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                      {summary.expenses.map((e) => (
                        <tr
                          key={e._id}
                          className="group hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors"
                        >
                          <td className="px-6 py-4 font-semibold text-slate-900 dark:text-zinc-100">
                            {e.title}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800">
                              {e.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-900 dark:text-zinc-100">
                            ₹{e.amount.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => openDeleteModal(e)}
                              className="p-2 text-slate-400 dark:text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors"
                              title="Delete expense"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )
      )}

      {/* --- ADD EXPENSE MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-[#121216] rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                New Expense
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 p-1.5 rounded-lg transition-colors"
              >
                <Plus size={18} className="rotate-45" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Studio Rent"
                  required
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1.5">
                  Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 font-semibold">
                    ₹
                  </span>
                  <input
                    type="number"
                    required
                    value={form.amount}
                    onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl pl-8 pr-3.5 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Utility, Equipment"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={adding}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {adding ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    "Save Expense"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- DELETE EXPENSE MODAL --- */}
      {showDeleteModal && selectedExpense && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-[#121216] rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 dark:border-zinc-800">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4">
                <Trash2 size={22} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                Delete Expense?
              </h3>
              <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5 mb-5 leading-relaxed">
                You are about to remove{" "}
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  &quot;{selectedExpense.title}&quot;
                </span>
                . This action cannot be undone.
              </p>
            </div>

            <div
              className={`p-3.5 rounded-xl flex items-center justify-between border cursor-pointer select-none transition-colors ${
                toggleConfirm
                  ? "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30"
                  : "bg-slate-50 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
              onClick={() => setToggleConfirm(!toggleConfirm)}
            >
              <span
                className={`text-xs font-semibold ${
                  toggleConfirm
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-slate-600 dark:text-zinc-400"
                }`}
              >
                I understand
              </span>
              <div
                className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${
                  toggleConfirm
                    ? "bg-rose-600"
                    : "bg-slate-300 dark:bg-zinc-700"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                    toggleConfirm ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setToggleConfirm(false);
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={!toggleConfirm || deleting}
                onClick={handleConfirmDelete}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                  !toggleConfirm
                    ? "bg-slate-200 dark:bg-zinc-800 text-slate-400 dark:text-zinc-600 cursor-not-allowed"
                    : "bg-rose-600 hover:bg-rose-700 text-white"
                }`}
              >
                {deleting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  "Confirm Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancePage;
