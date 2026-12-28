import { useState } from 'react'
import { useEstate } from '../../context/EstateContext'
import DataTable from '../../components/DataTable'
import Form from '../../components/Form'
export default function Legal() {
  const { state: s, save } = useEstate()
  const [unitId, setUnit] = useState('')
  const [kind, setKind] = useState('Allotment Letter')
  const soon = new Date(Date.now() + 60 * 864e5).toLocaleDateString('en-CA')
  const booked = s.bookings.filter((b) => b.status !== 'CANCELLED')
  const b = booked.find((x) => x.unitId === unitId)
  const signed = s.handoverList.find((h) => h.unitId === unitId)?.signedOn
  const u = s.units.find((x) => x.id === unitId)
  const p = s.projects.find((x) => x.id === u?.projectId)
  const buyer = b?.buyerName ?? s.users.find((x) => x.id === b?.clientId)?.name
  return (
    <>
      <Form
        title="Add or update a project approval"
        fields={[
          ['project', 'Project', s.projects.map((x) => x.name)],
          ['kind', 'Approval', ['RAJUK Plan Pass', 'Fire License', 'DoE Clearance', 'Utility Sanction']],
          ['refNo', 'Reference no.'],
          ['expiry', 'Expiry date', 'date'],
          ['status', 'Status', ['PENDING', 'APPROVED']],
        ]}
        onSave={({ project, ...v }) => {
          const projectId = s.projects.find((x) => x.name === project)!.id
          save(`${v.kind} saved: ${project}`, (st) => ({
            approvals: [
              ...st.approvals.filter((a) => !(a.projectId === projectId && a.kind === v.kind)),
              { ...v, projectId } as (typeof st.approvals)[number],
            ],
          }))
        }}
      />
      <DataTable
        title="Approvals (renewal due within 60 days or expired)"
        rows={s.approvals.map(({ projectId, ...a }) => ({
          project: s.projects.find((x) => x.id === projectId)?.name,
          ...a,
          status: a.status === 'APPROVED' && a.expiry <= soon ? 'RENEWAL_DUE' : a.status,
        }))}
      />
      <Form
        title="Deed registration and mutation"
        fields={[
          ['unitId', 'Booked unit', booked.map((x) => x.unitId)],
          ['deedAmount', 'Deed value (৳)', 'number'],
          ['stampDutyAmount', 'Stamp duty (৳)', 'number'],
          ['regFeeAmount', 'Registration fee (৳)', 'number'],
          ['registryDate', 'Sub-registry date', 'date'],
          ['mutation', 'Mutation', ['Not applied', 'Pending', 'Done']],
          ['delivery', 'Deed delivery', ['Pending', 'Received from registry', 'Delivered to buyer']],
        ]}
        onSave={(v) =>
          save(`Deed record saved: ${v.unitId}`, (st) => ({
            deeds: [...st.deeds.filter((d) => d.unitId !== v.unitId), v as (typeof st.deeds)[number]],
          }))
        }
      />
      <DataTable title="Deed tracker" rows={s.deeds} />
      <div className="grid gap-3 sm:grid-cols-2">
        <select aria-label="Document" value={kind} onChange={(e) => setKind(e.target.value)} className="field">
          <option>Allotment Letter</option>
          <option>Handover Certificate</option>
        </select>
        <select aria-label="Unit" value={unitId} onChange={(e) => setUnit(e.target.value)} className="field">
          <option value="">Select booked unit</option>
          {booked.map((x) => (
            <option key={x.id}>{x.unitId}</option>
          ))}
        </select>
      </div>
      {b &&
        u &&
        p &&
        (kind === 'Handover Certificate' && !signed ? (
          <p className="mt-3">Complete the handover checklist for this unit first.</p>
        ) : (
          <>
            <div className="receipt mt-3 space-y-3 rounded-lg border bg-white p-8">
              <img src="/logo.png" alt="EstateBD" className="h-20" />
              <p>
                {s.company.address}, {s.company.phone}
              </p>
              <h2 className="text-xl font-bold">{kind}</h2>
              <p>Date: {new Date().toLocaleDateString('en-GB')}</p>
              <p>
                {kind === 'Allotment Letter'
                  ? `We confirm the allotment of unit ${unitId} to ${buyer}.`
                  : `We certify that possession of unit ${unitId} was handed over to ${buyer} on ${signed}.`}
              </p>
              <p>
                Project: {p.name}, {p.location}. Floor {u.floor}, {u.size} sqft.
              </p>
              {kind === 'Allotment Letter' && (
                <p>
                  Total price: ৳{b.total.toLocaleString('en-IN')}. Booking date: {b.date}. Terms follow the signed
                  agreement.
                </p>
              )}
              <p className="flex justify-between pt-16">
                <span>Buyer signature</span>
                <span>Authorised signature</span>
              </p>
            </div>
            <button className="btn no-print mt-3" onClick={() => window.print()}>
              Print
            </button>
          </>
        ))}
    </>
  )
}
