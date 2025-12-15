import React from 'react'

import Homepage from './components/Homepage'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'
import UserLogin from './components/UserLogin'
import Signup from './components/Signup'
import User from './components/User'
import UserDashboard from './components/UserDashboard'
import Admin from './components/Admin'
import About from './components/About'

function App() {
  return (
    <>

    <Routes>
      <Route  path='/' element={<Homepage/>}  />
      <Route path='/login' element={<UserLogin />} />
      <Route path='/create-account' element={<Signup />} />
      <Route path='/my-account' element={<UserDashboard />} />
      <Route path='/Admin' element={<Admin />} />
      <Route path='/about' element={<About />}/>
      
    </Routes>
    <Footer />
    </>
  
  )
}

export default App
