import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import HalamanPengguna from './pages/HalamanPengguna'
import HomeAdmin from './pages/HomeAdmin'
import EditTravel from './pages/EditTravel'
import CreateTravel from './pages/CreateTravel'
import Pesanan from './pages/Pesanan'
import Getuser from './pages/Getuser'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path='/' element={<HalamanPengguna />} />
          <Route path='/login' element={<Login />} />
          <Route path='/booking' element={<HalamanPengguna />} />
          <Route path='/pesanan' element={<Pesanan />} />
          <Route element={<PrivateRoute/>}>
            <Route path='/dashboard' element={<HomeAdmin/>} />
            <Route path='/edit/:id' element={<EditTravel/>} />
            <Route path='/travel/tambah' element={<CreateTravel/>} />
            <Route path='/user' element={<Getuser/>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App