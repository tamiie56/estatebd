import { ReactNode, useRef } from 'react'
const save = (name: string, type: string, text: string) => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}
const cell = (v: unknown) => {
  let t = String(v ?? '')
  if (typeof v === 'string' && /^[=+\-@]/.test(t)) t = "'" + t
  return `"${t.replace(/"/g, '""')}"`
}
export function Export({ name, rows }: { name: string; rows: object[] }) {
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))]
  const csv = () =>
    '\ufeff' +
    [
      cols.map(cell).join(','),
      ...rows.map((r) => cols.map((c) => cell((r as Record<string, unknown>)[c])).join(',')),
    ].join('\r\n')
  return (
    <div className="no-print mb-3 flex gap-3 text-sm font-semibold text-brand">
      <button className="underline" onClick={() => save(`${name}.csv`, 'text/csv', csv())}>
        Export CSV
      </button>
      <button
        className="underline"
        onClick={() => save(`${name}.json`, 'application/json', JSON.stringify(rows, null, 2))}
      >
        Export JSON
      </button>
    </div>
  )
}
export function Printable({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <>
      <div ref={ref}>{children}</div>
      <button
        className="btn no-print mb-8"
        onClick={() => {
          ref.current?.classList.add('print-target')
          window.addEventListener('afterprint', () => ref.current?.classList.remove('print-target'), { once: true })
          window.print()
        }}
      >
        {label}
      </button>
    </>
  )
}
