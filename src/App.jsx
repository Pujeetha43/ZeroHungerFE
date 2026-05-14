import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter,Route,Router, Routes} from "react-router-dom"
import Home from './pages/Home'
import Login  from './pages/Login'
import Register from './pages/Register'
import TestAuth from './pages/TestAuth';
import './App.css'
import DonorDashboard from './pages/DonorDashboard'
import NGODashboard from './pages/NGODashboard'
import VolunteerDashboard from './pages/VolunteerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import SponsorDashboard from './pages/SponsorDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
         <Routes>
            <Route path='/' element={<Home></Home>}></Route>
              <Route path='/login' element={<Login></Login>}></Route>
              <Route path='/register' element={<Register></Register>}></Route>
              <Route path="/test-auth" element={<TestAuth />} />
              <Route path="/donor-dashboard" element={<DonorDashboard />} />
              <Route path="/ngo-dashboard" element={<NGODashboard />} />
               <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
               <Route path="/admin-dashboard" element={<AdminDashboard />} />
               <Route path="/sponsor-dashboard" element={<SponsorDashboard />} />
               
         </Routes>
      
    </>
  )
}

export default App
