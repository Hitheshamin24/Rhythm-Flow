import { useStaff } from "../../hooks/useStaff";
import { Loader2, UserCheck, UserX, Clock, Users, Trash2, RefreshCw, AlertCircle } from "lucide-react";

const TrainerApprovalsPage = () => {
  const {
    pendingTrainers,
    approvedTrainers,
    loading,
    error,
    actionLoading,
    fetchData,
    handleApprove,
    handleReject,
  } = useStaff();

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50">
            Manage Trainers
          </h2>
          <p className="text-slate-500 dark:text-zinc-400 text-sm mt-0.5">
            Review pending requests and manage approved trainers for your studio.
          </p>
        </div>
        <button
          onClick={fetchData}
          className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 bg-white dark:bg-[#121216] hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl w-fit"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl p-4">
          <AlertCircle size={17} className="shrink-0 mt-0.5" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-zinc-400 gap-3">
          <Loader2 className="animate-spin text-indigo-600 dark:text-indigo-400" size={28} />
          <p className="text-xs font-medium">Loading trainers...</p>
        </div>
      ) : (
        <>
          {/* Pending */}
          <div className="space-y-3.5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <Clock size={16} className="text-amber-500" />
              Pending Requests ({pendingTrainers.length})
            </h3>
            {pendingTrainers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-zinc-500 gap-2.5 bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs">
                <Users size={24} className="opacity-50" />
                <p className="text-xs font-medium">No pending requests</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pendingTrainers.map((trainer) => (
                  <div
                    key={trainer._id}
                    className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 flex flex-col gap-4 hover:border-slate-300 dark:hover:border-zinc-700 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400 font-bold text-base shrink-0 border border-amber-200/80 dark:border-amber-500/20">
                        {trainer.name?.charAt(0).toUpperCase() || "T"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
                          {trainer.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                          {trainer.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/20">
                        <Clock size={11} /> Pending
                      </span>
                      <span className="text-xs text-slate-400 dark:text-zinc-500">
                        {new Date(trainer.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100 dark:border-zinc-800">
                      <button
                        onClick={() => handleApprove(trainer._id)}
                        disabled={actionLoading === trainer._id}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors disabled:opacity-60"
                      >
                        {actionLoading === trainer._id ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : (
                          <UserCheck size={13} />
                        )}
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(trainer._id)}
                        disabled={actionLoading === trainer._id}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-600 dark:hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white dark:hover:text-white text-xs font-semibold transition-colors disabled:opacity-60 border border-rose-200 dark:border-rose-500/20"
                      >
                        {actionLoading === trainer._id ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : (
                          <UserX size={13} />
                        )}
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Approved */}
          <div className="space-y-3.5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <UserCheck size={16} className="text-emerald-500" />
              Approved Trainers ({approvedTrainers.length})
            </h3>
            {approvedTrainers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-zinc-500 gap-2.5 bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs">
                <Users size={24} className="opacity-50" />
                <p className="text-xs font-medium">No approved trainers yet</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {approvedTrainers.map((trainer) => (
                  <div
                    key={trainer._id}
                    className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 flex flex-col gap-4 hover:border-slate-300 dark:hover:border-zinc-700 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-base shrink-0 border border-emerald-200/80 dark:border-emerald-500/20">
                        {trainer.name?.charAt(0).toUpperCase() || "T"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
                          {trainer.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                          {trainer.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/20">
                        <UserCheck size={11} /> Approved
                      </span>
                      <span className="text-xs text-slate-400 dark:text-zinc-500">
                        Joined{" "}
                        {new Date(trainer.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100 dark:border-zinc-800">
                      <button
                        onClick={() => handleReject(trainer._id)}
                        disabled={actionLoading === trainer._id}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-600 dark:hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white dark:hover:text-white text-xs font-semibold transition-colors disabled:opacity-60 border border-rose-200 dark:border-rose-500/20"
                      >
                        {actionLoading === trainer._id ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : (
                          <Trash2 size={13} />
                        )}
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default TrainerApprovalsPage;
