/*
 * DESIGN: ReactBits-style Animated Grid Background
 * - Animated grid lines with glow effect
 * - Perspective depth illusion
 * - Subtle pulse animation
 */

import { motion } from "framer-motion";

interface GridBackgroundProps {
  color?: string;
  opacity?: number;
  gridSize?: number;
  perspective?: boolean;
}

export default function GridBackground({
  color = "#00f5d4",
  opacity = 0.03,
  gridSize = 60,
  perspective = false,
}: GridBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base grid */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity,
          backgroundImage: `
            linear-gradient(${color}40 1px, transparent 1px),
            linear-gradient(90deg, ${color}40 1px, transparent 1px)
          `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          transform: perspective ? "perspective(500px) rotateX(60deg)" : "none",
          transformOrigin: perspective ? "center top" : "center",
        }}
        animate={
          perspective
            ? {
                backgroundPosition: ["0px 0px", `0px ${gridSize}px`],
              }
            : {
                backgroundPosition: ["0px 0px", `${gridSize}px ${gridSize}px`],
              }
        }
        transition={{
          duration: perspective ? 3 : 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Glow points at intersections */}
      {!perspective && (
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: color,
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                filter: `blur(4px)`,
              }}
              animate={{
                opacity: [0, 0.5, 0],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
