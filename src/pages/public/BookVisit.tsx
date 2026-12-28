import { exteriors, visitPhoto } from '../../data/photos'
import { useT } from '../../prefs'
import PageHero from '../../components/public/PageHero'
import LeadForm from '../../components/public/LeadForm'
import Cover from '../../components/public/Cover'
import Points from '../../components/public/Points'

export default function BookVisit() {
  const t = useT()
  return (
    <>
      <PageHero
        title={t('Book a visit')}
        text="Leave your number and our sales team will arrange a time."
        src={exteriors[1]}
      />
      <section id="visit" className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-20 md:grid-cols-2">
        <Cover src={visitPhoto} className="h-[28rem] rounded-2xl" />
        <div>
          <h2 className="mb-6 text-3xl font-bold tracking-tight">Your details</h2>
          <LeadForm interest="General" />
        </div>
      </section>
      <Points
        title="What happens next"
        numbered
        className="bg-ice"
        items={[
          ['We call you', 'We confirm the project, date and time.'],
          ['Site tour', 'See the building, the units and the surroundings.'],
          ['Price discussion', 'Get the unit price and payment schedule.'],
          ['You decide', 'Book only when you are ready.'],
        ]}
      />
    </>
  )
}
