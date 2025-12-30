/*
 * DESIGN: Neon Void Countdown Timer
 * - Dynamic countdown to event date
 * - Days, hours, minutes, seconds display
 * - Animated flip/pulse effects
 */

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// Set event date - March 2026 (example: March 14-15, 2026)
const EVENT_DATE = new Date("2026-03-14T09:00:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const difference = EVENT_DATE.getTime() - new Date().getTime();
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

interface CountdownUnitProps {
  value: number;
  label: string;
  index: number;
}

function CountdownUnit({ value, label, index }: CountdownUnitProps) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="relative">
        {/* Main number display */}
        <motion.div
          className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 border border-[#00f5d4]/30 bg-black/50 backdrop-blur-sm flex items-center justify-center relative overflow-hidden"
          key={value}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#00f5d4]/10 via-transparent to-[#00f5d4]/5" />
          
          {/* Number */}
          <motion.span
            className="font-display text-[#00f5d4] text-2xl sm:text-3xl md:text-4xl relative z-10"
            key={value}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {value.toString().padStart(2, "0")}
          </motion.span>

          {/* Scan line effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f5d4]/10 to-transparent"
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00f5d4]" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00f5d4]" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00f5d4]" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00f5d4]" />
      </div>

      {/* Label */}
      <span className="mt-2 text-white/50 text-[10px] sm:text-xs tracking-widest uppercase">
        {label}
      </span>
    </motion.div>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Title */}
      <motion.p
        className="text-white/60 text-xs sm:text-sm tracking-widest mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        EVENT STARTS IN
      </motion.p>

      {/* Countdown units */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            <CountdownUnit
              value={unit.value}
              label={unit.label}
              index={index}
            />
            {index < units.length - 1 && (
              <motion.span
                className="text-[#00f5d4] text-xl sm:text-2xl md:text-3xl mx-1 sm:mx-2"
                animate={{
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                :
              </motion.span>
            )}
          </div>
        ))}
      </div>

      {/* Event date display */}
      <motion.p
        className="mt-4 text-white/40 text-xs tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        MARCH 14-15, 2026 • LONDON
      </motion.p>
    </div>
  );
}
