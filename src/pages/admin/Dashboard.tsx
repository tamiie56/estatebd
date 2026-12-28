import { useEstate } from '../../context/EstateContext'
import { bdt, unitPrice } from '../../lib/format'
import Approvals from './Approvals'
import DataTable from '../../components/DataTable'
function Bars({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map((d) => d[1]))
  return (
    <div className="rounded-lg border bg-white p-4">
      <h2 className="mb-3 font-bold">{title}</h2>
      {data.map(([l, v]) => (
        <div key={l} className="mb-3 text-sm">
          <p className="flex justify-between gap-2">
            <span>{l}</span>
            <b>{bdt(v)}</b>
          </p>
          <div className="h-3 rounded bg-ice">
            <div className="h-3 rounded bg-brand" style={{ width: `${(v / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
export default function Dashboard() {
  const { state: s } = useEstate()
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
  const today = new Date().toISOString().slice(0, 10)
  const value = (pid?: string) =>
    sum(
      s.units
        .filter((u) => (!pid || u.projectId === pid) && (u.status === 'BOOKED' || u.status === 'SOLD'))
        .map((u) => unitPrice(u, s.company)),
    )
  const paid = sum(s.installments.filter((i) => i.status === 'PAID').map((i) => i.amount))
  const booking = sum(s.bookings.map((b) => b.bookingMoney))
  const unpaid = s.installments.filter((i) => i.status !== 'PAID' && i.status !== 'CANCELLED')
  const overdue = sum(unpaid.filter((i) => i.due < today).map((i) => i.amount))
  const kpis = [
    ['Total projects', s.projects.length],
    ['Available units', s.units.filter((u) => u.status === 'AVAILABLE').length],
    ['Booked and sold value', bdt(value())],
    ['Total collected', bdt(paid + booking - sum(s.refunds.map((r) => r.refundAmount)))],
    ['Overdue installments', bdt(overdue)],
    ['Active construction sites', s.projects.filter((p) => p.status === 'Ongoing').length],
  ]
  return (
    <>
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-lg border bg-white p-2 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map(([l, v]) => (
          <div key={l} className="metric rounded-lg px-3 py-2">
            <p className="text-xs font-semibold underline decoration-dotted underline-offset-4 opacity-70">{l}</p>
            <p className="mt-2 text-xl font-bold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <Bars title="Sales value by project" data={s.projects.map((p) => [p.name, value(p.id)])} />
        <Bars
          title="Collection position"
          data={[
            ['Booking money', booking],
            ['Installments paid', paid],
            ['Overdue', overdue],
            ['Not yet due', sum(unpaid.filter((i) => i.due >= today).map((i) => i.amount))],
          ]}
        />
      </div>
      <Approvals />
      <DataTable title="Recent activity" rows={s.auditLogs.slice(0, 8)} />
    </>
  )
}
