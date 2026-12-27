import { landPhoto, visitPhoto } from '../../data/photos'
import { useT } from '../../prefs'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEstate, bdt, unitPrice } from '../../context/EstateContext'
import HeroVideo from '../../components/public/HeroVideo'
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
    <header className="relative flex min-h-screen flex-col justify-end bg-night text-white supports-[height:100svh]:min-h-[100svh]">
      <HeroVideo />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-36">
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{t('Homes and workplaces, built to be handed over')}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/80">{t('Explore our projects in Dhaka and Chattogram.')}</p>
        <form key={q.toString()} onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); nav(`/?${new URLSearchParams(f as unknown as Record<string, string>)}#projects`) }}
          className="mt-8 grid gap-3 rounded-lg bg-white p-4 text-ink sm:grid-cols-2 lg:grid-cols-5">
          {filters.map(([name, label, opts]) => <label key={name} className="text-xs font-semibold">{t(label)}
            <select name={name} defaultValue={q.get(name) ?? ''} className="field text-sm"><option value="">{t('Any')}</option>{opts.map(o => <option key={o} value={o}>{t(o)}</option>)}</select></label>)}
          <button className="btn self-end">{t('Search')}</button>
        </form>
      </motion.div>
    </header>
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24">
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-5xl">{t('Featured projects')}</h2>
      {!list.length && <p>No projects match these filters. <Link to="/#projects" className="text-brand underline">Clear filters</Link></p>}
      <div className="grid gap-6 md:grid-cols-3">
        {list.map(p => <Link key={p.id} to={`/projects/${p.id}`} className="group relative block overflow-hidden rounded-2xl bg-night text-white">
          <Cover seed={p.i} alt={p.name} className="h-[28rem] transition duration-700 group-hover:scale-105 motion-reduce:transform-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900">{p.status}</span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-2xl font-bold">{p.name}</h3>
            <p className="text-sm text-white/80">{p.location}</p>
            <p className="text-sm text-white/80">Handover {p.handover}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/25 pt-4">
              <b>{p.price === null ? 'No units available' : `From ${bdt(p.price)}`}</b><span className="text-sm font-semibold underline underline-offset-4">{t('View Details')}</span>
            </div>
          </div>
        </Link>)}
      </div>
    </section>
    <section className="bg-ice py-24"><div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.4fr]">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">From first visit to your keys</h2>
      <ol className="divide-y divide-slate-300/60">{[['Visit the site', 'See the location, the building and the available units in person.'], ['Book your unit', 'Pay the booking money and receive your allotment letter.'], ['Pay in installments', 'Follow your schedule and receipts in the client portal.'], ['Take handover', 'Check the finishing, collect the keys and complete registration.']].map(([title, text], i) =>
        <li key={title} className="flex gap-6 py-6"><span className="text-3xl font-light text-growth">{i + 1}</span><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-slate-600">{text}</p></div></li>)}</ol>
    </div></section>
    <section className="relative overflow-hidden bg-night text-white">
      <Cover src={landPhoto} className="absolute inset-0 h-full opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4 py-32"><h2 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">Own land? Build it with us</h2><p className="my-6 max-w-md text-white/85">Share your plot details and we will discuss a joint venture based on your land documents.</p><Link to="/landowner" className="inline-block rounded-full bg-white px-6 py-3 font-semibold text-slate-900">Send land details</Link></div>
    </section>
    <section id="visit" className="scroll-mt-20 py-24"><div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
      <Cover src={visitPhoto} className="h-[30rem] rounded-2xl" />
      <div><h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-5xl">{t('Book a visit')}</h2><p className="mb-8 text-slate-600">Leave your number and our sales team will arrange a time.</p><LeadForm interest="General" /></div>
    </div></section>
  </>)
}
