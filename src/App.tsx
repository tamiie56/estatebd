import { Navigate, Route, Routes } from 'react-router-dom'
import { useEstate } from './context/EstateContext'
import { home } from './lib/format'
import { Role } from './data/seed'
import DashboardLayout from './layouts/DashboardLayout'
import RoleSwitcher from './components/RoleSwitcher'
import Home from './pages/public/Home'
import ProjectDetails from './pages/public/ProjectDetails'
import Landowner from './pages/public/Landowner'
import Projects from './pages/public/Projects'
import Ongoing from './pages/public/Ongoing'
import ReadyFlats from './pages/public/ReadyFlats'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import BookVisit from './pages/public/BookVisit'
import PublicLayout from './components/public/PublicLayout'
import Auth from './pages/public/Auth'
import Admin from './pages/admin'
import Sales from './pages/sales'
import Accounts from './pages/accounts'
import Engineer from './pages/engineer'
import Manager from './pages/property-manager'
import Client from './pages/client'
const panels = [
  ['ADMIN', Admin],
  ['SALES', Sales],
  ['ACCOUNTS', Accounts],
  ['ENGINEER', Engineer],
  ['PROPERTY_MANAGER', Manager],
  ['CLIENT', Client],
] as const
export default function App() {
  const { user } = useEstate()
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/landowner" element={<Landowner />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/ongoing" element={<Ongoing />} />
          <Route path="/ready-flats" element={<ReadyFlats />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-visit" element={<BookVisit />} />
        </Route>
        <Route path="/auth" element={<Auth />} />
        {panels.map(([role, Page]) => (
          <Route
            key={role}
            path={`${home[role as Role]}/*`}
            element={
              user && (user.role === role || (user.role === 'ADMIN' && role !== 'CLIENT')) ? (
                <DashboardLayout>
                  <Page />
                </DashboardLayout>
              ) : (
                <Navigate to={user ? home[user.role] : '/auth'} replace />
              )
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <RoleSwitcher />
    </>
  )
}
