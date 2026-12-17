import { useState } from 'react'
import { Search, Command, Bell, Menu, PanelLeftClose, PanelLeftOpen, X, CircleUserRound } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { primaryNavigation } from './navigation-links'

const titles: Record<string, string> = { '/': 'Overview', '/companies': 'Company Explorer', '/analysis': 'Financial Analysis', '/valuation': 'Valuation Studio', '/comparables': 'Comparables', '/reports': 'Reports', '/settings': 'Settings' }

export function Topbar({ collapsed, onToggleSidebar, onOpenMobile, onOpenPalette }: { collapsed: boolean; onToggleSidebar: () => void; onOpenMobile: () => void; onOpenPalette: () => void }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const title = titles[location.pathname] ?? 'Overview'
  const current = primaryNavigation.find((item) => item.to === location.pathname)

  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center gap-2 border-b border-white/[0.07] bg-obsidian/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button type="button" aria-label="Open navigation" onClick={onOpenMobile} className="icon-button lg:hidden"><Menu className="size-[18px]" /></button>
      <button type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={onToggleSidebar} className="icon-button hidden lg:grid"><span className="sr-only">Toggle sidebar</span>{collapsed ? <PanelLeftOpen className="size-[17px]" /> : <PanelLeftClose className="size-[17px]" />}</button>
      <div className="hidden min-w-0 items-center gap-2 text-[13px] sm:flex"><span className="text-ivory/35">Workspace</span><span className="text-ivory/20">/</span><span className="truncate font-medium text-ivory/85">{title}</span></div>
      <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5">
        <form className="hidden md:block" role="search" onSubmit={(event) => { event.preventDefault(); const value = new FormData(event.currentTarget).get('company')?.toString().trim(); navigate(value ? `/companies?q=${encodeURIComponent(value)}` : '/companies') }}>
          <label className="relative block"><span className="sr-only">Search companies</span><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ivory/35" /><input name="company" placeholder="Search companies" className="h-9 w-48 rounded-md border border-white/[0.08] bg-white/[0.025] pl-9 pr-14 text-xs text-ivory outline-none transition placeholder:text-ivory/50 hover:border-white/[0.14] focus:border-violet/55 focus:bg-white/[0.04] lg:w-56" /><kbd className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-0.5 rounded border border-white/10 px-1.5 py-1 font-mono text-[9px] text-ivory/35"><Command className="size-2.5" />K</kbd></label>
        </form>
        <button type="button" onClick={onOpenPalette} className="icon-button md:hidden" aria-label="Search and navigate"><Search className="size-[17px]" /></button>
        <button type="button" onClick={onOpenPalette} className="icon-button" aria-label="Open command palette"><Command className="size-[16px]" /></button>
        <div className="relative">
          <button type="button" onClick={() => setNotificationsOpen((open) => !open)} aria-label="Notifications" aria-expanded={notificationsOpen} aria-haspopup="dialog" className="icon-button"><Bell className="size-[17px]" /></button>
          {notificationsOpen && <div role="dialog" aria-label="Notifications" className="absolute right-0 top-11 z-40 w-[min(80vw,280px)] rounded-lg border border-white/10 bg-graphite p-4 shadow-xl shadow-black/40"><p className="text-xs font-medium text-ivory/85">Notifications</p><p className="mt-2 text-xs leading-5 text-ivory/45">You’re all caught up. Updates will appear here as your workspace activity grows.</p><button type="button" onClick={() => setNotificationsOpen(false)} className="mt-3 text-[11px] text-violet hover:text-violet/75 focus-visible:outline-violet">Close</button></div>}
        </div>
        <span aria-label="Account profile placeholder" title="Account" className="ml-1 grid size-8 place-items-center rounded-full border border-white/[0.09] bg-white/[0.025] text-ivory/50"><CircleUserRound aria-hidden="true" className="size-[17px]" strokeWidth={1.5} /></span>
      </div>
      <span className="sr-only">Current page: {current?.label ?? title}</span>
    </header>
  )
}

export function MobileCloseButton({ onClick }: { onClick: () => void }) {
  return <button type="button" onClick={onClick} aria-label="Close navigation" className="icon-button"><X aria-hidden="true" className="size-[18px]" /></button>
}
