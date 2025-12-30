/*
 * DESIGN: Neon Void About Section
 * - Dark background with subtle gradient
 * - Left-aligned content for asymmetry
 * - Date callout with neon accent
 * - Enhanced animations with anime.js style effects
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Users, Building, Clock, Trophy } from "lucide-react";

const stats = [
  { number: "200+", label: "HACKERS", icon: Users },
  { number: "30+", label: "UNIVERSITIES", icon: Building },
  { number: "24", label: "HOURS", icon: Clock },
  { number: "£10K+", label: "IN PRIZES", icon: Trophy },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <motion.img 
          src="/images/abstract-floating-shape.png" 
          alt=""
          className="absolute top-1/4 right-10 w-64 h-64 object-contain"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="font-display text-[#00f5d4] text-sm tracking-widest mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              ABOUT THE EVENT
            </motion.h2>
            <motion.h3 
              className="font-display text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-block">WHERE INNOVATION</span>
              <br />
              <span className="inline-block text-[#00f5d4]">MEETS THE NIGHT</span>
            </motion.h3>
            <motion.p 
              className="text-white/70 text-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              HackLondon is KCL Tech, UCL TechSoc, and UCL CSS' flagship overnight hackathon 
              bringing together talented students from across the UK and Europe for a weekend 
              of innovation, coding, and collaboration. Join us as we continue our tradition 
              of fostering creativity and technical excellence.
            </motion.p>

            {/* Date callout */}
            <motion.div 
              className="inline-flex items-center gap-4 p-4 border border-[#00f5d4]/30 bg-[#00f5d4]/5 hover:bg-[#00f5d4]/10 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="w-12 h-12 border border-[#00f5d4] flex items-center justify-center"
                animate={{
                  borderColor: ["rgba(0,245,212,1)", "rgba(0,245,212,0.5)", "rgba(0,245,212,1)"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Calendar className="w-6 h-6 text-[#00f5d4]" />
              </motion.div>
              <div>
                <p className="text-white/50 text-sm">Save the Date</p>
                <p className="font-display text-[#00f5d4] text-xl tracking-wider">MARCH 2026</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Stats/Info cards */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="group relative p-6 border border-white/10 bg-white/[0.02] hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/5 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Icon background */}
                <stat.icon className="absolute top-2 right-2 w-8 h-8 text-white/5 group-hover:text-[#00f5d4]/10 transition-colors" />
                
                <motion.p 
                  className="font-display text-[#00f5d4] text-3xl md:text-4xl mb-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {stat.number}
                </motion.p>
                <p className="text-white/50 text-xs tracking-wider">{stat.label}</p>
                
                {/* Animated underline on hover */}
                <motion.div 
                  className="absolute bottom-0 left-0 h-0.5 bg-[#00f5d4]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Organizers */}
        <motion.div 
          className="mt-16 pt-16 border-t border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-white/50 text-sm tracking-wider mb-6">ORGANISED BY</p>
          <div className="flex flex-wrap items-center gap-8">
            {["KCL TECH", "UCL TECHSOC", "UCL CSS"].map((org, index) => (
              <motion.div
                key={org}
                className="relative group"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <span className="text-white/70 font-display text-lg tracking-wider group-hover:text-[#00f5d4] transition-colors cursor-pointer">
                  {org}
                </span>
                <motion.div
                  className="absolute -bottom-1 left-0 h-px bg-[#00f5d4]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
                {index < 2 && (
                  <span className="hidden sm:inline-block ml-8 w-px h-6 bg-white/20" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
