import { useState } from 'react'
import { heroVideo, heroPoster } from '../../data/photos'
export default function HeroVideo({
  poster = heroPoster,
  start = 0,
  file,
}: {
  poster?: string
  start?: number
  file?: string
}) {
  // a page's own video is used if the file exists, otherwise the home video
  const [src, setSrc] = useState(
    () => file ?? (window.matchMedia('(max-width: 767px)').matches ? '/videos/projects.mp4' : heroVideo),
  )
  const [auto] = useState(
    () =>
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData,
  )
  return (
    <>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        onError={() => setSrc(heroVideo)}
        poster={poster}
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = e.currentTarget.duration * (src === file ? 0 : start)
        }}
        autoPlay={auto}
        preload={auto ? 'auto' : 'none'}
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/40 to-night/50" />
    </>
  )
}
