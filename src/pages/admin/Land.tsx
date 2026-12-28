import { useEstate } from '../../context/EstateContext'
import { UnitStatus } from '../../data/seed'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Land() {
  const { state: s, save } = useEstate()
  const names = s.projects.map((p) => p.name)
  return (
    <>
      <Form
        title="Add or update a land record and JV agreement (one per project)"
        fields={[
          ['project', 'Project', names],
          ['mouza', 'Mouza'],
          ['dag', 'Dag no.'],
          ['khatiyan', 'Khatiyan no.'],
          ['deedNo', 'Deed no.'],
          ['katha', 'Area (katha)', 'number'],
          ['mutation', 'Mutation status', ['Mutated', 'Pending', 'Not applied']],
          ['landownerShare', 'Landowner share %', 'number'],
          ['signingMoney', 'Signing money (৳)', 'number'],
          ['agreement', 'JV agreement reference'],
        ]}
        onSave={({ project, ...v }) => {
          const pid = s.projects.find((p) => p.name === project)!.id
          if (v.landownerShare > 100) return 'Share cannot exceed 100%.'
          const units = s.units.filter((u) => u.projectId === pid)
          const target = Math.round((units.length * v.landownerShare) / 100)
          const held = units.filter((u) => u.status === 'LANDOWNER_SHARE')
          const free = units.filter((u) => u.status === 'AVAILABLE')
          const lock = new Set(free.slice(0, Math.max(0, target - held.length)).map((u) => u.id))
          const release = new Set(held.slice(target).map((u) => u.id))
          const record = {
            ...v,
            projectId: pid,
            developerShare: 100 - v.landownerShare,
          } as (typeof s.landRecords)[number]
          save(`Land record saved for ${project}`, (st) => ({
            landRecords: [...st.landRecords.filter((l) => l.projectId !== pid), record],
            units: st.units.map((u) => ({
              ...u,
              status: (lock.has(u.id) ? 'LANDOWNER_SHARE' : release.has(u.id) ? 'AVAILABLE' : u.status) as UnitStatus,
            })),
          }))
          const short = target - held.length - lock.size
          if (short > 0) alert(`Saved, but ${short} landowner unit(s) could not be locked: not enough available units.`)
        }}
      />
      <DataTable
        title="Land bank"
        rows={s.landRecords.map(({ projectId, ...l }) => ({
          project: s.projects.find((p) => p.id === projectId)?.name,
          ...l,
          lockedUnits: s.units.filter((u) => u.projectId === projectId && u.status === 'LANDOWNER_SHARE').length,
        }))}
      />
    </>
  )
}
