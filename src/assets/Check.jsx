import React from "react";
import { motion } from "framer-motion";

const Check = ({size}) => {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1, // Animates from 0 (hidden) to 1 (full length)
      opacity: 1,
      transition: {
        pathLength: { delay: 0.5, type: "spring", duration: 1, bounce: 0 },
        opacity: { delay: 0.5, duration: 0.01 }
      }
    }
  };

  return (
    <motion.svg
      width={size} // Increased size for better visual effect
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      // Added initial and animate properties for Framer Motion
      initial="hidden"
      animate="visible"
      className="lucide lucide-check-icon lucide-check"
    >
      <motion.path
        d="M20 6 9 17l-5-5"
        // Apply the variants to the path element
        variants={draw}
      />
    </motion.svg>
  );
};

export default Check;
