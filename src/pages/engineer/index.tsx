import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s } = useEstate()
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">Site and procurement</h1>
    <DataTable title="BOQ budgets" rows={s.boq} />
    <DataTable title="Material requisitions" rows={s.requisitions} />
    <DataTable title="Purchase orders" rows={s.purchaseOrders} />
    <DataTable title="Contractor RA bills" rows={s.contractorBills} />
    <DataTable title="Site progress" rows={s.siteLogs} />
  </>)
}
