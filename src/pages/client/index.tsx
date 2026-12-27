import DataTable from '../../components/DataTable'
import { useEstate } from '../../context/EstateContext'
export default function Page() {
  const { state: s, user } = useEstate()
  const bookings = s.bookings.filter(b => b.clientId === user?.id)
  const ids = bookings.map(b => b.id), units = bookings.map(b => b.unitId)
  return (<>
    <h1 className="mb-6 text-2xl font-extrabold text-brand">My property</h1>
    <DataTable title="Bookings" rows={bookings} />
    <DataTable title="Payment schedule" rows={s.installments.filter(i => ids.includes(i.bookingId))} />
    <DataTable title="Post-dated cheques" rows={s.pdcs.filter(p => ids.includes(p.bookingId))} />
    <DataTable title="Maintenance tickets" rows={s.tickets.filter(t => units.includes(t.unitId))} />
  </>)
}
