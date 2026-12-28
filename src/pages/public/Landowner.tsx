import LeadForm from '../../components/public/LeadForm'
import PageHero from '../../components/public/PageHero'
import Points from '../../components/public/Points'
import Faq from '../../components/public/Faq'
import { landPhoto } from '../../data/photos'

export default function Landowner() {
  return (
    <>
      <PageHero
        title="Develop your land with us"
        text="You bring the land, we plan, finance and build. The finished space is shared as agreed."
        src={landPhoto}
      />
      <Points
        title="How a joint venture works"
        numbered
        items={[
          ['Share plot details', 'Send the location, size and front road width.'],
          ['Document check', 'We verify mouza, dag, khatiyan and mutation records.'],
          ['Agree the share', 'Unit share and signing money are discussed and written down.'],
          ['Build and hand over', 'Approval, construction and delivery of your units.'],
        ]}
      />
      <section className="bg-ice py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Keep these ready</h2>
            <ul className="mt-6 divide-y divide-slate-300/60">
              {[
                'Title deed and chain deeds',
                'CS, SA, RS and City khatiyan',
                'Mutation record',
                'Latest land tax receipt',
                'NID of all owners',
                'Power of attorney, if any',
              ].map((d) => (
                <li key={d} className="py-3 font-medium">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-2xl border bg-white p-6 sm:p-8">
            <h2 className="mb-5 text-2xl font-bold">Send land details</h2>
            <LeadForm interest="Landowner JV" land />
          </div>
        </div>
      </section>
      <Faq
        items={[
          [
            'How is the share decided?',
            'It depends on location, road width, plot size and market rate. It is written in the agreement.',
          ],
          ['What if there are several owners?', 'All owners, or their legal attorney, need to sign the agreement.'],
          ['Is signing money offered?', 'It can be, depending on the plot. It is discussed before the agreement.'],
        ]}
      />
    </>
  )
}
