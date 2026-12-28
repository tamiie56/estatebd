import { Export } from '../../components/Tools'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import Form from '../../components/Form'
const stages = ['NEW', 'CONTACTED', 'SITE_VISIT', 'NEGOTIATION', 'BOOKED', 'LOST']
const sources = ['Facebook', 'Property Fair', 'Website', 'Walk-in', 'Referral']
export default function Pipeline() {
  const { state: s, save } = useEstate()
  const [source, setSource] = useState('')
  const today = new Date().toLocaleDateString('en-CA')
  const list = s.leads.filter((l) => !source || l.source === source)
  const late = (l: (typeof list)[number]) => !!l.followUp && l.followUp < today && !['BOOKED', 'LOST'].includes(l.stage)
  const update = (id: string, patch: object, what: string) =>
    save(what, (st) => ({ leads: st.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)) }))
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-red-600">{s.leads.filter(late).length} overdue follow-ups</p>
        <label className="flex items-center gap-2 text-sm">
          Source{' '}
          <select value={source} onChange={(e) => setSource(e.target.value)} className="field !w-44">
            <option value="">All</option>
            {sources.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mb-6 grid items-start gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,12.5rem),1fr))]">
        {stages.map((stage) => (
          <section key={stage} className="min-w-0 rounded-xl bg-slate-100 p-2">
            <h2 className="px-1 py-1 text-sm font-bold capitalize">
              {stage.replace('_', ' ').toLowerCase()} ({list.filter((l) => l.stage === stage).length})
            </h2>
            {list
              .filter((l) => l.stage === stage)
              .map((l) => (
                <article
                  key={l.id}
                  className={`mt-2 space-y-1 break-words rounded-lg border bg-white p-2 text-xs ${late(l) ? 'border-red-500' : ''}`}
                >
                  <p className="text-sm font-bold">{l.name}</p>
                  <p>
                    <a href={`tel:${l.phone}`} className="text-brand underline">
                      {l.phone}
                    </a>
                    , {l.source}
                  </p>
                  <p>
                    {s.projects.find((p) => p.id === l.interest)?.name ?? l.interest} {l.unit}
                  </p>
                  {l.budget > 0 && <p>Budget {bdt(l.budget)}</p>}
                  {l.note && (
                    <p>
                      {l.type}: {l.note}
                    </p>
                  )}
                  <label className="block">
                    Follow-up {late(l) && <b className="text-red-600">overdue</b>}
                    <input
                      type="date"
                      value={l.followUp}
                      onChange={(e) => update(l.id, { followUp: e.target.value }, `Follow-up set: ${l.name}`)}
                      className="field"
                    />
                  </label>
                  {l.stage !== 'BOOKED' && (
                    <>
                      <select
                        aria-label="Stage"
                        value={l.stage}
                        onChange={(e) => update(l.id, { stage: e.target.value }, `Lead moved: ${l.name}`)}
                        className="field"
                      >
                        {stages
                          .filter((x) => x !== 'BOOKED')
                          .map((x) => (
                            <option key={x} value={x}>
                              {x.replace('_', ' ')}
                            </option>
                          ))}
                      </select>
                      <Link to={`/sales/new-booking?lead=${l.id}`} className="block font-semibold text-brand underline">
                        Book a unit
                      </Link>
                    </>
                  )}
                </article>
              ))}
          </section>
        ))}
      </div>
      <Export name="leads" rows={list} />
      <Form
        title="Add lead"
        fields={[
          ['name', 'Name'],
          ['phone', 'Phone'],
          ['interest', 'Project', s.projects.map((p) => p.name)],
          ['source', 'Source', sources],
          ['followUp', 'Follow-up date', 'date'],
          ['budget', 'Budget (৳)', 'number'],
        ]}
        onSave={(v) =>
          save(`Lead added: ${v.name}`, (st) => ({
            leads: [
              {
                ...v,
                interest: s.projects.find((p) => p.name === v.interest)?.id ?? '',
                id: `L${Date.now()}`,
                stage: 'NEW',
              } as (typeof st.leads)[number],
              ...st.leads,
            ],
          }))
        }
      />
    </>
  )
}
