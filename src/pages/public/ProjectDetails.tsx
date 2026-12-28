import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpDown, Zap, Sun, Dumbbell, Car, Cctv, MapPin } from 'lucide-react'
import { useEstate } from '../../context/EstateContext'
import { bdt, unitPrice } from '../../lib/format'
import { exteriors, interiors } from '../../data/photos'
import Cover from '../../components/public/Cover'
import LeadForm from '../../components/public/LeadForm'
const amenities = [
  [ArrowUpDown, 'Lift'],
  [Zap, 'Generator'],
  [Sun, 'Rooftop'],
  [Dumbbell, 'Gym'],
  [Car, 'Parking'],
  [Cctv, 'CCTV'],
] as const
const tone = {
  AVAILABLE: 'border-growth bg-growth/15',
  BOOKED: 'bg-amber-100',
  TEMP_LOCKED: 'bg-orange-100',
  SOLD: 'bg-slate-200 text-slate-500',
  LANDOWNER_SHARE: 'bg-violet-100',
}
// a new key per project resets the calculator and the selected unit
export default function ProjectDetails() {
  const { id } = useParams()
  return <Details key={id} id={id} />
}

function Details({ id }: { id?: string }) {
  const { state } = useEstate()
  const [picked, setPicked] = useState('')
  const [shot, setShot] = useState(0)
  const [price, setPrice] = useState<number>()
  const [down, setDown] = useState(30)
  const [months, setMonths] = useState(36)
  const p = state.projects.find((x) => x.id === id)
  if (!p)
    return (
      <p className="p-8">
        Project not found.{' '}
        <Link to="/" className="text-brand underline">
          See all projects
        </Link>
      </p>
    )
  const gallery = [exteriors[state.projects.indexOf(p) % exteriors.length], ...interiors]
  const units = state.units.filter((u) => u.projectId === p.id)
  const unit = units.find((u) => u.id === picked && u.status === 'AVAILABLE')
  const total = price ?? p.size * p.rate
  const monthly = Math.round((total * (1 - Math.min(Math.max(down, 0), 100) / 100)) / Math.max(months, 1))
  const h = 'mb-4 mt-12 text-2xl font-extrabold'
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-brand">{p.name}</h1>
      <p className="mb-4">
        {p.location}. {p.status}, handover {p.handover}.
      </p>
      <Cover src={gallery[shot]} alt={p.name} className="h-72 rounded-xl md:h-[30rem]" />
      <div className="mt-2 flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            aria-label={`View image ${i + 1}`}
            onClick={() => setShot(i)}
            className={`w-24 border-2 ${shot === i ? 'border-growth' : 'border-transparent'}`}
          >
            <Cover src={gallery[i]} className="h-16" />
          </button>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-500">Photos are indicative and may not show this project.</p>
      <h2 className={h}>Amenities</h2>
      <ul className="flex flex-wrap gap-6">
        {amenities.map(([Icon, l]) => (
          <li key={l} className="flex items-center gap-2">
            <Icon className="text-growth" />
            {l}
          </li>
        ))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className={h}>Typical floor plan</h2>
          <div className="grid h-56 grid-cols-3 gap-1 border-4 border-ink bg-ink text-sm">
            {(p.beds
              ? ['Master bed', 'Living', 'Kitchen', 'Bedroom', 'Dining', 'Bath']
              : ['Shop', 'Office', 'Office', 'Lobby', 'Lift core', 'Toilet']
            ).map((r, i) => (
              <div key={i} className="grid place-items-center bg-white">
                {r}
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-500">Indicative layout, not to scale.</p>
        </div>
        <div>
          <h2 className={h}>Location</h2>
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location)}`}
            className="grid h-56 place-items-center rounded bg-ice text-brand underline"
          >
            <span className="flex gap-2">
              <MapPin />
              Open in Google Maps
            </span>
          </a>
        </div>
      </div>
      <h2 className={h}>Live unit availability</h2>
      <p className="mb-3 flex flex-wrap gap-2 text-xs">
        {Object.entries(tone).map(([s, c]) => (
          <span key={s} className={`rounded border px-2 py-1 ${c}`}>
            {s.replace('_', ' ')} ({units.filter((u) => u.status === s).length})
          </span>
        ))}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {units.map((u) => (
          <button
            key={u.id}
            disabled={u.status !== 'AVAILABLE'}
            aria-pressed={picked === u.id}
            onClick={() => {
              setPicked(u.id)
              setPrice(unitPrice(u, state.company))
            }}
            className={`rounded border p-2 text-xs disabled:cursor-not-allowed ${tone[u.status]} ${picked === u.id ? 'ring-2 ring-brand' : ''}`}
          >
            <b>{u.id.slice(u.projectId.length + 1)}</b>
            <br />
            {u.size} sqft
            <br />
            {u.status.replace('_', ' ')}
          </button>
        ))}
      </div>
      {unit && (
        <p className="mt-3 font-semibold">
          Selected {unit.id.slice(unit.projectId.length + 1)}: {unit.bedrooms ? `${unit.bedrooms} bed, ` : ''}
          {unit.facing} facing, {unit.parking} parking, {bdt(unitPrice(unit, state.company))}
        </p>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        <div id="emi" className="scroll-mt-24">
          <h2 className={h}>Installment calculator</h2>
          <div className="space-y-3">
            {(
              [
                ['Unit price (৳)', total, setPrice],
                ['Down payment (%)', down, setDown],
                ['Duration (months)', months, setMonths],
              ] as const
            ).map(([l, v, set]) => (
              <label key={l} className="block text-sm">
                {l}
                <input
                  type="number"
                  min="0"
                  value={v}
                  onChange={(e) => set(Number(e.target.value))}
                  className="field"
                />
              </label>
            ))}
          </div>
          <p className="mt-4 text-2xl font-extrabold text-brand">{bdt(monthly)} per month</p>
          <p className="text-xs text-slate-500">Estimate without interest, registration or other charges.</p>
        </div>
        <div>
          <h2 className={h}>Book a site visit or callback</h2>
          <LeadForm key={p.id} interest={p.id} unit={unit?.id} />
        </div>
      </div>
    </main>
  )
}
