import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import DataTable from '../../components/DataTable'
export default function Messages() {
  const { state: s } = useEstate()
  const soon = new Date(Date.now() + 7 * 864e5).toLocaleDateString('en-CA')
  const msg = (bookingId: string, date: string, type: string, message: string) => {
    const b = s.bookings.find((x) => x.id === bookingId)
    return {
      date,
      type,
      to: b?.buyerName ?? s.users.find((u) => u.id === b?.clientId)?.name,
      phone: b?.phone ?? 'Not recorded',
      message,
    }
  }
  const rows = [
    ...s.bookings
      .filter((b) => b.status !== 'CANCELLED')
      .map((b) => msg(b.id, b.date, 'Booking confirmation', `Your booking of ${b.unitId} is confirmed.`)),
    ...s.receipts.map((r) =>
      msg(r.bookingId, r.date, 'Payment receipt', `Received ${bdt(r.amount + r.lateFee)}. Receipt ${r.id}.`),
    ),
    ...s.installments
      .filter((i) => i.due <= soon && i.status !== 'PAID' && i.status !== 'CANCELLED')
      .map((i) =>
        msg(i.bookingId, i.due, 'Due reminder', `Installment ${i.no} of ${bdt(i.amount)} is due on ${i.due}.`),
      ),
  ].sort((a, b) => b.date.localeCompare(a.date))
  return <DataTable title="SMS / WhatsApp log (simulation, nothing is sent)" rows={rows} />
}
