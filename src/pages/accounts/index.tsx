import { Route, Routes } from 'react-router-dom'
import Dues from './Dues'
import Cheques from './Cheques'
import Cancel from './Cancel'
import PnL from './PnL'
export default function Page() {
  return (
    <>
      <Routes>
        <Route index element={<Dues />} />
        <Route path="cheques" element={<Cheques />} />
        <Route path="cancel" element={<Cancel />} />
        <Route path="pnl" element={<PnL />} />
      </Routes>
    </>
  )
}
