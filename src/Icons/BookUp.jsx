import React from 'react'
import { motion } from 'framer-motion'

const BookUp = ({size=40}) => {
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="lucide lucide-book-up-icon lucide-book-up"
    >
      {/* Book */}
      <motion.path
        d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
        animate={{
          y: isHovered ? [0,-2, -1,0] : 0
        }}
        transition={{
          duration: 0.5,
        
         
        }}
      />

      {/* Arrow */}
      <motion.g
        animate={{ y: isHovered ? [0, -3, 0] : 0 }}
        transition={{
          duration: 0.5,
        
         
        }}
      >
        <path d="m9 10 3-3 3 3" />
        <path d="M12 13V7" />
      </motion.g>
    </motion.svg>
  )
}

export default BookUp
