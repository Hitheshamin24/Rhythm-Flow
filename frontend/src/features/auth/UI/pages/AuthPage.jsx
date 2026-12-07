import { useAuth } from "../../hooks/useAuth";
import { InputGroup, ModalOverlay } from "../components";
import { useTheme } from "../../../../context/ThemeContext";
import {
  User,
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  Phone,
  ChevronDown,
  Building2,
  UserCog,
  Sun,
  Moon,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import image from "../../../../assets/danceapp.png";

const AuthPage = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const {
    userType,
    setUserType,
    mode,
    setMode,
    className,
    setClassName,
    email,
    setEmail,
    password,
    setPassword,
    phone,
    setPhone,
    show,
    setShow,
    loading,
    error,
    trainerName,
    setTrainerName,
    selectedStudioId,
    setSelectedStudioId,
    studios,
    studiosLoading,
    showForgotModal,
    setShowForgotModal,
    fpStep,
    fpInput,
    setFpInput,
    fpOtp,
    setFpOtp,
    fpNewPassword,
    setFpNewPassword,
    fpConfirmPassword,
    setFpConfirmPassword,
    fpLoading,
    fpMessage,
    fpError,
    showVerifyModal,
    setShowVerifyModal,
    verifyOtp,
    setVerifyOtp,
    verifyLoading,
    verifyError,
    verifyMessage,
    registeredEmail,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    handleSubmit,
    openForgotModal,
    handleForgotSubmit,
    handleVerifyEmail,
  } = useAuth();

  return (
    <div className="grid place-items-center min-h-[100dvh] w-full bg-slate-50 dark:bg-[#09090b] relative overflow-x-hidden px-4 py-8 selection:bg-indigo-500/20">
      {/* Subtle SaaS Ambient Grid & Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-indigo-500/10 dark:bg-indigo-500/12 rounded-full blur-[120px]" />
        <div className="absolute -top-24 right-0 w-[340px] h-[340px] bg-violet-500/8 dark:bg-violet-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="fixed top-4 right-4 z-20 p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 shadow-xs transition-colors"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Main Card */}
      <div className="relative z-10 bg-white dark:bg-[#121216] rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-black/60 max-w-[420px] w-full p-6 md:p-8 border border-slate-200 dark:border-zinc-800">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-6">
          <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/25 flex items-center justify-center p-2.5 shadow-xs">
            <img src={image} alt="DNCR Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-[0.22em] text-slate-900 dark:text-zinc-50">
              DNCR
            </h1>
            <p className="text-slate-500 dark:text-zinc-400 text-sm mt-1 font-medium">
              {userType === "owner"
                ? mode === "login"
                  ? "Sign in to your studio workspace"
                  : "Register your dance studio"
                : mode === "login"
                ? "Trainer workspace sign in"
                : "Request access as a trainer"}
            </p>
          </div>
        </div>

        {/* Role Toggle: Owner / Trainer */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            type="button"
            onClick={() => {
              setUserType("owner");
              setMode("login");
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              userType === "owner"
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            <Building2 size={15} />
            Studio Owner
          </button>
          <button
            type="button"
            onClick={() => {
              setUserType("trainer");
              setMode("login");
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              userType === "trainer"
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            <UserCog size={15} />
            Trainer
          </button>
        </div>

        {/* Login / Register Tab Switcher */}
        <div className="bg-slate-100 dark:bg-zinc-900 p-1 rounded-xl flex relative mb-6 border border-slate-200/70 dark:border-zinc-800">
          <div
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-zinc-800 rounded-lg shadow-xs transition-all duration-200 ease-out ${
              mode === "login" ? "left-1" : "left-[calc(50%+1px)]"
            }`}
          />
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors relative z-10 ${
              mode === "login"
                ? "text-slate-900 dark:text-zinc-100"
                : "text-slate-500 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors relative z-10 ${
              mode === "register"
                ? "text-slate-900 dark:text-zinc-100"
                : "text-slate-500 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-3.5">
            {/* Owner Fields */}
            {userType === "owner" && (
              <>
                <InputGroup
                  icon={User}
                  type="text"
                  placeholder="Studio / Class Name"
                  value={className}
                  onChange={setClassName}
                />
                {mode === "register" && (
                  <div className="space-y-3.5 animate-in fade-in duration-200">
                    <InputGroup
                      icon={Phone}
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={setPhone}
                    />
                    <InputGroup
                      icon={Mail}
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={setEmail}
                    />
                  </div>
                )}
              </>
            )}

            {/* Trainer Fields */}
            {userType === "trainer" && (
              <>
                {mode === "register" && (
                  <div className="animate-in fade-in duration-200">
                    <InputGroup
                      icon={User}
                      type="text"
                      placeholder="Your Full Name"
                      value={trainerName}
                      onChange={setTrainerName}
                    />
                  </div>
                )}
                <InputGroup
                  icon={Mail}
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={setEmail}
                />
                {mode === "register" && (
                  <div className="relative group animate-in fade-in duration-200">
                    <Building2
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                      size={17}
                    />
                    <select
                      value={selectedStudioId}
                      onChange={(e) => setSelectedStudioId(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 focus:bg-white dark:focus:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-10 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all text-slate-900 dark:text-zinc-100 font-medium appearance-none"
                    >
                      <option value="">
                        {studiosLoading ? "Loading studios…" : "Select your studio"}
                      </option>
                      {studios.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.className}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 pointer-events-none"
                      size={16}
                    />
                  </div>
                )}
              </>
            )}

            {/* Password */}
            <div className="relative group">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                size={17}
              />
              <input
                type={show ? "text" : "password"}
                className="w-full bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 focus:bg-white dark:focus:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-14 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500 text-slate-900 dark:text-zinc-100 font-medium"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300 px-1.5 py-0.5 text-[11px] font-semibold uppercase"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          {mode === "login" && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={openForgotModal}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Forgot password?
              </button>
            </div>
          )}

          {/* Trainer register pending notice */}
          {userType === "trainer" && registeredEmail === "pending" && mode === "login" && (
            <div className="flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-3">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">
                Registration submitted! Your account is pending approval from the studio owner.
              </p>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl p-3">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                <span>
                  {mode === "login"
                    ? "Sign In"
                    : userType === "trainer"
                    ? "Submit Request"
                    : "Create Account"}
                </span>
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="text-slate-400 dark:text-zinc-600 text-xs font-medium tracking-wide mt-6 pb-4">
        © {new Date().getFullYear()} DNCR. All rights reserved.
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <ModalOverlay onClose={() => setShowForgotModal(false)}>
          <div className="text-center mb-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">
              Forgot Password
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 max-w-[260px] mx-auto">
              {fpStep === "request"
                ? userType === "owner"
                  ? "Enter your Class Name, Email OR Phone to receive an OTP."
                  : "Enter your registered Email to receive an OTP."
                : "Enter the code sent to your device and set a new password."}
            </p>
          </div>

          <form onSubmit={handleForgotSubmit} className="space-y-5">
            {fpStep === "request" && (
              <InputGroup
                icon={User}
                placeholder={userType === "owner" ? "Class Name / Email / Phone" : "Email"}
                value={fpInput}
                onChange={setFpInput}
              />
            )}

            {fpStep === "verify" && (
              <div className="space-y-4">
                <div className="flex justify-center gap-2">
                  {fpOtp.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength="1"
                      className="w-10 h-11 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg text-center text-base font-bold text-slate-900 dark:text-zinc-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                      value={data}
                      onChange={(e) => handleOtpChange(e.target, index, setFpOtp)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index, setFpOtp)}
                      onPaste={(e) => handleOtpPaste(e, setFpOtp)}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <InputGroup
                    icon={Lock}
                    type="password"
                    placeholder="New Password"
                    value={fpNewPassword}
                    onChange={setFpNewPassword}
                  />
                  <InputGroup
                    icon={Lock}
                    type="password"
                    placeholder="Confirm Password"
                    value={fpConfirmPassword}
                    onChange={setFpConfirmPassword}
                  />
                </div>
              </div>
            )}

            {fpError && (
              <p className="text-center text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 py-2 px-3 rounded-lg font-medium">
                {fpError}
              </p>
            )}
            {fpMessage && (
              <p className="text-center text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 py-2 px-3 rounded-lg font-medium">
                {fpMessage}
              </p>
            )}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={fpLoading}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {fpLoading && <Loader2 size={14} className="animate-spin" />}
                {fpStep === "request" ? "Send OTP" : "Reset Password"}
              </button>
            </div>
          </form>
        </ModalOverlay>
      )}

      {/* Verify Email Modal (Owner only) */}
      {showVerifyModal && (
        <ModalOverlay onClose={() => setShowVerifyModal(false)}>
          <div className="text-center mb-5">
            <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/25 rounded-xl flex items-center justify-center mx-auto mb-3 text-indigo-600 dark:text-indigo-400">
              <Mail size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">
              Verify Email
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1.5">
              Code sent to{" "}
              <span className="font-semibold text-slate-800 dark:text-zinc-200">
                {registeredEmail}
              </span>
            </p>
          </div>

          <form onSubmit={handleVerifyEmail} className="space-y-5">
            <div className="flex justify-center gap-2">
              {verifyOtp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  className="w-10 h-11 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg text-center text-base font-bold text-slate-900 dark:text-zinc-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                  value={data}
                  onChange={(e) => handleOtpChange(e.target, index, setVerifyOtp)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index, setVerifyOtp)}
                  onPaste={(e) => handleOtpPaste(e, setVerifyOtp)}
                />
              ))}
            </div>

            {verifyError && (
              <p className="text-center text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 py-2 px-3 rounded-lg font-medium">
                {verifyError}
              </p>
            )}
            {verifyMessage && (
              <p className="text-center text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 py-2 px-3 rounded-lg font-medium">
                {verifyMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={verifyLoading}
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
            >
              {verifyLoading ? <Loader2 size={16} className="animate-spin" /> : "Verify Account"}
            </button>
          </form>
        </ModalOverlay>
      )}
    </div>
  );
};

export default AuthPage;
