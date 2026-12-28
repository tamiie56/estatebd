import { Link } from 'react-router-dom'
import { exteriors, interiors } from '../../data/photos'
import { useEstate } from '../../context/EstateContext'
import { unitPrice, bdt } from '../../lib/format'
import PageHero from '../../components/public/PageHero'
import Points from '../../components/public/Points'
import Faq from '../../components/public/Faq'
import Cover from '../../components/public/Cover'

export default function ReadyFlats() {
  const { state } = useEstate()
  const ready = state.projects.filter((p) => p.status === 'Ready')
  return (
    <>
      <PageHero title="Ready flats" text="Finished homes you can walk through before you decide." src={exteriors[2]} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        {!ready.length && (
          <p>
            No ready flats right now.{' '}
            <Link to="/ongoing" className="text-brand underline">
              See ongoing projects
            </Link>
          </p>
        )}
        {ready.map((p) => {
          const free = state.units.filter((u) => u.projectId === p.id && u.status === 'AVAILABLE')
          return (
            <div key={p.id} className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight">{p.name}</h2>
              <p className="mb-6 text-slate-600">
                {p.location}. {free.length} units available.
              </p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {free.map((u, i) => (
                  <Link
                    key={u.id}
                    to={`/projects/${p.id}`}
                    className="group overflow-hidden rounded-2xl border bg-white"
                  >
                    <Cover src={interiors[i % interiors.length]} alt="" className="h-44" />
                    <div className="p-5">
                      <h3 className="text-lg font-bold group-hover:text-brand">
                        Unit {u.id.slice(u.projectId.length + 1)}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {u.size} sqft · {u.bedrooms} bed · {u.facing} facing · {u.parking} parking
                      </p>
                      <p className="mt-3 text-xl font-extrabold text-brand">{bdt(unitPrice(u, state.company))}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">Photos are indicative.</p>
            </div>
          )
        })}
      </section>
      <Points
        title="Check before you buy"
        className="bg-ice"
        items={[
          ['Ownership papers', 'Title deed, mutation and latest land tax receipt.'],
          ['Approvals', 'Approved building plan and occupancy related clearances.'],
          ['Utility connections', 'Electricity, water, gas and sewerage status.'],
          ['Finishing', 'Walls, floors, doors, windows, fittings and water pressure.'],
        ]}
      />
      <Faq
        items={[
          ['How soon can I move in?', 'After payment terms are completed and handover is signed.'],
          ['Is parking included?', 'Each unit shows its parking count, and the listed price includes it.'],
          [
            'Who handles registration?',
            'Our team helps prepare the deed. Government fees and stamp duty are paid by the buyer.',
          ],
        ]}
      />
    </>
  )
}
