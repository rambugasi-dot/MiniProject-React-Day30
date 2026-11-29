
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Dashboard from './pages/Dashboard'
import StudentList from './pages/StudentList'
import StudentDetail from './pages/StudentDetail'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/materi" element={<Dashboard />} />

        <Route path="/students" element={<StudentList />} />

        <Route path="/students/:id" element={<StudentDetail />} />

      </Routes>
    </>
  )
}

export default App
