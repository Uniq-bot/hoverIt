import React from 'react'
import IconList from './components/IconList'
import { Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import NavBar from './components/Common/NavBar'
import IconDetails from './Page/IconDetails'

const App = () => {
  return (
     <div className='bg-[#111] text-white text-mono select-none'>
    <div className='w-full relative min-h-screen bg-black/70 text-white text-mono select-none'>
       <NavBar />
     <Routes>
      <Route path="/icons" element={<IconList />} />
      <Route path="/" element={<Home />} />
      <Route path="/icons/:iconName" element={<IconDetails />} />
     </Routes>
     </div>
      
    </div>
  )
}

export default App