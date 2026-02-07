import React from 'react'
import Arrow from '../../assets/Arrow'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useZustand from '../../libs/useZustand'
const HeroSection = () => {
  const{animateArrow, setAnimateArrow}=useZustand()
  const navigate=useNavigate()
  return (
    <div className='w-full h-90  flex flex-col items-center justify-center  gap-5 z-10 relative'>
      <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className='  text-gray-300 flex flex-col items-center justify-center font-mono text-4xl font-extrabold leading-none tracking-tight text-center'>
        <h1 className="">
          Welcome to icon Library
        </h1>
        <h2>
          Where icons moves <br /> with <span className='text-orange-300'>
            intent
          </span>
        </h2>
        <p className='text-sm font-thin mt-2 '>
          Explore our collection of icons,<br /> designed to bring your projects to life.
        </p>
      </motion.div>
      <div className='flex items-center overflow-hidden justify-center gap-3 text-[11px] font-mono '>
        <motion.button 
        initial={{y:40}}
        animate={{y:0}}
        onMouseEnter={() => setAnimateArrow(true)} 
        onMouseLeave={() => setAnimateArrow(false)}
         className='flex items-center justify-center gap-1 cursor-pointer hover:bg-orange-400/90 transition bg-orange-400/70 px-5 py-1 rounded-full text-black' 
         onClick={()=>navigate('/icons')} >
          browse icons <Arrow animateArrow={animateArrow} size={10} /> 
          </motion.button>
        <motion.button
          initial={{y:-40}}
        animate={{y:0}} className='border hover:bg-gray-100/40 transition cursor-pointer border-gray-300 rounded-full px-5 py-1'>sponsor</motion.button>
      </div>
    </div>
  )
}

export default HeroSection