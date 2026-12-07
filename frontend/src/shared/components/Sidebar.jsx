import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Menu,
  X,
  Layers,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Home,
  Users,
  Calendar,
  CreditCard,
  TrendingUp,
  Settings,
  UserCheck,
  Sun,
  Moon,
} from "lucide-react";
import image from "../../assets/danceapp.png";
import { useTheme } from "../../context/ThemeContext";

const ownerNavItems = [
  { label: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
  { label: "Students", path: "/dashboard/students", icon: <Users size={18} /> },
  { label: "Batches", path: "/dashboard/batches", icon: <Layers size={18} /> },
  { label: "Attendance", path: "/dashboard/attendance", icon: <Calendar size={18} /> },
  { label: "Payments", path: "/dashboard/payments", icon: <CreditCard size={18} /> },
  { label: "Finances", path: "/dashboard/finances", icon: <TrendingUp size={18} /> },
  { label: "Trainers", path: "/dashboard/trainer-approvals", icon: <UserCheck size={18} /> },
  { label: "Settings", path: "/dashboard/settings", icon: <Settings size={18} /> },
];

const trainerNavItems = [
  { label: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
  { label: "Students", path: "/dashboard/students", icon: <Users size={18} /> },
  { label: "Attendance", path: "/dashboard/attendance", icon: <Calendar size={18} /> },
  { label: "Payments", path: "/dashboard/payments", icon: <CreditCard size={18} /> },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const studioName = localStorage.getItem("studioName") || "DanceFlow";
  const role = localStorage.getItem("role") || "owner";
  const navItems = role === "trainer" ? trainerNavItems : ownerNavItems;

  const handleLinkClick = () => setMobileOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("studioName");
    localStorage.removeItem("role");
    navigate("/auth");
  };

  const isDark = theme === "dark";

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        className="fixed top-3 left-4 z-40 p-2 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 rounded-lg shadow-sm border border-slate-200 dark:border-zinc-800 md:hidden"
      >
        <Menu size={20} />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-white dark:bg-[#0c0c0f] border-r border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100
          transition-all duration-200 ease-in-out
          w-[78vw] max-w-[260px]
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:inset-auto md:translate-x-0
          ${collapsed ? "md:w-[74px]" : "md:w-64"}
        `}
      >
        {/* Desktop collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden md:flex absolute -right-3 top-5 z-50 h-6 w-6 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full shadow-sm border border-slate-200 dark:border-zinc-700 transition-colors items-center justify-center"
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>

        {/* Brand Header */}
        <div className={`h-16 flex items-center gap-3 px-4 border-b border-slate-200/80 dark:border-zinc-800/80 shrink-0 ${collapsed ? "md:justify-center md:px-2" : ""}`}>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>

          <div className="h-9 w-9 min-w-[36px] rounded-xl bg-indigo-600/10 dark:bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center overflow-hidden p-1">
            <img src={image} alt="DNCR Logo" className="w-full h-full object-contain" />
          </div>

          <div
            className={`flex flex-col overflow-hidden transition-all duration-200
              ${collapsed ? "md:w-0 md:opacity-0" : "w-auto opacity-100"}`}
          >
            <span className="text-sm font-bold tracking-[0.18em] text-slate-900 dark:text-zinc-100 leading-tight">
              DNCR
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 truncate max-w-[150px]">
              {studioName}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overscroll-contain">
          {!collapsed && (
            <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              Menu
            </p>
          )}
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleLinkClick}
              end={item.path === "/dashboard"}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400 font-semibold"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60 hover:text-slate-900 dark:hover:text-zinc-100"
                } ${collapsed ? "md:justify-center md:px-2" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && !collapsed && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-indigo-600 dark:bg-indigo-400" />
                  )}
                  <span className="shrink-0 transition-transform duration-150 group-hover:scale-105">
                    {item.icon}
                  </span>
                  <span
                    className={`whitespace-nowrap transition-all duration-200
                      ${collapsed ? "md:w-0 md:overflow-hidden md:opacity-0" : "opacity-100"}`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Controls */}
        <div className="shrink-0 p-3 border-t border-slate-200/80 dark:border-zinc-800/80 flex flex-col gap-1.5">
          <button
            onClick={toggleTheme}
            className={`flex items-center w-full rounded-xl py-2.5 transition-colors hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100
              ${collapsed ? "md:justify-center md:px-2" : "px-3 gap-3"}`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <span className="shrink-0 text-indigo-600 dark:text-indigo-400">
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </span>

            <div
              className={`flex-1 flex items-center justify-between transition-all duration-200
                ${collapsed ? "md:w-0 md:overflow-hidden md:opacity-0" : "opacity-100"}`}
            >
              <span className="text-sm font-medium whitespace-nowrap">
                {isDark ? "Dark Mode" : "Light Mode"}
              </span>
              <div
                className={`w-9 h-5 rounded-full p-0.5 flex items-center transition-colors duration-200
                  ${isDark ? "bg-indigo-600 justify-end" : "bg-slate-300 justify-start"}`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
              </div>
            </div>
          </button>

          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : undefined}
            className={`flex items-center gap-3 w-full rounded-xl py-2.5 text-sm font-medium transition-colors
              text-slate-600 dark:text-zinc-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400
              ${collapsed ? "md:justify-center md:px-2" : "px-3"}`}
          >
            <LogOut size={18} className="shrink-0" />
            <span
              className={`whitespace-nowrap transition-all duration-200
                ${collapsed ? "md:w-0 md:overflow-hidden md:opacity-0" : "opacity-100"}`}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
