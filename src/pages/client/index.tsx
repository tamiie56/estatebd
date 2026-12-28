import { useT } from '../../prefs'
import { Printable } from '../../components/Tools'
import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Page() {
  const { state: s, user, save } = useEstate()
  const t = useT()
  const [doc, setDoc] = useState<{ title: string; rows: [string, string | number][] } | null>(null)
  const bookings = s.bookings.filter((b) => b.clientId === user?.id)
  const active = bookings.filter((b) => b.status !== 'CANCELLED')
  const units = active.map((b) => b.unitId)
  const pids = s.units.filter((u) => units.includes(u.id)).map((u) => u.projectId)
  return (
    <>
      {!bookings.length && <p>You have no booked unit yet.</p>}
      {active.map((b) => {
        const u = s.units.find((x) => x.id === b.unitId)!,
          p = s.projects.find((x) => x.id === u.projectId)!
        const paid =
          b.bookingMoney +
          s.installments.filter((i) => i.bookingId === b.id && i.status === 'PAID').reduce((a, i) => a + i.amount, 0)
        const base: [string, string | number][] = [
          ['Buyer', user!.name],
          ['Project', p.name],
          ['Unit', u.id],
          ['Size (sqft)', u.size],
          ['Booking date', b.date],
          ['Total price', bdt(b.total)],
        ]
        return (
          <section key={b.id} className="mb-6 rounded-lg border bg-white p-4">
            <h2 className="text-lg font-bold">
              {p.name}, {u.id.slice(p.id.length + 1)}
            </h2>
            <p>
              Floor {u.floor}, {u.size} sqft, {u.bedrooms} bed, {u.facing} facing
            </p>
            <p className="my-2">
              Total {bdt(b.total)}. Paid {bdt(paid)}. <b>Due {bdt(b.total - paid)}</b>
            </p>
            <p className="text-sm font-semibold">{t('Document vault')}</p>
            <button
              className="mr-4 text-brand underline"
              onClick={() => setDoc({ title: 'Allotment letter', rows: base })}
            >
              Allotment letter
            </button>
            <button
              className="text-brand underline"
              onClick={() =>
                setDoc({
                  title: 'Agreement summary',
                  rows: [
                    ...base,
                    ['Booking money', bdt(b.bookingMoney)],
                    ['Payment plan', b.plan ?? 'As per schedule'],
                    ['Parking', b.parkingSlots || 'Not assigned'],
                    ['Nominee', b.nominee ?? 'Not recorded'],
                  ],
                })
              }
            >
              Agreement summary
            </button>
          </section>
        )
      })}
      <Printable label="Print payment schedule">
        <DataTable
          title={t('Payment schedule')}
          rows={s.installments.filter((i) => bookings.some((b) => b.id === i.bookingId))}
        />
      </Printable>
      <h2 className="font-bold">{t('Money receipts')}</h2>
      <div className="mb-4">
        {s.receipts
          .filter((r) => bookings.some((b) => b.id === r.bookingId))
          .map((r) => (
            <button
              key={r.id}
              className="mr-4 text-brand underline"
              onClick={() =>
                setDoc({
                  title: `Money receipt ${r.id}`,
                  rows: [
                    ['Received from', user!.name],
                    ['Date', r.date],
                    ['Installment no.', r.no],
                    ['Method', r.method],
                    ['Installment', bdt(r.amount)],
                    ['Late fee', bdt(r.lateFee)],
                    ['Total received', bdt(r.amount + r.lateFee)],
                  ],
                })
              }
            >
              {r.id}
            </button>
          ))}
      </div>
      {doc && (
        <div className="mb-8">
          <div className="receipt rounded-lg border bg-white p-6">
            <img src="/logo.png" alt="EstateBD" className="h-20" />
            <h2 className="my-3 text-xl font-bold">{doc.title}</h2>
            {doc.rows.map(([k, v]) => (
              <p key={k} className="flex justify-between border-b py-1">
                <span>{k}</span>
                <b>{v}</b>
              </p>
            ))}
            <p className="mt-4 text-xs">System-generated summary. The signed agreement prevails.</p>
          </div>
          <button className="btn no-print mt-3" onClick={() => window.print()}>
            Print or save as PDF
          </button>
        </div>
      )}
      <h2 className="mb-3 font-bold">{t('Construction progress')}</h2>
      <ol className="mb-8">
        {s.siteUpdates
          .filter((x) => pids.includes(x.projectId))
          .map((x) => (
            <li key={x.id} className="mb-4">
              <p className="font-semibold">
                {x.date}: {x.phase} {x.progress}%
              </p>
              <p>{x.note}</p>
              {x.photo && <img src={x.photo} alt={`Site photo, ${x.date}`} className="mt-2 max-w-full rounded" />}
            </li>
          ))}
      </ol>
      {units.length > 0 && (
        <Form
          title="Report a maintenance problem"
          fields={[
            ['unitId', 'Unit', units],
            ['issue', 'What is wrong?'],
            ['priority', 'Priority', ['Low', 'Medium', 'High']],
          ]}
          onSave={(v) =>
            save('Ticket submitted', (st) => ({
              tickets: [{ ...v, id: `T-${Date.now()}`, status: 'OPEN' } as (typeof st.tickets)[number], ...st.tickets],
            }))
          }
        />
      )}
      <DataTable title="My tickets" rows={s.tickets.filter((t) => units.includes(t.unitId))} />
    </>
  )
}
