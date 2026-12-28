import { FormEvent, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useEstate } from '../../context/EstateContext'
import { bdt, unitPrice } from '../../lib/format'
const addMonths = (n: number) => {
  const d = new Date(),
    day = d.getDate()
  d.setDate(1)
  d.setMonth(d.getMonth() + n)
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
  return d.toLocaleDateString('en-CA')
}
export default function NewBooking() {
  const { state: s, user, save } = useEstate()
  const [q] = useSearchParams()
  const lead = s.leads.find((l) => l.id === q.get('lead'))
  const [pid, setPid] = useState(s.projects.find((p) => p.id === lead?.interest)?.id ?? s.projects[0].id)
  const [uid, setUid] = useState('')
  const [slots, setSlots] = useState<string[]>([])
  const [money, setMoney] = useState(500000)
  const [down, setDown] = useState(20)
  const [months, setMonths] = useState(36)
  const [step, setStep] = useState(1)
  const [done, setDone] = useState('')
  const open = s.units.filter(
    (u) =>
      u.projectId === pid &&
      (u.status === 'AVAILABLE' ||
        (u.status === 'TEMP_LOCKED' && s.holds.some((h) => h.unitId === u.id && h.by === user?.id))),
  )
  const unit = open.find((u) => u.id === uid)
  const total = unit ? unitPrice(unit, s.company) : 0
  const downAmount = Math.round((total * down) / 100)
  const rest = total - money - downAmount
  const count = Math.floor(months / step)
  const each = Math.floor(rest / count)
  const freeSlots = s.parkingSlots.filter((x) => x.projectId === pid && !x.unitId)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (!unit) return alert('Select an available unit.')
    if (months < 12 || months > 60 || months % step)
      return alert('Duration must be 12 to 60 months, in steps of 3 for quarterly plans.')
    if (money <= 0 || down < 0 || rest < count) return alert('Check the booking money and down payment.')
    const email = f.email.trim().toLowerCase()
    const account = s.users.find((u) => u.email === email)
    if (account && account.role !== 'CLIENT') return alert('This email belongs to a staff account.')
    const clientId = account?.id ?? `u${Date.now()}`,
      id = `b${Date.now()}`
    const rows = Array.from({ length: count }, (_, i) => ({
      bookingId: id,
      no: i + 1,
      due: addMonths((i + 1) * step + 1),
      amount: i === count - 1 ? rest - each * i : each,
      status: 'UPCOMING',
    }))
    if (downAmount) rows.unshift({ bookingId: id, no: 0, due: addMonths(1), amount: downAmount, status: 'UPCOMING' })
    save(`Booked ${unit.id} for ${f.buyerName}`, (st) => ({
      users: account
        ? st.users
        : [...st.users, { id: clientId, name: f.buyerName, email, password: f.phone, role: 'CLIENT' as const }],
      bookings: [
        ...st.bookings,
        {
          id,
          clientId,
          unitId: unit.id,
          total,
          bookingMoney: money,
          date: addMonths(0),
          salesId: user!.id,
          buyerName: f.buyerName,
          phone: f.phone,
          nid: f.nid,
          nominee: f.nominee,
          address: f.address,
          downPaymentAmount: downAmount,
          plan: `${step === 1 ? 'Monthly' : 'Quarterly'}, ${months} months`,
          parkingSlots: slots.join(', '),
        },
      ],
      installments: [...st.installments, ...rows],
      units: st.units.map((u) => (u.id === unit.id ? { ...u, status: 'BOOKED' as const } : u)),
      holds: st.holds.filter((h) => h.unitId !== unit.id),
      parkingSlots: st.parkingSlots.map((x) =>
        x.projectId === pid && slots.includes(x.code) ? { ...x, unitId: unit.id } : x,
      ),
      leads: st.leads.map((l) => (l.id === lead?.id ? { ...l, stage: 'BOOKED' } : l)),
    }))
    setDone(
      `${unit.id} is booked and ${rows.length} payments are scheduled. ${account ? 'It is linked to the buyer’s existing account.' : `Buyer login: ${email}, password is the phone number.`}`,
    )
  }
  if (done)
    return (
      <p role="status" className="rounded-lg border-l-4 border-growth bg-white p-4">
        {done}
      </p>
    )
  return (
    <form onSubmit={submit} className="grid gap-3 rounded-lg border bg-white p-4 sm:grid-cols-2">
      <label>
        Project
        <select
          value={pid}
          onChange={(e) => {
            setPid(e.target.value)
            setUid('')
            setSlots([])
          }}
          className="field"
        >
          {s.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Unit
        <select
          value={uid}
          required
          onChange={(e) => {
            setUid(e.target.value)
            setSlots([])
          }}
          className="field"
        >
          <option value="">Select</option>
          {open.map((u) => (
            <option key={u.id} value={u.id}>
              {u.id} ({u.size} sqft)
            </option>
          ))}
        </select>
      </label>
      <fieldset className="text-sm sm:col-span-2">
        <legend>{unit ? `Parking (up to ${unit.parking})` : 'Parking (select a unit first)'}</legend>
        {freeSlots.map((x) => (
          <label key={x.code} className="mr-4">
            <input
              type="checkbox"
              checked={slots.includes(x.code)}
              disabled={!slots.includes(x.code) && slots.length >= (unit?.parking ?? 0)}
              onChange={(e) => setSlots(e.target.checked ? [...slots, x.code] : slots.filter((c) => c !== x.code))}
            />{' '}
            {x.code}
          </label>
        ))}
        {!freeSlots.length && 'No free slots in this project.'}
      </fieldset>
      {[
        ['buyerName', 'Buyer name'],
        ['phone', 'Phone'],
        ['email', 'Email (for client portal)'],
        ['nid', 'NID number'],
        ['nominee', 'Nominee'],
        ['address', 'Address'],
      ].map(([n, l]) => (
        <label key={n}>
          {l}
          <input
            name={n}
            required
            type={n === 'email' ? 'email' : 'text'}
            defaultValue={n === 'buyerName' ? lead?.name : n === 'phone' ? lead?.phone : ''}
            pattern={
              n === 'nid' ? '[0-9]{10}|[0-9]{13}|[0-9]{17}' : n === 'phone' ? '01[3-9][0-9]{2}-?[0-9]{6}' : undefined
            }
            className="field"
          />
        </label>
      ))}
      {(
        [
          ['Booking money (৳)', money, setMoney],
          ['Down payment (%)', down, setDown],
          ['Duration (months)', months, setMonths],
        ] as const
      ).map(([l, v, set]) => (
        <label key={l}>
          {l}
          <input type="number" min="0" value={v} onChange={(e) => set(Number(e.target.value))} className="field" />
        </label>
      ))}
      <label>
        Plan
        <select value={step} onChange={(e) => setStep(Number(e.target.value))} className="field">
          <option value={1}>Monthly</option>
          <option value={3}>Quarterly</option>
        </select>
      </label>
      {unit && (
        <p className="font-bold text-brand sm:col-span-2">
          Total {bdt(total)}. Down payment {bdt(downAmount)}. Then {count} payments of about {bdt(each)}.
        </p>
      )}
      <button className="btn sm:col-span-2">Confirm booking</button>
    </form>
  )
}
