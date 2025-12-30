/*
 * DESIGN: Neon Void Hero Section with Anime.js
 * - Full viewport height with deep black background
 * - Floating astronaut with anime.js keyframe animation
 * - Large uppercase typography with wide letter-spacing
 * - Horizon glow effect at bottom
 * - CTA buttons: REGISTER NOW / LEARN MORE
 */

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createTimeline } from "animejs";
import Countdown from "./Countdown";

export default function Hero() {
  const astronautRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!astronautRef.current) return;

    // Create anime.js timeline for astronaut keyframe animation
    const tl = createTimeline({
      loop: true,
    });

    // Keyframe animation sequence:
    // 1. Float up and rotate slightly
    // 2. Move to left and spin
    // 3. Move to right and drift down
    // 4. Return to center
    tl
      // Initial floating up
      .add(astronautRef.current, {
        translateY: [-20, -40],
        rotate: [0, 5],
        duration: 2000,
        ease: "inOutQuad",
      })
      // Move to left and spin
      .add(astronautRef.current, {
        translateX: [0, -80],
        translateY: [-40, -30],
        rotate: [5, 375],
        duration: 3500,
        ease: "inOutSine",
      })
      // Move to right and drift down
      .add(astronautRef.current, {
        translateX: [-80, 60],
        translateY: [-30, 20],
        rotate: [15, -10],
        duration: 3000,
        ease: "inOutSine",
      })
      // Return to center
      .add(astronautRef.current, {
        translateX: [60, 0],
        translateY: [20, 0],
        rotate: [-10, 0],
        duration: 2500,
        ease: "inOutSine",
      });

    return () => {
      tl.pause();
    };
  }, []);

  // Parallax effect for particles
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const moveX = (clientX - innerWidth / 2) / 50;
      const moveY = (clientY - innerHeight / 2) / 50;
      
      const particles = containerRef.current.querySelector(".particles-bg") as HTMLElement;
      if (particles) {
        particles.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-center"
    >
      {/* Particle background with parallax */}
      <div 
        className="particles-bg absolute inset-0 opacity-30 transition-transform duration-300 ease-out"
        style={{
          backgroundImage: "url('/images/particle-field.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Animated stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Horizon glow at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none">
        <motion.img 
          src="/images/horizon-glow.png" 
          alt="" 
          className="w-full h-full object-cover object-top"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center pt-20">
        {/* Main title with stagger animation */}
        <motion.h1 
          className="font-display text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            BUILD THROUGH
          </motion.span>
          <br />
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            THE NIGHT
          </motion.span>
        </motion.h1>

        <motion.h2 
          className="font-display text-[#00f5d4] text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          HACKLONDON 2026
        </motion.h2>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-4"
        >
          <Countdown />
        </motion.div>

        {/* Floating astronaut with anime.js animation */}
        <motion.div 
          className="relative w-[280px] h-[400px] sm:w-[320px] sm:h-[460px] md:w-[380px] md:h-[540px] my-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <img 
            ref={astronautRef}
            src="/images/hero-astronaut.png" 
            alt="Floating astronaut in deep space"
            className="w-full h-full object-contain drop-shadow-[0_0_60px_rgba(0,245,212,0.3)] will-change-transform"
          />
          
          {/* Glow effect behind astronaut */}
          <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
            <div className="w-full h-full bg-gradient-radial from-[#00f5d4]/40 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Bottom CTA section */}
      <motion.div 
        className="absolute bottom-12 left-0 right-0 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          {/* CTA Buttons - Updated to REGISTER NOW / LEARN MORE */}
          <div className="flex gap-3">
            <motion.a 
              href="#register"
              className="group relative flex flex-col items-center justify-center px-6 py-4 border border-[#00f5d4] bg-[#00f5d4]/10 hover:bg-[#00f5d4]/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-display text-[#00f5d4] text-xs tracking-wider">REGISTER</span>
              <span className="font-display text-[#00f5d4] text-sm tracking-wider font-bold">NOW</span>
              <span className="absolute top-1 right-1 text-[#00f5d4] text-[10px] font-mono opacity-50">R</span>
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 border border-[#00f5d4]"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.a>
            <motion.a 
              href="#about"
              className="group relative flex flex-col items-center justify-center px-6 py-4 border border-white/40 bg-transparent hover:bg-white/5 hover:border-white/60 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-display text-white/80 text-xs tracking-wider">LEARN</span>
              <span className="font-display text-white/80 text-sm tracking-wider font-bold">MORE</span>
              <span className="absolute top-1 right-1 text-white/50 text-[10px] font-mono">L</span>
            </motion.a>
          </div>

          {/* Feature list */}
          <div className="flex flex-col gap-1 text-left text-sm text-white/80">
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
            >
              <span className="w-2 h-2 rounded-full bg-[#00f5d4]"></span>
              <span>24 hours of innovation</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 }}
            >
              <span className="w-2 h-2 bg-white/60" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}></span>
              <span>Workshops & tech talks</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 }}
            >
              <span className="w-2 h-2 bg-white/60"></span>
              <span>Amazing prizes to win</span>
            </motion.div>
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
