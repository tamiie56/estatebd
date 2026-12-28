import { Role } from '../data/seed'

export const bdt = (n: number) => '৳' + n.toLocaleString('en-IN')
export const unitPrice = (
  u: { size: number; pricePerSqft: number; parking: number },
  c: { utility: number; parkingCharge: number },
) => u.size * u.pricePerSqft + c.utility + u.parking * c.parkingCharge
export const home: Record<Role, string> = {
  ADMIN: '/admin',
  SALES: '/sales',
  ACCOUNTS: '/accounts',
  ENGINEER: '/engineer',
  PROPERTY_MANAGER: '/property-manager',
  CLIENT: '/client',
}
