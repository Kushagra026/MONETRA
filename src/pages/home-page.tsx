import { ArrowUpRight, MoveRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function HomePage() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(199,173,123,0.10),transparent_55%)]" />
      <div className="mx-auto flex min-h-[68vh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-10 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-champagne">
            <span className="h-px w-8 bg-champagne/70" />
            Financial intelligence
          </div>
          <h1 className="font-display text-5xl font-medium leading-[1.06] tracking-[-0.055em] text-ivory sm:text-7xl lg:text-8xl">
            Intelligence
            <br />
            behind every <span className="text-champagne">number.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-ivory/55 sm:text-lg">
            A considered foundation for research, valuation, and clear financial decisions.
          </p>
          <div className="mt-12 inline-flex items-center gap-3 border-b border-champagne/40 pb-3 text-sm text-ivory/75">
            Platform foundation <MoveRight aria-hidden="true" className="size-4 text-champagne" />
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-ivory/35">
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
            Built for disciplined analysis
          </p>
        </motion.div>
      </div>
    </section>
  )
}
