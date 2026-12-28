import { bdt } from '../lib/format'
const money = /amount|total|budget|spent|rent|charge|money|price/i
export default function DataTable({ title, rows }: { title: string; rows: object[] }) {
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))].filter((c) => c !== 'password')
  return (
    <section className="card mb-5 overflow-hidden rounded-lg border bg-white">
      <h2 className="border-b px-4 py-3 text-sm font-semibold">{title}</h2>
      <div className="overflow-x-auto">
        {!rows.length ? (
          <p className="p-4 text-slate-500">No records yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-brand/5">
              <tr>
                {cols.map((c) => (
                  <th key={c} className="px-3 py-2 capitalize">
                    {c.replace(/([A-Z])/g, ' $1')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t">
                  {cols.map((c) => {
                    const v = (r as Record<string, unknown>)[c]
                    return (
                      <td key={c} className="whitespace-nowrap px-3 py-2">
                        {typeof v === 'number' && money.test(c) && !/qty/i.test(c) ? bdt(v) : String(v ?? '—')}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
