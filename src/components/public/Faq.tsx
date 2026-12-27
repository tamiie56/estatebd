export default function Faq({ title = 'Common questions', items }: { title?: string; items: [string, string][] }) {
  return (<section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[1fr_1.6fr]">
    <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
    <div className="divide-y divide-slate-300/60">
      {items.map(([q, a]) => <details key={q} className="group py-4">
        <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold">{q}<span aria-hidden className="text-growth transition-transform group-open:rotate-45">+</span></summary>
        <p className="mt-2 max-w-prose text-slate-600">{a}</p>
      </details>)}
    </div>
  </section>)
}
