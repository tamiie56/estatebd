import { hero, landPhoto, visitPhoto } from '../../data/photos'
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
    <header className="relative flex min-h-[calc(100vh-4.1rem)] flex-col justify-center bg-night text-white supports-[height:100svh]:min-h-[calc(100svh-4.1rem)]">
      <Cover src={hero} className="absolute inset-0 h-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/60 to-night/20" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mx-auto w-full max-w-6xl px-4 py-10">
        <h1 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">{t('Homes and workplaces, built to be handed over')}</h1>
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
          <Cover seed={p.i} alt={p.name} className="h-60" />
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
    <section className="bg-ice py-16"><div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-8 text-3xl font-extrabold">From first visit to your keys</h2>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{[['Visit the site', 'See the location, the building and the available units in person.'], ['Book your unit', 'Pay the booking money and receive your allotment letter.'], ['Pay in installments', 'Follow your schedule and receipts in the client portal.'], ['Take handover', 'Check the finishing, collect the keys and complete registration.']].map(([title, text], i) =>
        <li key={title} className="border-t-4 border-growth pt-4"><h3 className="text-lg font-bold text-brand">{i + 1}. {title}</h3><p className="mt-2 text-sm text-slate-600">{text}</p></li>)}</ol>
    </div></section>
    <section className="grid bg-night text-white md:grid-cols-2">
      <Cover src={landPhoto} className="h-72 md:h-[26rem]" />
      <div className="flex flex-col items-start justify-center p-8 md:p-16"><h2 className="text-3xl font-extrabold">Own land? Build it with us</h2><p className="my-4 text-slate-300">Share your plot details and we will discuss a joint venture based on your land documents.</p><Link to="/landowner" className="btn inline-block">Send land details</Link></div>
    </section>
    <section id="visit" className="scroll-mt-24 py-16"><div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
      <Cover src={visitPhoto} className="h-80 rounded-xl" />
      <div><h2 className="mb-2 text-3xl font-extrabold">{t('Book a visit')}</h2><p className="mb-6 text-slate-600">Leave your number and our sales team will arrange a time.</p><LeadForm interest="General" /></div>
    </div></section>
  </>)
}
