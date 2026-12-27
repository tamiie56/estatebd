import { Link, useParams } from 'react-router-dom'
import { useEstate, bdt } from '../../context/EstateContext'
import DataTable from '../../components/DataTable'
export default function ProjectDetails() {
  const { id } = useParams()
  const { state } = useEstate()
  const p = state.projects.find(x => x.id === id)
  if (!p) return <p className="p-8">Project not found. <Link to="/" className="text-brand underline">See all projects</Link></p>
  return (<main className="mx-auto max-w-6xl p-4 pb-24">
    <Link to="/" className="text-brand underline">All projects</Link>
    <h1 className="mt-4 text-3xl font-extrabold text-brand">{p.name}</h1>
    <p className="mb-6">{p.type}, {p.location}</p>
    <DataTable title="Units" rows={state.units.filter(u => u.projectId === p.id).map(u => ({ unit: u.id.slice(3), floor: u.floor, sqft: u.size, beds: u.bedrooms, facing: u.facing, pricePerSqft: u.pricePerSqft, total: u.size * u.pricePerSqft, parking: u.parking, status: u.status.replace('_', ' ') }))} />
  </main>)
}
