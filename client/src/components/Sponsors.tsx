/*
 * DESIGN: Neon Void Sponsors Section
 * - Simplified sponsor showcase without detailed tiers
 * - Placeholder for sponsor logos
 * - CTA to become a sponsor
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Mail, ArrowRight } from "lucide-react";

export default function Sponsors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sponsor" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0,245,212,0.15) 0%, transparent 60%)`,
          }}
        />
      </div>

      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            OUR PARTNERS
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            SPONSORS
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            HackLondon 2026 is made possible by our amazing sponsors who support 
            student innovation and technical excellence.
          </p>
        </motion.div>

        {/* Sponsor logos placeholder */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Coming soon message */}
          <div className="text-center py-16 border border-white/10 border-dashed bg-white/[0.02]">
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 border border-[#00f5d4]/30 mb-6"
              animate={{
                borderColor: ["rgba(0,245,212,0.3)", "rgba(0,245,212,0.6)", "rgba(0,245,212,0.3)"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Sparkles className="w-8 h-8 text-[#00f5d4]/60" />
            </motion.div>
            <p className="text-white/50 text-lg mb-2">Sponsors Coming Soon</p>
            <p className="text-white/30 text-sm">
              We're currently finalizing partnerships for HackLondon 2026
            </p>
          </div>
        </motion.div>

        {/* Become a sponsor CTA */}
        <motion.div
          className="text-center p-8 border border-[#00f5d4]/20 bg-gradient-to-b from-[#00f5d4]/5 to-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h4 className="font-display text-white text-xl mb-4">
            Interested in Sponsoring?
          </h4>
          <p className="text-white/60 mb-6 max-w-lg mx-auto">
            Partner with us to connect with talented students from top UK universities 
            and showcase your brand to the next generation of tech talent.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="mailto:sponsor@hacklondon.org"
              className="group flex items-center gap-3 px-6 py-3 bg-[#00f5d4] text-black font-display text-sm tracking-wider hover:bg-[#00f5d4]/90 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="w-4 h-4" />
              CONTACT US
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          <p className="text-white/40 text-sm mt-4">
            sponsor@hacklondon.org
          </p>
        </motion.div>
      </div>
    </section>
  );
}
