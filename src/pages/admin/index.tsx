import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Land from './Land'
import Projects from './Projects'
import Settings from './Settings'
const tabs = [['/admin','Dashboard'], ['/admin/land','Land bank'], ['/admin/projects','Projects and units'], ['/admin/settings','Settings']]
export default function Page() {
  return (<>
    <nav className="mb-6 flex gap-2 overflow-x-auto">{tabs.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded px-3 py-2 font-semibold ${isActive ? 'bg-brand text-white' : 'bg-white'}`}>{l}</NavLink>)}</nav>
    <Routes><Route index element={<Dashboard />} /><Route path="land" element={<Land />} /><Route path="projects" element={<Projects />} /><Route path="settings" element={<Settings />} /></Routes>
  </>)
}
