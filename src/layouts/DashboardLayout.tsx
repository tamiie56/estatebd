import CommandPalette from '../components/CommandPalette'
import { ThemeToggle, LangToggle } from '../prefs'
import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut } from 'lucide-react'
import Bell from '../components/Bell'
import { useEstate } from '../context/EstateContext'
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useEstate()
  return (<div className="min-h-screen">
    <header className="flex items-center justify-between gap-3 border-b-4 border-growth bg-white px-4 py-2">
      <Link to="/"><img src="/logo.png" alt="EstateBD" className="h-14" /></Link>
      <div className="flex items-center gap-3 text-sm">
        <CommandPalette />
        <ThemeToggle />
        {user?.role === 'CLIENT' && <LangToggle />}
        <Bell />
        <span><b>{user?.name}</b><br />{user?.role.replace('_', ' ')}</span>
        <button aria-label="Sign out" onClick={logout}><LogOut /></button>
      </div>
    </header>
    <motion.main key={user?.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-6xl p-4 pb-24">{children}</motion.main>
  </div>)
}
