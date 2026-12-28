import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Users } from 'lucide-react'
import { useEstate } from '../context/EstateContext'
import { home } from '../lib/format'
import { Role } from '../data/seed'
export default function RoleSwitcher() {
  const [open, setOpen] = useState(false)
  const { switchRole, reset, user } = useEstate()
  const nav = useNavigate()
  const { pathname } = useLocation()
  if (
    ['/', '/landowner', '/ongoing', '/ready-flats', '/about', '/contact', '/book-visit'].includes(pathname) ||
    pathname.startsWith('/projects')
  )
    return null
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="w-52 rounded-lg bg-night p-2 text-sm text-white shadow-xl">
          {(Object.keys(home) as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => {
                switchRole(r)
                nav(home[r])
                setOpen(false)
              }}
              className={`block w-full rounded px-3 py-2 text-left hover:bg-white/10 ${user?.role === r ? 'text-growth' : ''}`}
            >
              {r.replace('_', ' ')}
            </button>
          ))}
          <button
            onClick={() => {
              reset()
              nav('/')
              setOpen(false)
            }}
            className="block w-full border-t border-white/10 px-3 py-2 text-left text-slate-400"
          >
            Reset demo data
          </button>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn flex items-center gap-2 shadow-lg">
        <Users size={18} />
        Demo roles
      </button>
    </div>
  )
}
