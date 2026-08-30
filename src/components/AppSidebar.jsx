// Shared sidebar shell used by every research component's app shell. Each
// component supplies its own brand + nav items; this handles the collapse
// behaviour, active-link styling, and the "back to hub" / sign-out chrome
// that's common to the whole platform.
import { Link, NavLink } from 'react-router-dom'
import { LayoutGrid, ChevronsLeft, ChevronsRight, Sparkles, LogOut } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const ACCENT_ICON_BG = {
  electric: 'from-electric-500 via-cyan-400 to-violet-500',
  violet: 'from-violet-500 via-fuchsia-400 to-electric-500',
  cyan: 'from-cyan-500 via-electric-400 to-violet-500',
  amber: 'from-amber-400 via-orange-400 to-violet-500',
}

const ACCENT_TEXT = {
  electric: 'text-electric-400',
  violet: 'text-violet-400',
  cyan: 'text-cyan-400',
  amber: 'text-amber-400',
}

const ACCENT_BADGE = {
  electric: 'border-electric-500/25 bg-electric-500/[0.06] text-electric-300',
  violet: 'border-violet-500/25 bg-violet-500/[0.06] text-violet-300',
  cyan: 'border-cyan-500/25 bg-cyan-500/[0.06] text-cyan-300',
  amber: 'border-amber-400/25 bg-amber-400/[0.06] text-amber-300',
}

export default function AppSidebar({ basePath, brandIcon: BrandIcon, brandName, brandTag, accent = 'electric', navItems, collapsed, onToggle, frameworkLabel }) {
  const { logout } = useAuth()

  return (
    <aside
      className={`h-screen shrink-0 sticky top-0 flex flex-col border-r border-white/[0.06] bg-[#070a14]/90 backdrop-blur-xl transition-all duration-300 ease-out ${
        collapsed ? 'w-[76px]' : 'w-[264px]'
      }`}
    >
      <div className={`flex items-center gap-3 px-5 py-6 ${collapsed ? 'justify-center px-0' : ''}`}>
        <Link
          to={basePath}
          className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-glow ${ACCENT_ICON_BG[accent]}`}
          title={brandName}
        >
          <BrandIcon className="h-[18px] w-[18px] text-navy-950" strokeWidth={2.4} />
        </Link>
        {!collapsed && (
          <div className="min-w-0 animate-fade-in">
            <div className="truncate text-[15px] font-bold leading-tight tracking-tight text-white">{brandName}</div>
            <div className="truncate text-[10.5px] font-medium tracking-wide text-slate-500">{brandTag}</div>
          </div>
        )}
      </div>

      <div className="px-3">
        <Link
          to="/"
          className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[12px] font-semibold text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-300 ${
            collapsed ? 'justify-center' : ''
          }`}
          title="All research components"
        >
          <LayoutGrid className="h-4 w-4 shrink-0" />
          {!collapsed && <span>All Components</span>}
        </Link>
        {!collapsed && frameworkLabel && (
          <div className={`mt-2 rounded-lg border px-3 py-2 text-[10px] font-semibold leading-tight ${ACCENT_BADGE[accent]}`}>
            <div className="uppercase tracking-[0.09em] opacity-70">Growth Intelligence Framework</div>
            <div className="mt-0.5 text-[11px]">{frameworkLabel}</div>
          </div>
        )}
      </div>

      <nav className="mt-1 flex-1 space-y-1 overflow-y-auto px-3 py-2 no-scrollbar">
        {navItems.map((item) => {
          const to = item.to === '' ? basePath : `${basePath}/${item.to}`
          return (
            <NavLink
              key={item.to}
              to={to}
              end={item.end}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${
                  collapsed ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-electric-500/15 to-violet-500/10 text-white shadow-[inset_0_0_0_1px_rgba(90,212,255,0.25)]'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-electric-400 to-violet-500" />
                  )}
                  <item.icon
                    className={`h-[18px] w-[18px] shrink-0 ${isActive ? ACCENT_TEXT[accent] : 'text-slate-500 group-hover:text-slate-300'}`}
                    strokeWidth={2}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="space-y-2 border-t border-white/[0.06] px-3 py-4">
        {!collapsed && (
          <div className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[11px] font-semibold animate-fade-in ${ACCENT_BADGE[accent]}`}>
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            Beta
          </div>
        )}

        <button
          type="button"
          onClick={logout}
          title="Sign out"
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition-colors hover:bg-white/[0.04] hover:text-red-300 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>

        <button
          type="button"
          onClick={onToggle}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition-colors hover:bg-white/[0.04] hover:text-slate-300 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          {collapsed ? <ChevronsRight className="h-[18px] w-[18px]" /> : <ChevronsLeft className="h-[18px] w-[18px]" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
