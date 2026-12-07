import { useSettings } from "../../hooks/useSettings";
import {
  Mail,
  Phone,
  User,
  Lock,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Settings as SettingsIcon,
  MessageCircle,
  Save,
  X,
  Wallet,
  Calendar,
  Eye,
  EyeOff,
} from "lucide-react";

const SettingsPage = () => {
  const {
    alertMsg,
    alertErr,
    studioForm,
    savingStudio,
    pwForm,
    showPw,
    setShowPw,
    savingPassword,
    settingsForm,
    settingsLoading,
    settingsSaving,
    showProfileOtpModal,
    setShowProfileOtpModal,
    profileOtp,
    setProfileOtp,
    profileOtpLoading,
    profileOtpError,
    showForgotModal,
    setShowForgotModal,
    fpStep,
    setFpStep,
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
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    handleStudioChange,
    handleStudioSave,
    handlePwChange,
    handlePasswordSave,
    handleSettingsChange,
    handleSettingsSave,
    handleProfileOtpVerify,
    handleForgotSubmit,
  } = useSettings();

  return (
    <div className="space-y-6 pb-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 dark:border-zinc-800 pb-5">
        <div>
          <h2 className="font-headline-lg text-slate-900 dark:text-zinc-50 flex items-center gap-2.5">
            <span className="bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/20 p-2 rounded-xl text-indigo-600 dark:text-indigo-400">
              <SettingsIcon size={20} />
            </span>
            Settings
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Manage studio profile, login credentials, and app defaults.
          </p>
        </div>
      </div>

      {/* Global Alerts */}
      {(alertMsg || alertErr) && (
        <div
          className={`flex items-start gap-2.5 text-sm px-4 py-3.5 rounded-xl border ${
            alertErr
              ? "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/20"
              : "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20"
          }`}
        >
          {alertErr ? (
            <AlertTriangle className="shrink-0 mt-0.5" size={17} />
          ) : (
            <CheckCircle2 className="shrink-0 mt-0.5" size={17} />
          )}
          <span className="font-medium">{alertErr || alertMsg}</span>
        </div>
      )}

      {settingsLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-3">
          <Loader2 size={30} className="animate-spin text-indigo-600 dark:text-indigo-400" />
          <p className="text-slate-500 dark:text-zinc-400 text-xs font-medium">
            Loading settings...
          </p>
        </div>
      ) : (
        <>
          {/* -------- Studio Profile Card -------- */}
          <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 md:p-6 space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-zinc-800">
              <div className="bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 p-2 rounded-lg">
                <User size={18} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Studio Profile
              </h3>
            </div>

            <form onSubmit={handleStudioSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputGroup
                  icon={User}
                  label="Studio Name"
                  name="className"
                  value={studioForm.className}
                  onChange={handleStudioChange}
                />
                <InputGroup
                  icon={Mail}
                  label="Contact Email"
                  type="email"
                  name="email"
                  value={studioForm.email}
                  onChange={handleStudioChange}
                />
                <InputGroup
                  icon={Phone}
                  label="Phone / WhatsApp"
                  type="tel"
                  name="phone"
                  value={studioForm.phone}
                  onChange={handleStudioChange}
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={savingStudio}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors disabled:opacity-60"
                >
                  {savingStudio ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    "Save Profile"
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* -------- Password Card -------- */}
          <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 md:p-6 space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-zinc-800">
              <div className="bg-amber-50 dark:bg-amber-500/15 border border-amber-200/70 dark:border-amber-500/20 text-amber-600 dark:text-amber-400 p-2 rounded-lg">
                <Lock size={18} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Change Password
              </h3>
            </div>

            <form onSubmit={handlePasswordSave} className="space-y-4">
              <PasswordInput
                label="Current Password"
                name="currentPassword"
                value={pwForm.currentPassword}
                onChange={handlePwChange}
                show={showPw.current}
                onToggle={() => setShowPw((p) => ({ ...p, current: !p.current }))}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <PasswordInput
                  label="New Password"
                  name="newPassword"
                  value={pwForm.newPassword}
                  onChange={handlePwChange}
                  show={showPw.new}
                  onToggle={() => setShowPw((p) => ({ ...p, new: !p.new }))}
                />
                <PasswordInput
                  label="Confirm Password"
                  name="confirmPassword"
                  value={pwForm.confirmPassword}
                  onChange={handlePwChange}
                  show={showPw.confirm}
                  onToggle={() => setShowPw((p) => ({ ...p, confirm: !p.confirm }))}
                />
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 pt-1">
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Use a strong password you don&apos;t reuse elsewhere.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFpInput(
                      studioForm.email || studioForm.phone || studioForm.className || ""
                    );
                    setFpStep("request");
                    setShowForgotModal(true);
                  }}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4"
                >
                  Forgot password?
                </button>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors disabled:opacity-60"
                >
                  {savingPassword ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    "Update Password"
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* -------- Finance & Defaults -------- */}
          <form onSubmit={handleSettingsSave} className="space-y-6">
            <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 md:p-6 space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-zinc-800">
                <div className="bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/70 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-2 rounded-lg">
                  <Wallet size={18} />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Finance &amp; Attendance Defaults
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
                <InputGroup
                  icon={Wallet}
                  label="Default Monthly Fee (₹)"
                  name="defaultMonthlyFee"
                  type="number"
                  value={settingsForm.defaultMonthlyFee}
                  onChange={handleSettingsChange}
                  placeholder="e.g. 2000"
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                    Month Start Day
                  </label>
                  <div className="relative group">
                    <Calendar
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
                      size={16}
                    />
                    <select
                      name="monthStartDay"
                      value={settingsForm.monthStartDay}
                      onChange={handleSettingsChange}
                      className="w-full appearance-none bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 dark:text-zinc-100 font-medium"
                    >
                      {[1, 5, 10, 15, 20, 25].map((d) => (
                        <option key={d} value={d}>
                          Day {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2.5 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 h-[42px]">
                  <input
                    id="hideInactiveByDefault"
                    type="checkbox"
                    name="hideInactiveByDefault"
                    checked={settingsForm.hideInactiveByDefault}
                    onChange={handleSettingsChange}
                    className="h-4 w-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
                  />
                  <label
                    htmlFor="hideInactiveByDefault"
                    className="text-xs font-semibold text-slate-700 dark:text-zinc-300 cursor-pointer select-none"
                  >
                    Hide inactive students by default
                  </label>
                </div>
              </div>
            </div>

            {/* -------- Fee Reminder Template -------- */}
            <div className="bg-white dark:bg-[#121216] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs p-5 md:p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-zinc-800">
                <div className="bg-violet-50 dark:bg-violet-500/15 border border-violet-200/70 dark:border-violet-500/20 text-violet-600 dark:text-violet-400 p-2 rounded-lg">
                  <MessageCircle size={18} />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Fee Reminder Template
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                {[
                  "{parentName}",
                  "{studentName}",
                  "{amount}",
                  "{month}",
                  "{studioName}",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-100 dark:bg-zinc-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <textarea
                name="feeReminderTemplate"
                value={settingsForm.feeReminderTemplate}
                onChange={handleSettingsChange}
                rows={4}
                className="w-full rounded-xl border border-slate-200 dark:border-zinc-800 p-3.5 text-sm bg-slate-50 dark:bg-zinc-900 focus:bg-white dark:focus:bg-zinc-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-y font-medium text-slate-900 dark:text-zinc-100"
              />

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={settingsSaving}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm shadow-indigo-600/20 transition-colors disabled:opacity-60"
                >
                  {settingsSaving ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Save size={16} />
                  )}
                  Save Settings
                </button>
              </div>
            </div>
          </form>
        </>
      )}

      {/* PROFILE OTP MODAL */}
      {showProfileOtpModal && (
        <ModalOverlay
          onClose={() => setShowProfileOtpModal(false)}
          title="Verify Contact Update"
        >
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1.5 mb-5 text-center">
            Enter the OTP sent to your new email / phone.
          </p>
          <form onSubmit={handleProfileOtpVerify} className="space-y-5">
            <div className="flex justify-center gap-2">
              {profileOtp.map((digit, i) => (
                <OtpBox
                  key={i}
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target, i, setProfileOtp)}
                  onKeyDown={(e) => handleOtpKeyDown(e, i, setProfileOtp)}
                  onPaste={(e) => handleOtpPaste(e, setProfileOtp)}
                />
              ))}
            </div>

            {profileOtpError && <ErrorMessage msg={profileOtpError} />}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowProfileOtpModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={profileOtpLoading}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                {profileOtpLoading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  "Verify"
                )}
              </button>
            </div>
          </form>
        </ModalOverlay>
      )}

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <ModalOverlay
          onClose={() => setShowForgotModal(false)}
          title="Forgot Password"
        >
          <form onSubmit={handleForgotSubmit} className="space-y-5 mt-3">
            {fpStep === "request" ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-zinc-400 text-center">
                  Enter your Class Name, Email OR Phone.
                </p>
                <InputGroup
                  icon={User}
                  placeholder="Search..."
                  value={fpInput}
                  onChange={(e) => setFpInput(e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-500 dark:text-zinc-400 text-center">
                  Enter OTP and New Password.
                </p>
                <div className="flex justify-center gap-2">
                  {fpOtp.map((digit, i) => (
                    <OtpBox
                      key={i}
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target, i, setFpOtp)}
                      onKeyDown={(e) => handleOtpKeyDown(e, i, setFpOtp)}
                      onPaste={(e) => handleOtpPaste(e, setFpOtp)}
                    />
                  ))}
                </div>
                <div className="space-y-3">
                  <PasswordInput
                    placeholder="New Password"
                    value={fpNewPassword}
                    onChange={(e) => setFpNewPassword(e.target.value)}
                    show={showPw.new}
                    onToggle={() => setShowPw((p) => ({ ...p, new: !p.new }))}
                  />
                  <PasswordInput
                    placeholder="Confirm Password"
                    value={fpConfirmPassword}
                    onChange={(e) => setFpConfirmPassword(e.target.value)}
                    show={showPw.confirm}
                    onToggle={() =>
                      setShowPw((p) => ({ ...p, confirm: !p.confirm }))
                    }
                  />
                </div>
              </div>
            )}

            {fpError && <ErrorMessage msg={fpError} />}
            {fpMessage && <SuccessMessage msg={fpMessage} />}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={fpLoading}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                {fpLoading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : fpStep === "request" ? (
                  "Send OTP"
                ) : (
                  "Reset"
                )}
              </button>
            </div>
          </form>
        </ModalOverlay>
      )}
    </div>
  );
};

