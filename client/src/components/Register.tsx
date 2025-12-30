/*
 * DESIGN: Neon Void Register CTA Section
 * - Full-width call to action
 * - Prominent registration button
 * - Countdown or date display
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Rocket } from "lucide-react";

export default function Register() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="register" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#00f5d4]/10 via-transparent to-transparent" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('/images/particle-field.png')",
            backgroundSize: "cover",
          }}
        />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#00f5d4]/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#00f5d4]/20 to-transparent" />

      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 border border-[#00f5d4]/50 mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Rocket className="w-8 h-8 text-[#00f5d4]" />
          </motion.div>

          {/* Heading */}
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            READY TO BUILD?
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            JOIN THE MISSION
          </h3>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Be part of London's most exciting hackathon. Register now to secure your spot 
            and prepare for 24 hours of innovation, learning, and fun.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://forms.gle/hacklondon2026"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-[#00f5d4] text-black font-display text-sm tracking-wider hover:bg-[#00f5d4]/90 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              REGISTER NOW
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <a
              href="mailto:hello@hacklondon.org"
              className="flex items-center gap-3 px-8 py-4 border border-white/30 text-white/70 font-display text-sm tracking-wider hover:border-white/50 hover:text-white transition-all duration-300"
            >
              CONTACT US
            </a>
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <div className="w-2 h-2 rounded-full bg-[#00f5d4]" />
              <span>Free to attend</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <div className="w-2 h-2 rounded-full bg-[#00f5d4]" />
              <span>All skill levels welcome</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <div className="w-2 h-2 rounded-full bg-[#00f5d4]" />
              <span>Food & drinks provided</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
