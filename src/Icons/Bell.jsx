import React from "react";
import {motion } from "framer-motion";
const Bell = ({size=40}) => {
    const [isHovered, setIsHovered] = React.useState(false);
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-bell-icon lucide-bell"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.path
      animate={
        {
            x:isHovered?[0,3,-3,3,-3,0]:0,
            transition:{duration:0.5,ease:"easeInOut"}
        }
      }
      d="M10.268 21a2 2 0 0 0 3.464 0" />
      <motion.path
       animate={
        {
            rotate:isHovered?[0,-10,10,-10,10,0]:0,
            transition:{duration:0.5,ease:"easeInOut"}
        }
      }
      d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </motion.svg>
  );
};

export default Bell;
