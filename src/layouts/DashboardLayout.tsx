import { Fragment, ReactNode, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LogOut,
  Menu,
  Home,
  Map,
  Building2,
  Scale,
  Users,
  Truck,
  MessageSquare,
  Settings,
  Kanban,
  Lock,
  FilePlus,
  Percent,
  Receipt,
  Banknote,
  XCircle,
  BarChart3,
  HardHat,
  KeyRound,
  ExternalLink,
  LucideIcon,
} from 'lucide-react'
import Bell from '../components/Bell'
import CommandPalette from '../components/CommandPalette'
import { ThemeToggle, LangToggle, useT } from '../prefs'
import { useEstate } from '../context/EstateContext'
type Item = [string, string, LucideIcon]
const menu: Record<string, Item[]> = {
  admin: [
    ['/admin', 'Home', Home],
    ['/admin/land', 'Land bank', Map],
    ['/admin/projects', 'Projects and units', Building2],
    ['/admin/legal', 'Legal', Scale],
    ['/admin/hr', 'HR and payroll', Users],
    ['/admin/suppliers', 'Suppliers', Truck],
    ['/admin/messages', 'SMS log', MessageSquare],
    ['/admin/settings', 'Settings', Settings],
  ],
  sales: [
    ['/sales', 'Lead pipeline', Kanban],
    ['/sales/holds', 'Unit hold', Lock],
    ['/sales/new-booking', 'New booking', FilePlus],
    ['/sales/commission', 'Commission', Percent],
  ],
  accounts: [
    ['/accounts', 'Dues and receipts', Receipt],
    ['/accounts/cheques', 'Post-dated cheques', Banknote],
    ['/accounts/cancel', 'Cancellation', XCircle],
    ['/accounts/pnl', 'Expenses and P&L', BarChart3],
  ],
  engineer: [
    ['/engineer', 'Site and procurement', HardHat],
    ['/engineer/suppliers', 'Suppliers', Truck],
  ],
  'property-manager': [['/property-manager', 'Rentals and after-sales', KeyRound]],
  client: [['/client', 'My property', Home]],
}
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useEstate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const t = useT()
  useEffect(() => setOpen(false), [pathname])
  const panel = pathname.split('/')[1]
  const admin = user?.role === 'ADMIN'
  const items = menu[admin ? 'admin' : panel] ?? []
  const title = menu[panel]?.find((i) => i[0] === pathname.replace(/\/$/, ''))?.[1] ?? 'Home'
  const row = ([to, label, Icon]: Item, sub = false) => (
    <Link key={to} to={to} className={`side ${sub ? 'ml-6' : ''} ${pathname === to ? 'on' : ''}`}>
      <Icon size={17} />
      {user?.role === 'CLIENT' ? t(label) : label}
    </Link>
  )
  const [hidden, setHidden] = useState(false)
  const toggle = () => (window.matchMedia('(min-width: 1024px)').matches ? setHidden(!hidden) : setOpen(!open))
  return (
    <div className="panel min-h-screen">
      <header className="sticky top-0 z-40 flex h-14 border-b">
        <div className={`flex shrink-0 items-center gap-1 px-2 ${hidden ? '' : 'lg:w-60 lg:border-r'}`}>
          <button className="rounded-lg p-1.5" aria-label="Toggle sidebar" onClick={toggle}>
            <Menu size={22} />
          </button>
          <Link to="/" className="flex items-center gap-2 rounded-lg px-1 text-base font-extrabold">
            <img src="/logo-mark.png" alt="" className="h-8 [.dark_&]:hidden" />
            <img src="/logo-mark-light.png" alt="" className="hidden h-8 [.dark_&]:block" />
            <span>
              Estate<span className="text-growth">BD</span>
            </span>
          </Link>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
          <p className="hidden shrink-0 md:block">
            <span className="opacity-60">Main Menu &gt; </span>
            <b>{user?.role === 'CLIENT' ? t(title) : title}</b>
          </p>
          <CommandPalette />
          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle />
            {user?.role === 'CLIENT' && <LangToggle />}
            <Bell />
            <span className="flex items-center gap-2 rounded-lg border py-1 pl-1 pr-2">
              <b className="grid h-6 w-6 place-items-center rounded-md bg-growth text-xs text-night">{user?.name[0]}</b>
              <span className="hidden font-medium sm:block">{user?.name}</span>
            </span>
          </div>
        </div>
      </header>
      <div className="flex">
        {open && <div className="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
        <aside
          className={`no-print fixed bottom-0 left-0 top-14 z-30 w-60 flex-col overflow-y-auto border-r p-3 lg:sticky lg:h-[calc(100vh-3.5rem)] lg:shrink-0 ${open ? 'flex' : 'hidden'} ${hidden ? 'lg:hidden' : 'lg:flex'}`}
        >
          <div className="space-y-0.5">
            {items.filter((i) => i[0] !== '/admin/settings').map((i) => row(i))}
            {admin && (
              <>
                <p className="mt-5 px-3 pb-1 text-xs font-semibold opacity-60">Other panels</p>
                {['sales', 'accounts', 'engineer', 'property-manager'].map((p) => (
                  <Fragment key={p}>
                    {row([
                      menu[p][0][0],
                      { sales: 'Sales', accounts: 'Accounts', engineer: 'Engineering', 'property-manager': 'Property' }[
                        p
                      ]!,
                      menu[p][0][2],
                    ])}
                    {panel === p && menu[p].length > 1 && menu[p].map((i) => row(i, true))}
                  </Fragment>
                ))}
              </>
            )}
          </div>
          <div className="mt-auto space-y-0.5 pt-6">
            {row(['/', 'View website', ExternalLink])}
            {items.filter((i) => i[0] === '/admin/settings').map((i) => row(i))}
            <button className="side w-full text-red-600" onClick={logout}>
              <LogOut size={17} />
              Log out
            </button>
          </div>
        </aside>
        <motion.main
          key={user?.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-w-0 flex-1 p-4 pb-24 md:p-6 md:pb-24"
        >
          <p className="no-print mb-4 text-xl font-bold">{user?.role === 'CLIENT' ? t(title) : title}</p>
          {children}
        </motion.main>
      </div>
    </div>
  )
}
