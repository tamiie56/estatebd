import { Export } from '../../components/Tools'
import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import Form from '../../components/Form'
import { today, daysLate, isOpen, who } from './util'
export default function Dues() {
  const { state: s, save } = useEstate()
  const [rate, setRate] = useState(2)
  const [shown, setShown] = useState('')
  const open = s.installments.filter(isOpen).sort((a, b) => a.due.localeCompare(b.due))
  const fee = (i: { amount: number; due: string }) => Math.round((((i.amount * rate) / 100) * daysLate(i.due)) / 30)
  const label = (i: (typeof open)[number]) => `${i.bookingId} #${i.no} ${who(s, i.bookingId).unit}`
  const receipt = s.receipts.find((r) => r.id === shown)
  return (
    <>
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {(
          [
            ['1–30 days', 1, 30],
            ['31–60 days', 31, 60],
            ['61–90 days', 61, 90],
            ['Over 90 days', 91, 1e9],
          ] as const
        ).map(([l, a, b]) => (
          <div key={l} className="rounded-lg border-l-4 border-red-500 bg-white p-3">
            <p className="text-sm">{l}</p>
            <p className="text-xl font-extrabold">
              {bdt(open.filter((i) => daysLate(i.due) >= a && daysLate(i.due) <= b).reduce((t, i) => t + i.amount, 0))}
            </p>
          </div>
        ))}
      </div>
      <label className="mb-3 block text-sm">
        Late fee % per month (simple, pro-rated daily)
        <input
          type="number"
          min="0"
          step="0.5"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="field"
        />
      </label>
      <Export
        name="due-list"
        rows={open.map((i) => ({
          ...who(s, i.bookingId),
          no: i.no,
          due: i.due,
          amount: i.amount,
          daysLate: daysLate(i.due),
          lateFee: fee(i),
        }))}
      />
      <div className="mb-6 overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              {['Unit', 'Buyer', 'No.', 'Due date', 'Amount', 'Days late', 'Late fee'].map((h) => (
                <th key={h} className="p-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {open.map((i) => (
              <tr key={i.bookingId + i.no} className={`border-t ${daysLate(i.due) ? 'bg-red-50' : ''}`}>
                {[
                  who(s, i.bookingId).unit,
                  who(s, i.bookingId).buyer,
                  i.no,
                  i.due,
                  bdt(i.amount),
                  daysLate(i.due) || 'Upcoming',
                  bdt(fee(i)),
                ].map((v, k) => (
                  <td key={k} className="whitespace-nowrap p-2">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open.length > 0 && (
        <Form
          title="Record a full installment payment"
          fields={[
            ['item', 'Installment', open.map(label)],
            ['method', 'Method', ['Cash', 'Bank Transfer', 'Cheque', 'bKash', 'Nagad']],
            ['ref', 'Reference or “Cash”'],
            ['lateFee', 'Late fee collected (৳)', 'number'],
          ]}
          initial={{ lateFee: 0 }}
          onSave={(v) => {
            const i = open.find((x) => label(x) === v.item)
            if (!i) return 'This installment is already settled.'
            if (
              s.pdcs.some(
                (c) =>
                  c.bookingId === i.bookingId &&
                  c.installmentNo === i.no &&
                  ['PENDING', 'DEPOSITED'].includes(c.status),
              ) &&
              !confirm('A cheque is registered against this installment. Record a separate payment anyway?')
            )
              return
            const id = `MR-${Date.now()}`
            save(`Payment received ${id}`, (st) => ({
              installments: st.installments.map((x) =>
                x.bookingId === i.bookingId && x.no === i.no ? { ...x, status: 'PAID' } : x,
              ),
              receipts: [
                {
                  id,
                  bookingId: i.bookingId,
                  no: i.no,
                  amount: i.amount,
                  lateFee: v.lateFee,
                  method: v.method,
                  ref: v.ref,
                  date: today(),
                },
                ...st.receipts,
              ],
            }))
            setShown(id)
          }}
        />
      )}
      <label className="mb-3 block text-sm">
        Money receipts
        <select value={shown} onChange={(e) => setShown(e.target.value)} className="field">
          <option value="">Select a receipt</option>
          {s.receipts.map((r) => (
            <option key={r.id} value={r.id}>
              {r.id}, {who(s, r.bookingId).buyer}
            </option>
          ))}
        </select>
      </label>
      {receipt && (
        <>
          <div className="receipt rounded-lg border bg-white p-6">
            <img src="/logo.png" alt="EstateBD" className="h-20" />
            <p>
              {s.company.address}, {s.company.phone}
            </p>
            <h2 className="my-3 text-xl font-bold">Money receipt {receipt.id}</h2>
            {[
              ['Date', receipt.date],
              ['Received from', who(s, receipt.bookingId).buyer],
              ['Unit', who(s, receipt.bookingId).unit],
              ['Installment no.', receipt.no],
              ['Method', `${receipt.method} (${receipt.ref})`],
              ['Installment', bdt(receipt.amount)],
              ['Late fee', bdt(receipt.lateFee)],
              ['Total received', bdt(receipt.amount + receipt.lateFee)],
            ].map(([k, v]) => (
              <p key={k} className="flex justify-between border-b py-1">
                <span>{k}</span>
                <b>{v}</b>
              </p>
            ))}
            <p className="mt-12 text-right">Authorised signature</p>
          </div>
          <button className="btn no-print mt-3" onClick={() => window.print()}>
            Print receipt
          </button>
        </>
      )}
    </>
  )
}
