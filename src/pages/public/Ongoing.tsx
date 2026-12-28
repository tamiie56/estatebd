import { Link } from 'react-router-dom'
import { exteriors, landPhoto } from '../../data/photos'
import { useEstate } from '../../context/EstateContext'
import PageHero from '../../components/public/PageHero'
import Points from '../../components/public/Points'
import Faq from '../../components/public/Faq'
import Cover from '../../components/public/Cover'
import { useProjects } from '../../components/public/ProjectList'

export default function Ongoing() {
  const { state } = useEstate()
  const list = useProjects().filter((p) => p.status !== 'Ready')
  return (
    <>
      <PageHero
        title="Under construction"
        text="Follow the progress of ongoing projects and see what is coming next."
        src={landPhoto}
      />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16">
        {!list.length && <p>No ongoing projects right now.</p>}
        {list.map((p) => {
          const last = state.siteUpdates
            .filter((s) => s.projectId === p.id)
            .sort((a, b) => b.date.localeCompare(a.date))[0]
          const done = last?.progress ?? 0
          return (
            <article key={p.id} className="grid overflow-hidden rounded-2xl border bg-white md:grid-cols-[1fr_1.3fr]">
              <div className="relative min-h-[16rem]">
                <Cover src={exteriors[p.i % exteriors.length]} alt={p.name} className="absolute inset-0 h-full" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-semibold text-growth">{p.status}</p>
                <h2 className="text-2xl font-bold">{p.name}</h2>
                <p className="text-slate-600">
                  {p.location} · {p.floors} floors · handover {p.handover}
                </p>
                <div className="mt-6 flex justify-between text-sm font-semibold">
                  <span>Construction progress</span>
                  <span>{done}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={done}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${p.name} progress`}
                  className="mt-2 h-2 overflow-hidden rounded bg-slate-200"
                >
                  <div className="h-full bg-growth" style={{ width: `${done}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  {last ? `Latest update (${last.date}): ${last.note}` : 'Construction has not started yet.'}
                </p>
                <Link to={`/projects/${p.id}`} className="btn mt-6 inline-block">
                  View units
                </Link>
              </div>
            </article>
          )
        })}
      </section>
      <Points
        title="Construction stages"
        numbered
        className="bg-ice"
        items={[
          ['Approval and soil test', 'Plan approval, soil investigation and structural design.'],
          ['Foundation and structure', 'Piling, foundation, columns and floor slabs.'],
          ['Brickwork and services', 'Walls, plaster, plumbing and electrical lines.'],
          ['Finishing and handover', 'Tiles, paint, fittings, inspection and keys.'],
        ]}
      />
      <Faq
        items={[
          [
            'Can I visit a construction site?',
            'Yes, with an appointment. A team member will accompany you for safety.',
          ],
          ['How often is progress updated?', 'The site engineer posts updates as work stages are completed.'],
          [
            'Can I change the interior finishing?',
            'Ask the sales team early. Changes depend on the construction stage.',
          ],
        ]}
      />
    </>
  )
}
