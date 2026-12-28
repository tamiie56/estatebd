import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { seed, Role, User } from '../data/seed'
import { KEY, State, load } from '../lib/storage'
const log = (s: State, user: string, action: string): State => ({
  ...s,
  auditLogs: [{ at: new Date().toISOString(), user, action }, ...s.auditLogs].slice(0, 100),
})
function useStore() {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full */
    }
  }, [state])
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === KEY) setState(load())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  useEffect(() => {
    const expire = () =>
      setState((s) => {
        const old = s.holds.filter((h) => h.until <= Date.now())
        if (!old.length) return s
        return log(
          {
            ...s,
            holds: s.holds.filter((h) => !old.includes(h)),
            units: s.units.map((u) =>
              u.status === 'TEMP_LOCKED' && old.some((h) => h.unitId === u.id)
                ? { ...u, status: 'AVAILABLE' as const }
                : u,
            ),
          },
          'System',
          '48-hour hold expired',
        )
      })
    expire()
    const t = setInterval(expire, 30000)
    return () => clearInterval(t)
  }, [])
  const user = state.users.find((u) => u.id === state.sessionId) ?? null
  const start = (u: User, action: string) => setState((s) => log({ ...s, sessionId: u.id }, u.name, action))
  return {
    state,
    user,
    setState,
    login(email: string, password: string) {
      const u = state.users.find((x) => x.email === email.trim().toLowerCase() && x.password === password)
      if (u) start(u, 'Signed in')
      return u
    },
    signup(name: string, email: string, password: string) {
      const mail = email.trim().toLowerCase()
      if (state.users.some((x) => x.email === mail)) return null
      const u: User = { id: 'u' + Date.now(), name, email: mail, password, role: 'CLIENT' }
      setState((s) => log({ ...s, users: [...s.users, u], sessionId: u.id }, name, 'Signed up'))
      return u
    },
    switchRole(role: Role) {
      const u = state.users.find((x) => x.role === role)
      if (u) start(u, 'Demo role switch')
    },
    addLead(lead: {
      name: string
      phone: string
      interest: string
      type: string
      unit?: string
      note?: string
      budget?: number
    }) {
      if (lead.unit && state.units.find((x) => x.id === lead.unit)?.status !== 'AVAILABLE') return false
      setState((s) =>
        log(
          {
            ...s,
            leads: [
              {
                budget: 0,
                ...lead,
                id: `L${Date.now()}`,
                source: 'Website',
                followUp: new Date(Date.now() + 864e5).toISOString().slice(0, 10),
                stage: 'NEW',
              },
              ...s.leads,
            ],
          },
          lead.name,
          lead.type,
        ),
      )
      return true
    },
    save(action: string, patch: (s: State) => Partial<State>) {
      setState((s) => log({ ...s, ...patch(s) }, user?.name ?? 'System', action))
    },
    logout() {
      setState((s) => ({ ...s, sessionId: null }))
    },
    reset() {
      setState({ ...seed, sessionId: null })
    },
  }
}
const Ctx = createContext<ReturnType<typeof useStore> | null>(null)
export const EstateProvider = ({ children }: { children: ReactNode }) => (
  <Ctx.Provider value={useStore()}>{children}</Ctx.Provider>
)
export const useEstate = () => useContext(Ctx)!
