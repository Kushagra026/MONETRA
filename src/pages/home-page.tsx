import { ArrowRight, BarChart3, Building2, ChartNoAxesCombined, FileText, Plus, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { DataEmptyMark, EmptyState } from '../components/ui/empty-state'

const summaryItems = [
  { title: 'Companies analysed', path: '/companies', caption: 'Your research universe', status: 'No companies yet', icon: Building2 },
  { title: 'Saved valuations', path: '/valuation', caption: 'Valuation work in progress', status: 'No saved valuations', icon: ChartNoAxesCombined },
  { title: 'Reports', path: '/reports', caption: 'Published research', status: 'No reports yet', icon: FileText },
]
const quickActions = [
  { title: 'Explore a company', description: 'Search your research universe', path: '/companies', icon: Building2 },
  { title: 'Start financial analysis', description: 'Review statements and trends', path: '/analysis', icon: BarChart3 },
  { title: 'Create a valuation', description: 'Build a considered company view', path: '/valuation', icon: ChartNoAxesCombined },
  { title: 'Generate a report', description: 'Turn analysis into a clear brief', path: '/reports', icon: FileText },
]

export function HomePage() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3, ease: 'easeOut' }} className="space-y-8 sm:space-y-9">
      <section className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-graphite/45 px-5 py-[22px] transition-colors duration-200 sm:px-8 sm:py-[29px] lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full border border-champagne/[0.045]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 size-56 rounded-full border border-champagne/[0.04]" />
        <div className="relative max-w-2xl">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-champagne"><Sparkles aria-hidden="true" className="size-3.5" /> Research workspace</div>
          <h1 className="font-display text-3xl font-medium tracking-[-.045em] text-ivory sm:text-[38px]">A clearer view of every company.</h1>
          <p className="mt-2.5 max-w-xl text-[13px] leading-5 text-ivory/65">MONETRA brings financial statement analysis and valuation into one considered workspace. Start with a company to begin your research.</p>
          <Link to="/companies" className="primary-button mt-4"><span>Explore companies</span><ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
        <div className="absolute bottom-0 right-0 hidden h-px w-1/3 bg-gradient-to-l from-champagne/25 to-transparent sm:block" />
      </section>

      <section aria-labelledby="workspace-overview-title">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Your workspace</p><h2 id="workspace-overview-title" className="section-title mt-1.5">Workspace overview</h2></div>
          <span className="hidden text-[11px] text-ivory/50 sm:block">Your work appears here as you go.</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {summaryItems.map(({ title, path, caption, status, icon: Icon }) => (
            <Link key={title} to={path} className="group flex min-h-[166px] flex-col rounded-lg border border-white/[0.08] bg-graphite/35 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-champagne/25 hover:bg-graphite/65 focus-visible:border-violet/40 sm:p-5">
              <div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-md border border-white/[0.09] bg-white/[0.035] text-ivory/65 transition duration-200 group-hover:border-violet/30 group-hover:bg-violet/[0.08] group-hover:text-violet"><Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.6} /></span><ArrowRight aria-hidden="true" className="size-4 text-ivory/35 transition duration-200 group-hover:translate-x-0.5 group-hover:text-champagne" /></div>
              <p className="mt-5 font-display text-[15px] font-medium text-ivory">{title}</p>
              <p className="mt-2 inline-flex w-fit items-center gap-2 rounded border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[11px] text-ivory/65"><span aria-hidden="true" className="size-1 rounded-full bg-champagne/70" />{status}</p>
              <p className="mt-auto border-t border-white/[0.07] pt-3 text-[11px] text-ivory/50">{caption}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="analysis-title">
        <div className="mb-4 flex items-end justify-between gap-4"><div><p className="eyebrow">Research</p><h2 id="analysis-title" className="section-title mt-1.5">Analytical workspace</h2></div><Link to="/analysis" className="quiet-link hidden sm:inline-flex">Open analysis <ArrowRight aria-hidden="true" className="size-3.5" /></Link></div>
        <div className="overflow-hidden rounded-lg border border-white/[0.09] bg-graphite/25 transition-colors duration-200 hover:border-white/[0.12]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3.5 sm:px-5"><div className="flex items-center gap-2.5"><span aria-hidden="true" className="size-1.5 rounded-full bg-champagne/80" /><span className="text-xs font-medium text-ivory/80">Financial trends</span></div><span className="font-mono text-[10px] text-ivory/45">COMPANY DATA REQUIRED</span></div>
          <div className="relative min-h-[235px] overflow-hidden sm:min-h-[250px]">
            <div aria-hidden="true" className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)', backgroundSize: '72px 48px' }} />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/[0.07] sm:size-48" />
            <EmptyState icon={<DataEmptyMark />} title="Select a company to see its financial trends" description="Revenue, margins, and other financial series will appear here once you select a company and its data is available." action={<Link to="/companies" className="quiet-link">Choose a company <ArrowRight aria-hidden="true" className="size-3.5" /></Link>} />
          </div>
        </div>
      </section>

      <div className="grid gap-7 lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
        <section aria-labelledby="quick-actions-title">
          <div className="mb-4"><p className="eyebrow">Get started</p><h2 id="quick-actions-title" className="section-title mt-1.5">Quick actions</h2></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {quickActions.map(({ title, description, path, icon: Icon }) => <Link key={path} to={path} className="group flex min-h-[76px] items-center gap-3 rounded-md border border-white/[0.08] bg-graphite/25 px-3.5 py-3 transition duration-200 hover:border-violet/30 hover:bg-graphite/55 focus-visible:border-violet/40">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-white/[0.045] text-ivory/65 transition-colors group-hover:bg-violet/10 group-hover:text-violet"><Icon aria-hidden="true" className="size-4" strokeWidth={1.6} /></span>
              <span className="min-w-0 flex-1"><span className="block text-xs font-medium text-ivory/90">{title}</span><span className="mt-1 block truncate text-[11px] text-ivory/60">{description}</span></span>
              <Plus aria-hidden="true" className="size-4 text-ivory/35 transition duration-200 group-hover:rotate-90 group-hover:text-violet" />
            </Link>)}
          </div>
        </section>

        <section aria-labelledby="activity-title">
          <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">Workspace log</p><h2 id="activity-title" className="section-title mt-1.5">Recent activity</h2></div></div>
          <div className="rounded-lg border border-white/[0.08] bg-graphite/25">
            <EmptyState icon={<DataEmptyMark />} title="Nothing here yet" description="Your recent research activity will appear here after you begin analysing companies." />
          </div>
        </section>
      </div>
    </motion.div>
  )
}
