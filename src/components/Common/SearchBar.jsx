import React from 'react'
import SearchIcon from '../../assets/SearchIcon'

const SearchBar = () => {
  return (
    <div className='flex items-center border border-white/20 rounded-md px-2 py-1'>
        <SearchIcon size={10}/>
        <input type="text" placeholder='Search icons...' className='outline-none border-none bg-transparent text-[10px] ml-2'/>
    </div>
  )
}

export default SearchBar