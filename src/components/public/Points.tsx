export default function Points({
  title,
  items,
  numbered,
  className = '',
}: {
  title: string
  items: [string, string][]
  numbered?: boolean
  className?: string
}) {
  return (
    <section className={`py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold tracking-tight">{title}</h2>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([head, text], i) => (
            <div key={head}>
              <h3 className="text-lg font-bold">
                {numbered ? `${i + 1}. ` : ''}
                {head}
              </h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
