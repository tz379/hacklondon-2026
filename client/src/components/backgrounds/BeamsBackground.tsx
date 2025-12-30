/*
 * DESIGN: ReactBits-style Light Beams Background
 * - Animated diagonal light beams
 * - Gradient fade effect
 * - Subtle movement
 */

import { motion } from "framer-motion";

interface BeamsBackgroundProps {
  color?: string;
  beamCount?: number;
}

export default function BeamsBackground({
  color = "#00f5d4",
  beamCount = 5,
}: BeamsBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(beamCount)].map((_, i) => {
        const startX = 10 + (i * 80) / beamCount;
        const width = 1 + Math.random() * 2;
        const opacity = 0.03 + Math.random() * 0.05;
        const duration = 8 + Math.random() * 4;
        const delay = i * 0.5;

        return (
          <motion.div
            key={i}
            className="absolute h-[200%] origin-top"
            style={{
              left: `${startX}%`,
              top: "-50%",
              width: `${width}px`,
              background: `linear-gradient(180deg, transparent 0%, ${color} 30%, ${color} 70%, transparent 100%)`,
              opacity: 0,
              transform: "rotate(15deg)",
            }}
            animate={{
              opacity: [0, opacity, opacity, 0],
              x: [0, 50, 100],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${color}08 0%, transparent 50%)`,
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
