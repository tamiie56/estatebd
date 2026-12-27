export default function Cover({ seed = 0, className = 'h-48' }: { seed?: number; className?: string }) {
  return (<div aria-hidden className={`flex items-end justify-center gap-2 overflow-hidden bg-gradient-to-b from-sky-100 to-brand/30 ${className}`}>
    {[55, 80, 95, 65, 45].map((_, i, a) => <div key={i} className="w-1/6 border-b-8 border-growth bg-brand"
      style={{ height: `${a[(i + seed) % 5]}%`, backgroundImage: 'repeating-linear-gradient(transparent 0 10px,#ffffff55 10px 15px)' }} />)}
  </div>)
}
