import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s } = useEstate()
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">Managing director overview</h1>
    <DataTable title="Projects" rows={s.projects.map(p => ({ name:p.name, type:p.type, location:p.location, units:s.units.filter(u => u.projectId === p.id).length, available:s.units.filter(u => u.projectId === p.id && u.status === 'AVAILABLE').length }))} />
    <DataTable title="Land records and JV shares" rows={s.landRecords} />
    <DataTable title="Users" rows={s.users} />
    <DataTable title="Audit log" rows={s.auditLogs} />
  </>)
}
