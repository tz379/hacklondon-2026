/*
 * DESIGN: ReactBits-style Animated Wave Background
 * - SVG wave animation
 * - Multiple layers for depth
 * - Smooth flowing motion
 */

import { motion } from "framer-motion";

interface WaveBackgroundProps {
  color?: string;
  opacity?: number;
  position?: "top" | "bottom";
}

export default function WaveBackground({
  color = "#00f5d4",
  opacity = 0.1,
  position = "bottom",
}: WaveBackgroundProps) {
  return (
    <div
      className={`absolute left-0 right-0 overflow-hidden pointer-events-none ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
      style={{ height: "200px" }}
    >
      {/* Wave layer 1 */}
      <motion.svg
        className="absolute w-[200%] h-full"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{
          opacity: opacity,
          transform: position === "top" ? "rotate(180deg)" : "none",
        }}
        animate={{
          x: [0, -720],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <path
          fill={color}
          d="M0,100 C360,150 720,50 1080,100 C1260,125 1440,75 1440,100 L1440,200 L0,200 Z M1440,100 C1800,150 2160,50 2520,100 C2700,125 2880,75 2880,100 L2880,200 L1440,200 Z"
        />
      </motion.svg>

      {/* Wave layer 2 */}
      <motion.svg
        className="absolute w-[200%] h-full"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{
          opacity: opacity * 0.5,
          transform: position === "top" ? "rotate(180deg)" : "none",
        }}
        animate={{
          x: [-720, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <path
          fill={color}
          d="M0,120 C240,80 480,160 720,120 C960,80 1200,160 1440,120 L1440,200 L0,200 Z M1440,120 C1680,80 1920,160 2160,120 C2400,80 2640,160 2880,120 L2880,200 L1440,200 Z"
        />
      </motion.svg>
    </div>
  );
}
