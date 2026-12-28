import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { heroVideo, heroPoster } from '../../data/photos'
export default function HeroVideo({ poster = heroPoster, start = 0, button = 'top-24', file }: { poster?: string; start?: number; button?: string; file?: string }) {
  // a page's own video is used if the file exists, otherwise the home video
  const [src, setSrc] = useState(file ?? heroVideo)
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData)
  const [auto] = useState(playing)
  return (<>
    <video ref={ref} className="absolute inset-0 h-full w-full object-cover" src={src} onError={() => setSrc(heroVideo)} poster={poster}
      onLoadedMetadata={e => { e.currentTarget.currentTime = e.currentTarget.duration * (src === file ? 0 : start) }} autoPlay={auto} preload={auto ? 'auto' : 'none'} muted loop playsInline aria-hidden />
    <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/40 to-night/50" />
    <button className={`absolute right-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-night/30 text-white ${button}`} aria-label={playing ? 'Pause video' : 'Play video'}
      onClick={() => { if (playing) ref.current?.pause(); else ref.current?.play(); setPlaying(!playing) }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
  </>)
}
