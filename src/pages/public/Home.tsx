import { landPhoto, visitPhoto, interiors, exteriors } from '../../data/photos'
import { useT } from '../../prefs'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  FileCheck2,
  KeyRound,
  LandPlot,
  MapPin,
  Wallet,
  Wrench,
} from 'lucide-react'
import HeroVideo from '../../components/public/HeroVideo'
import Cover from '../../components/public/Cover'
import Faq from '../../components/public/Faq'
import { ProjectCards, SearchBar, useProjects } from '../../components/public/ProjectList'

const services = [
  [
    Building2,
    'Flats and commercial space',
    'Residential towers, condos and trade plazas with unit-by-unit availability.',
    '/projects',
  ],
  [KeyRound, 'Ready flats', 'See the finished unit first, then book and take the keys.', '/ready-flats'],
  [
    LandPlot,
    'Joint venture development',
    'Give your land, receive an agreed share of the finished building.',
    '/landowner',
  ],
  [
    FileCheck2,
    'Paperwork support',
    'Allotment letter, receipts, deed and mutation tracked for every booking.',
    '/about',
  ],
  [
    Calculator,
    'Installment plans',
    'Estimate your monthly payment on any project page before you book.',
    '/projects/p1#emi',
  ],
  [Wrench, 'After handover care', 'Raise a maintenance request and follow it from your client portal.', '/about'],
] as const
const areas = [
  ['Bashundhara R/A', 'Dhaka', 'p1'],
  ['Gulshan', 'Dhaka', 'p2'],
  ['Agrabad', 'Chattogram', 'p3'],
  ['Uttara', 'Dhaka', 'p4'],
]
const steps = [
  [MapPin, 'Visit the site', 'See the location, the building and the available units in person.'],
  [FileCheck2, 'Book your unit', 'Pay the booking money and receive your allotment letter.'],
  [Wallet, 'Pay in installments', 'Follow your schedule and receipts in the client portal.'],
  [KeyRound, 'Take handover', 'Check the finishing, collect the keys and complete registration.'],
] as const
const h2 = 'text-3xl font-bold tracking-tight sm:text-5xl'

