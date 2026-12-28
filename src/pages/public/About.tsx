import { Link } from 'react-router-dom'
import { exteriors, interiors } from '../../data/photos'
import PageHero from '../../components/public/PageHero'
import Points from '../../components/public/Points'
import Cover from '../../components/public/Cover'

export default function About() {
  return (
    <>
      <PageHero
        title="About EstateBD"
        text="Find, manage and own property with clear prices and clear records."
        src={exteriors[0]}
      />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">One place from booking to handover</h2>
          <p className="mt-4 text-slate-600">
            EstateBD develops residential and commercial property in Dhaka and Chattogram. Buyers can see unit
            availability and price before they talk to anyone.
          </p>
          <p className="mt-4 text-slate-600">
            After booking, the client portal keeps the payment schedule, money receipts, construction progress and
            documents together.
          </p>
          <Link to="/projects" className="btn mt-6 inline-block">
            See our projects
          </Link>
        </div>
        <Cover src={interiors[2]} alt="Finished interior" className="h-96 rounded-2xl" />
      </section>
      <Points
        title="How we work"
        className="bg-ice"
        items={[
          ['Clear pricing', 'Unit price, parking and utility charges are shown up front.'],
          ['Written records', 'Every payment has a receipt you can print.'],
          ['Visible progress', 'Site updates are posted with date and percentage.'],
          ['Support after handover', 'Maintenance requests are logged and followed up.'],
        ]}
      />
      <Points
        title="Build quality checks"
        items={[
          ['Soil and design', 'Foundation design follows the soil test report.'],
          ['Materials', 'Rod, cement, sand and brick are checked on delivery.'],
          ['Site supervision', 'An engineer records progress and issues on site.'],
          ['Handover list', 'Electrical, plumbing and paint are checked unit by unit.'],
        ]}
      />
    </>
  )
}
