import LeadForm from '../../components/public/LeadForm'
export default function Landowner() {
  return (<main className="mx-auto max-w-2xl px-4 py-14">
    <h1 className="text-3xl font-extrabold text-brand">Develop your land with us</h1>
    <p className="mb-6 mt-3">Tell us about your plot. We will discuss the joint venture share after checking the mouza, dag and khatiyan records.</p>
    <LeadForm interest="Landowner JV" land />
  </main>)
}
