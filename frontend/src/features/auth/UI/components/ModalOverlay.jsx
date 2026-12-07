import { X } from "lucide-react";

export const ModalOverlay = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs px-4 animate-in fade-in duration-200">
    <div className="bg-white dark:bg-[#121216] rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-zinc-800 p-6 md:p-7 relative animate-in zoom-in-95 duration-200">
      <button
        onClick={onClose}
        aria-label="Close modal"
        className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-zinc-100 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 p-1.5 rounded-lg transition-colors"
      >
        <X size={16} />
      </button>
      {children}
    </div>
  </div>
);

export default ModalOverlay;
