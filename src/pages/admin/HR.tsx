import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function HR() {
  const { state: s, save } = useEstate()
  const [month, setMonth] = useState(new Date().toLocaleDateString('en-CA').slice(0, 7))
  const staff = s.users.filter((u) => u.role !== 'CLIENT')
  const names = staff.map((u) => u.name)
  const id = (name: string) => staff.find((u) => u.name === name)!.id
  const name = (uid: string) => s.users.find((u) => u.id === uid)?.name ?? ''
  const payroll = staff.map((u) => {
    const basic = s.salaries.find((x) => x.userId === u.id)?.basicAmount ?? 0
    const absent = s.attendance.filter(
      (a) => a.userId === u.id && a.date.startsWith(month) && a.status === 'Absent',
    ).length
    const cut = Math.round((basic / 30) * absent)
    return { staff: u.name, basicAmount: basic, absentDays: absent, deductionAmount: cut, netAmount: basic - cut }
  })
  return (
    <>
      <Form
        title="Staff attendance"
        fields={[
          ['staff', 'Staff', names],
          ['date', 'Date', 'date'],
          ['status', 'Status', ['Present', 'Absent', 'Leave']],
        ]}
        onSave={(v) =>
          save(`Attendance: ${v.staff}`, (st) => ({
            attendance: [
              ...st.attendance.filter((a) => !(a.userId === id(v.staff) && a.date === v.date)),
              { userId: id(v.staff), date: v.date, status: v.status },
            ],
          }))
        }
      />
      <Form
        title="Leave request"
        fields={[
          ['staff', 'Staff', names],
          ['from', 'From', 'date'],
          ['to', 'To', 'date'],
          ['reason', 'Reason'],
        ]}
        onSave={({ staff: who, ...v }) => {
          if (v.to < v.from) return 'The end date is before the start date.'
          save(`Leave requested: ${who}`, (st) => ({
            leaves: [
              { ...v, id: `LV${Date.now()}`, userId: id(who), status: 'PENDING' } as (typeof st.leaves)[number],
              ...st.leaves,
            ],
          }))
        }}
      />
      {s.leaves.map((l) => (
        <p key={l.id} className="border-b py-2 text-sm">
          {name(l.userId)}, {l.from} to {l.to}, {l.reason}, {l.status}
          {l.status === 'PENDING' &&
            ['APPROVED', 'REJECTED'].map((x) => (
              <button
                key={x}
                className="ml-3 text-brand underline"
                onClick={() =>
                  save(`Leave ${x.toLowerCase()}`, (st) => ({
                    leaves: st.leaves.map((y) => (y.id === l.id ? { ...y, status: x } : y)),
                  }))
                }
              >
                {x === 'APPROVED' ? 'Approve' : 'Reject'}
              </button>
            ))}
        </p>
      ))}
      <div className="mt-8">
        <Form
          title="Site labor and mistri wage entry (adds a Labor expense)"
          fields={[
            ['project', 'Project', s.projects.map((p) => p.name)],
            ['date', 'Date', 'date'],
            ['worker', 'Worker'],
            ['trade', 'Trade', ['Mistri', 'Helper', 'Electrician', 'Plumber', 'Painter']],
            ['days', 'Days (1 or 0.5)', 'number'],
            ['rate', 'Daily rate (৳)', 'number'],
          ]}
          onSave={({ project, rate, ...v }) => {
            const projectId = s.projects.find((p) => p.name === project)!.id
            if (![0.5, 1].includes(v.days) || rate <= 0) return 'Days must be 1 or 0.5 and the rate above zero.'
            if (s.labor.some((l) => l.date === v.date && l.worker === v.worker && l.projectId === projectId))
              return 'This worker is already entered for that day.'
            const wageAmount = Math.round(v.days * rate)
            save(`Wage entry: ${v.worker}`, (st) => ({
              labor: [{ ...v, projectId, wageAmount } as (typeof st.labor)[number], ...st.labor],
              expenses: [
                { projectId, category: 'Labor', amount: wageAmount, date: v.date, note: `Wage: ${v.worker}` },
                ...st.expenses,
              ],
            }))
          }}
        />
      </div>
      <DataTable
        title="Wage sheet"
        rows={s.labor.map(({ projectId, ...l }) => ({
          project: s.projects.find((p) => p.id === projectId)?.name,
          ...l,
        }))}
      />
      <Form
        title="Set monthly salary"
        fields={[
          ['staff', 'Staff', names],
          ['basicAmount', 'Basic (৳)', 'number'],
        ]}
        onSave={(v) =>
          save(`Salary set: ${v.staff}`, (st) => ({
            salaries: [
              ...st.salaries.filter((x) => x.userId !== id(v.staff)),
              { userId: id(v.staff), basicAmount: v.basicAmount },
            ],
          }))
        }
      />
      <label className="block">
        Payroll month
        <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="field mb-3" />
      </label>
      <div className="receipt">
        <DataTable title={`${s.company.name} payroll, ${month}`} rows={payroll} />
      </div>
      <button className="btn no-print" onClick={() => window.print()}>
        Print payroll
      </button>
    </>
  )
}
