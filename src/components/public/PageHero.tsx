import Cover from './Cover'
export default function PageHero({ title, text, src }: { title: string; text: string; src: string }) {
  return (<header className="relative overflow-hidden bg-night text-white">
    <Cover src={src} className="absolute inset-0 h-full opacity-50" />
    <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-transparent" />
    <div className="relative mx-auto max-w-site px-4 py-20 sm:py-28">
      <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
    </div>
  </header>)
}
