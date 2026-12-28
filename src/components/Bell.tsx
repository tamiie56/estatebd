import { Link, useLocation } from 'react-router-dom'
import { Bell as Icon } from 'lucide-react'
import { useEstate } from '../context/EstateContext'
import { home } from '../lib/format'
export default function Bell() {
  const { state: s, user } = useEstate()
  const loc = useLocation()
  if (!user) return null
  const today = new Date().toLocaleDateString('en-CA')
  const soon = new Date(Date.now() + 60 * 864e5).toLocaleDateString('en-CA')
  const late = s.installments.filter((i) => i.due < today && i.status !== 'PAID' && i.status !== 'CANCELLED')
  const mine = s.bookings.filter((b) => b.clientId === user.id).map((b) => b.id)
  const notes: [string, string][] = {
    ADMIN: [
      ...s.materialOrders
        .filter((o) => o.status === 'PENDING_ADMIN')
        .map((o) => [`${o.id} exceeds the BOQ budget`, '/admin']),
      ...s.approvals
        .filter((a) => a.status === 'APPROVED' && a.expiry <= soon)
        .map((a) => [`${a.kind} needs renewal by ${a.expiry}`, '/admin/legal']),
      ...s.leaves
        .filter((l) => l.status === 'PENDING')
        .map((l) => [`Leave request from ${s.users.find((u) => u.id === l.userId)?.name}`, '/admin/hr']),
    ],
    SALES: s.leads
      .filter((l) => l.stage === 'NEW')
      .map((l) => [`New lead: ${l.name}${l.type ? `, ${l.type}` : ''}`, '/sales']),
    ACCOUNTS: late.map((i) => [`Overdue: ${i.bookingId} #${i.no}, due ${i.due}`, '/accounts']),
    ENGINEER: s.materialOrders
      .filter((o) => o.status === 'APPROVED')
      .map((o) => [`${o.id} is ready for a PO`, '/engineer']),
    PROPERTY_MANAGER: s.tickets
      .filter((t) => t.status === 'OPEN')
      .map((t) => [`Ticket ${t.id}: ${t.issue}`, '/property-manager']),
    CLIENT: late
      .filter((i) => mine.includes(i.bookingId))
      .map((i) => [`Installment ${i.no} is overdue since ${i.due}`, '/client']),
  }[user.role] as [string, string][]
  return (
    <details key={loc.key + user.id} className="relative ml-auto">
      <summary
        aria-label={`${notes.length} notifications`}
        className="relative grid h-9 w-9 cursor-pointer list-none place-items-center rounded-lg hover:bg-slate-500/10 [&::-webkit-details-marker]:hidden"
      >
        <Icon size={20} />
        {notes.length > 0 && (
          <span className="absolute right-0 top-0 grid h-4 min-w-[1rem] place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
            {notes.length}
          </span>
        )}
      </summary>
      <div className="fixed left-2 right-2 z-50 mt-2 max-h-80 overflow-y-auto rounded-md border bg-white p-2 shadow-lg sm:absolute sm:left-auto sm:right-0 sm:w-72">
        {notes.length ? (
          notes.map(([text, to], i) => (
            <Link key={i} to={to || home[user.role]} className="block border-b p-2">
              {text}
            </Link>
          ))
        ) : (
          <p className="p-2">Nothing needs your attention.</p>
        )}
      </div>
    </details>
  )
}
