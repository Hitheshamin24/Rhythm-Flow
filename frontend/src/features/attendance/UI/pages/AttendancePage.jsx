import { forwardRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Calendar,
  Check,
  Save,
  Users,
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
  Layers,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import { useAttendance } from "../../hooks/useAttendance";

const AttendancePage = () => {
  const {
    selectedDate,
    setSelectedDate,
    batches,
    selectedBatchId,
    setSelectedBatchId,
    filteredStudents,
    computedAbsentees,
    absentIds,
    isLoading,
    saving,
    error,
    info,
    isDateAllowed,
    toggleAbsent,
    markAllAbsent,
    clearAll,
    handleSave,
  } = useAttendance();

  const CustomDateInput = forwardRef(({ value, onClick }, ref) => (
    <div
      onClick={onClick}
      ref={ref}
      className="bg-white dark:bg-[#121216] px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center gap-3 cursor-pointer group hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-colors select-none min-w-[210px]"
    >
      <div className="bg-indigo-50 dark:bg-indigo-500/15 h-8 w-8 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400">
        <Calendar size={16} />
      </div>
      <div className="flex flex-col">
        <label className="text-[10px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider cursor-pointer leading-tight">
          Date
        </label>
        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-zinc-100 whitespace-nowrap leading-tight">
          {value}
        </p>
      </div>
    </div>
  ));
  CustomDateInput.displayName = "CustomDateInput";

  return (
    <div className="space-y-6 pb-8">
      {/* HEADER */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Attendance
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Select a batch and date to mark student attendance.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative min-w-[220px]">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-600 dark:text-indigo-400 pointer-events-none z-10">
              <Layers size={16} />
            </div>
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="w-full appearance-none bg-white dark:bg-[#121216] pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xs text-sm font-semibold text-slate-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all cursor-pointer"
            >
              <option value="">Select Batch</option>
              {batches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 pointer-events-none">
              <ChevronDown size={15} />
            </div>
          </div>

          <div className="relative z-20">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="EEE, MMM d, yyyy"
              customInput={<CustomDateInput />}
              popperPlacement="bottom-end"
              filterDate={(date) => isDateAllowed(date)}
              disabled={!selectedBatchId}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* LEFT: Attendance Marking */}
        <div className="lg:col-span-2 bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 flex flex-col overflow-hidden h-[580px]">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Clock size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Mark Attendance
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 hidden sm:block">
                  Click a row to mark{" "}
                  <span className="text-rose-600 dark:text-rose-400 font-semibold">
                    Absent
                  </span>
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={markAllAbsent}
                disabled={!selectedBatchId || filteredStudents.length === 0}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20 border border-rose-200/80 dark:border-rose-500/20 transition-colors flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <XCircle size={14} /> Mark All Absent
              </button>
              <button
                onClick={clearAll}
                disabled={!selectedBatchId || filteredStudents.length === 0}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 border border-emerald-200/80 dark:border-emerald-500/20 transition-colors flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <CheckCircle2 size={14} /> All Present
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto relative">
            {isLoading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/85 dark:bg-[#121216]/85 z-10">
                <Loader2 size={28} className="animate-spin text-indigo-600 dark:text-indigo-400 mb-2" />
                <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                  Loading roster...
                </p>
              </div>
            ) : !selectedBatchId ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-zinc-500 p-8 text-center">
                <div className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 rounded-2xl mb-3">
                  <Layers size={28} className="opacity-60" />
                </div>
                <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                  No Batch Selected
                </p>
                <p className="text-xs mt-1">
                  Choose a batch above to begin marking attendance.
                </p>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-zinc-500 p-8 text-center">
                <Users size={34} className="mb-3 opacity-30" />
                <p className="text-sm font-medium">No students found in this batch.</p>
              </div>
            ) : (
              <table className="min-w-full text-sm">
                <thead className="sticky top-0 bg-slate-50/95 dark:bg-zinc-900/95 backdrop-blur-xs z-10">
                  <tr className="text-left text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider border-b border-slate-200 dark:border-zinc-800">
                    <th className="py-3 px-5 w-20 text-center">Status</th>
                    <th className="py-3 px-5">Student Name</th>
                    <th className="py-3 px-5">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                  {filteredStudents.map((s) => {
                    const isAbsent = absentIds.has(s._id);
                    return (
                      <tr
                        key={s._id}
                        onClick={() => toggleAbsent(s._id)}
                        className={`cursor-pointer transition-colors group border-l-3 ${
                          isAbsent
                            ? "bg-rose-50/60 dark:bg-rose-500/10 border-l-rose-500"
                            : "hover:bg-slate-50 dark:hover:bg-zinc-900/60 border-l-transparent"
                        }`}
                      >
                        <td className="py-3 px-5 text-center">
                          <div
                            className={`w-7 h-7 rounded-lg mx-auto flex items-center justify-center border transition-all ${
                              isAbsent
                                ? "bg-rose-600 border-rose-600 text-white"
                                : "bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400 group-hover:border-indigo-400"
                            }`}
                          >
                            {isAbsent ? <XCircle size={15} /> : <Check size={15} />}
                          </div>
                        </td>
                        <td className="py-3 px-5">
                          <div className="flex items-center gap-3">
                            <div
                              className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
                                isAbsent
                                  ? "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30"
                                  : "bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-800"
                              }`}
                            >
                              {s.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p
                                className={`font-semibold ${
                                  isAbsent
                                    ? "text-rose-700 dark:text-rose-300"
                                    : "text-slate-900 dark:text-zinc-100"
                                }`}
                              >
                                {s.name}
                              </p>
                              {s.parentName && (
                                <p className="text-[11px] text-slate-400 dark:text-zinc-500 leading-none mt-0.5">
                                  p: {s.parentName}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-5 text-slate-500 dark:text-zinc-400 text-xs font-mono">
                          {s.phone || (
                            <span className="text-slate-300 dark:text-zinc-600">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[200px]">
              {error && (
                <p className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-500/20 inline-flex items-center gap-1.5">
                  <AlertCircle size={14} /> {error}
                </p>
              )}
              {info && !error && (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-500/20 inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> {info}
                </p>
              )}
            </div>
            <button
              onClick={handleSave}
              disabled={saving || !selectedBatchId || filteredStudents.length === 0}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? "Saving..." : "Save Attendance"}
            </button>
          </div>
        </div>

        {/* RIGHT: Absentees */}
        <div className="bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col h-fit">
          <div className="p-4 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Absentees List
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              {selectedBatchId
                ? `${computedAbsentees.length} student(s) marked absent`
                : "Select a batch to view"}
            </p>
          </div>

          <div className="p-3 max-h-[500px] overflow-y-auto">
            {!selectedBatchId ? (
              <div className="py-12 flex flex-col items-center justify-center text-center px-4 text-slate-400 dark:text-zinc-500">
                <Users size={28} className="mb-2.5 opacity-40" />
                <p className="text-xs">Choose a batch to manage attendance.</p>
              </div>
            ) : computedAbsentees.length === 0 ? (
              <div className="py-12 flex flex-col items-center justify-center text-center px-4">
                <div className="h-11 w-11 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-3 border border-emerald-200/70 dark:border-emerald-500/20">
                  <Check size={22} />
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  100% Attendance
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Everyone is present!
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {computedAbsentees.map((s) => (
                  <li
                    key={s._id}
                    className="flex items-center justify-between p-3 rounded-xl bg-rose-50/60 dark:bg-rose-500/10 border border-rose-200/70 dark:border-rose-500/20"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-8 w-8 shrink-0 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 flex items-center justify-center text-xs font-bold border border-rose-200 dark:border-rose-500/30">
                        {s.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate">
                          {s.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                          {s.phone ? `Ph: ${s.phone}` : s.parentName || "No info"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-white dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-rose-200/70 dark:border-rose-500/20 shrink-0 ml-2">
                      Absent
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
