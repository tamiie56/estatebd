import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import DataTable from '../../components/DataTable'
import { today, isOpen, who } from './util'
export default function Cancel() {
  const { state: s, save } = useEstate()
  const [id, setId] = useState('')
  const [percent, setPercent] = useState(10)
  const b = s.bookings.find((x) => x.id === id && x.status !== 'CANCELLED')
  const paid = b
    ? b.bookingMoney +
      s.installments.filter((i) => i.bookingId === id && i.status === 'PAID').reduce((t, i) => t + i.amount, 0)
    : 0
  const cut = Math.round((paid * Math.min(Math.max(percent, 0), 100)) / 100)
  const cancel = () => {
    if (!b || !confirm(`Cancel booking of ${b.unitId}? This cannot be undone.`)) return
    save(`Booking cancelled: ${b.unitId}`, (st) => ({
      bookings: st.bookings.map((x) => (x.id === id ? { ...x, status: 'CANCELLED' } : x)),
      installments: st.installments.map((i) => (i.bookingId === id && isOpen(i) ? { ...i, status: 'CANCELLED' } : i)),
      pdcs: st.pdcs.map((c) => (c.bookingId === id && c.status !== 'CLEARED' ? { ...c, status: 'CANCELLED' } : c)),
      units: st.units.map((u) => (u.id === b.unitId ? { ...u, status: 'AVAILABLE' as const } : u)),
      parkingSlots: st.parkingSlots.map((p) => (p.unitId === b.unitId ? { ...p, unitId: '' } : p)),
      refunds: [
        ...st.refunds,
        { bookingId: id, paidAmount: paid, deductionAmount: cut, refundAmount: paid - cut, date: today() },
      ],
    }))
    setId('')
  }
  return (
    <>
      <div className="mb-6 space-y-3 rounded-lg border bg-white p-4">
        <label className="block">
          Booking
          <select value={id} onChange={(e) => setId(e.target.value)} className="field">
            <option value="">Select</option>
            {s.bookings
              .filter((x) => x.status !== 'CANCELLED')
              .map((x) => (
                <option key={x.id} value={x.id}>
                  {x.unitId}, {who(s, x.id).buyer}
                </option>
              ))}
          </select>
        </label>
        <label className="block">
          Deduction % of amount paid
          <input
            type="number"
            min="0"
            max="100"
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className="field"
          />
        </label>
        {b && (
          <p className="font-bold">
            Paid {bdt(paid)}. Deduction {bdt(cut)}. Refund {bdt(paid - cut)}.
          </p>
        )}
        <button className="btn" disabled={!b} onClick={cancel}>
          Cancel booking and release unit
        </button>
      </div>
      <DataTable
        title="Refunds due"
        rows={s.refunds.map((r) => ({ unit: who(s, r.bookingId).unit, buyer: who(s, r.bookingId).buyer, ...r }))}
      />
    </>
  )
}
