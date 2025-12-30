/*
 * DESIGN: Neon Void Hero Section
 * - Full viewport height with deep black background
 * - Floating astronaut as central visual element
 * - Large uppercase typography with wide letter-spacing
 * - Horizon glow effect at bottom
 * - CTA buttons in Instatus style (square, bordered)
 */

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-center">
      {/* Particle background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "url('/images/particle-field.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Horizon glow at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none">
        <img 
          src="/images/horizon-glow.png" 
          alt="" 
          className="w-full h-full object-cover object-top animate-pulse-glow"
        />
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center pt-20">
        {/* Main title */}
        <motion.h1 
          className="font-display text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          BUILD THROUGH
          <br />
          THE NIGHT
        </motion.h1>

        <motion.h2 
          className="font-display text-[#00f5d4] text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          HACKLONDON 2026
        </motion.h2>

        {/* Floating astronaut */}
        <motion.div 
          className="relative w-[280px] h-[400px] sm:w-[320px] sm:h-[460px] md:w-[380px] md:h-[540px] my-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <motion.img 
            src="/images/hero-astronaut.png" 
            alt="Floating astronaut in deep space"
            className="w-full h-full object-contain drop-shadow-[0_0_60px_rgba(0,245,212,0.3)]"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, 0, -2, 0]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        </motion.div>
      </div>

      {/* Bottom CTA section - Instatus style */}
      <motion.div 
        className="absolute bottom-8 left-0 right-0 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          {/* CTA Buttons */}
          <div className="flex gap-2">
            <a 
              href="#register"
              className="group relative flex flex-col items-center justify-center w-24 h-20 border border-[#00f5d4] bg-transparent hover:bg-[#00f5d4]/10 transition-all duration-300"
            >
              <span className="font-display text-[#00f5d4] text-xs tracking-wider">REGISTER</span>
              <span className="font-display text-[#00f5d4] text-sm tracking-wider">NOW</span>
              <span className="absolute top-1 right-1 text-[#00f5d4] text-[10px] font-mono">R</span>
            </a>
            <a 
              href="#sponsor"
              className="group relative flex flex-col items-center justify-center w-24 h-20 border border-[#ff006e] border-dashed bg-transparent hover:bg-[#ff006e]/10 transition-all duration-300"
            >
              <span className="font-display text-[#ff006e] text-xs tracking-wider">BECOME</span>
              <span className="font-display text-[#ff006e] text-sm tracking-wider">SPONSOR</span>
              <span className="absolute top-1 right-1 text-[#ff006e] text-[10px] font-mono">S</span>
            </a>
          </div>

          {/* Feature list */}
          <div className="flex flex-col gap-1 text-left text-sm text-white/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00f5d4]"></span>
              <span>24 hours of innovation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white/60" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}></span>
              <span>Workshops & tech talks</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white/60"></span>
              <span>Amazing prizes to win</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div 
            className="w-1 h-2 bg-[#00f5d4] rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
