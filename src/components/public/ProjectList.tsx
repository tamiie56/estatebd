import { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEstate } from '../../context/EstateContext'
import { unitPrice, bdt } from '../../lib/format'
import { useT } from '../../prefs'
import Cover from './Cover'

export function useProjects() {
  const { state } = useEstate()
  return state.projects.map((p, i) => {
    const free = state.units.filter((u) => u.projectId === p.id && u.status === 'AVAILABLE')
    return {
      ...p,
      i,
      free: free.length,
      price: free.length ? Math.min(...free.map((u) => unitPrice(u, state.company))) : null,
    }
  })
}
export type ProjectItem = ReturnType<typeof useProjects>[number]

export const ranges: Record<string, [number, number]> = {
  'Under ৳2 crore': [0, 2e7],
  '৳2–5 crore': [2e7, 5e7],
  'Above ৳5 crore': [5e7, Infinity],
}
const filters: [string, string, string[]][] = [
  ['location', 'Location', ['Dhaka', 'Chattogram']],
  ['category', 'Property type', ['Residential', 'Commercial', 'Plot']],
  ['status', 'Status', ['Ongoing', 'Upcoming', 'Ready']],
  ['price', 'Price range', Object.keys(ranges)],
]

export function SearchBar({ className = '' }: { className?: string }) {
  const [q] = useSearchParams()
  const nav = useNavigate()
  const t = useT()
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    nav(`/projects?${new URLSearchParams(f as unknown as Record<string, string>)}`)
  }
  return (
    <form
      key={q.toString()}
      onSubmit={submit}
      className={`grid gap-3 rounded-lg bg-white p-4 text-ink sm:grid-cols-2 lg:grid-cols-5 ${className}`}
    >
      {filters.map(([name, label, opts]) => (
        <label key={name} className="text-xs font-semibold">
          {t(label)}
          <select name={name} defaultValue={q.get(name) ?? ''} className="field text-sm">
            <option value="">{t('Any')}</option>
            {opts.map((o) => (
              <option key={o} value={o}>
                {t(o)}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button className="btn self-end">{t('Search')}</button>
    </form>
  )
}

export function ProjectCards({ list }: { list: ProjectItem[] }) {
  const t = useT()
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((p) => (
        <Link
          key={p.id}
          to={`/projects/${p.id}`}
          className="group relative block overflow-hidden rounded-2xl bg-night text-white"
        >
          <Cover
            seed={p.i}
            alt={p.name}
            className="h-[28rem] transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900">
            {t(p.status)}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-2xl font-bold">{p.name}</h3>
            <p className="text-sm text-white/80">{p.location}</p>
            <p className="text-sm text-white/80">
              {t('Handover')} {p.handover}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/25 pt-4">
              <b>{p.price === null ? t('No units available') : `${t('From')} ${bdt(p.price)}`}</b>
              <span className="text-sm font-semibold underline underline-offset-4">{t('View Details')}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
