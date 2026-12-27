import { landPhoto, visitPhoto, interiors } from '../../data/photos'
import { useT } from '../../prefs'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, Calculator, FileCheck2, KeyRound, LandPlot, Wrench } from 'lucide-react'
import HeroVideo from '../../components/public/HeroVideo'
import Cover from '../../components/public/Cover'
import Faq from '../../components/public/Faq'
import { ProjectCards, SearchBar, useProjects } from '../../components/public/projects'

const services = [
  [Building2, 'Flats and commercial space', 'Residential towers, condos and trade plazas with unit-by-unit availability.', '/projects'],
  [KeyRound, 'Ready flats', 'See the finished unit first, then book and take the keys.', '/ready-flats'],
  [LandPlot, 'Joint venture development', 'Give your land, receive an agreed share of the finished building.', '/landowner'],
  [FileCheck2, 'Paperwork support', 'Allotment letter, receipts, deed and mutation tracked for every booking.', '/about'],
  [Calculator, 'Installment plans', 'Estimate your monthly payment on any project page before you book.', '/projects/p1#emi'],
  [Wrench, 'After handover care', 'Raise a maintenance request and follow it from your client portal.', '/about'],
] as const
const areas = [['Bashundhara R/A', 'Dhaka'], ['Gulshan', 'Dhaka'], ['Agrabad', 'Chattogram']]

export default function Home() {
  const t = useT()
  const list = useProjects()
  return (<>
    <header className="relative flex min-h-screen flex-col justify-end bg-night text-white supports-[height:100svh]:min-h-[100svh]">
      <HeroVideo />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-36">
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{t('Homes and workplaces, built to be handed over')}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/80">{t('Explore our projects in Dhaka and Chattogram.')}</p>
        <SearchBar className="mt-8" />
      </motion.div>
    </header>

    <section className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{t('Featured projects')}</h2>
        <Link to="/projects" className="font-semibold text-brand underline underline-offset-4">See all projects</Link>
      </div>
      <ProjectCards list={list.slice(0, 3)} />
    </section>

    <section className="bg-ice py-24"><div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-5xl">What we do</h2>
      <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([Icon, title, text, to]) => <Link key={title} to={to} className="group border-t border-slate-300/60 py-7">
          <Icon className="text-growth" size={28} />
          <h3 className="mt-4 text-xl font-bold group-hover:text-brand">{title}</h3>
          <p className="mt-2 text-slate-600">{text}</p>
        </Link>)}
      </div>
    </div></section>

    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Where we build</h2>
        <p className="mt-4 max-w-md text-slate-600">Pick a neighbourhood to see the projects there.</p>
        <ul className="mt-8 divide-y divide-slate-300/60">
          {areas.map(([area, city]) => <li key={area}><Link to={`/projects?location=${city}`} className="flex justify-between py-4 hover:text-brand"><b className="text-xl">{area}</b><span className="text-slate-500">{city}</span></Link></li>)}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Cover src={interiors[0]} alt="Living room interior" className="h-80 rounded-2xl" />
        <Cover src={interiors[1]} alt="Apartment interior" className="mt-10 h-80 rounded-2xl" />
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

    <Faq items={[
      ['Can I visit before booking?', 'Yes. Send a visit request and the sales team will fix a time at the project site.'],
      ['Can I pay in installments?', 'Yes. Booking money and down payment come first, then the rest follows a schedule shown in your client portal.'],
      ['What is included in the price?', 'The listed starting price includes the flat, utility connection and parking. Registration costs are separate.'],
      ['How do I check which units are free?', 'Open any project page. The unit grid shows available, booked and sold units.'],
    ]} />

    <section className="bg-ice py-20"><div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
      <Cover src={visitPhoto} className="h-72 rounded-2xl" />
      <div><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">See it in person</h2><p className="my-4 max-w-md text-slate-600">Choose a project and we will walk you through the building and the units.</p><Link to="/book-visit" className="btn inline-block rounded-full px-6 py-3">{t('Book a Visit')}</Link></div>
    </div></section>
  </>)
}
