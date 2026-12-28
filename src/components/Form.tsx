import { FormEvent } from 'react'
export type Field = [key: string, label: string, type?: 'number' | 'date' | 'email' | string[]]
type V = Record<string, any>
export default function Form({
  title,
  fields,
  initial = {},
  onSave,
}: {
  title: string
  fields: Field[]
  initial?: V
  onSave: (v: V) => string | void
}) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget,
      data = new FormData(form)
    const v = Object.fromEntries(
      fields.map(([k, , t]) => [k, t === 'number' ? Number(data.get(k)) : String(data.get(k)).trim()]),
    )
    const error = onSave(v)
    if (error) alert(error)
    else form.reset()
  }
  return (
    <form onSubmit={submit} className="mb-8 grid gap-3 rounded-lg border bg-white p-4 sm:grid-cols-3">
      <h2 className="font-bold sm:col-span-3">{title}</h2>
      {fields.map(([k, label, t]) => (
        <label key={k} className="text-xs font-semibold">
          {label}
          {Array.isArray(t) ? (
            <select name={k} defaultValue={initial[k]} className="field">
              {t.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              name={k}
              type={t ?? 'text'}
              min={t === 'number' ? 0 : undefined}
              step="any"
              required
              defaultValue={initial[k]}
              className="field"
            />
          )}
        </label>
      ))}
      <button className="btn self-end">Save</button>
    </form>
  )
}
