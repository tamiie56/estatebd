import { useT } from '../../prefs'
import PrefsMenu from './PrefsMenu'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, UserRound, X } from 'lucide-react'
import { useEstate } from '../../context/EstateContext'
import { home } from '../../lib/format'
const links = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['Ongoing', '/ongoing'],
  ['Ready Flats', '/ready-flats'],
  ['Landowner/JV', '/landowner'],
  ['About', '/about'],
  ['Contact', '/contact'],
]
export default function PublicLayout() {
  const {
    user,
    logout,
    state: { company },
  } = useEstate()
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const home_ = loc.pathname === '/'
  const clear = home_ && !scrolled
  const t = useT()
  const [help, setHelp] = useState(false)
  useEffect(() => {
    setOpen(false)
    setHelp(false)
    const el = loc.hash && document.getElementById(loc.hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [loc.key])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    // close the popup if the screen becomes wide enough for the full menu
    const wide = window.matchMedia('(min-width: 1280px)')
    const widen = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', esc)
    wide.addEventListener('change', widen)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', esc)
      wide.removeEventListener('change', widen)
      document.body.style.overflow = ''
    }
  }, [open])
  return (
    <div className="site bg-white">
      <nav
        className={`${home_ ? 'fixed inset-x-0' : 'sticky'} top-0 z-40 border-b transition-colors ${clear ? 'border-white/15 text-white' : 'solid border-slate-200 bg-white/90 backdrop-blur'}`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-1.5 px-4 py-3 sm:gap-x-3 xl:flex-nowrap">
          <Link to="/" className="mr-auto flex items-center gap-2 text-lg sm:text-xl font-extrabold">
            <img
              src={clear ? '/logo-mark-light.png' : '/logo-mark.png'}
              alt=""
              className="h-7 sm:h-9 [.dark_&]:hidden"
            />
            <img src="/logo-mark-light.png" alt="" className="hidden h-7 sm:h-9 [.dark_&]:block" />
            <span>
              Estate<span className="text-growth">BD</span>
            </span>
          </Link>
          <div className="mr-auto hidden flex-row gap-5 text-sm font-semibold xl:flex">
            {links.map(([l, to]) => (
              <NavLink
                key={l}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `border-b-2 py-1 hover:border-growth/60 xl:whitespace-nowrap ${isActive ? 'border-growth' : 'border-transparent'}`
                }
              >
                {t(l)}
              </NavLink>
            ))}
          </div>
          <PrefsMenu />
          {user ? (
            <details key={loc.key} className="relative text-sm">
              <summary
                aria-label={user.name}
                title={user.name}
                className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full bg-growth font-bold text-white [&::-webkit-details-marker]:hidden"
              >
                {user.name[0]}
              </summary>
              <div className="absolute right-0 mt-3 w-44 rounded-xl border bg-white p-4 text-ink shadow-xl">
                <p className="pb-2 font-bold">{user.name}</p>
                <Link to={home[user.role]} className="block pb-2">
                  My dashboard
                </Link>
                <button onClick={logout}>Sign out</button>
              </div>
            </details>
          ) : (
            <Link
              to="/auth"
              aria-label={t('Sign In')}
              title={t('Sign In')}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-slate-400/20"
            >
              <UserRound size={19} />
            </Link>
          )}
          <Link
            to="/book-visit"
            className={`hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold sm:block ${clear ? 'bg-white text-slate-900' : 'bg-brand text-white'}`}
          >
            {t('Book a Visit')}
          </Link>
          <button
            className="grid h-9 w-9 place-items-center xl:hidden"
            aria-label="Menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </nav>
      {open && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-night/70 p-4 xl:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="max-h-full w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-5 text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-lg font-extrabold">
                Estate<span className="text-growth">BD</span>
              </span>
              <button
                autoFocus
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-full border"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            {links.map(([l, to]) => (
              <NavLink
                key={l}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-brand text-white' : ''}`
                }
              >
                {t(l)}
              </NavLink>
            ))}
            <Link
              to="/book-visit"
              onClick={() => setOpen(false)}
              className="btn mt-3 block rounded-full py-3 text-center"
            >
              {t('Book a Visit')}
            </Link>
          </div>
        </div>
      )}
      <Outlet />
      {
        <div className="no-print fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2 max-sm:static max-sm:bg-night max-sm:px-4 max-sm:pt-8">
          {help && (
            <div className="flex flex-col rounded-lg border bg-white p-2 text-sm shadow-xl">
              {[
                ['Search Ready Flats', '/ready-flats'],
                ['EMI Calculator', '/projects/p1#emi'],
                ['Book a Site Visit', '/book-visit'],
                ['Landowner / JV Inquiry', '/landowner'],
                ['Contact Sales', '/contact'],
              ].map(([l, to]) => (
                <Link key={l} to={to} onClick={() => setHelp(false)} className="rounded px-3 py-2 hover:bg-brand/10">
                  {t(l)}
                </Link>
              ))}
            </div>
          )}
          <button className="btn shadow-lg" aria-expanded={help} onClick={() => setHelp(!help)}>
            {t('Quick help')}
          </button>
        </div>
      }
      <footer className="bg-night pb-24 pt-12 text-sm text-slate-300 max-sm:pb-10 max-sm:pt-8">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 max-sm:grid-cols-2 max-sm:gap-x-4 sm:grid-cols-3">
          <div className="max-sm:col-span-2">
            <p className="flex items-center gap-2 text-xl font-extrabold text-white">
              <img src="/logo-mark-light.png" alt="" className="h-9" />
              <span>
                Estate<span className="text-growth">BD</span>
              </span>
            </p>
            <p className="mt-2">{t('Find, manage and own.')}</p>
          </div>
          <div className="flex flex-col gap-2">
            <b className="text-white">{t('Explore')}</b>
            {links.slice(1).map(([l, to]) => (
              <Link key={l} to={to}>
                {t(l)}
              </Link>
            ))}
          </div>
          <address className="flex min-w-0 flex-col gap-2 not-italic [overflow-wrap:anywhere]">
            <b className="text-white">{t('Contact')}</b>
            <span>{company.address}</span>
            <span>{company.phone}</span>
            <span>{company.email}</span>
          </address>
        </div>
        <p className="mx-auto mt-8 flex max-w-6xl justify-between border-t border-white/10 px-4 pt-4 text-slate-500">
          <span>© 2026 EstateBD</span>
          <Link to="/auth">{t('Staff Portal')}</Link>
        </p>
      </footer>
    </div>
  )
}
