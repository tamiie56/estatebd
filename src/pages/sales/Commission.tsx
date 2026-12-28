import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Commission() {
  const { state: s, user, save } = useEstate()
  const mine = s.bookings.filter((b) => b.salesId === user?.id && b.status !== 'CANCELLED')
  const achieved = mine.reduce((a, b) => a + b.total, 0)
  const target = s.targets.find((t) => t.userId === user?.id)?.target ?? 0
  const percent = s.commissions.find((c) => c.role === 'SALES')?.percent ?? 0
  return (
    <>
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          ['My target', bdt(target)],
          ['Achieved sales', bdt(achieved)],
          [`Commission at ${percent}%`, bdt(Math.round((achieved * percent) / 100))],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg border-l-4 border-growth bg-white p-4">
            <p className="text-sm">{l}</p>
            <p className="text-2xl font-extrabold text-brand">{v}</p>
          </div>
        ))}
      </div>
      <Form
        key={user?.id}
        title="Set my target"
        initial={{ target }}
        fields={[['target', 'Target (৳)', 'number']]}
        onSave={(v) =>
          save('Sales target updated', (st) => ({
            targets: [...st.targets.filter((t) => t.userId !== user!.id), { userId: user!.id, target: v.target }],
          }))
        }
      />
      <DataTable
        title="My bookings"
        rows={mine.map((b) => ({
          unit: b.unitId,
          buyer: b.buyerName ?? s.users.find((u) => u.id === b.clientId)?.name,
          date: b.date,
          total: b.total,
          commissionAmount: Math.round((b.total * percent) / 100),
        }))}
      />
    </>
  )
}
