import React from 'react'
import IconList from './Page/IconList'
import { Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import NavBar from './components/Common/NavBar'
import IconDetails from './Page/IconDetails'
import Footer from './components/Common/Footer'
import GetSearch from './libs/getSearch'

const App = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
     <div className='bg-[#111] text-white min-h-100 font-[monoFont] select-none'>
    <div className='w-full relative min-h-screen bg-black/70 text-white  select-none'>
       <NavBar setIsOpen={setIsOpen} isOpen={isOpen} />
     <Routes>
      <Route path="/icons" element={<IconList />} />
      <Route path="/" element={<Home />} />
      <Route path="/icons/:iconName" element={<IconDetails />} />
     </Routes>
     <GetSearch  isOpen={isOpen} setIsOpen={setIsOpen} />
     <Footer />
     </div>
      
    </div>
  )
}

export default App