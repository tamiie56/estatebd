import { NavLink, Route, Routes } from 'react-router-dom'
import Pipeline from './Pipeline'
import Holds from './Holds'
import NewBooking from './NewBooking'
import Commission from './Commission'
const tabs = [['/sales','Lead pipeline'], ['/sales/holds','Unit hold'], ['/sales/new-booking','New booking'], ['/sales/commission','Commission']]
export default function Page() {
  return (<>
    <nav className="mb-6 flex gap-2 overflow-x-auto">{tabs.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded px-3 py-2 font-semibold ${isActive ? 'bg-brand text-white' : 'bg-white'}`}>{l}</NavLink>)}</nav>
    <Routes><Route index element={<Pipeline />} /><Route path="holds" element={<Holds />} /><Route path="new-booking" element={<NewBooking />} /><Route path="commission" element={<Commission />} /></Routes>
  </>)
}
