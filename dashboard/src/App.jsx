import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Student from './pages/Student'
import './App.css'
import Sidebar from './pages/Sidebar'

function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/student" element={<Student />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App