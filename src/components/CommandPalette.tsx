import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useEstate } from '../context/EstateContext'
import { home } from '../lib/format'
type Item = { kind: string; label: string; to: string; find?: string }
const pages: Record<string, string[]> = {
  ADMIN: ['', 'land', 'projects', 'legal', 'hr', 'suppliers', 'messages', 'settings'],
  SALES: ['', 'holds', 'new-booking', 'commission'],
  ACCOUNTS: ['', 'cheques', 'cancel', 'pnl'],
  ENGINEER: ['', 'suppliers'],
  PROPERTY_MANAGER: [''],
  CLIENT: [''],
}
export default function CommandPalette() {
  const { state: s, user } = useEstate()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [n, setN] = useState(0)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
        setQ('')
        setN(0)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  if (!user) return null
  const role = user.role,
    admin = role === 'ADMIN',
    client = role === 'CLIENT'
  const mine = s.bookings.filter((b) => !client || b.clientId === user.id)
  const ids = mine.map((b) => b.id)
  const items: Item[] = (admin ? Object.keys(pages).filter((r) => r !== 'CLIENT') : [role]).flatMap((r) =>
    pages[r].map((p) => {
      const to = home[r as typeof role] + (p ? `/${p}` : '')
      return { kind: 'Page', label: to, to }
    }),
  )
  items.push(
    ...s.projects.map((p) => ({ kind: 'Project', label: `${p.name}, ${p.location}`, to: `/projects/${p.id}` })),
  )
  items.push(
    ...s.units
      .filter((u) => !client || mine.some((b) => b.unitId === u.id))
      .map((u) => ({
        kind: 'Unit',
        label: `${u.id} ${u.status}`,
        to: admin ? `/admin/projects?p=${u.projectId}&u=${u.id}` : client ? '/client' : `/projects/${u.projectId}`,
      })),
  )
  if (admin || role === 'SALES')
    items.push(...s.leads.map((l) => ({ kind: 'Lead', label: `${l.name} ${l.phone}`, to: '/sales', find: l.name })))
  if (admin || role === 'ACCOUNTS') {
    items.push(
      ...mine.map((b) => ({
        kind: 'Buyer',
        label: `${b.buyerName ?? s.users.find((u) => u.id === b.clientId)?.name} ${b.unitId}`,
        to: '/accounts',
        find: b.unitId,
      })),
    )
    items.push(
      ...s.pdcs.map((c) => ({
        kind: 'Cheque',
        label: `${c.bank} ${c.chequeNo} ${c.status}`,
        to: '/accounts/cheques',
        find: c.chequeNo,
      })),
    )
  }
  if (admin || role === 'ACCOUNTS' || client)
    items.push(
      ...s.installments
        .filter((i) => ids.includes(i.bookingId))
        .map((i) => ({
          kind: 'Installment',
          label: `${i.bookingId} #${i.no} due ${i.due} ${i.status}`,
          to: client ? '/client' : '/accounts',
          find: i.due,
        })),
    )
  const list = items.filter((i) => `${i.kind} ${i.label}`.toLowerCase().includes(q.toLowerCase())).slice(0, 10)
  const go = (i?: Item) => {
    if (!i) return
    setOpen(false)
    nav(i.to)
    if (i.find)
      setTimeout(() => {
        const el = [...document.querySelectorAll<HTMLElement>('main tr, main article, main p, main div.rounded')].find(
          (x) => x.textContent?.includes(i.find!),
        )
        el?.scrollIntoView({ block: 'center' })
        el?.classList.add('ring-4')
        setTimeout(() => el?.classList.remove('ring-4'), 2000)
      }, 150)
  }
  return (
    <>
      <button
        aria-label="Search (Ctrl or Cmd + K)"
        className="ml-auto"
        onClick={() => {
          setOpen(true)
          setQ('')
          setN(0)
        }}
      >
        <Search size={20} />
      </button>
      {open && (
        <div className="no-print fixed inset-0 z-[60] bg-night/60 p-4" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-label="Quick search"
            className="mx-auto mt-16 max-w-lg rounded-lg bg-white p-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              value={q}
              placeholder="Search units, leads, buyers, pages"
              className="field"
              onChange={(e) => {
                setQ(e.target.value)
                setN(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') setN(Math.min(n + 1, list.length - 1))
                if (e.key === 'ArrowUp') setN(Math.max(n - 1, 0))
                if (e.key === 'Enter') go(list[n])
              }}
            />
            {list.map((i, k) => (
              <button
                key={k}
                onClick={() => go(i)}
                className={`block w-full rounded p-2 text-left text-sm ${k === n ? 'bg-brand/15' : ''}`}
              >
                <b>{i.kind}</b> {i.label}
              </button>
            ))}
            {!list.length && <p className="p-2 text-sm">No matches.</p>}
          </div>
        </div>
      )}
    </>
  )
}
