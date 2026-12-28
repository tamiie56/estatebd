import { seed, EstateData } from '../data/seed'

// loads saved demo data and upgrades records saved by older versions
export const KEY = 'estatebd:v1'
export type State = EstateData & { sessionId: string | null }
export const load = (): State => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const d = JSON.parse(raw) as State
      const fresh = seed.projects.filter((p) => !d.projects.some((x) => x.id === p.id)).map((p) => p.id)
      d.projects = [...d.projects, ...seed.projects.filter((p) => fresh.includes(p.id))]
      d.units = [...d.units, ...seed.units.filter((u) => fresh.includes(u.projectId))]
      d.landRecords = [...d.landRecords, ...seed.landRecords.filter((l) => fresh.includes(l.projectId))]
      return {
        ...seed,
        ...d,
        parkingSlots: [
          ...(d.parkingSlots ?? []),
          ...seed.parkingSlots.filter(
            (x) => !d.parkingSlots?.some((p) => p.projectId === x.projectId && p.code === x.code),
          ),
        ],
        pdcs: d.pdcs.map((c) => ({
          ...c,
          installmentNo: c.installmentNo ?? 4,
          status: c.status === 'HELD' ? 'PENDING' : c.status,
        })),
        leads: d.leads
          .map((l, i) => ({
            ...l,
            id: l.id ?? `L${i}`,
            source: l.source ?? 'Website',
            followUp: l.followUp ?? '',
            stage: l.stage.toUpperCase().replace(' ', '_'),
          }))
          .concat(
            seed.leads.filter((x) => x.id.startsWith('demo') && !d.leads.some((l) => l.id === x.id)) as typeof d.leads,
          ),
        bookings: d.bookings.map((b) => (b.id === 'b1' ? { salesId: 'u2', ...b } : b)),
        landRecords: d.landRecords.map((l) => ({
          ...seed.landRecords.find((x) => x.projectId === l.projectId)!,
          ...l,
        })),
        projects: d.projects.map((p) => ({ ...seed.projects.find((x) => x.id === p.id)!, ...p })),
      }
    }
  } catch {
    /* use seed */
  }
  return { ...seed, sessionId: null }
}
