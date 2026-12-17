import { NavLink } from 'react-router-dom'
import { BarChart3, Building2, ChartNoAxesCombined, FileText, LayoutDashboard, Scale, Settings2 } from 'lucide-react'

export const primaryNavigation = [
  { label: 'Overview', to: '/', icon: LayoutDashboard },
  { label: 'Company Explorer', to: '/companies', icon: Building2 },
  { label: 'Financial Analysis', to: '/analysis', icon: BarChart3 },
  { label: 'Valuation Studio', to: '/valuation', icon: ChartNoAxesCombined },
  { label: 'Comparables', to: '/comparables', icon: Scale },
  { label: 'Reports', to: '/reports', icon: FileText },
]

export function NavigationLinks({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  return (
    <nav aria-label="Main navigation" className="space-y-1">
      {primaryNavigation.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={onNavigate}
          title={collapsed ? label : undefined}
          className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
        >
          <Icon aria-hidden="true" className="size-[17px] shrink-0" strokeWidth={1.7} />
          {!collapsed && <span className="truncate">{label}</span>}
        </NavLink>
      ))}
    </nav>
  )
}

export function SettingsLink({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  return (
    <NavLink to="/settings" onClick={onNavigate} title={collapsed ? 'Settings' : undefined} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}>
      <Settings2 aria-hidden="true" className="size-[17px] shrink-0" strokeWidth={1.7} />
      {!collapsed && <span>Settings</span>}
    </NavLink>
  )
}
