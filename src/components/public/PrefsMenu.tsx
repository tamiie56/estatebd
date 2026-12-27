import { useEffect, useRef } from 'react'
import { Settings2 } from 'lucide-react'
import { ThemeToggle, LangToggle } from '../../prefs'
export default function PrefsMenu() {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const close = (e: Event) => { if (ref.current && !ref.current.contains(e.target as Node)) ref.current.open = false }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])
  return (<details ref={ref} className="relative">
    <summary aria-label="Language and theme" title="Language and theme" className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full hover:bg-slate-400/20 [&::-webkit-details-marker]:hidden"><Settings2 size={19} /></summary>
    <div className="absolute right-0 z-50 mt-3 w-48 space-y-3 rounded-xl border bg-white p-4 text-sm text-ink shadow-xl">
      <div className="flex items-center justify-between">Language<LangToggle /></div>
      <div className="flex items-center justify-between">Theme<ThemeToggle /></div>
    </div>
  </details>)
}
