import { Export } from '../../components/Tools'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
import { isOpen } from './util'
export default function PnL() {
  const { state: s, save } = useEstate()
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
  const project = (bookingId: string) => {
    const u = s.bookings.find((b) => b.id === bookingId)?.unitId
    return s.units.find((x) => x.id === u)?.projectId
  }
  const rows = s.projects.map((p) => {
    const mine = (id: string) => project(id) === p.id
    const income =
      sum(s.bookings.filter((b) => mine(b.id)).map((b) => b.bookingMoney)) +
      sum(s.installments.filter((i) => i.status === 'PAID' && mine(i.bookingId)).map((i) => i.amount)) +
      sum(s.receipts.filter((r) => mine(r.bookingId)).map((r) => r.lateFee)) -
      sum(s.refunds.filter((r) => mine(r.bookingId)).map((r) => r.refundAmount))
    const spent = sum(s.expenses.filter((e) => e.projectId === p.id).map((e) => e.amount))
    return { project: p.name, totalIncome: income, totalExpense: spent, netAmount: income - spent }
  })
  const now = new Date()
  const from = new Date(now.getFullYear(), now.getMonth() - 6, 1).toLocaleDateString('en-CA')
  const start = new Date(now.getFullYear(), now.getMonth(), 1).toLocaleDateString('en-CA')
  const out = Math.round(sum(s.expenses.filter((e) => e.date >= from && e.date < start).map((e) => e.amount)) / 6)
  const flow = Array.from({ length: 12 }, (_, k) => {
    const month = new Date(now.getFullYear(), now.getMonth() + k, 1).toLocaleDateString('en-CA').slice(0, 7)
    return { month, in: sum(s.installments.filter((i) => isOpen(i) && i.due.startsWith(month)).map((i) => i.amount)) }
  })
  const max = Math.max(1, out, ...flow.map((f) => f.in))
  return (
    <>
      <DataTable title="Cash income and expense by project" rows={rows} />
      <Export name="project-pnl" rows={rows} />
      <h2 className="font-bold">12-month cashflow projection</h2>
      <p className="mb-2 text-sm">
        Green: scheduled installments. Red: expected expense of {bdt(out)} a month (average of the last 6 full months).
        Overdue amounts from earlier months are not included.
      </p>
      <div className="mb-8 flex h-48 items-end gap-2 overflow-x-auto rounded-lg border bg-white p-3">
        {flow.map((f) => (
          <div
            key={f.month}
            className="flex h-full min-w-[3rem] flex-1 flex-col justify-end"
            title={`In ${bdt(f.in)}, out ${bdt(out)}`}
          >
            <div className="flex flex-1 items-end gap-1">
              <div className="w-1/2 bg-growth" style={{ height: `${(f.in / max) * 100}%` }} />
              <div className="w-1/2 bg-red-400" style={{ height: `${(out / max) * 100}%` }} />
            </div>
            <span className="text-[10px]">{f.month}</span>
          </div>
        ))}
      </div>
      <Form
        title="Log a project expense"
        fields={[
          ['project', 'Project', s.projects.map((p) => p.name)],
          ['category', 'Category', ['Land', 'Materials', 'Labor', 'Marketing', 'Office']],
          ['amount', 'Amount (৳)', 'number'],
          ['date', 'Date', 'date'],
          ['note', 'Note'],
        ]}
        onSave={({ project: name, ...v }) => {
          if (v.amount <= 0) return 'Enter an amount above zero.'
          save(`Expense logged: ${v.category}`, (st) => ({
            expenses: [
              { ...v, projectId: st.projects.find((p) => p.name === name)!.id } as (typeof st.expenses)[number],
              ...st.expenses,
            ],
          }))
        }}
      />
      <DataTable
        title="Expenses"
        rows={s.expenses.map(({ projectId, ...e }) => ({
          project: s.projects.find((p) => p.id === projectId)?.name,
          ...e,
        }))}
      />
    </>
  )
}
