/*
 * DESIGN: Neon Void Venue Section
 * - Location cards with map-like aesthetic
 * - Provisional status indicator
 * - Clean, minimal layout
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Building2 } from "lucide-react";

const venues = [
  {
    name: "Bush House",
    institution: "King's College London",
    status: "PRIMARY",
  },
  {
    name: "IOE Building",
    institution: "University College London",
    status: "SECONDARY",
  },
  {
    name: "Other UCL Venues",
    institution: "University College London",
    status: "OVERFLOW",
  },
];

export default function Venue() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="venue" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-px h-32 bg-gradient-to-b from-transparent via-[#00f5d4]/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-px h-32 bg-gradient-to-b from-transparent via-[#00f5d4]/30 to-transparent" />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="font-display text-[#00f5d4] text-sm tracking-widest">
              PROVISIONAL VENUE
            </h2>
            <div className="px-2 py-1 border border-[#ff006e]/50 bg-[#ff006e]/10">
              <span className="text-[#ff006e] text-[10px] tracking-wider">TBC</span>
            </div>
          </div>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl">
            WHERE IT HAPPENS
          </h3>
        </motion.div>

        {/* Venue cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.name}
              className="group relative p-6 border border-white/10 bg-white/[0.02] hover:border-[#00f5d4]/30 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Status badge */}
              <div className="absolute top-4 right-4">
                <span className="text-white/30 text-[10px] tracking-wider font-mono">
                  {venue.status}
                </span>
              </div>

              {/* Icon */}
              <div className="w-10 h-10 border border-[#00f5d4]/30 flex items-center justify-center mb-4">
                {index === 0 ? (
                  <MapPin className="w-5 h-5 text-[#00f5d4]" />
                ) : (
                  <Building2 className="w-5 h-5 text-[#00f5d4]/60" />
                )}
              </div>

              {/* Content */}
              <h4 className="font-display text-white text-lg tracking-wider mb-2">
                {venue.name}
              </h4>
              <p className="text-white/50 text-sm">
                {venue.institution}
              </p>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full bg-[#00f5d4]/50 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Map placeholder / Location info */}
        <motion.div
          className="mt-12 p-8 border border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-white/50 text-sm mb-2">Central London Location</p>
              <p className="text-white/70 text-sm max-w-lg">
                Both venues are located in central London with excellent transport links. 
                Detailed directions will be provided closer to the event.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#00f5d4]">
              <div className="w-2 h-2 rounded-full bg-[#00f5d4] animate-pulse" />
              <span className="text-sm tracking-wider">LONDON, UK</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
