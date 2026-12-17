import { ArrowLeft, Construction } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

export function PlaceholderPage({ section }: { section: string }) {
  const [searchParams] = useSearchParams()
  const query = section === 'Company Explorer' ? searchParams.get('q')?.trim() : undefined
  return (
    <section className="mx-auto flex min-h-[64vh] max-w-3xl flex-col justify-center py-12">
      <div className="mb-6 grid size-11 place-items-center rounded-lg border border-champagne/15 bg-champagne/[0.045] text-champagne/80"><Construction aria-hidden="true" className="size-5" strokeWidth={1.5} /></div>
      <p className="eyebrow">MONETRA workspace</p>
      <h1 className="mt-2 font-display text-3xl font-medium tracking-[-.04em] text-ivory sm:text-4xl">{section}</h1>
      {query && <p className="mt-4 text-sm text-ivory/65">Search for <span className="font-mono text-champagne">“{query}”</span></p>}
      <p className="mt-4 max-w-lg text-sm leading-6 text-ivory/50">{query ? 'Company search is ready for a connected company data source. No results are shown until real company data is available.' : 'This area is part of the MONETRA workspace and is still being built. When available, it will use your selected company data and saved research.'}</p>
      <div className="mt-8 rounded-lg border border-white/[0.07] bg-graphite/30 p-5 sm:p-6"><div className="flex items-start gap-3"><span className="mt-0.5 font-mono text-[10px] text-champagne">01</span><div><h2 className="text-sm font-medium text-ivory/80">Ready for the next step</h2><p className="mt-1.5 text-xs leading-5 text-ivory/40">No sample financial data is shown here. Begin from the company explorer when you are ready to add a real research subject.</p></div></div></div>
      <Link to="/" className="quiet-link mt-7 w-fit"><ArrowLeft aria-hidden="true" className="size-3.5" /> Back to overview</Link>
    </section>
  )
}
