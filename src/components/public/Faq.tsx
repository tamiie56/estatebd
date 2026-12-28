import { Link } from 'react-router-dom'
import { Phone, Plus } from 'lucide-react'
import { useEstate } from '../../context/EstateContext'
import { useT } from '../../prefs'
export default function Faq({
  title = 'Common questions',
  items,
  wide,
}: {
  title?: string
  items: [string, string][]
  wide?: boolean
}) {
  const {
    state: { company },
  } = useEstate()
  const t = useT()
  return (
    <section
      className={`mx-auto grid ${wide ? 'max-w-[clamp(min(100%,72rem),84%,80rem)]' : 'max-w-6xl'} gap-6 px-4 py-20 lg:grid-cols-[1fr_2fr]`}
    >
      <div className="flex flex-col rounded-3xl bg-brand p-8 text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t(title)}</h2>
        <p className="mt-3 text-white/80">{t('Did not find your answer? Talk to the sales team.')}</p>
        <a
          href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}
          className="mt-auto flex items-center gap-3 pt-8 text-xl font-bold"
        >
          <Phone size={20} />
          {company.phone}
        </a>
        <Link
          to="/contact"
          className="mt-4 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
        >
          {t('Send a message')}
        </Link>
      </div>
      <div className="space-y-3">
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group rounded-2xl border bg-white px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="shrink-0 text-slate-500 transition-transform group-open:rotate-45">
                <Plus size={20} />
              </span>
            </summary>
            <p className="mt-3 max-w-prose text-slate-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
