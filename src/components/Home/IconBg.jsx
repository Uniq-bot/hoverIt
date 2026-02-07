import React from 'react'
import { motion } from 'framer-motion';
const IconBg = () => {
  // Fixed positions - some left, some right
  const iconPositions = [
    { top: '10%', left: '5%' },      // Left top
    { top: '60%', left: '8%' },      // Left bottom
    { top: '35%', right: '10%' },    // Right middle
    { top: '15%', right: '6%' },     // Right top
    { top: '70%', right: '12%' },     // Right bottom
    {bottom:"10%", left:"25%"}
  ];

  return (
    <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5, ease: "easeInOut" }}
    className='absolute top-0 bottom-0 left-0 right-0 w-full h-full z-0 '>
            {/* Left side icon 1 */}
            <div className='absolute' style={iconPositions[0]}>
                <motion.svg 
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 15, -15, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut"
                  }}
                  width="85" height="85" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up-icon lucide-thumbs-up"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></motion.svg>
            </div>
            {/* Left side icon 2 */}
            <div className='absolute' style={iconPositions[1]}>
                <motion.svg 
                  animate={{ 
                    scale: [1, 1.15, 1],
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{ 
                    duration: 2.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                   width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github-icon lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></motion.svg>
            </div>
            {/* Right side icon 1 */}
      <div className='absolute' style={iconPositions[2]}>
  <motion.svg 
    width="55" 
    height="55" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-layers-icon lucide-layers"
  >
    <motion.path 
      initial={{
        opacity: 0,
        y: -10
      }} 
      animate={{
        opacity: [0, 1, 1, 0],
        y: [-10, 0, 0, -10]
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        times: [0, 0.2, 0.8, 1],
        repeat: Infinity,
        repeatDelay: 0.5
      }}  
      d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
    />
    <motion.path 
      initial={{
        opacity: 0,
        y: -10
      }} 
      animate={{
        opacity: [0, 1, 1, 0],
        y: [-10, 0, 0, -10]
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        times: [0, 0.2, 0.8, 1],
        repeat: Infinity,
        repeatDelay: 0.5,
        delay: 0.3
      }}
      d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
    />
    <motion.path 
      initial={{
        opacity: 0,
        y: -10
      }} 
      animate={{
        opacity: [0, 1, 1, 0],
        y: [-10, 0, 0, -10]
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        times: [0, 0.2, 0.8, 1],
        repeat: Infinity,
        repeatDelay: 0.5,
        delay: 0.6
      }}
      d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
    />
  </motion.svg>
</div>
            {/* Right side icon 2 */}
            <div className='absolute' style={iconPositions[3]}>
                <motion.svg 
                  animate={{ 
                    scale: [1, 1.18, 1],
                    rotate: [0, -15, 15, 0]
                  }}
                  transition={{ 
                    duration: 3.2,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 0.8
                  }}
                   width="65" height="65" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></motion.svg>
            </div>
            {/* Right side icon 3 */}
            <div className='absolute' style={iconPositions[4]}>
             <motion.svg 
               animate={{ 
                 scale: [1, 1.22, 1],
                 rotate: [0, 12, -12, 0]
               }}
               transition={{ 
                 duration: 2.6,
                 repeat: Infinity,
                 repeatType: "loop",
                 ease: "easeInOut",
                 delay: 1
               }}
                width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send-icon lucide-send">
                  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/>
                  <path d="m21.854 2.147-10.94 10.939"/>
                  </motion.svg>
            </div>
            <div className='absolute' style={iconPositions[5]}>
                <motion.svg
                animate={{ 
                 scale: [1, 1.22, 1],
                 rotate: [0, 12, -12, 0]
               }}
               transition={{ 
                 duration: 2.6,
                 repeat: Infinity,
                 repeatType: "loop",
                 ease: "easeInOut",
                 delay: 1
               }}  width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chess-queen-icon lucide-chess-queen"><path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"/><path d="m20 9-3 9"/><path d="m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"/><path d="M7 18 4 9"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="7" r="2"/><circle cx="4" cy="7" r="2"/></motion.svg>
            </div>
    </motion.div>
  )
}

export default IconBg