import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BarChart3, Building2, ChartNoAxesCombined, FileText, LayoutDashboard, Scale, Search, Settings2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const commands = [
  { label: 'Overview', detail: 'Workspace home', to: '/', icon: LayoutDashboard },
  { label: 'Explore companies', detail: 'Find a company to research', to: '/companies', icon: Building2 },
  { label: 'Financial analysis', detail: 'Review company statements', to: '/analysis', icon: BarChart3 },
  { label: 'Valuation studio', detail: 'Build a valuation', to: '/valuation', icon: ChartNoAxesCombined },
  { label: 'Comparables', detail: 'Compare companies', to: '/comparables', icon: Scale },
  { label: 'Reports', detail: 'Research documents', to: '/reports', icon: FileText },
  { label: 'Settings', detail: 'Workspace preferences', to: '/settings', icon: Settings2 },
]

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const filtered = useMemo(() => commands.filter(({ label, detail }) => `${label} ${detail}`.toLowerCase().includes(query.trim().toLowerCase())), [query])
  const go = (to: string) => { navigate(to); onClose(); setQuery('') }

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Enter' && filtered[0]) go(filtered[0].to)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, filtered])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
          <motion.div role="dialog" aria-modal="true" aria-label="Command palette" className="w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-graphite shadow-2xl shadow-black/50" initial={{ opacity: 0, y: -10, scale: .99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .99 }} transition={{ duration: .16 }}>
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
              <Search aria-hidden="true" className="size-4 text-champagne" />
              <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search commands" placeholder="Search pages and actions..." className="h-14 min-w-0 flex-1 bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/35" />
              <kbd className="rounded border border-white/10 px-1.5 py-1 font-mono text-[10px] text-ivory/40">ESC</kbd>
            </div>
            <div className="max-h-[min(55vh,420px)] overflow-y-auto p-2">
              <p className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[.18em] text-ivory/35">Navigate</p>
              {filtered.map(({ label, detail, to, icon: Icon }) => (
                <button key={to} type="button" onClick={() => go(to)} className="group flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]">
                  <span className="grid size-8 place-items-center rounded-md border border-white/[0.07] bg-white/[0.025] text-ivory/55 group-hover:border-violet/30 group-hover:text-violet"><Icon aria-hidden="true" className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm text-ivory/85">{label}</span><span className="mt-0.5 block text-xs text-ivory/40">{detail}</span></span>
                  <ArrowRight aria-hidden="true" className="size-3.5 text-ivory/25 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </button>
              ))}
              {filtered.length === 0 && <p className="px-3 py-8 text-center text-xs text-ivory/40">No matching pages or actions.</p>}
            </div>
            <div className="border-t border-white/[0.07] px-4 py-2.5 text-[10px] text-ivory/35">MONETRA <span className="px-1.5">·</span> Intelligence behind every number.</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
