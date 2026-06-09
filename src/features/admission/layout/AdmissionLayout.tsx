import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Users, UserPlus, LayoutDashboard, FileText, Settings,
  ChevronLeft, ChevronRight, Bell, Search, Menu, X,
  GraduationCap, LogOut, ChevronDown,
} from 'lucide-react';

/* ─── Nav items ───────────────────────────────────────────────────────── */
const NAV = [
  {
    section: 'Main',
    items: [
      { label: 'Dashboard',     icon: LayoutDashboard, to: '/admission' },
      { label: 'Students',      icon: Users,           to: '/admission/students' },
      { label: 'Admit Student', icon: UserPlus,        to: '/admission/form' },
    ],
  },
   {
    section: 'System',
    items: [
      { label: 'Settings',      icon: Settings,        to: '/admission/settings' },
    ],
  },
];

/* ─── Sidebar content (shared between desktop + mobile) ──────────────── */
const SidebarContent = ({
  collapsed,
  onToggleCollapse,
  onClose,
}: {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  onClose?: () => void;
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/40">
            <GraduationCap size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-white font-bold text-sm leading-tight truncate">EduAdmin</p>
              <p className="text-indigo-400 text-[10px] font-semibold tracking-wider uppercase">Admissions</p>
            </div>
          )}
        </div>
        {/* Desktop collapse toggle */}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex w-6 h-6 items-center justify-center rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-all flex-shrink-0"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        )}
        {/* Mobile close */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-all"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1 scrollbar-hide">
        {NAV.map((group) => (
          <div key={group.section} className="mb-3">
            {!collapsed && (
              <p className="text-[9px] font-bold uppercase tracking-[.15em] text-slate-500 px-3 mb-1.5">
                {group.section}
              </p>
            )}
            {group.items.map(({ label, icon: Icon, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/admission'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40'
                      : 'text-slate-400 hover:text-white hover:bg-white/8'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={17} className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                    {!collapsed && <span className="truncate">{label}</span>}
                    {/* Tooltip on collapsed */}
                    {collapsed && (
                      <div className="absolute left-full ml-3 px-2.5 py-1 bg-slate-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity shadow-xl border border-white/10">
                        {label}
                      </div>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className={`border-t border-white/10 p-3 ${collapsed ? 'flex justify-center' : ''}`}>
        {collapsed ? (
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center cursor-pointer hover:bg-indigo-500 transition-all group relative">
            <span className="text-white text-xs font-bold">AD</span>
            <div className="absolute left-full ml-3 px-2.5 py-1 bg-slate-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity shadow-xl border border-white/10">
              Admin User
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/8 cursor-pointer transition-all group">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold truncate">Admin User</p>
              <p className="text-slate-500 text-[10px] truncate">admin@school.edu</p>
            </div>
            <LogOut size={14} className="text-slate-500 group-hover:text-slate-300 transition-colors flex-shrink-0" />
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Main Layout ─────────────────────────────────────────────────────── */
export const AdmissionLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f0f2f7] font-['DM_Sans',sans-serif] overflow-hidden">

      {/* ── Mobile overlay ──────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile sidebar ──────────────────────────────────────────── */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#1a1f36] z-50 lg:hidden flex flex-col transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent
          collapsed={false}
          onClose={() => setMobileOpen(false)}
        />
      </aside>

      {/* ── Desktop sidebar ─────────────────────────────────────────── */}
      <aside
        className={`hidden lg:flex flex-col bg-[#1a1f36] flex-shrink-0 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-[68px]' : 'w-56'
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
        />
      </aside>

      {/* ── Main area ───────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top nav bar */}
        <header className="bg-white border-b border-slate-100 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 flex-shrink-0 shadow-sm">
          {/* Left: mobile menu + breadcrumb */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 transition-all"
            >
              <Menu size={18} />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-medium">
              <GraduationCap size={14} className="text-indigo-400" />
              <span>/</span>
              <span className="text-slate-600 font-semibold">Admissions</span>
            </div>
          </div>

          {/* Right: search + bell + avatar */}
          <div className="flex items-center gap-2">
            {/* Search pill */}
            <div className="hidden md:flex items-center gap-2 bg-slate-100 hover:bg-slate-200 rounded-xl px-3 py-1.5 cursor-pointer transition-all group">
              <Search size={13} className="text-slate-400" />
              <span className="text-xs text-slate-400 group-hover:text-slate-600 transition-colors">
                Quick search…
              </span>
              <kbd className="text-[9px] bg-white border border-slate-200 text-slate-400 rounded px-1 py-0.5 font-mono ml-2">
                ⌘K
              </kbd>
            </div>

            {/* Notifications */}
            <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 transition-all">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center cursor-pointer hover:bg-indigo-500 transition-all">
              <span className="text-white text-xs font-bold">AD</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};