const InputGroup = ({
  icon: Icon,
  label,
  className = "bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 focus:bg-white dark:focus:bg-zinc-900",
  ...props
}) => (
  <div className="space-y-1.5">
    {label && (
      <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
        {label}
      </label>
    )}
    <div className="relative group">
      <Icon
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
        size={16}
      />
      <input
        className={`w-full rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 dark:text-zinc-100 font-medium placeholder:text-slate-400 dark:placeholder:text-zinc-500 ${className}`}
        {...props}
      />
    </div>
  </div>
);

const PasswordInput = ({ label, show, onToggle, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
        {label}
      </label>
    )}
    <div className="relative group">
      <Lock
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors"
        size={16}
      />
      <input
        type={show ? "text" : "password"}
        className="w-full bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100/70 dark:hover:bg-zinc-900/80 focus:bg-white dark:focus:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 pl-10 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 dark:text-zinc-100 font-medium"
        {...props}
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 hover:text-slate-600 dark:hover:text-zinc-300"
      >
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  </div>
);

const ModalOverlay = ({ onClose, title, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs px-4">
    <div className="bg-white dark:bg-[#121216] rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-zinc-800 p-6 relative">
      <button
        onClick={onClose}
        className="absolute right-4 top-4 text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-100 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 p-1.5 rounded-lg transition-colors"
      >
        <X size={15} />
      </button>
      <h3 className="font-headline-sm text-slate-900 dark:text-zinc-100 text-center">
        {title}
      </h3>
      {children}
    </div>
  </div>
);

const OtpBox = (props) => (
  <input
    type="text"
    maxLength="1"
    className="w-10 h-11 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg text-center text-base font-bold text-slate-900 dark:text-zinc-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
    {...props}
  />
);

const ErrorMessage = ({ msg }) => (
  <div className="text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-3 py-2 text-center font-medium">
    {msg}
  </div>
);

const SuccessMessage = ({ msg }) => (
  <div className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl px-3 py-2 text-center font-medium">
    {msg}
  </div>
);

export default SettingsPage;
