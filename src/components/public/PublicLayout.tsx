import { useT, ThemeToggle, LangToggle } from '../../prefs'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { useEstate, home } from '../../context/EstateContext'
const links = [['Home','/'],['Projects','/#projects'],['Ongoing','/?status=Ongoing#projects'],['Ready Flats','/?status=Ready#projects'],['Landowner/JV','/landowner'],['Contact','#contact']]
export default function PublicLayout() {
  const { user, logout, state: { company } } = useEstate()
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const home_ = loc.pathname === '/'
  const clear = home_ && !scrolled && !open
  const t = useT()
  const [help, setHelp] = useState(false)
  useEffect(() => {
    setOpen(false)
    const el = loc.hash && document.getElementById(loc.hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' }); else window.scrollTo(0, 0)
  }, [loc.key])
  return (<div className="site bg-white">
    <nav className={`${home_ ? 'fixed inset-x-0' : 'sticky'} top-0 z-40 border-b transition-colors ${clear ? 'border-white/15 text-white' : 'solid border-slate-200 bg-white/90 backdrop-blur'}`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2">
        <Link to="/" className="mr-auto"><span className="flex items-center gap-2 py-1 text-xl font-extrabold"><img src="/logo-mark.png" alt="EstateBD" className={`h-10 rounded-lg ${clear ? 'bg-white px-1' : ''}`} /><span>Estate<span className="text-growth">BD</span></span></span></Link>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Menu /></button>
        <div className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col gap-4 text-sm font-semibold lg:order-none lg:mr-auto lg:flex lg:w-auto lg:flex-row`}>
          {links.map(([l, to]) => <Link key={l} to={to.startsWith('#') ? loc.pathname + loc.search + to : to} className="hover:text-brand">{t(l)}</Link>)}
        </div>
        <ThemeToggle /><LangToggle />
        {user ? <details key={loc.key} className="relative text-sm">
          <summary className="cursor-pointer font-semibold">{user.name}</summary>
          <div className="absolute right-0 mt-2 w-40 rounded-md border bg-white p-3 text-ink shadow-lg">
            <Link to={home[user.role]} className="block pb-2">My dashboard</Link>
            <button onClick={logout}>Sign out</button>
          </div>
        </details> : <Link to="/auth" className="text-sm font-semibold">{t('Sign In')}</Link>}
        <Link to="/#visit" className={`rounded-full px-5 py-2 text-sm font-semibold ${clear ? 'bg-white text-slate-900' : 'bg-brand text-white'}`}>{t('Book a Visit')}</Link>
      </div>
    </nav>
    <Outlet />
    {loc.pathname === '/' && <div className="no-print fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2">
      {help && <div className="flex flex-col rounded-lg border bg-white p-2 text-sm shadow-xl">{[['Search Ready Flats','/?status=Ready#projects'],['EMI Calculator','/projects/p1#emi'],['Book a Site Visit','/#visit'],['Landowner / JV Inquiry','/landowner'],['Contact Sales','/#contact']].map(([l, to]) => <Link key={l} to={to} onClick={() => setHelp(false)} className="rounded px-3 py-2 hover:bg-brand/10">{t(l)}</Link>)}</div>}
      <button className="btn shadow-lg" aria-expanded={help} onClick={() => setHelp(!help)}>{t('Quick help')}</button>
    </div>}
    <footer id="contact" className="bg-night pb-24 pt-12 text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3">
        <div><p className="text-xl font-extrabold text-white">Estate<span className="text-growth">BD</span></p><p>Find • Manage • Own</p></div>
        <div className="flex flex-col gap-2"><b className="text-white">Explore</b>{links.slice(1, 5).map(([l, to]) => <Link key={l} to={to}>{l}</Link>)}</div>
        <address className="flex flex-col gap-2 not-italic"><b className="text-white">Contact</b><span>{company.address}</span><span>{company.phone}</span><span>{company.email}</span></address>
      </div>
      <p className="mx-auto mt-8 flex max-w-6xl justify-between border-t border-white/10 px-4 pt-4 text-slate-500"><span>© 2026 EstateBD</span><Link to="/auth">Staff Portal</Link></p>
    </footer>
  </div>)
}
