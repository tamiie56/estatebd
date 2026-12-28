import { useEstate } from '../../context/EstateContext'
import { bdt } from '../../lib/format'
import Form from '../../components/Form'
import { today, isOpen, who } from './util'
const next: Record<string, string[]> = {
  PENDING: ['DEPOSITED', 'BOUNCED'],
  DEPOSITED: ['CLEARED', 'BOUNCED'],
  BOUNCED: ['DEPOSITED'],
}
export default function Cheques() {
  const { state: s, save } = useEstate()
  const open = s.installments.filter(isOpen)
  const label = (i: (typeof open)[number]) => `${i.bookingId} #${i.no} ${who(s, i.bookingId).unit} ${bdt(i.amount)}`
  const move = (n: number, status: string) => {
    const c = s.pdcs[n]
    const i = s.installments.find((x) => x.bookingId === c.bookingId && x.no === c.installmentNo)
    if (status === 'CLEARED' && (!i || !isOpen(i) || c.amount < i.amount))
      return alert('Cannot clear: the installment is already settled, or the cheque is smaller than it.')
    save(`Cheque ${c.chequeNo} ${status.toLowerCase()}`, (st) => ({
      pdcs: st.pdcs.map((x, k) => (k === n ? { ...x, status } : x)),
      ...(status === 'CLEARED' && i
        ? {
            installments: st.installments.map((x) =>
              x.bookingId === i.bookingId && x.no === i.no ? { ...x, status: 'PAID' } : x,
            ),
            receipts: [
              {
                id: `MR-${Date.now()}`,
                bookingId: i.bookingId,
                no: i.no,
                amount: i.amount,
                lateFee: 0,
                method: 'Cheque',
                ref: `${c.bank} ${c.chequeNo}`,
                date: today(),
              },
              ...st.receipts,
            ],
          }
        : {}),
    }))
  }
  return (
    <>
      <Form
        title="Register an advance cheque"
        fields={[
          ['item', 'Installment', open.map(label)],
          ['bank', 'Bank'],
          ['chequeNo', 'Cheque no.'],
          ['amount', 'Amount (৳)', 'number'],
          ['date', 'Deposit date', 'date'],
        ]}
        onSave={({ item, ...v }) => {
          const i = open.find((x) => label(x) === item)
          if (!i) return 'Select an unpaid installment.'
          if (v.amount < i.amount) return 'The cheque must cover the full installment.'
          if (s.pdcs.some((c) => c.bank === v.bank && c.chequeNo === v.chequeNo))
            return 'This cheque is already registered.'
          save(`Cheque registered ${v.chequeNo}`, (st) => ({
            pdcs: [
              ...st.pdcs,
              { ...v, bookingId: i.bookingId, installmentNo: i.no, status: 'PENDING' } as (typeof st.pdcs)[number],
            ],
          }))
        }}
      />
      {s.pdcs.map((c, n) => (
        <div
          key={n}
          className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded border bg-white p-3 text-sm"
        >
          <span>
            <b>
              {c.bank} {c.chequeNo}
            </b>
            , {bdt(c.amount)}, deposit {c.date}, {who(s, c.bookingId).unit} #{c.installmentNo}
          </span>
          <span className="flex gap-2">
            <b>{c.status}</b>
            {next[c.status]?.map((x) => (
              <button key={x} onClick={() => move(n, x)} className="text-brand underline">
                Mark {x.toLowerCase()}
              </button>
            ))}
          </span>
        </div>
      ))}
    </>
  )
}
