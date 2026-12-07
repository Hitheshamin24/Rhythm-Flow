export const InputGroup = ({
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
}) => (
  <div className="relative group">
    <Icon
      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
      size={17}
    />
    <input
      type={type}
      className="w-full bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 focus:bg-white dark:focus:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500 text-slate-900 dark:text-zinc-100 font-medium"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
    />
  </div>
);

export default InputGroup;
