/*
 * DESIGN: Neon Void What to Expect Section
 * - Feature cards with icons and enhanced animations
 * - Staggered reveal with hover effects
 * - Neon accents and glowing effects
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, BookOpen, Users, Trophy, Gamepad2, Coffee } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "INNOVATION",
    description: "Build amazing projects from scratch in just 24 hours. Push your creativity to the limit.",
    color: "#00f5d4",
  },
  {
    icon: BookOpen,
    title: "LEARNING",
    description: "Attend workshops and tech talks from industry experts. Expand your knowledge and skills.",
    color: "#00f5d4",
  },
  {
    icon: Users,
    title: "NETWORKING",
    description: "Connect with sponsors, mentors, and fellow hackers. Build lasting relationships.",
    color: "#00f5d4",
  },
  {
    icon: Trophy,
    title: "PRIZES",
    description: "Win exciting awards for your brilliant solutions. Compete for amazing prizes.",
    color: "#ff006e",
  },
  {
    icon: Gamepad2,
    title: "FUN",
    description: "Enjoy games, activities, and free food throughout the event. It's not all work!",
    color: "#ff006e",
  },
  {
    icon: Coffee,
    title: "FUEL",
    description: "Free meals, snacks, and unlimited coffee to keep you coding through the night.",
    color: "#00f5d4",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Expect() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expect" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#050510] to-black overflow-hidden">
      {/* Animated background grid pattern */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,212,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,212,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "60px 60px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#00f5d4]/5 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-[#ff006e]/5 blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="font-display text-[#00f5d4] text-sm tracking-widest mb-4"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 1 }}
          >
            THE EXPERIENCE
          </motion.h2>
          <motion.h3 
            className="font-display text-white text-3xl md:text-4xl lg:text-5xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            WHAT TO EXPECT
          </motion.h3>
        </motion.div>

        {/* Feature cards */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative p-6 border border-white/10 bg-black/50 backdrop-blur-sm hover:border-[#00f5d4]/50 transition-all duration-500 overflow-hidden"
              variants={cardVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${feature.color}10 0%, transparent 70%)`,
                }}
              />

              {/* Corner accent */}
              <motion.div 
                className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{
                  background: `linear-gradient(135deg, transparent 50%, ${feature.color}15 50%)`,
                }}
              />

              {/* Icon with animation */}
              <motion.div 
                className="relative w-14 h-14 border flex items-center justify-center mb-4 transition-all duration-300"
                style={{ borderColor: `${feature.color}50` }}
                whileHover={{
                  scale: 1.1,
                  borderColor: feature.color,
                }}
              >
                <feature.icon 
                  className="w-7 h-7 transition-all duration-300" 
                  style={{ color: feature.color }}
                />
                
                {/* Pulse effect */}
                <motion.div
                  className="absolute inset-0 border"
                  style={{ borderColor: feature.color }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </motion.div>

              {/* Content */}
              <h4 
                className="font-display text-lg tracking-wider mb-3 transition-colors duration-300"
                style={{ color: feature.color }}
              >
                {feature.title}
              </h4>
              <p className="text-white/60 text-sm leading-relaxed relative z-10">
                {feature.description}
              </p>

              {/* Bottom line accent with animation */}
              <motion.div 
                className="absolute bottom-0 left-0 h-[2px]"
                style={{ backgroundColor: feature.color }}
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />

              {/* Number indicator */}
              <div className="absolute top-4 right-4 text-white/5 font-display text-4xl group-hover:text-white/10 transition-colors">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
