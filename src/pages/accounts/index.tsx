import { NavLink, Route, Routes } from 'react-router-dom'
import Dues from './Dues'
import Cheques from './Cheques'
import Cancel from './Cancel'
import PnL from './PnL'
const tabs = [['/accounts','Dues and receipts'], ['/accounts/cheques','Post-dated cheques'], ['/accounts/cancel','Cancellation'], ['/accounts/pnl','Expenses and P&L']]
export default function Page() {
  return (<>
    <nav className="no-print mb-6 flex gap-2 overflow-x-auto">{tabs.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded px-3 py-2 font-semibold ${isActive ? 'bg-brand text-white' : 'bg-white'}`}>{l}</NavLink>)}</nav>
    <Routes><Route index element={<Dues />} /><Route path="cheques" element={<Cheques />} /><Route path="cancel" element={<Cancel />} /><Route path="pnl" element={<PnL />} /></Routes>
  </>)
}
