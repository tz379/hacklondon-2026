/*
 * DESIGN: Neon Void About Section
 * - Dark background with subtle gradient
 * - Left-aligned content for asymmetry
 * - Date callout with neon accent
 * - Floating geometric shape decoration
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <img 
          src="/images/abstract-floating-shape.png" 
          alt=""
          className="absolute top-1/4 right-10 w-64 h-64 object-contain animate-drift"
        />
      </div>

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
              ABOUT THE EVENT
            </h2>
            <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              WHERE INNOVATION
              <br />
              MEETS THE NIGHT
            </h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              HackLondon is KCL Tech, UCL TechSoc, and UCL CSS' flagship overnight hackathon 
              bringing together talented students from across the UK and Europe for a weekend 
              of innovation, coding, and collaboration. Join us as we continue our tradition 
              of fostering creativity and technical excellence.
            </p>

            {/* Date callout */}
            <motion.div 
              className="inline-flex items-center gap-4 p-4 border border-[#00f5d4]/30 bg-[#00f5d4]/5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="w-12 h-12 border border-[#00f5d4] flex items-center justify-center">
                <Calendar className="w-6 h-6 text-[#00f5d4]" />
              </div>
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
            {[
              { number: "200+", label: "HACKERS" },
              { number: "30+", label: "UNIVERSITIES" },
              { number: "24", label: "HOURS" },
              { number: "£10K+", label: "IN PRIZES" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-6 border border-white/10 bg-white/[0.02] hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/5 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <p className="font-display text-[#00f5d4] text-3xl md:text-4xl mb-2">
                  {stat.number}
                </p>
                <p className="text-white/50 text-xs tracking-wider">{stat.label}</p>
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
            <div className="text-white/70 font-display text-lg tracking-wider hover:text-[#00f5d4] transition-colors cursor-pointer">
              KCL TECH
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="text-white/70 font-display text-lg tracking-wider hover:text-[#00f5d4] transition-colors cursor-pointer">
              UCL TECHSOC
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="text-white/70 font-display text-lg tracking-wider hover:text-[#00f5d4] transition-colors cursor-pointer">
              UCL CSS
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
