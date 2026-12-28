import { useEstate } from '../../context/EstateContext'
import { home } from '../../lib/format'
import { Role } from '../../data/seed'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Settings() {
  const { state: s, user, save, setState, reset } = useEstate()
  const roles = Object.keys(home)
  const backup = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ ...s, sessionId: null }, null, 2)], { type: 'application/json' }),
    )
    a.download = 'estatebd-backup.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const restore = async (file?: File) => {
    if (!file) return
    try {
      const d = {
        holds: [],
        targets: [],
        receipts: [],
        refunds: [],
        expenses: [],
        materials: [],
        materialOrders: [],
        siteUpdates: [],
        handoverList: [],
        leases: [],
        rentBills: [],
        approvals: [],
        deeds: [],
        salaries: [],
        attendance: [],
        leaves: [],
        labor: [],
        suppliers: [],
        supplierPayments: [],
        ...JSON.parse(await file.text()),
      }
      const lists = Object.entries(s)
        .filter(([, v]) => Array.isArray(v))
        .map(([k]) => k)
      if (
        !lists.every((k) => Array.isArray(d[k])) ||
        !d.company ||
        !d.users.some((u: { role: string }) => u.role === 'ADMIN')
      )
        throw 0
      if (confirm('Replace all current data with this backup?'))
        setState({ ...d, sessionId: d.users.find((u: { role: string }) => u.role === 'ADMIN').id })
    } catch {
      alert('This file is not a valid EstateBD backup.')
    }
  }
  return (
    <>
      <Form
        title="Add user, or update one by email"
        fields={[
          ['name', 'Name'],
          ['email', 'Email', 'email'],
          ['password', 'Password'],
          ['role', 'Role', roles],
        ]}
        onSave={(v) => {
          const email = v.email.toLowerCase(),
            old = s.users.find((u) => u.email === email)
          if (v.password.length < 6) return 'Use at least 6 characters for the password.'
          if (old?.id === user?.id && v.role !== 'ADMIN') return 'You cannot remove your own admin role.'
          const next = {
            id: old?.id ?? `u${Date.now()}`,
            name: v.name,
            email,
            password: v.password,
            role: v.role as Role,
          }
          save(`User saved: ${email}`, (st) => ({
            users: old ? st.users.map((u) => (u.id === old.id ? next : u)) : [...st.users, next],
          }))
        }}
      />
      <div className="mb-8">
        {s.users.map((u) => (
          <p key={u.id} className="flex justify-between gap-3 border-b py-2 text-sm">
            <span>
              {u.name}, {u.email}, {u.role}
            </span>
            {u.id !== user?.id && (
              <button
                className="text-red-600"
                onClick={() =>
                  confirm(`Remove ${u.name}?`) &&
                  save(`User removed: ${u.email}`, (st) => ({ users: st.users.filter((x) => x.id !== u.id) }))
                }
              >
                Remove
              </button>
            )}
          </p>
        ))}
      </div>
      <Form
        title="Commission rule"
        initial={s.commissions[0]}
        fields={[
          ['role', 'Role', roles],
          ['percent', 'Percent of sale', 'number'],
        ]}
        onSave={(v) =>
          save('Commission rule saved', (st) => ({
            commissions: [...st.commissions.filter((c) => c.role !== v.role), v as { role: string; percent: number }],
          }))
        }
      />
      <DataTable title="Commission rules" rows={s.commissions} />
      <Form
        title="Company profile and charges"
        initial={s.company}
        fields={[
          ['name', 'Company name'],
          ['phone', 'Phone'],
          ['email', 'Email', 'email'],
          ['address', 'Address'],
          ['utility', 'Utility charge per unit (৳)', 'number'],
          ['parkingCharge', 'Charge per parking (৳)', 'number'],
        ]}
        onSave={(v) => save('Company profile saved', () => ({ company: v as typeof s.company }))}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn" onClick={backup}>
          Backup JSON
        </button>
        <label className="btn cursor-pointer">
          Restore
          <input
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => {
              restore(e.target.files?.[0])
              e.target.value = ''
            }}
          />
        </label>
        <button className="btn" onClick={() => confirm('Reset all data to the demo set?') && reset()}>
          Reset demo data
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">Backup files contain user passwords. Keep them private.</p>
    </>
  )
}
