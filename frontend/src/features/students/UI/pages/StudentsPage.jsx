import { useStudents } from "../../hooks/useStudents";
import {
  User,
  Phone,
  IndianRupee,
  Plus,
  Search,
  Trash2,
  AlertTriangle,
  Loader2,
  X,
  Check,
  CheckSquare,
} from "lucide-react";

const StudentsPage = () => {
  const {
    batches,
    loading,
    saving,
    deletingId,
    togglingId,
    error,
    searchTerm,
    setSearchTerm,
    form,
    handleChange,
    handleSubmit,
    showDeleteModal,
    setShowDeleteModal,
    selectedStudent,
    setSelectedStudent,
    selectedBatch,
    setSelectedBatch,
    selectedIds,
    updatingBatch,
    sortedStudents,
    activeCount,
    inactiveCount,
    allVisibleSelected,
    handleToggleisActive,
    handleDeleteStudent,
    toggleSelectStudent,
    toggleSelectAllVisible,
    handleApplyBatch,
    getBatchLabel,
  } = useStudents();

  return (
    <div className="space-y-6 pb-12 md:pb-8">
      {/* --- HEADER --- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Students Directory
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Manage registrations, batches, and monthly fee status.
          </p>
        </div>

        {/* Stats Chips */}
        <div className="flex flex-wrap gap-2.5 items-center">
          <div className="bg-white dark:bg-[#121216] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center gap-2.5">
            <span className="text-[11px] uppercase font-semibold tracking-wider text-slate-500 dark:text-zinc-400">
              Active
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 text-base font-bold leading-none">
              {activeCount}
            </span>
          </div>

          <div className="bg-white dark:bg-[#121216] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center gap-2.5">
            <span className="text-[11px] uppercase font-semibold tracking-wider text-slate-500 dark:text-zinc-400">
              Inactive
            </span>
            <span className="text-slate-700 dark:text-zinc-300 text-base font-bold leading-none">
              {inactiveCount}
            </span>
          </div>
        </div>
      </div>

      {/* --- ADD STUDENT FORM --- */}
      <div className="bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 overflow-hidden">
        <div className="bg-slate-50/70 dark:bg-zinc-900/50 px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-2.5">
          <div className="h-6 w-6 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Plus size={14} strokeWidth={2.5} />
          </div>
          <h3 className="text-xs font-semibold text-slate-800 dark:text-zinc-200 uppercase tracking-wider">
            Register New Student
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative group">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Rahul"
                  className="w-full bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>
            </div>

            {/* Parent */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Parent Name
              </label>
              <div className="relative group">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                />
                <input
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  placeholder="Mr. Kumar"
                  className="w-full bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Phone <span className="text-rose-500">*</span>
              </label>
              <div className="relative group">
                <Phone
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                />
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                  required
                />
              </div>
            </div>

            {/* Fee */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Monthly Fee
              </label>
              <div className="relative group">
                <IndianRupee
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                />
                <input
                  name="monthlyFee"
                  type="number"
                  value={form.monthlyFee}
                  onChange={handleChange}
                  placeholder="2000"
                  className="w-full bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>
            </div>

            {/* Batch select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                Batch
              </label>
              <div className="relative group">
                <CheckSquare
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                />
                <select
                  name="batch"
                  value={form.batch}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-9 pr-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none text-slate-700 dark:text-zinc-200"
                >
                  <option value="">
                    {batches.length ? "Select batch (optional)" : "No batches yet"}
                  </option>
                  {batches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} {b.timing ? `(${b.timing})` : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="mt-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-100 dark:border-zinc-800">
            <div className="text-xs text-rose-600 dark:text-rose-400 font-medium min-h-5">
              {error && (
                <span className="flex items-center gap-1.5">
                  <AlertTriangle size={14} /> {error}
                </span>
              )}
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Plus size={16} />
              )}
              {saving ? "Saving..." : "Add Student"}
            </button>
          </div>
        </form>
      </div>

      {/* --- STUDENT LIST --- */}
      <div className="bg-white dark:bg-[#121216] rounded-2xl shadow-xs border border-slate-200 dark:border-zinc-800 flex flex-col overflow-hidden">
        {/* Search + Global batch controls */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-zinc-800 flex flex-col gap-3.5 bg-slate-50/50 dark:bg-zinc-900/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Enrolled Students
            </h3>

            <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
                />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
                />
              </div>

              {/* Global batch + apply */}
              <div className="flex gap-2 w-full sm:w-auto">
                <select
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  className="flex-1 sm:flex-initial bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 px-3 py-2 text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-w-[140px]"
                >
                  <option value="">
                    {batches.length ? "Batch Update" : "No batches"}
                  </option>
                  {batches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} {b.timing ? `(${b.timing})` : ""}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleApplyBatch}
                  disabled={!selectedBatch || selectedIds.length === 0 || updatingBatch}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  {updatingBatch ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Check size={15} />
                  )}
                  <span className="hidden sm:inline">Apply</span>
                </button>
              </div>
            </div>
          </div>

          {sortedStudents.length > 0 && (
            <div className="flex items-center gap-2 px-0.5">
              <input
                type="checkbox"
                id="selectAll"
                checked={allVisibleSelected}
                onChange={toggleSelectAllVisible}
                className="h-4 w-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
              />
              <label
                htmlFor="selectAll"
                className="text-xs font-medium text-slate-500 dark:text-zinc-400 cursor-pointer select-none"
              >
                Select all visible ({selectedIds.length} selected)
              </label>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="relative min-h-[220px]">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/75 dark:bg-[#121216]/75 z-10">
              <Loader2 size={28} className="animate-spin text-indigo-600 dark:text-indigo-400" />
            </div>
          )}

          {!loading && sortedStudents.length === 0 && (
            <div className="p-12 text-center flex flex-col items-center justify-center text-slate-400 dark:text-zinc-500">
              <User size={40} className="opacity-25 mb-2" />
              <p className="text-sm font-medium">No students found.</p>
            </div>
          )}

          {!loading && sortedStudents.length > 0 && (
            <>
              {/* MOBILE VIEW: CARDS */}
              <div className="block md:hidden p-3 space-y-3 bg-slate-50/50 dark:bg-transparent">
                {sortedStudents.map((s) => {
                  const checked = selectedIds.includes(s._id);
                  return (
                    <div
                      key={s._id}
                      className={`bg-white dark:bg-zinc-900/60 p-4 rounded-xl border ${
                        checked
                          ? "border-indigo-400 dark:border-indigo-500/60 ring-1 ring-indigo-500/20"
                          : "border-slate-200 dark:border-zinc-800"
                      } transition-all relative overflow-hidden`}
                    >
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-1 ${
                          s.isActive
                            ? "bg-emerald-500"
                            : "bg-slate-300 dark:bg-zinc-700"
                        }`}
                      />

                      <div className="flex gap-3 pl-1">
                        <div className="pt-1">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSelectStudent(s._id)}
                            className="h-4 w-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <div className="min-w-0">
                              <h4
                                className={`text-sm font-bold truncate ${
                                  !s.isActive
                                    ? "text-slate-400 dark:text-zinc-500 line-through"
                                    : "text-slate-900 dark:text-zinc-100"
                                }`}
                              >
                                {s.name}
                              </h4>
                              <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono">
                                {s.phone}
                              </p>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                                s.isPaid
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/25"
                                  : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/25"
                              }`}
                            >
                              {s.isPaid ? "PAID" : "DUE"}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs mb-3">
                            <div>
                              <p className="text-slate-400 dark:text-zinc-500 font-semibold uppercase text-[10px]">
                                Parent
                              </p>
                              <p className="text-slate-700 dark:text-zinc-200 font-medium truncate">
                                {s.parentName || "-"}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-400 dark:text-zinc-500 font-semibold uppercase text-[10px]">
                                Batch
                              </p>
                              <p className="text-slate-700 dark:text-zinc-200 font-medium truncate">
                                {getBatchLabel(s.batch)}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-400 dark:text-zinc-500 font-semibold uppercase text-[10px]">
                                Fee
                              </p>
                              <p className="text-slate-700 dark:text-zinc-200 font-medium">
                                ₹{s.monthlyFee}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
                            <button
                              onClick={() => handleToggleisActive(s)}
                              disabled={togglingId === s._id}
                              className="flex-1 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center gap-1"
                            >
                              {togglingId === s._id ? (
                                <Loader2 size={12} className="animate-spin" />
                              ) : s.isActive ? (
                                "Deactivate"
                              ) : (
                                "Activate"
                              )}
                            </button>
                            <button
                              onClick={() => {
                                setSelectedStudent(s);
                                setShowDeleteModal(true);
                              }}
                              className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20 border border-rose-200/70 dark:border-rose-500/20 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP VIEW: TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50/80 dark:bg-zinc-900/40 text-slate-500 dark:text-zinc-400 font-semibold text-xs uppercase tracking-wider border-b border-slate-200 dark:border-zinc-800">
                    <tr>
                      <th className="px-4 py-3.5 text-center w-12">#</th>
                      <th className="px-5 py-3.5 text-left">Student</th>
                      <th className="px-5 py-3.5 text-left">Parent Info</th>
                      <th className="px-5 py-3.5 text-left">Batch</th>
                      <th className="px-5 py-3.5 text-left">Fee Status</th>
                      <th className="px-5 py-3.5 text-right pr-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                    {sortedStudents.map((s) => {
                      const checked = selectedIds.includes(s._id);
                      return (
                        <tr
                          key={s._id}
                          className={`group hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors ${
                            !s.isActive ? "opacity-55" : ""
                          } ${checked ? "bg-indigo-50/50 dark:bg-indigo-500/10" : ""}`}
                        >
                          <td className="px-4 py-3.5 text-center">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSelectStudent(s._id)}
                              className="h-4 w-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
                            />
                          </td>

                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs border border-indigo-200/70 dark:border-indigo-500/20">
                                {s.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900 dark:text-zinc-100">
                                  {s.name}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-zinc-400 font-mono">
                                  {s.phone || "No phone"}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-3.5">
                            <div className="text-slate-700 dark:text-zinc-200 font-medium text-xs">
                              {s.parentName || "-"}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-400 dark:text-zinc-500 mt-0.5">
                              {s.monthlyFee ? `Fee: ₹${s.monthlyFee}` : "Fee: -"}
                            </div>
                          </td>

                          <td className="px-5 py-3.5">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-900 text-xs font-medium text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800">
                              {getBatchLabel(s.batch)}
                            </span>
                          </td>

                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                                s.isPaid
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/25"
                                  : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/25"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  s.isPaid ? "bg-emerald-500" : "bg-amber-500"
                                }`}
                              />
                              {s.isPaid ? "Paid" : "Pending"}
                            </span>
                          </td>

                          <td className="px-5 py-3.5 text-right pr-6">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleToggleisActive(s)}
                                disabled={
                                  togglingId === s._id || deletingId === s._id
                                }
                                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                title={!s.isActive ? "Mark Active" : "Mark Inactive"}
                              >
                                {togglingId === s._id ? (
                                  <Loader2 size={15} className="animate-spin" />
                                ) : s.isActive ? (
                                  <X size={15} />
                                ) : (
                                  <Check size={15} />
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  setSelectedStudent(s);
                                  setShowDeleteModal(true);
                                }}
                                disabled={deletingId === s._id}
                                className="p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-500 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                                title="Delete Student"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* --- DELETE MODAL --- */}
      {showDeleteModal && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#121216] rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-zinc-800 p-6">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4">
                <AlertTriangle size={22} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                Delete Student?
              </h3>
              <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5 mb-6 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  &quot;{selectedStudent.name}&quot;
                </span>
                ? This action cannot be undone.
              </p>

              <div className="flex w-full gap-2.5">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteStudent}
                  disabled={deletingId === selectedStudent._id}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {deletingId === selectedStudent._id ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsPage;
