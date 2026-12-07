const AuthLayout = ({ children }) => {
  return (
    <div className="w-full min-h-[100dvh] bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100">
      {children}
    </div>
  );
};

export default AuthLayout;
