import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Land from './Land'
import Projects from './Projects'
import Legal from './Legal'
import HR from './HR'
import Messages from './Messages'
import Suppliers from '../../components/shared/Suppliers'
import Settings from './Settings'
export default function Page() {
  return (
    <>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="land" element={<Land />} />
        <Route path="projects" element={<Projects />} />
        <Route path="legal" element={<Legal />} />
        <Route path="hr" element={<HR />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="messages" element={<Messages />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </>
  )
}
