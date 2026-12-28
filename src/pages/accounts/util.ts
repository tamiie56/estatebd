import type { EstateData } from '../../data/seed'
export const today = () => new Date().toLocaleDateString('en-CA')
export const daysLate = (due: string) => Math.max(0, Math.round((Date.parse(today()) - Date.parse(due)) / 864e5))
export const isOpen = (i: { status: string }) => i.status !== 'PAID' && i.status !== 'CANCELLED'
export const who = (s: EstateData, id: string) => {
  const b = s.bookings.find((x) => x.id === id)
  return { unit: b?.unitId ?? '', buyer: b?.buyerName ?? s.users.find((u) => u.id === b?.clientId)?.name ?? '' }
}
