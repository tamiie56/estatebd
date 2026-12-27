import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s } = useEstate()
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">Accounts and recovery</h1>
    <DataTable title="Installments" rows={s.installments} />
    <DataTable title="Post-dated cheques" rows={s.pdcs} />
    <DataTable title="Contractor RA bills" rows={s.contractorBills} />
  </>)
}
