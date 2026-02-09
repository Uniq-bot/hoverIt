import React from 'react'
import SearchIcon from '../../assets/SearchIcon'

const SearchBar = () => {
  const [animateSearchIcon, setAnimateSearchIcon] = React.useState(false);
  return (
    <div onMouseEnter={()=>setAnimateSearchIcon(true)} onMouseLeave={()=>setAnimateSearchIcon(false)} className='flex items-center border border-white/20 rounded-md px-2 py-1'>
        <SearchIcon animateSearchIcon={animateSearchIcon} size={13}/>
        <input type="text" placeholder='Search icons (⌘ + K)' className='outline-none border-none bg-transparent text-[15px] w-full ml-2'/>
    </div>
  )
}

export default SearchBar