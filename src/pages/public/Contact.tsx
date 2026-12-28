import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useEstate } from '../../context/EstateContext'
import { interiors } from '../../data/photos'
import PageHero from '../../components/public/PageHero'
import LeadForm from '../../components/public/LeadForm'
import Faq from '../../components/public/Faq'

export default function Contact() {
  const {
    state: { company },
  } = useEstate()
  const rows = [
    [Phone, 'Call us', company.phone, `tel:${company.phone.replace(/[^+\d]/g, '')}`],
    [Mail, 'Email', company.email, `mailto:${company.email}`],
    [
      MapPin,
      'Office',
      company.address,
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`,
    ],
  ] as const
  return (
    <>
      <PageHero title="Contact us" text="Ask about a unit, a payment plan or a joint venture." src={interiors[1]} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="divide-y divide-slate-300/60">
          {rows.map(([Icon, label, value, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="flex gap-4 py-6 hover:text-brand"
            >
              <Icon className="text-growth" />
              <span>
                <span className="block text-sm text-slate-500">{label}</span>
                <b className="text-lg">{value}</b>
              </span>
            </a>
          ))}
          <p className="py-6 text-slate-600">
            Have land to develop?{' '}
            <Link to="/landowner" className="font-semibold text-brand underline">
              Send land details
            </Link>
          </p>
        </div>
        <div className="rounded-2xl border bg-white p-6 sm:p-8">
          <h2 className="mb-5 text-2xl font-bold">Send a message</h2>
          <LeadForm interest="General" />
        </div>
      </section>
      <Faq
        items={[
          ['When will someone call me?', 'The sales team follows up on new requests, usually the next working day.'],
          [
            'I am already a client. Where do I check my payments?',
            'Sign in to the client portal to see your schedule and receipts.',
          ],
        ]}
      />
    </>
  )
}
