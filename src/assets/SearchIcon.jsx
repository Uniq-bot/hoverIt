import React from "react";
import { motion } from "framer-motion";
const SearchIcon = ({ size = 29, animateSearchIcon }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-search-icon lucide-search"
      animate={{
        x:animateSearchIcon?[0,-1,1,0]:0,
        y:animateSearchIcon?[0,-1.1,0]:0,
        transition:{
          duration:0.5,
          ease:"easeInOut"

        }
      }}
    >
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </motion.svg>
  );
};

export default SearchIcon;
