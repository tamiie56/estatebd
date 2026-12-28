import { Link, useSearchParams } from 'react-router-dom'
import { exteriors } from '../../data/photos'
import { bdt } from '../../lib/format'
import PageHero from '../../components/public/PageHero'
import Points from '../../components/public/Points'
import { ProjectCards, SearchBar, ranges, useProjects } from '../../components/public/ProjectList'

export default function Projects() {
  const [q] = useSearchParams()
  const all = useProjects()
  const r = ranges[q.get('price') ?? '']
  const list = all.filter(
    (p) =>
      (!q.get('location') || p.location.includes(q.get('location')!)) &&
      (!q.get('category') || p.category === q.get('category')) &&
      (!q.get('status') || p.status === q.get('status')) &&
      (!r || (p.price !== null && p.price >= r[0] && p.price < r[1])),
  )
  return (
    <>
      <PageHero
        title="Our projects"
        text="Residential and commercial projects in Dhaka and Chattogram, with live unit availability."
        src={exteriors[1]}
      />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SearchBar className="mb-10 border" />
        <p className="mb-4 text-sm text-slate-500">
          {list.length} of {all.length} projects
          {q.toString() && (
            <>
              {' '}
              ·{' '}
              <Link to="/projects" className="text-brand underline">
                Clear filters
              </Link>
            </>
          )}
        </p>
        {list.length ? (
          <ProjectCards list={list} />
        ) : (
          <p>No projects match these filters. Change a filter and search again.</p>
        )}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="mb-6 text-3xl font-bold tracking-tight">Compare side by side</h2>
        <div className="overflow-x-auto rounded-lg border bg-white">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead>
              <tr>
                {['Project', 'Type', 'Location', 'Unit size', 'Handover', 'Free units', 'Starts from'].map((h) => (
                  <th key={h} className="p-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {all.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-4 font-bold">
                    <Link to={`/projects/${p.id}`} className="text-brand">
                      {p.name}
                    </Link>
                  </td>
                  <td className="p-4">{p.type}</td>
                  <td className="p-4">{p.location}</td>
                  <td className="p-4">
                    {p.size}–{p.size + 150} sqft
                  </td>
                  <td className="p-4">{p.handover}</td>
                  <td className="p-4">{p.free}</td>
                  <td className="p-4">{p.price === null ? '—' : bdt(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Points
        title="Before you choose"
        className="bg-ice"
        items={[
          ['Location', 'Check the road width, nearby schools, hospitals and your daily commute.'],
          ['Size and facing', 'Compare floor area, the number of bedrooms and which way the unit faces.'],
          ['Total cost', 'Add parking, utility and registration costs to the flat price.'],
          ['Handover date', 'Ask for the current construction stage and the agreed handover year.'],
        ]}
      />
    </>
  )
}
