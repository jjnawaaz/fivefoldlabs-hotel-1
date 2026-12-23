import { motion } from "motion/react";

interface AurelleLogoProps {
  className?: string;
  onComplete?: () => void;
}

export function AurelleLogo({
  className = "h-28 w-28 sm:h-36 sm:w-36",
  onComplete,
}: AurelleLogoProps) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {/* Outer circle */}
      <motion.circle
        cx="90"
        cy="90"
        r="76"
        stroke="#80664F"
        strokeWidth="0.8"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* Decorative circle */}
      <motion.circle
        cx="90"
        cy="90"
        r="68"
        stroke="#C0A184"
        strokeWidth="0.5"
        strokeDasharray="2 5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.5 }}
      />

      {/* Aurelle A */}
      <motion.path
        d="M90 43 L124 119 H111 L90 69 L69 119 H56 L90 43Z"
        stroke="#D6B99B"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 2,
          delay: 0.3,
          ease: "easeInOut",
        }}
        onAnimationComplete={onComplete}
      />

      {/* Crossbar */}
      <motion.path
        d="M75 99 H105"
        stroke="#D6B99B"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      />
    </motion.svg>
  );
}
