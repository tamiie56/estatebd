import { Printable } from '../../components/Tools'
import { FormEvent, useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import { Route, Routes } from 'react-router-dom'
import Suppliers from '../../components/shared/Suppliers'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
const shrink = async (file: File) => {
  const img = await createImageBitmap(file),
    c = document.createElement('canvas')
  const k = Math.min(1, 640 / img.width)
  c.width = img.width * k
  c.height = img.height * k
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.6)
}
function Site() {
  const { state: s, save } = useEstate()
  const [pid, setPid] = useState('p1')
  const materials = s.materials.filter((m) => m.projectId === pid)
  const orders = s.materialOrders.filter((o) => o.projectId === pid)
  const qty = (name: string, statuses: string[]) =>
    orders.filter((o) => o.material === name && statuses.includes(o.status)).reduce((a, o) => a + o.qty, 0)
  const approved = orders.filter((o) => o.status === 'APPROVED').map((o) => o.id)
  const patch = (id: string, p: object, what: string) =>
    save(what, (st) => ({ materialOrders: st.materialOrders.map((o) => (o.id === id ? { ...o, ...p } : o)) }))
  const post = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget,
      f = new FormData(form)
    let photo = ''
    try {
      const file = f.get('photo') as File
      if (file.size) photo = await shrink(file)
    } catch {
      return alert('That photo could not be read. Use a JPG or PNG.')
    }
    save('Site progress posted', (st) => ({
      siteUpdates: [
        {
          id: `S${Date.now()}`,
          projectId: pid,
          date: new Date().toLocaleDateString('en-CA'),
          phase: String(f.get('phase')),
          progress: Number(f.get('progress')),
          note: String(f.get('note')),
          photo,
        },
        ...st.siteUpdates,
      ],
    }))
    form.reset()
  }
  return (
    <>
      <label className="mb-4 block font-semibold">
        Project
        <select value={pid} onChange={(e) => setPid(e.target.value)} className="field">
          {s.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <DataTable
        title="BOQ budget vs actual"
        rows={materials.map((m) => ({
          material: `${m.material} (${m.uom})`,
          budgetQty: m.budgetQty,
          receivedQty: qty(m.material, ['RECEIVED']),
          budgetAmount: m.budgetQty * m.rate,
          actualAmount: orders
            .filter((o) => o.material === m.material && o.status === 'RECEIVED')
            .reduce((a, o) => a + o.amount, 0),
        }))}
      />
      <Form
        key={`b${pid}`}
        title="Set a BOQ line"
        fields={[
          ['material', 'Material', ['Cement', 'Rod', 'Sand', 'Brick', 'Tiles']],
          ['uom', 'Unit'],
          ['budgetQty', 'Budget quantity', 'number'],
          ['rate', 'Rate (৳)', 'number'],
        ]}
        onSave={(v) =>
          save(`BOQ updated: ${v.material}`, (st) => ({
            materials: [
              ...st.materials.filter((m) => !(m.projectId === pid && m.material === v.material)),
              { ...v, projectId: pid } as (typeof st.materials)[number],
            ],
          }))
        }
      />
      {materials.length > 0 && (
        <Form
          key={`r${pid}`}
          title="Material requisition"
          fields={[
            ['material', 'Material', materials.map((m) => m.material)],
            ['qty', 'Quantity', 'number'],
          ]}
          onSave={(v) => {
            if (v.qty <= 0) return 'Enter a quantity above zero.'
            const m = materials.find((x) => x.material === v.material)!
            const over = qty(m.material, ['PENDING_ADMIN', 'APPROVED', 'ORDERED', 'RECEIVED']) + v.qty > m.budgetQty
            save('Requisition raised', (st) => ({
              materialOrders: [
                {
                  id: `MR-${Date.now()}`,
                  projectId: pid,
                  material: m.material,
                  qty: v.qty,
                  status: over ? 'PENDING_ADMIN' : 'APPROVED',
                  overBudget: over ? 'Yes' : 'No',
                  supplier: '',
                  amount: 0,
                },
                ...st.materialOrders,
              ],
            }))
            if (over) alert('This exceeds the BOQ budget and was sent to Admin for approval.')
          }}
        />
      )}
      {approved.length > 0 && (
        <Form
          key={approved.join()}
          title="Issue purchase order"
          fields={[
            ['id', 'Approved requisition', approved],
            ['supplier', 'Supplier', s.suppliers.map((x) => x.name)],
            ['amount', 'PO amount (৳)', 'number'],
          ]}
          onSave={(v) =>
            patch(v.id, { supplier: v.supplier, amount: v.amount, status: 'ORDERED' }, `PO issued for ${v.id}`)
          }
        />
      )}
      {orders
        .filter((o) => o.status === 'ORDERED')
        .map((o) => (
          <p key={o.id} className="mb-2 text-sm">
            {o.id}: {o.qty} {o.material} from {o.supplier}, {bdt(o.amount)}{' '}
            <button
              className="ml-2 text-brand underline"
              onClick={() => patch(o.id, { status: 'RECEIVED' }, `GRN received ${o.id}`)}
            >
              Receive into stock (GRN)
            </button>
          </p>
        ))}
      <DataTable title="Requisitions, purchase orders and receipts" rows={orders} />
      <Form
        key={`ra${pid}`}
        title="Contractor RA bill"
        initial={{ security: 5, ait: 5, vat: 7.5 }}
        fields={[
          ['contractor', 'Contractor'],
          ['value', 'Contract value (৳)', 'number'],
          ['progress', 'Total work done %', 'number'],
          ['security', 'Security deposit %', 'number'],
          ['ait', 'AIT %', 'number'],
          ['vat', 'VAT %', 'number'],
        ]}
        onSave={(v) => {
          const before = s.contractorBills.filter((b) => b.projectId === pid && b.contractor === v.contractor) as {
            grossAmount?: number
          }[]
          const gross = Math.round((v.value * v.progress) / 100 - before.reduce((a, b) => a + (b.grossAmount ?? 0), 0))
          if (v.progress > 100 || gross <= 0) return 'Progress must be at most 100% and above what is already billed.'
          const cut = (p: number) => Math.round((gross * p) / 100)
          const bill = {
            contractor: v.contractor,
            raBill: `RA-${Date.now().toString().slice(-6)}`,
            projectId: pid,
            amount: gross - cut(v.security) - cut(v.ait) - cut(v.vat),
            status: 'SUBMITTED',
            progress: v.progress,
            grossAmount: gross,
            securityAmount: cut(v.security),
            aitAmount: cut(v.ait),
            vatAmount: cut(v.vat),
          }
          save(`${bill.raBill} submitted`, (st) => ({ contractorBills: [bill, ...st.contractorBills] }))
        }}
      />
      <Printable label="Print RA bills">
        <DataTable
          title="RA bills (amount is net payable)"
          rows={s.contractorBills.filter((b) => b.projectId === pid)}
        />
      </Printable>
      <form onSubmit={post} className="grid gap-3 rounded-lg border bg-white p-4 sm:grid-cols-2">
        <h2 className="font-bold sm:col-span-2">Daily site progress</h2>
        <select name="phase" aria-label="Phase" className="field">
          {['Piling', 'Foundation', 'Structure', 'Brickwork', 'Finishing', 'Handover'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <input
          name="progress"
          type="number"
          min="0"
          max="100"
          required
          placeholder="Phase progress %"
          className="field"
        />
        <input name="note" required placeholder="What was done today" className="field" />
        <input name="photo" type="file" accept="image/*" className="field" />
        <button className="btn sm:col-span-2">Post update</button>
      </form>
    </>
  )
}
export default function Page() {
  return (
    <>
      <Routes>
        <Route index element={<Site />} />
        <Route path="suppliers" element={<Suppliers />} />
      </Routes>
    </>
  )
}
