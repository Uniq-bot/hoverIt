import React from 'react'
import ICON_LIST from '../Icons/Icons'
import { useNavigate } from 'react-router-dom';
import IconListHero from '../components/IconList/IconListHero';

const IconList = () => {
  const [toolTip, setToolTip] = React.useState('');
  const navigate=useNavigate()
  return (
    <div className="px-10 py-15 flex min-h-100 flex-col gap-5">
     
    <IconListHero />
      <div className="min-h-100 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-14 gap-4">
      {ICON_LIST.map((icon, index) => {
        const IconComponent = icon.component;
        return (
          <div
            key={index}
            className="flex relative flex-col items-center gap-2"
            onClick={()=>navigate('/icons/'+icon.name.toLowerCase())}
          >
           
            <div
             onMouseEnter={()=>setToolTip(icon.name)}
             onMouseLeave={()=>setToolTip('')}
            className="aspect-square w-full flex items-center justify-center border border-gray-400 rounded-lg  transition-all cursor-pointer p-4">
              <IconComponent  size={30} />
            </div>
            <span className={` absolute top-1 text-[13px]  ${toolTip === icon.name ? 'opacity-100' : 'opacity-0'} transition-opacity`}>{icon.name}</span>
            
            
          </div>
        );
      })}
    </div>
    </div>
  )
}

export default IconList