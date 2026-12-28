import { FormEvent, useState } from 'react'
import { useEstate } from '../../context/EstateContext'
export default function LeadForm({ interest, unit, land }: { interest: string; unit?: string; land?: boolean }) {
  const { addLead } = useEstate()
  const [msg, setMsg] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    const ok = addLead({
      name: f.name,
      phone: f.phone,
      interest,
      unit,
      type: land ? 'Landowner JV' : f.type,
      note: land ? `${f.location}, ${f.size} katha, road ${f.road} ft. ${f.note}` : f.note,
    })
    setMsg(ok ? 'Request sent. Our sales team will call you.' : 'That unit is no longer available. Choose another.')
    if (ok) form.reset()
  }
  return (
    <form onSubmit={submit} className="grid gap-3 text-ink sm:grid-cols-2">
      <input name="name" required placeholder="Your name" className="field" />
      <input
        name="phone"
        required
        type="tel"
        pattern="(\+?88)?01[3-9][0-9]{8}"
        title="Bangladeshi mobile, e.g. 01712345678"
        placeholder="Mobile (01XXXXXXXXX)"
        className="field"
      />
      {land ? (
        <>
          <input name="location" required placeholder="Land location / mouza" className="field" />
          <input
            name="size"
            required
            type="number"
            min="1"
            step="any"
            placeholder="Land size (katha)"
            className="field"
          />
          <input name="road" required type="number" min="1" placeholder="Front road width (ft)" className="field" />
        </>
      ) : (
        <select name="type" className="field">
          <option>Site Visit</option>
          <option>Callback</option>
        </select>
      )}
      <input name="note" placeholder="Message or preferred time (optional)" className="field" />
      <button className="btn sm:col-span-2">Send request</button>
      {msg && (
        <p role="status" className="rounded bg-ice p-2 sm:col-span-2">
          {msg}
        </p>
      )}
    </form>
  )
}
