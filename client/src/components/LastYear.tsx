/*
 * DESIGN: Neon Void Last Year Section
 * - Highlight previous event success
 * - Statistics and achievements
 * - Link to previous event page
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Users, Building, Trophy, Code } from "lucide-react";

const stats = [
  { icon: Users, value: "200+", label: "Hackers" },
  { icon: Building, value: "30+", label: "Universities" },
  { icon: Trophy, value: "15+", label: "Prizes Awarded" },
  { icon: Code, value: "50+", label: "Projects Built" },
];

export default function LastYear() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#00f5d4]/5 via-transparent to-transparent pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
              LOOKING BACK
            </h2>
            <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              LAST YEAR'S
              <br />
              SUCCESS
            </h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              HackLondon 2025 was a tremendous success, bringing together over 200 hackers 
              from 30+ universities across the UK and Europe. Teams built incredible projects, 
              formed lasting connections, and pushed the boundaries of what's possible in 24 hours.
            </p>

            {/* CTA to previous event */}
            <a
              href="https://www.notion.so/HackLondon-2025-152070f39b248002bf16f071fe16acf1"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3 border border-[#00f5d4] text-[#00f5d4] hover:bg-[#00f5d4]/10 transition-all duration-300"
            >
              <span className="font-display text-sm tracking-wider">VIEW 2025 EVENT</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right - Stats grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="group p-6 border border-white/10 bg-white/[0.02] hover:border-[#00f5d4]/30 hover:bg-[#00f5d4]/5 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <stat.icon className="w-6 h-6 text-[#00f5d4]/60 mb-4 group-hover:text-[#00f5d4] transition-colors" />
                <p className="font-display text-[#00f5d4] text-3xl md:text-4xl mb-1">
                  {stat.value}
                </p>
                <p className="text-white/50 text-xs tracking-wider uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Quote/Testimonial */}
        <motion.div
          className="mt-16 p-8 border-l-2 border-[#00f5d4]/50 bg-gradient-to-r from-[#00f5d4]/5 to-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-white/80 text-lg italic mb-4">
            "An incredible experience that pushed us to our limits. We built something 
            we're truly proud of and made friends for life."
          </p>
          <p className="text-[#00f5d4] text-sm tracking-wider">
            — HackLondon 2025 Participant
          </p>
        </motion.div>
      </div>
    </section>
  );
}
