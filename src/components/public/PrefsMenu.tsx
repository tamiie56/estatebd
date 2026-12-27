import { ThemeToggle, LangToggle } from '../../prefs'
export default function PrefsMenu() {
  const btn = '[&>button]:grid [&>button]:h-9 [&>button]:min-w-[2.25rem] [&>button]:place-items-center [&>button]:rounded-full [&>button]:px-2 [&>button:hover]:bg-slate-400/20'
  return (<div className={`flex items-center gap-1 ${btn}`}><LangToggle /><ThemeToggle /></div>)
}
