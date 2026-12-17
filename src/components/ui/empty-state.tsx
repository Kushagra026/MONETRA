import { ArrowUpRight, Database } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-[210px] flex-col items-center justify-center px-5 py-10 text-center">
      <div className="relative mb-5 grid size-12 place-items-center rounded-lg border border-champagne/20 bg-champagne/[0.06] text-champagne">
        <span aria-hidden="true" className="absolute inset-1 rounded-lg border border-white/[0.035]" />{icon}
      </div>
      <h3 className="font-display text-base font-medium text-ivory">{title}</h3>
      <p className="mt-2 max-w-sm max-w-[34rem] text-[13px] leading-6 text-ivory/60">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function DataEmptyMark() {
  return <Database aria-hidden="true" className="size-[19px]" strokeWidth={1.5} />
}

export function TextLink({ children, ...props }: React.ComponentProps<'a'>) {
  return <a {...props} className={`inline-flex items-center gap-1.5 text-xs font-medium text-violet transition-colors hover:text-violet/75 focus-visible:outline-violet ${props.className ?? ''}`}>{children}<ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
}
