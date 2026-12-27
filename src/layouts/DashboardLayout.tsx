import { Fragment, ReactNode, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Menu, Home, Map, Building2, Scale, Users, Truck, MessageSquare, Settings, Kanban, Lock, FilePlus, Percent, Receipt, Banknote, XCircle, BarChart3, HardHat, KeyRound, LucideIcon } from 'lucide-react'
import Bell from '../components/Bell'
import CommandPalette from '../components/CommandPalette'
import { ThemeToggle, LangToggle, useT } from '../prefs'
import { useEstate } from '../context/EstateContext'
type Item = [string, string, LucideIcon]
const menu: Record<string, Item[]> = {
  admin: [['/admin','Home',Home], ['/admin/land','Land bank',Map], ['/admin/projects','Projects and units',Building2], ['/admin/legal','Legal',Scale], ['/admin/hr','HR and payroll',Users], ['/admin/suppliers','Suppliers',Truck], ['/admin/messages','SMS log',MessageSquare], ['/admin/settings','Settings',Settings]],
  sales: [['/sales','Lead pipeline',Kanban], ['/sales/holds','Unit hold',Lock], ['/sales/new-booking','New booking',FilePlus], ['/sales/commission','Commission',Percent]],
  accounts: [['/accounts','Dues and receipts',Receipt], ['/accounts/cheques','Post-dated cheques',Banknote], ['/accounts/cancel','Cancellation',XCircle], ['/accounts/pnl','Expenses and P&L',BarChart3]],
  engineer: [['/engineer','Site and procurement',HardHat], ['/engineer/suppliers','Suppliers',Truck]],
  'property-manager': [['/property-manager','Rentals and after-sales',KeyRound]],
  client: [['/client','My property',Home]],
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
  const title = menu[panel]?.find(i => i[0] === pathname.replace(/\/$/, ''))?.[1] ?? 'Home'
  const row = ([to, label, Icon]: Item, sub = false) => <Link key={to} to={to} className={`side ${sub ? 'ml-6' : ''} ${pathname === to ? 'on' : ''}`}><Icon size={17} />{user?.role === 'CLIENT' ? t(label) : label}</Link>
  return (<div className="panel min-h-screen">
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 bg-[#1a1a1a] px-4 text-white">
      <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Menu /></button>
      <Link to="/" className="text-lg font-extrabold">Estate<span className="text-growth">BD</span></Link>
      <CommandPalette />
      <div className="ml-auto flex items-center gap-3">
        <ThemeToggle />{user?.role === 'CLIENT' && <LangToggle />}<Bell />
        <span className="flex items-center gap-2 text-sm"><b className="grid h-8 w-8 place-items-center rounded-lg bg-growth text-night">{user?.name[0]}</b><span className="hidden sm:block">{user?.name}</span></span>
        <button aria-label="Sign out" onClick={logout}><LogOut size={18} /></button>
      </div>
    </header>
    <aside className={`no-print fixed bottom-0 top-14 z-30 w-60 overflow-y-auto p-3 pb-20 lg:block ${open ? 'block shadow-xl' : 'hidden'}`}>
      {items.map(i => row(i))}
      {admin && <><p className="mt-5 px-3 pb-1 text-xs font-semibold opacity-60">Other panels</p>
        {['sales','accounts','engineer','property-manager'].map(p => <Fragment key={p}>
          {row([menu[p][0][0], { sales: 'Sales', accounts: 'Accounts', engineer: 'Engineering', 'property-manager': 'Property' }[p]!, menu[p][0][2]])}
          {panel === p && menu[p].length > 1 && menu[p].map(i => row(i, true))}
        </Fragment>)}</>}
    </aside>
    <div className="lg:pl-60 print:pl-0">
      <motion.main key={user?.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-6xl p-4 pb-24 lg:p-6 lg:pb-24">
        <p className="no-print mb-4 text-xl font-bold">{user?.role === 'CLIENT' ? t(title) : title}</p>
        {children}
      </motion.main>
    </div>
  </div>)
}
