import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s } = useEstate()
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">Sales and CRM</h1>
    <DataTable title="Lead pipeline" rows={s.leads} />
    <DataTable title="Bookings" rows={s.bookings} />
  </>)
}
