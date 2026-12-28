import { useEstate } from '../../context/EstateContext'
export default function Approvals() {
  const { state: s, save } = useEstate()
  const decide = (id: string, status: string) =>
    save(`${id} ${status.toLowerCase()}`, (st) => ({
      materialOrders: st.materialOrders.map((o) => (o.id === id ? { ...o, status } : o)),
    }))
  return (
    <>
      {s.materialOrders
        .filter((o) => o.status === 'PENDING_ADMIN')
        .map((o) => (
          <p key={o.id} className="mb-3 flex flex-wrap gap-3 rounded border border-amber-400 bg-amber-50 p-3 text-sm">
            <span>
              {o.id}: {o.qty} {o.material} exceeds the BOQ budget.
            </span>
            <button className="font-semibold text-brand underline" onClick={() => decide(o.id, 'APPROVED')}>
              Approve
            </button>
            <button className="text-red-600 underline" onClick={() => decide(o.id, 'REJECTED')}>
              Reject
            </button>
          </p>
        ))}
    </>
  )
}
