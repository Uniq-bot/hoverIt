import React from 'react'
import SearchBar from './SearchBar'
import { useNavigate } from 'react-router-dom'

const NavBar = ({setIsOpen, isOpen}) => {
  const navigate=useNavigate()
  const down=(e)=>{
    if(e.key === 'k' && (e.metaKey || e.ctrlKey)){
      e.preventDefault();
      setIsOpen(!isOpen);
    }

  }
  document.addEventListener('keydown', down);
  React.useEffect(()=>{
    return ()=>{
      document.removeEventListener('keydown', down);
    }
  },[])
  return (
    <div className='w-full flex justify-between items-center py-3 px-5 bg-black/70 border-b-gray-400/50 border-b'>
       <div className='flex items-center  justify-between gap-10'>
         <h3 onClick={()=>navigate('/')} className='font-bold text-[30px]'>
          hover<span className='text-orange-300'>It</span>
        </h3>
        <ul className='flex items-center gap-4 text-[18px] text-gray-300 justify-between'>
          <li onClick={()=>navigate('/icons')}>icons</li>
          <li onClick={()=>navigate('/sponsors')}>sponsor</li>
          <li onClick={()=>navigate('/examples')}>examples</li>
        </ul>
       </div>
       <div className='flex items-center justify-between'>
        <ul className='flex items-center text-[15px] justify-between gap-3 mr-4'>
          <li>X</li>
          <li>Y</li>
          <li>D</li>
        </ul>
        <div onClick={()=>setIsOpen(true)} className='w-45'>
          <SearchBar />
        </div>
       </div>
    </div>
  )
}

export default NavBar