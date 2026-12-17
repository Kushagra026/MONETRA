import { Link } from 'react-router-dom'

export function Brand() {
  return (
    <Link to="/" aria-label="Monetra home" className="group inline-flex items-center gap-3">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-champagne/50 text-sm font-medium text-champagne transition-colors group-hover:bg-champagne/10">
        M
      </span>
      <span className="font-display text-sm font-semibold tracking-[0.24em] text-ivory">
        MONETRA
      </span>
    </Link>
  )
}
