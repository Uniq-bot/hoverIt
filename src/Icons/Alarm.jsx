import React from 'react'
import { motion } from 'framer-motion'

const Alarm = ({size=40}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  return (
   <motion.svg 
     width={size} 
     height={size} 
     viewBox="0 0 24 24" 
     fill="none" 
     stroke="currentColor" 
     strokeWidth="1.5" 
     strokeLinecap="round" 
     strokeLinejoin="round" 
     onMouseEnter={()=>setIsHovered(true)}
     onMouseLeave={()=>setIsHovered(false)}
     className="lucide lucide-alarm-clock-check-icon lucide-alarm-clock-check"
    animate={
    {
           rotate: isHovered ? [0, -10, 10, -10, 10, 0] : 0,
        transition: { duration: 0.3, ease: "easeIn"}
    }

     }
   >
     <circle cx="12" cy="13" r="8"/>
     <path d="M5 3 2 6"/>
     <path d="m22 6-3-3"/>
     <path d="M6.38 18.7 4 21"/>
     <path d="M17.64 18.67 20 21"/>
     <path d="m9 13 2 2 4-4"/>
   </motion.svg>
  )
}

export default Alarm