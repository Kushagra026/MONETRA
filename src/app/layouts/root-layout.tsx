import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { Brand } from '../../components/brand/brand'
import { CommandPalette } from '../../components/navigation/command-palette'
import { NavigationLinks, SettingsLink } from '../../components/navigation/navigation-links'
import { MobileCloseButton, Topbar } from '../../components/navigation/topbar'

export function RootLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const location = useLocation()
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="flex min-h-screen">
        <aside className={`relative z-40 hidden shrink-0 flex-col border-r border-white/[0.07] bg-[#0D0F15] transition-[width] duration-200 lg:flex ${collapsed ? 'w-[76px]' : 'w-[244px]'}`}>
          <div className={`flex h-[68px] items-center border-b border-white/[0.07] ${collapsed ? 'justify-center px-2' : 'px-5'}`}><Brand compact={collapsed} /></div>
          <div className={`px-3 pt-7 ${collapsed ? 'px-2' : ''}`}>
            {!collapsed && <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.17em] text-ivory/30">Workspace</p>}
            <NavigationLinks collapsed={collapsed} />
          </div>
          <div className={`mt-auto border-t border-white/[0.07] p-3 ${collapsed ? 'px-2' : ''}`}>
            {!collapsed && <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.17em] text-ivory/30">Preferences</p>}
            <SettingsLink collapsed={collapsed} />
            {!collapsed && <p className="mt-5 px-3 pb-1 text-[10px] text-ivory/25">Intelligence behind every number.</p>}
          </div>
        </aside>

        <AnimatePresence>
          {mobileOpen && <>
            <motion.button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-40 bg-black/65 backdrop-blur-[2px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.aside role="dialog" aria-modal="true" aria-label="Mobile navigation" className="fixed inset-y-0 left-0 z-50 flex w-[min(82vw,300px)] flex-col border-r border-white/10 bg-[#0D0F15] shadow-2xl shadow-black/50 lg:hidden" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ duration: .2, ease: 'easeOut' }}>
              <div className="flex h-[68px] items-center justify-between border-b border-white/[0.07] px-5"><Brand onClick={() => setMobileOpen(false)} /><MobileCloseButton onClick={() => setMobileOpen(false)} /></div>
              <div className="px-3 pt-7"><p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.17em] text-ivory/30">Workspace</p><NavigationLinks onNavigate={() => setMobileOpen(false)} /></div>
              <div className="mt-auto border-t border-white/[0.07] p-3"><p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.17em] text-ivory/30">Preferences</p><SettingsLink onNavigate={() => setMobileOpen(false)} /><p className="mt-5 px-3 pb-1 text-[10px] text-ivory/25">Intelligence behind every number.</p></div>
            </motion.aside>
          </>}
        </AnimatePresence>

        <div className="min-w-0 flex-1">
          <Topbar collapsed={collapsed} onToggleSidebar={() => setCollapsed((value) => !value)} onOpenMobile={() => setMobileOpen(true)} onOpenPalette={() => setPaletteOpen(true)} />
          <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-8 outline-none sm:px-6 lg:px-8 lg:pt-10"><Outlet /></main>
          <footer className="mx-auto flex max-w-[1440px] items-center justify-between border-t border-white/[0.06] px-4 py-5 text-[10px] text-ivory/30 sm:px-6 lg:px-8"><span>MONETRA</span><span>Intelligence behind every number.</span></footer>
        </div>
      </div>
      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </div>
  )
}
