import { useEstate } from '../../context/EstateContext'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Page() {
  const { state: s, save } = useEstate()
  const sold = s.units.filter((u) => u.status === 'BOOKED' || u.status === 'SOLD').map((u) => u.id)
  const month = new Date().toLocaleDateString('en-CA').slice(0, 7)
  const yn = ['Pending', 'Done']
  return (
    <>
      <Form
        title="Handover checklist and deed registration"
        fields={[
          ['unitId', 'Unit', sold],
          ['keys', 'Keys handed over', yn],
          ['meters', 'Utility meters', yn],
          ['finishing', 'Finishing sign-off', yn],
          ['deedCost', 'Deed registration cost (৳)', 'number'],
          ['deedPaid', 'Deed cost paid (৳)', 'number'],
        ]}
        onSave={(v) =>
          save(`Handover updated: ${v.unitId}`, (st) => {
            const old = st.handoverList.find((h) => h.unitId === v.unitId)
            const done = [v.keys, v.meters, v.finishing].every((x) => x === 'Done')
            return {
              handoverList: [
                ...st.handoverList.filter((h) => h.unitId !== v.unitId),
                {
                  ...v,
                  signedOn: done ? old?.signedOn || new Date().toLocaleDateString('en-CA') : '',
                } as (typeof st.handoverList)[number],
              ],
            }
          })
        }
      />
      <DataTable title="Handovers" rows={s.handoverList} />
      <Form
        title="New lease agreement"
        fields={[
          ['unitId', 'Unit', sold.concat(s.units.filter((u) => u.status === 'AVAILABLE').map((u) => u.id))],
          ['tenant', 'Tenant'],
          ['phone', 'Phone'],
          ['start', 'Start', 'date'],
          ['end', 'End', 'date'],
          ['deposit', 'Security deposit (৳)', 'number'],
          ['rent', 'Monthly rent (৳)', 'number'],
          ['serviceCharge', 'Service charge (৳)', 'number'],
        ]}
        onSave={(v) => {
          if (v.end <= v.start) return 'The end date must be after the start date.'
          if (s.leases.some((l) => l.unitId === v.unitId && l.start <= v.end && v.start <= l.end))
            return 'This unit already has a lease in that period.'
          save(`Lease added: ${v.unitId}`, (st) => ({
            leases: [...st.leases, { ...v, id: `LS${Date.now()}` } as (typeof st.leases)[number]],
          }))
        }}
      />
      <DataTable title="Tenants and leases" rows={s.leases} />
      <button
        className="btn mb-3"
        onClick={() =>
          save(`Rent billed for ${month}`, (st) => ({
            rentBills: [
              ...st.rentBills,
              ...st.leases
                .filter(
                  (l) =>
                    l.start.slice(0, 7) <= month &&
                    l.end.slice(0, 7) >= month &&
                    !st.rentBills.some((b) => b.leaseId === l.id && b.month === month),
                )
                .map((l) => ({
                  leaseId: l.id,
                  month,
                  rentAmount: l.rent,
                  serviceCharge: l.serviceCharge,
                  status: 'DUE',
                })),
            ],
          }))
        }
      >
        Generate bills for {month}
      </button>
      {s.rentBills.map((b) => (
        <p key={b.leaseId + b.month} className="border-b py-2 text-sm">
          {s.leases.find((l) => l.id === b.leaseId)?.tenant}, {b.month}, ৳
          {(b.rentAmount + b.serviceCharge).toLocaleString('en-IN')}, {b.status}
          {b.status === 'DUE' && (
            <button
              className="ml-3 text-brand underline"
              onClick={() =>
                save('Rent collected', (st) => ({
                  rentBills: st.rentBills.map((x) =>
                    x.leaseId === b.leaseId && x.month === b.month ? { ...x, status: 'PAID' } : x,
                  ),
                }))
              }
            >
              Mark paid
            </button>
          )}
        </p>
      ))}
      <h2 className="mb-2 mt-8 font-bold">Maintenance tickets</h2>
      {s.tickets.map((t) => {
        const signed = s.handoverList.find((h) => h.unitId === t.unitId)?.signedOn
        return (
          <div
            key={t.id}
            className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded border bg-white p-3 text-sm"
          >
            <span>
              {t.unitId}, {t.issue} ({t.priority}).{' '}
              {signed
                ? Date.now() - Date.parse(signed) < 365 * 864e5
                  ? 'Within defect liability'
                  : 'Defect liability ended'
                : 'Handover not signed'}
            </span>
            <select
              aria-label="Ticket status"
              className="rounded border p-1"
              value={t.status}
              onChange={(e) =>
                save(`Ticket ${t.id} updated`, (st) => ({
                  tickets: st.tickets.map((x) => (x.id === t.id ? { ...x, status: e.target.value } : x)),
                }))
              }
            >
              {['OPEN', 'IN_PROGRESS', 'RESOLVED'].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        )
      })}
    </>
  )
}
