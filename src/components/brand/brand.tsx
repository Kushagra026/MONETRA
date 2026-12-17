import { Link } from 'react-router-dom'

export function Brand({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" aria-label="MONETRA overview" onClick={onClick} className="group inline-flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="monetra-mark">
        <svg viewBox="0 0 32 32" fill="none" className="size-6">
          <path d="M5.5 24V8l10.5 9L26.5 8v16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
          <path d="M5.5 8h4.3l6.2 5.3L22.2 8h4.3" stroke="currentColor" strokeWidth="1" opacity=".55" />
        </svg>
      </span>
      {!compact && <span className="font-display text-[13px] font-semibold tracking-[0.22em] text-ivory">MONETRA</span>}
    </Link>
  )
}
