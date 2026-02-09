import React from "react";
import { motion } from "framer-motion";
const Copy = ({size, isHovered}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-copy-icon lucide-copy"
    >
      <motion.rect animate={{
        x: isHovered?[0,2,0]:0,
        
      }}  width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <motion.path animate={{
        x:isHovered?[0,-1,0]:0
      }} d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
};

export default Copy;
