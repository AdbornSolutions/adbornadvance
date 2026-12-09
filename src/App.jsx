import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Shell from './pages/Shell'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* one optional-param route → Shell never remounts between home and pages */}
        <Route path="/:slug?" element={<Shell />} />
      </Routes>
    </BrowserRouter>
  )
}
