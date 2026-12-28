import { useEstate } from '../../context/EstateContext'
import DataTable from '../DataTable'
import Form from '../Form'
export default function Suppliers() {
  const { state: s, save } = useEstate()
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
  const rows = s.suppliers.map((v) => {
    const billed = sum(
      s.materialOrders.filter((o) => o.supplier === v.name && o.status === 'RECEIVED').map((o) => o.amount),
    )
    const paid = sum(s.supplierPayments.filter((p) => p.supplier === v.name).map((p) => p.paidAmount))
    return { ...v, totalBilled: billed, paidAmount: paid, dueAmount: billed - paid }
  })
  return (
    <>
      <DataTable title="Supplier due ledger (billed on goods receipt)" rows={rows} />
      <Form
        title="Add supplier"
        fields={[
          ['name', 'Name'],
          ['category', 'Category', ['Rod', 'Cement', 'Sand', 'Brick', 'Tiles', 'Lift', 'Generator']],
          ['phone', 'Phone'],
        ]}
        onSave={(v) => {
          if (s.suppliers.some((x) => x.name.toLowerCase() === v.name.toLowerCase()))
            return 'This supplier already exists.'
          save(`Supplier added: ${v.name}`, (st) => ({
            suppliers: [...st.suppliers, v as (typeof st.suppliers)[number]],
          }))
        }}
      />
      <Form
        title="Pay a supplier"
        fields={[
          ['supplier', 'Supplier', s.suppliers.map((x) => x.name)],
          ['project', 'Project', s.projects.map((p) => p.name)],
          ['paidAmount', 'Amount (৳)', 'number'],
          ['date', 'Date', 'date'],
          ['ref', 'Reference'],
        ]}
        onSave={({ project, ...v }) => {
          const due = rows.find((r) => r.name === v.supplier)?.dueAmount ?? 0
          if (v.paidAmount <= 0 || v.paidAmount > due) return `Enter an amount above zero and up to the due of ৳${due}.`
          save(`Paid supplier ${v.supplier}`, (st) => ({
            supplierPayments: [...st.supplierPayments, v as (typeof st.supplierPayments)[number]],
            expenses: [
              {
                projectId: st.projects.find((p) => p.name === project)!.id,
                category: 'Materials',
                amount: v.paidAmount,
                date: v.date,
                note: `${v.supplier} ${v.ref}`,
              },
              ...st.expenses,
            ],
          }))
        }}
      />
      <DataTable title="Purchase orders" rows={s.materialOrders.filter((o) => o.supplier)} />
    </>
  )
}
