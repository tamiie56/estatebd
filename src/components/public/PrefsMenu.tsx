import { ThemeToggle, LangToggle } from '../../prefs'
export default function PrefsMenu() {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <LangToggle />
      <div className="grid h-9 w-9 place-items-center rounded-full hover:bg-slate-400/20">
        <ThemeToggle />
      </div>
    </div>
  )
}
