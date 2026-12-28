import { Route, Routes } from 'react-router-dom'
import Pipeline from './Pipeline'
import Holds from './Holds'
import NewBooking from './NewBooking'
import Commission from './Commission'
export default function Page() {
  return (
    <>
      <Routes>
        <Route index element={<Pipeline />} />
        <Route path="holds" element={<Holds />} />
        <Route path="new-booking" element={<NewBooking />} />
        <Route path="commission" element={<Commission />} />
      </Routes>
    </>
  )
}
