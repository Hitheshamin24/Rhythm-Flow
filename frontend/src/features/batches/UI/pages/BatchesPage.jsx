import { useBatches } from "../../hooks/useBatches";
import { Layers, Plus, Edit3, Trash2, X, Loader2, AlertTriangle, Clock } from "lucide-react";

const DAY_OPTIONS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const BatchesPage = () => {
  const {
    batches,
    loading,
    saving,
    showModal,
    setShowModal,
    editMode,
    form,
    setForm,
    error,
    showDeleteModal,
    setShowDeleteModal,
    selectedDelete,
    openCreateModal,
    openEditModal,
    toggleDay,
    handleSave,
    confirmDelete,
    handleDelete,
  } = useBatches();

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Batches &amp; Timings
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Organize your classes into specific time slots and days.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
        >
          <Plus size={17} /> Create Batch
        </button>
      </div>

      {error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/20 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
          <AlertTriangle size={16} /> {error}
        </div>
      )}

      <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs overflow-hidden min-h-[380px]">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50 flex justify-between items-center">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            All Batches
          </h3>
          <span className="text-xs font-semibold text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 px-2.5 py-1 rounded-lg">
            Total: {batches.length}
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 size={28} className="animate-spin text-indigo-600 dark:text-indigo-400" />
            <p className="text-xs text-slate-500 dark:text-zinc-400">Loading batches...</p>
          </div>
        ) : batches.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="h-14 w-14 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center mb-3">
              <Layers size={26} className="text-slate-400 dark:text-zinc-500" />
            </div>
            <p className="text-slate-900 dark:text-zinc-100 font-semibold text-sm">
              No batches found
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mt-1">
              Create your first batch to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50/80 dark:bg-zinc-900/40">
                <tr className="text-left text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider border-b border-slate-200 dark:border-zinc-800">
                  <th className="px-6 py-3.5">Batch Name</th>
                  <th className="px-6 py-3.5">Timing</th>
                  <th className="px-6 py-3.5">Days</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                {batches.map((b) => (
                  <tr
                    key={b._id}
                    className="group hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-200/70 dark:border-indigo-500/20">
                          {b.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          {b.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="inline-flex items-center gap-2 text-slate-600 dark:text-zinc-300 bg-slate-100/80 dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 px-2.5 py-1 rounded-lg">
                        <Clock size={13} className="text-slate-400 dark:text-zinc-500" />
                        <span className="font-medium text-xs">
                          {b.timing || "No timing set"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex flex-wrap gap-1.5 text-xs">
                        {b.days?.length ? (
                          b.days.map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 font-medium"
                            >
                              {d}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 dark:text-zinc-500">
                            No days set
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1.5 sm:opacity-75 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-2 rounded-lg text-slate-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                          title="Edit Batch"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => confirmDelete(b)}
                          className="p-2 rounded-lg text-slate-500 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                          title="Delete Batch"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-[#121216] rounded-2xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100">
                  {editMode ? "Edit Batch" : "New Batch"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Define your class group details.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-100 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1.5">
                  Batch Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Contemporary Evening"
                  className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1.5">
                  Timing
                </label>
                <div className="relative">
                  <Clock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
                  />
                  <input
                    type="text"
                    value={form.timing}
                    onChange={(e) => setForm((p) => ({ ...p, timing: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 rounded-xl pl-10 pr-3.5 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    placeholder="e.g. 5:00 PM - 6:00 PM"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-300 mb-1">
                  Days
                </label>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mb-2">
                  Select the days this batch runs.
                </p>
                <div className="flex flex-wrap gap-2">
                  {DAY_OPTIONS.map((day) => {
                    const active = form.days.includes(day);
                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => toggleDay(day)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          active
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-slate-50 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-500/20">
                  {error}
                </p>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                >
                  {saving ? <Loader2 size={16} className="animate-spin" /> : "Save Batch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-[#121216] rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-zinc-800">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4">
                <Trash2 size={22} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                Delete Batch?
              </h3>
              <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5 mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  &quot;{selectedDelete?.name}&quot;
                </span>
                ? This cannot be undone.
              </p>
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchesPage;
