import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s } = useEstate()
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">Rentals and after-sales</h1>
    <DataTable title="Tenants and leases" rows={s.rentals} />
    <DataTable title="Handover checklists" rows={s.handovers} />
    <DataTable title="Maintenance tickets" rows={s.tickets} />
  </>)
}
