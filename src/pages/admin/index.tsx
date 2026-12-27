import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Land from './Land'
import Projects from './Projects'
import Legal from './Legal'
import HR from './HR'
import Messages from './Messages'
import Suppliers from '../../components/Suppliers'
import Settings from './Settings'
const tabs = [['/admin','Dashboard'], ['/admin/land','Land bank'], ['/admin/projects','Projects and units'], ['/admin/legal','Legal'], ['/admin/hr','HR and payroll'], ['/admin/suppliers','Suppliers'], ['/admin/messages','SMS log'], ['/admin/settings','Settings']]
export default function Page() {
  return (<>
    <nav className="mb-6 flex gap-2 overflow-x-auto">{tabs.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded px-3 py-2 font-semibold ${isActive ? 'bg-brand text-white' : 'bg-white'}`}>{l}</NavLink>)}</nav>
    <Routes><Route index element={<Dashboard />} /><Route path="land" element={<Land />} /><Route path="projects" element={<Projects />} /><Route path="legal" element={<Legal />} /><Route path="hr" element={<HR />} /><Route path="suppliers" element={<Suppliers />} /><Route path="messages" element={<Messages />} /><Route path="settings" element={<Settings />} /></Routes>
  </>)
}
