import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useEstate, bdt } from '../../context/EstateContext'
export default function Home() {
  const { state } = useEstate()
  return (<div className="min-h-screen bg-white">
    <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
      <img src="/logo.png" alt="EstateBD" className="h-20" /><Link to="/auth" className="btn">Sign in</Link>
    </nav>
    <header className="bg-night px-4 py-16 text-white">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl">
        <h1 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">Find your address in Dhaka and Chattogram</h1>
        <p className="mt-4 text-lg text-slate-300">Find • Manage • Own</p>
      </motion.div>
    </header>
    <main className="mx-auto max-w-6xl divide-y px-4 pb-24">
      {state.projects.map(p => <Link key={p.id} to={`/projects/${p.id}`} className="group grid gap-2 py-8 sm:grid-cols-[1fr_auto] sm:items-center">
        <div><h2 className="text-2xl font-bold text-brand group-hover:underline">{p.name}</h2>
          <p className="flex items-center gap-1 text-slate-600"><MapPin size={16} />{p.location}, {p.type}</p></div>
        <div className="sm:text-right"><p className="font-bold text-growth">{state.units.filter(u => u.projectId === p.id && u.status === 'AVAILABLE').length} units available</p><p>From {bdt(p.rate)} per sqft</p></div>
      </Link>)}
    </main>
  </div>)
}
