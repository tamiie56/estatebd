import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Export } from '../../components/Tools'
import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import { bdt, unitPrice } from '../../lib/format'
import { Unit, UnitStatus } from '../../data/seed'
import DataTable from '../../components/DataTable'
import Form, { Field } from '../../components/Form'
const colors: Record<UnitStatus, string> = {
  AVAILABLE: 'bg-green-700 text-white',
  TEMP_LOCKED: 'bg-orange-600 text-white',
  BOOKED: 'bg-yellow-700 text-white',
  SOLD: 'bg-slate-600 text-white',
  LANDOWNER_SHARE: 'bg-violet-700 text-white',
}
const projectFields: Field[] = [
  ['name', 'Name'],
  ['type', 'Type'],
  ['location', 'Location'],
  ['category', 'Category', ['Residential', 'Commercial', 'Plot']],
  ['status', 'Status', ['Ongoing', 'Upcoming', 'Ready']],
  ['handover', 'Handover year', 'number'],
  ['towers', 'Towers (comma separated)'],
  ['floors', 'Floors', 'number'],
  ['rate', 'Base rate per sqft', 'number'],
  ['size', 'Base size (sqft)', 'number'],
  ['beds', 'Bedrooms', 'number'],
]
const unitFields: Field[] = [
  ['tower', 'Tower'],
  ['floor', 'Floor', 'number'],
  ['no', 'Unit no. (e.g. 301)'],
  ['size', 'Size (sqft)', 'number'],
  ['bedrooms', 'Bedrooms', 'number'],
  ['facing', 'Facing', ['North', 'South', 'East', 'West']],
  ['pricePerSqft', 'Rate per sqft', 'number'],
  ['parking', 'Parking count', 'number'],
  ['status', 'Status', Object.keys(colors)],
]
export default function Projects() {
  const { state: s, save } = useEstate()
  const [q] = useSearchParams()
  const [pid, setPid] = useState(q.get('p') ?? s.projects[0]?.id ?? '')
  const [uid, setUid] = useState(q.get('u') ?? '')
  useEffect(() => {
    if (q.get('p')) {
      setPid(q.get('p')!)
      setUid(q.get('u') ?? '')
    }
  }, [q])
  const p = s.projects.find((x) => x.id === pid)
  const units = s.units.filter((u) => u.projectId === pid)
  const unit = units.find((u) => u.id === uid)
  const floors = [...new Set(units.map((u) => u.floor))].sort((a, b) => b - a)
  const code = (u: Unit) => u.id.slice(u.projectId.length + 1)
  return (
    <>
      <label className="mb-4 block font-semibold">
        Project
        <select
          value={pid}
          onChange={(e) => {
            setPid(e.target.value)
            setUid('')
          }}
          className="field"
        >
          <option value="">New project</option>
          {s.projects.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </label>
      <Form
        key={pid}
        title={p ? 'Edit project' : 'Add project'}
        fields={projectFields}
        initial={p && { ...p, towers: p.towers.join(', ') }}
        onSave={(v) => {
          const id = p?.id ?? `p${Date.now()}`
          const towers = String(v.towers)
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
          if (units.some((u) => !towers.includes(u.tower))) return 'A tower that has units cannot be removed.'
          const next = { ...v, id, towers } as (typeof s.projects)[number]
          save(`Project saved: ${v.name}`, (st) => ({
            projects: p ? st.projects.map((x) => (x.id === id ? next : x)) : [...st.projects, next],
          }))
          setPid(id)
        }}
      />
      <Export name="unit-inventory" rows={s.units} />
      {p && (
        <>
          <p className="mb-2 flex flex-wrap gap-2 text-xs">
            {Object.entries(colors).map(([k, c]) => (
              <span key={k} className={`rounded px-2 py-1 ${c}`}>
                {k.replace('_', ' ')}
              </span>
            ))}
          </p>
          <div className="mb-3 overflow-x-auto">
            {floors.map((f) => (
              <div key={f} className="mb-1 flex items-center gap-1">
                <b className="w-16 shrink-0 text-sm">Floor {f}</b>
                {units
                  .filter((u) => u.floor === f)
                  .map((u) => (
                    <button
                      key={u.id}
                      onClick={() => setUid(u.id)}
                      title={u.status}
                      className={`w-20 shrink-0 rounded p-2 text-xs ${colors[u.status]} ${uid === u.id ? 'ring-2 ring-brand ring-offset-2' : ''}`}
                    >
                      {code(u)}
                    </button>
                  ))}
              </div>
            ))}
          </div>
          <button
            className="btn mb-4"
            onClick={() => {
              const top = floors[0] ?? 0
              if (!top) return alert('Add the first unit with the form below.')
              save(`Floor ${top + 1} added to ${p.name}`, (st) => ({
                projects: st.projects.map((x) => (x.id === pid ? { ...x, floors: Math.max(x.floors, top + 1) } : x)),
                units: [
                  ...st.units,
                  ...units
                    .filter((u) => u.floor === top)
                    .map((u) => ({
                      ...u,
                      floor: top + 1,
                      status: 'AVAILABLE' as const,
                      id: `${pid}-${u.tower}-${top + 1}${code(u).slice(-2)}`,
                    })),
                ],
              }))
            }}
          >
            Add floor
          </button>
          {unit && (
            <p className="mb-3 font-semibold">
              {code(unit)}: {unit.size} × {bdt(unit.pricePerSqft)} + utility {bdt(s.company.utility)} + parking{' '}
              {bdt(unit.parking * s.company.parkingCharge)} = {bdt(unitPrice(unit, s.company))}{' '}
              <button className="ml-3 text-brand underline" onClick={() => setUid('')}>
                Add a new unit instead
              </button>
            </p>
          )}
          <Form
            key={pid + uid}
            title={unit ? `Edit unit ${code(unit)}` : 'Add unit'}
            fields={unitFields}
            initial={
              unit
                ? { ...unit, no: code(unit).split('-').pop() }
                : { tower: p.towers[0], size: p.size, pricePerSqft: p.rate, bedrooms: p.beds, parking: 1 }
            }
            onSave={({ no, ...v }) => {
              if (!p.towers.includes(v.tower)) return 'Add this tower to the project first.'
              const id = `${pid}-${v.tower}-${no}`
              if (s.units.some((u) => u.id === id && u.id !== unit?.id)) return 'This unit number already exists.'
              const booked = unit && s.bookings.some((b) => b.unitId === unit.id && b.status !== 'CANCELLED')
              if (booked && (id !== unit.id || !['BOOKED', 'SOLD'].includes(v.status)))
                return 'This unit has a booking. Its number cannot change and it can only be Booked or Sold.'
              if (unit && ['BOOKED', 'SOLD', 'LANDOWNER_SHARE'].includes(unit.status) && v.status === 'TEMP_LOCKED')
                return 'This unit cannot be temp locked.'
              if (unit?.status === 'SOLD' && v.status === 'BOOKED' && !booked)
                return 'A sold unit cannot be booked again.'
              if (unit?.status === 'LANDOWNER_SHARE' && ['BOOKED', 'SOLD'].includes(v.status))
                return 'Landowner share units cannot be sold. Change the share ratio in Land bank.'
              const next = { ...v, id, projectId: pid } as Unit
              save(`Unit saved: ${id}`, (st) => ({
                units: unit ? st.units.map((u) => (u.id === unit.id ? next : u)) : [...st.units, next],
                parkingSlots: st.parkingSlots.map((x) => (x.unitId === unit?.id ? { ...x, unitId: id } : x)),
              }))
              setUid(id)
            }}
          />
          <Form
            key={`park${pid}`}
            title="Add or reassign a parking slot"
            fields={[
              ['code', 'Slot code'],
              ['unit', 'Assigned unit', ['Unassigned', ...units.map(code)]],
            ]}
            onSave={(v) => {
              const unitId = v.unit === 'Unassigned' ? '' : `${pid}-${v.unit}`
              const limit = units.find((u) => u.id === unitId)?.parking ?? Infinity
              if (
                s.parkingSlots.filter((x) => x.unitId === unitId && !(x.projectId === pid && x.code === v.code))
                  .length >= limit
              )
                return 'This unit already has all its parking slots.'
              save(`Parking slot ${v.code} saved`, (st) => ({
                parkingSlots: [
                  ...st.parkingSlots.filter((x) => !(x.projectId === pid && x.code === v.code)),
                  { projectId: pid, code: v.code, unitId },
                ],
              }))
            }}
          />
          <DataTable
            title="Parking slots"
            rows={s.parkingSlots
              .filter((x) => x.projectId === pid)
              .map((x) => ({ code: x.code, unit: x.unitId.slice(pid.length + 1) || 'Unassigned' }))}
          />
        </>
      )}
    </>
  )
}
