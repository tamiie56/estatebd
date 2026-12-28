import { useState } from 'react'
import { exteriors } from '../../data/photos'
export default function Cover({
  seed = 0,
  src,
  className = 'h-48',
  alt = '',
}: {
  seed?: number
  src?: string
  className?: string
  alt?: string
}) {
  const url = src ?? exteriors[seed % exteriors.length]
  const [failed, setFailed] = useState('')
  if (failed === url) return <div aria-hidden className={`bg-gradient-to-b from-sky-200 to-brand ${className}`} />
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(url)}
      className={`w-full object-cover ${className}`}
    />
  )
}
