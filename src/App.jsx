import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Navbars from './component/Navbars/Navbars'
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'

function App() {
  return (
    <BrowserRouter>
      <Navbars />
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp/>} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