export default function Home() {
  const t = useT()
  const list = useProjects()
  return (
    <>
      <header className="relative flex min-h-screen flex-col justify-end bg-night text-white supports-[height:100svh]:min-h-[100svh]">
        <HeroVideo />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-36"
        >
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {t('Homes and workplaces, built to be handed over')}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{t('Explore our projects in Dhaka and Chattogram.')}</p>
          <SearchBar className="mt-8 max-sm:mt-16" />
        </motion.div>
      </header>

      <section className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4 py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{t('Featured projects')}</h2>
          <Link to="/projects" className="font-semibold text-brand underline underline-offset-4">
            {t('See all projects')}
          </Link>
        </div>
        <ProjectCards list={list.slice(0, 4)} />
      </section>

      <section className="bg-ice py-24">
        <div className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>{t('What we do')}</h2>
            <p className="max-w-md text-slate-600">
              {t('From the first site visit to maintenance after you move in.')}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to={services[0][3]}
              className="group relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl bg-night p-8 text-white sm:col-span-2 lg:row-span-2"
            >
              <Cover
                src={exteriors[0]}
                className="absolute inset-0 h-full transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
              <div className="relative">
                <Building2 size={34} />
                <h3 className="mt-4 text-3xl font-bold">{t(services[0][1])}</h3>
                <p className="mt-2 max-w-md text-white/85">{t(services[0][2])}</p>
              </div>
            </Link>
            {services.slice(1, 5).map(([Icon, title, text, to]) => (
              <Link
                key={title}
                to={to}
                className="group flex flex-col rounded-3xl border bg-white p-6 transition-colors hover:border-growth"
              >
                <div className="flex items-start justify-between">
                  <Icon size={30} className="text-growth" />
                  <ArrowUpRight className="text-slate-400 group-hover:text-growth" />
                </div>
                <h3 className="mt-10 text-xl font-bold">{t(title)}</h3>
                <p className="mt-2 text-slate-600">{t(text)}</p>
              </Link>
            ))}
            <Link
              to={services[5][3]}
              className="flex flex-wrap items-center gap-5 rounded-3xl bg-brand p-6 text-white sm:col-span-2 lg:col-span-4"
            >
              <Wrench size={28} />
              <h3 className="text-xl font-bold">{t(services[5][1])}</h3>
              <p className="flex-1 text-white/85">{t(services[5][2])}</p>
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4 py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>{t('Where we build')}</h2>
          <p className="text-slate-600">{t('Pick a neighbourhood to see the project there.')}</p>
        </div>
        <div className="flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {areas.map(([area, city, id], i) => (
            <Link
              key={area}
              to={`/projects/${id}`}
              className="group relative h-56 overflow-hidden rounded-3xl bg-night text-white transition-[flex-grow] duration-500 motion-reduce:transition-none lg:h-auto lg:flex-1 lg:hover:grow-[2.2] lg:focus-visible:grow-[2.2]"
            >
              <Cover
                src={[interiors[0], interiors[1], exteriors[2], interiors[2]][i]}
                className="absolute inset-0 h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                <div>
                  <h3 className="text-2xl font-bold">{t(area)}</h3>
                  <p className="text-white/80">{t(city)}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-growth">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-night py-24 text-white max-sm:mx-4 max-sm:rounded-3xl">
        <div className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4">
          <h2 className={h2}>{t('From first visit to your keys')}</h2>
          <ol className="mt-14 grid gap-10 max-sm:mt-8 max-sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map(([Icon, title, text], i) => (
              <li key={title} className="relative max-sm:flex max-sm:gap-4">
                {i < 3 && (
                  <span
                    aria-hidden
                    className="absolute -bottom-6 left-[1.375rem] top-11 border-l border-white/20 sm:hidden"
                  />
                )}
                {i < 3 && (
                  <span
                    aria-hidden
                    className="absolute left-20 right-0 top-8 hidden border-t-2 border-dashed border-white/20 lg:block"
                  />
                )}
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-growth max-sm:h-11 max-sm:w-11 max-sm:shrink-0 max-sm:rounded-xl max-sm:[&>svg]:h-5 max-sm:[&>svg]:w-5">
                  <Icon size={28} />
                </span>
                <div>
                  <p className="mt-6 text-sm text-white/60 max-sm:mt-0 max-sm:text-xs">
                    {t('Step')} {i + 1}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold max-sm:mt-0 max-sm:text-lg">{t(title)}</h3>
                  <p className="mt-2 max-w-xs text-white/75 max-sm:mt-1 max-sm:text-sm">{t(text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4 py-24">
        <div className="grid overflow-hidden rounded-3xl bg-[#10331a] text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="p-8 max-sm:p-6 sm:p-14">
            <h2 className={`${h2} max-sm:text-2xl`}>{t('Own land? Build it with us')}</h2>
            <p className="mt-4 max-w-lg text-lg text-white/85 max-sm:mt-2 max-sm:text-sm">
              {t('Share your plot details and we will discuss a joint venture based on your land documents.')}
            </p>
            <ul className="mt-8 space-y-4 max-sm:mt-4 max-sm:space-y-2 max-sm:text-sm">
              {[
                ['You bring', 'the land and its documents'],
                ['We handle', 'design, approval and construction'],
                ['You receive', 'your agreed share of the building'],
              ].map(([a, b]) => (
                <li key={a} className="flex items-center gap-3">
                  <Check size={20} className="shrink-0 text-growth" />
                  <span>
                    <b>{t(a)}</b> {t(b)}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/landowner"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 max-sm:mt-5 max-sm:flex max-sm:justify-center"
            >
              <LandPlot size={18} />
              {t('Send land details')}
            </Link>
          </div>
          <div className="relative min-h-[16rem] max-sm:order-first max-sm:h-36 max-sm:min-h-0">
            <Cover src={landPhoto} className="absolute inset-0 h-full" />
          </div>
        </div>
      </section>

      <div className="bg-ice py-4">
        <Faq
          wide
          items={(
            [
              [
                'Can I visit before booking?',
                'Yes. Send a visit request and the sales team will fix a time at the project site.',
              ],
              [
                'Can I pay in installments?',
                'Yes. Booking money and down payment come first, then the rest follows a schedule shown in your client portal.',
              ],
              [
                'What is included in the price?',
                'The listed starting price includes the flat, utility connection and parking. Registration costs are separate.',
              ],
              [
                'How do I check which units are free?',
                'Open any project page. The unit grid shows available, booked and sold units.',
              ],
            ] as const
          ).map(([q, a]) => [t(q), t(a)])}
        />
      </div>

      <section className="mx-auto max-w-[clamp(min(100%,72rem),84%,80rem)] px-4 py-24">
        <div className="relative flex min-h-[30rem] items-end overflow-hidden rounded-3xl bg-night p-4 sm:p-8 lg:items-center lg:justify-end">
          <Cover src={visitPhoto} className="absolute inset-0 h-full" />
          <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-ink shadow-2xl">
            <h2 className="text-3xl font-bold tracking-tight">{t('See it in person')}</h2>
            <p className="mt-3 text-slate-600">
              {t('Choose a project and we will walk you through the building and the units.')}
            </p>
            <ul className="my-6 space-y-2">
              {['Tour the site with our team', 'Compare available units', 'Get the price and payment plan'].map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="text-growth" />
                  {t(x)}
                </li>
              ))}
            </ul>
            <Link to="/book-visit" className="btn block rounded-full py-3 text-center">
              {t('Book a Visit')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
