import { useT } from '../../prefs'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEstate, bdt, unitPrice } from '../../context/EstateContext'
import Cover from '../../components/public/Cover'
import LeadForm from '../../components/public/LeadForm'
const ranges: Record<string, [number, number]> = { 'Under ৳2 crore': [0, 2e7], '৳2–5 crore': [2e7, 5e7], 'Above ৳5 crore': [5e7, Infinity] }
export default function Home() {
  const { state } = useEstate()
  const [q] = useSearchParams()
  const nav = useNavigate()
  const t = useT()
  const list = state.projects.map((p, i) => {
    const prices = state.units.filter(u => u.projectId === p.id && u.status === 'AVAILABLE').map(u => unitPrice(u, state.company))
    return { ...p, i, price: prices.length ? Math.min(...prices) : null }
  }).filter(p => {
    const r = ranges[q.get('price') ?? '']
    return (!q.get('location') || p.location.includes(q.get('location')!)) && (!q.get('category') || p.category === q.get('category'))
      && (!q.get('status') || p.status === q.get('status')) && (!r || (p.price !== null && p.price >= r[0] && p.price < r[1]))
  })
  const filters: [string, string, string[]][] = [['location','Location',['Dhaka','Chattogram']], ['category','Property type',['Residential','Commercial','Plot']], ['status','Status',['Ongoing','Upcoming','Ready']], ['price','Price range',Object.keys(ranges)]]
  return (<>
    <header className="relative bg-night text-white">
      <Cover className="absolute inset-0 h-full opacity-25" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mx-auto max-w-6xl px-4 py-20">
        <h1 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">{t('Homes and workplaces, built to be handed over')}</h1>
        <p className="mt-4 text-lg">{t('Explore our projects in Dhaka and Chattogram.')}</p>
        <form key={q.toString()} onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); nav(`/?${new URLSearchParams(f as unknown as Record<string, string>)}#projects`) }}
          className="mt-8 grid gap-3 rounded-lg bg-white p-4 text-ink sm:grid-cols-2 lg:grid-cols-5">
          {filters.map(([name, label, opts]) => <label key={name} className="text-xs font-semibold">{t(label)}
            <select name={name} defaultValue={q.get(name) ?? ''} className="field text-sm"><option value="">{t('Any')}</option>{opts.map(o => <option key={o} value={o}>{t(o)}</option>)}</select></label>)}
          <button className="btn self-end">{t('Search')}</button>
        </form>
      </motion.div>
    </header>
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
      <h2 className="mb-6 text-3xl font-extrabold">{t('Featured projects')}</h2>
      {!list.length && <p>No projects match these filters. <Link to="/#projects" className="text-brand underline">Clear filters</Link></p>}
      <div className="grid gap-6 md:grid-cols-3">
        {list.map(p => <article key={p.id} className="overflow-hidden rounded-lg border">
          <Cover seed={p.i} />
          <div className="space-y-1 p-4">
            <span className="rounded bg-growth/15 px-2 py-1 text-xs font-bold">{p.status}</span>
            <h3 className="text-lg font-bold text-brand">{p.name}</h3>
            <p className="text-sm">{p.location}</p>
            <p className="text-sm">Handover {p.handover}</p>
            <p className="font-bold">{p.price === null ? 'No units available' : `From ${bdt(p.price)}`}</p>
            <Link to={`/projects/${p.id}`} className="btn mt-2 block text-center">{t('View Details')}</Link>
          </div>
        </article>)}
      </div>
    </section>
    <section id="visit" className="scroll-mt-24 bg-ice px-4 py-14"><div className="mx-auto max-w-2xl">
      <h2 className="mb-4 text-2xl font-extrabold">{t('Book a visit')}</h2><LeadForm interest="General" />
    </div></section>
  </>)
}
