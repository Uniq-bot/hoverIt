import React from "react";
import { motion } from "framer-motion";
const Arrow = ({ size = 24, animateArrow = false }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-arrow-right-icon lucide-arrow-right"
    >
      <path d="M5 12h14" />
      <motion.path animate={{ x: animateArrow ? 3 : 0 }} d="m12 5 7 7-7 7" />
    </svg>
  );
};

export default Arrow;
