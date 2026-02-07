import React from 'react'
import SearchBar from './SearchBar'
import { useNavigate } from 'react-router-dom'

const NavBar = () => {
  const navigate=useNavigate()
  return (
    <div className='w-full flex justify-between items-center py-3 px-5 bg-black/70 border-b-gray-400/50 border-b'>
       <div className='flex items-center  justify-between gap-10'>
         <h3 onClick={()=>navigate('/')} className='font-bold text-[20px]'>
          hover<span className='text-orange-300'>It</span>
        </h3>
        <ul className='flex items-center gap-4 text-[11px] text-gray-300 justify-between'>
          <li onClick={()=>navigate('/icons')}>icons</li>
          <li onClick={()=>navigate('/sponsors')}>sponsor</li>
          <li onClick={()=>navigate('/examples')}>examples</li>
        </ul>
       </div>
       <div className='flex items-center justify-between'>
        <ul className='flex items-center text-[10px] justify-between gap-3 mr-4'>
          <li>X</li>
          <li>Y</li>
          <li>D</li>
        </ul>
        <div>
          <SearchBar />
        </div>
       </div>
    </div>
  )
}

export default NavBar