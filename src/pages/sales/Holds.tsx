import { useEstate } from '../../context/EstateContext'
import Form from '../../components/Form'
export default function Holds() {
  const { state: s, user, save } = useEstate()
  const free = s.units.filter((u) => u.status === 'AVAILABLE').map((u) => u.id)
  return (
    <>
      <Form
        title="Hold a unit for 48 hours"
        fields={[
          ['unitId', 'Available unit', free],
          ['prospect', 'Prospect name and phone'],
        ]}
        onSave={(v) => {
          if (!free.includes(v.unitId)) return 'This unit is no longer available.'
          save(`Unit held: ${v.unitId}`, (st) => ({
            units: st.units.map((u) => (u.id === v.unitId ? { ...u, status: 'TEMP_LOCKED' as const } : u)),
            holds: [
              ...st.holds.filter((h) => h.unitId !== v.unitId),
              { unitId: v.unitId, prospect: v.prospect, by: user!.id, until: Date.now() + 48 * 36e5 },
            ],
          }))
        }}
      />
      <h2 className="mb-2 font-bold">Active holds</h2>
      {!s.holds.length && <p className="text-slate-500">No active holds.</p>}
      {s.holds
        .filter((h) => s.units.some((u) => u.id === h.unitId && u.status === 'TEMP_LOCKED'))
        .map((h) => (
          <p key={h.unitId} className="flex justify-between gap-3 border-b py-2 text-sm">
            <span>
              <b>{h.unitId}</b> for {h.prospect}, until {new Date(h.until).toLocaleString('en-GB')}, by{' '}
              {s.users.find((u) => u.id === h.by)?.name}
            </span>
            {h.by === user?.id && (
              <button
                className="text-red-600"
                onClick={() =>
                  save(`Hold released: ${h.unitId}`, (st) => ({
                    holds: st.holds.filter((x) => x.unitId !== h.unitId),
                    units: st.units.map((u) =>
                      u.id === h.unitId && u.status === 'TEMP_LOCKED' ? { ...u, status: 'AVAILABLE' as const } : u,
                    ),
                  }))
                }
              >
                Release
              </button>
            )}
          </p>
        ))}
    </>
  )
}
