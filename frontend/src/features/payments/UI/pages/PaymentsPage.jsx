import { usePayments } from "../../hooks/usePayments";
import {
  Check,
  X,
  Users,
  Wallet,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  Clock,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const PaymentsPage = () => {
  const {
    viewYear,
    viewMonth,
    isCurrentMonth,
    toLabel,
    goToPrevMonth,
    goToNextMonth,
    loading,
    error,
    savingId,
    query,
    setQuery,
    searchRef,
    batches,
    selectedBatchId,
    setSelectedBatchId,
    filteredUnpaid,
    filteredPaid,
    handleToggle,
    isNewThisMonth,
  } = usePayments();

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Fee Payments
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Track monthly fee collection and pending dues.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          {/* Search */}
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
            />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or phone..."
              className="pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {/* Batch filter */}
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] text-sm font-medium text-slate-900 dark:text-zinc-100 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="">All batches</option>
            {batches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} {b.timing ? `(${b.timing})` : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Month Navigator */}
      <div className="flex items-center justify-center gap-3 bg-white dark:bg-[#121216] border border-slate-200 dark:border-zinc-800 rounded-2xl py-3 px-4 w-fit mx-auto shadow-xs">
        <button
          onClick={goToPrevMonth}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors"
          title="Previous month"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="text-center min-w-[160px] px-2">
          <p className="text-sm font-bold text-slate-900 dark:text-zinc-100">
            {toLabel(viewYear, viewMonth)}
          </p>
          <p
            className={`text-[11px] font-semibold mt-0.5 ${
              isCurrentMonth
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-amber-600 dark:text-amber-400"
            }`}
          >
            {isCurrentMonth ? "Current month" : "Viewing past month"}
          </p>
        </div>

        <button
          onClick={goToNextMonth}
          disabled={isCurrentMonth}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
          title="Next month"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 px-4 py-3 rounded-xl text-sm flex items-center gap-2 font-medium">
          <AlertTriangle size={16} /> {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Total Students
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
              {filteredPaid.length + filteredUnpaid.length}
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-500/20 flex items-center justify-center">
            <Users size={19} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Paid
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
              {filteredPaid.length}
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 size={19} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#121216] p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              Pending
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
              {filteredUnpaid.length}
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/20 flex items-center justify-center">
            <Clock size={19} />
          </div>
        </div>
      </div>

      {/* Student Lists */}
      {loading ? (
        <div className="flex justify-center py-14">
          <Loader2 size={28} className="animate-spin text-indigo-600 dark:text-indigo-400" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* PENDING FEES */}
          <div className="bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col h-fit">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="bg-amber-50 dark:bg-amber-500/15 border border-amber-200/70 dark:border-amber-500/20 p-1.5 rounded-lg text-amber-600 dark:text-amber-400">
                  <Wallet size={15} />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Pending Fees
                </h3>
              </div>
              <span className="text-xs font-semibold bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-500/20 px-2 py-0.5 rounded-md">
                {filteredUnpaid.length}
              </span>
            </div>

            <div className="p-2 max-h-[500px] overflow-y-auto">
              {filteredUnpaid.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-semibold text-slate-800 dark:text-zinc-100">
                    All caught up!
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                    No pending payments for {toLabel(viewYear, viewMonth)}.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {filteredUnpaid.map((s) => (
                    <li
                      key={s._id}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900/70 transition-colors border border-transparent hover:border-slate-200/70 dark:hover:border-zinc-800"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 shrink-0 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xs font-bold border border-amber-200/70 dark:border-amber-500/20">
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate">
                              {s.name}
                            </p>
                            {isNewThisMonth(s, viewYear, viewMonth) && (
                              <span className="text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-500/20 px-1.5 py-0.5 rounded-md uppercase">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-zinc-400">
                            {s.phone || "No contact"}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggle(s)}
                        disabled={savingId === s._id}
                        className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-colors disabled:opacity-50 flex items-center gap-1.5 border border-emerald-200/80 dark:border-emerald-500/20 shrink-0 ml-2"
                      >
                        {savingId === s._id ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Check size={14} />
                        )}
                        Mark Paid
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* PAID STUDENTS */}
          <div className="bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col h-fit">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/70 dark:border-emerald-500/20 p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={15} />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Paid Students
                </h3>
              </div>
              <span className="text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-500/20 px-2 py-0.5 rounded-md">
                {filteredPaid.length}
              </span>
            </div>

            <div className="p-2 max-h-[500px] overflow-y-auto">
              {filteredPaid.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    No payments received yet for {toLabel(viewYear, viewMonth)}.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {filteredPaid.map((s) => (
                    <li
                      key={s._id}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900/70 transition-colors border border-transparent hover:border-slate-200/70 dark:hover:border-zinc-800"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 shrink-0 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-bold border border-emerald-200/70 dark:border-emerald-500/20">
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate">
                              {s.name}
                            </p>
                            {isNewThisMonth(s, viewYear, viewMonth) && (
                              <span className="text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-500/20 px-1.5 py-0.5 rounded-md uppercase">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-zinc-400">
                            {s.phone || "No contact"}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggle(s)}
                        disabled={savingId === s._id}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 text-xs font-semibold hover:bg-amber-50 dark:hover:bg-amber-500/15 hover:text-amber-700 dark:hover:text-amber-300 border border-slate-200 dark:border-zinc-800 hover:border-amber-200 dark:hover:border-amber-500/30 transition-colors disabled:opacity-50 flex items-center gap-1.5 shrink-0 ml-2"
                      >
                        {savingId === s._id ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <X size={14} />
                        )}
                        Undo
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsPage;
