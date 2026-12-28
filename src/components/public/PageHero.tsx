import { useLocation } from 'react-router-dom'
import HeroVideo from './HeroVideo'
// each page starts the video at a different point, so the banners do not look identical
const starts: Record<string, number> = {
  '/projects': 0.12,
  '/ongoing': 0.25,
  '/ready-flats': 0.38,
  '/landowner': 0.5,
  '/about': 0.62,
  '/contact': 0.74,
  '/book-visit': 0.86,
}
export default function PageHero({ title, text }: { title: string; text: string; src: string }) {
  const { pathname } = useLocation()
  return (
    <header className="relative overflow-hidden bg-night text-white">
      <HeroVideo
        key={pathname}
        file={`/videos${pathname}.mp4`}
        poster={`/videos${pathname}.jpg`}
        start={starts[pathname] ?? 0}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/40 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
      </div>
    </header>
  )
}
