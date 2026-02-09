export const AccessibilityCode=`
import React from "react";
import { motion } from "framer-motion";
const Accessibility = ({size=24}) => {
      const [isHovered, setIsHovered] = React.useState(false);
    
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      onMouseEnter={()=>setIsHovered(true)}
      onMouseLeave={()=>setIsHovered(false)}
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-accessibility-icon lucide-accessibility"
    >
      <motion.circle 
      animate={
        {
              y:isHovered?[0,-1.5,0]:0,
              transition:{
                duration:0.5,
                ease:"easeInOut"
              }
        }
      }
      cx="16" cy="4" r="1" />
      <motion.path
      animate={
        {
            y:isHovered?[0,-1.5,0]:0,
            transition:{
                duration:0.5,
                ease:"easeInOut"
            }
        }
      }
      d="m18 19 1-7-6 1" />
      <motion.path
      animate={
        {
            y:isHovered?[0,-1.5,0]:0,
            transition:{
                duration:0.5,
                ease:"easeInOut",
            }
        }
      }
      d="m5 8 3-3 5.5 3-2.36 3.5" />
     <motion.g
  animate={{
    rotate: isHovered ? 360 : 0,
  }}
  transition={{
    duration: 0.6,
    ease: "easeInOut",
    repeat:isHovered?Infinity:null,

  }}
  style={{
    transformOrigin: "50% 50%",
    transformBox: "fill-box",
  }}
>
  <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
  <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
</motion.g>

    </motion.svg>
  );
};

export default Accessibility;

`