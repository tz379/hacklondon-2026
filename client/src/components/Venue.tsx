/*
 * DESIGN: Neon Void Venue Section
 * - Single venue: Bush House, King's College London
 * - Integrated Google Maps with directions
 * - Clean, focused layout
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation, Clock, Train, ExternalLink } from "lucide-react";

const venueDetails = {
  name: "Bush House",
  institution: "King's College London",
  address: "30 Aldwych, London WC2B 4BG",
  coordinates: { lat: 51.5133, lng: -0.1172 },
  googleMapsUrl: "https://www.google.com/maps/place/Bush+House/@51.5133,-0.1172,17z",
  directionsUrl: "https://www.google.com/maps/dir//Bush+House,+30+Aldwych,+London+WC2B+4BG",
  nearestTube: ["Temple", "Holborn", "Covent Garden"],
  features: [
    "Central London location",
    "24-hour access during event",
    "Multiple collaboration spaces",
    "High-speed WiFi",
  ],
};

export default function Venue() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="venue" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#050510] to-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(0,245,212,0.1) 0%, transparent 50%),
                              radial-gradient(circle at 80% 50%, rgba(255,0,110,0.05) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            THE VENUE
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            WHERE IT HAPPENS
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left - Venue Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main venue card */}
            <div className="p-8 border border-[#00f5d4]/30 bg-black/50 backdrop-blur-sm mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 border border-[#00f5d4] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#00f5d4]" />
                </div>
                <div>
                  <h4 className="font-display text-white text-2xl mb-1">
                    {venueDetails.name}
                  </h4>
                  <p className="text-[#00f5d4] text-sm tracking-wider">
                    {venueDetails.institution}
                  </p>
                </div>
              </div>

              <p className="text-white/60 mb-6">
                {venueDetails.address}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {venueDetails.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-2 text-white/70 text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="w-1.5 h-1.5 bg-[#00f5d4] rounded-full" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Transport info */}
              <div className="p-4 border border-white/10 bg-white/[0.02] mb-6">
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <Train className="w-4 h-4 text-[#00f5d4]" />
                  <span className="text-sm font-medium">Nearest Tube Stations</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {venueDetails.nearestTube.map((station) => (
                    <span
                      key={station}
                      className="px-3 py-1 text-xs text-white/60 border border-white/20 bg-white/5"
                    >
                      {station}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={venueDetails.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 px-6 py-3 bg-[#00f5d4] text-black font-display text-sm tracking-wider hover:bg-[#00f5d4]/90 transition-all duration-300"
                >
                  <Navigation className="w-4 h-4" />
                  GET DIRECTIONS
                </a>
                <a
                  href={venueDetails.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 px-6 py-3 border border-white/30 text-white/70 font-display text-sm tracking-wider hover:border-white/50 hover:text-white transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  VIEW ON MAP
                </a>
              </div>
            </div>

            {/* Event timing info */}
            <motion.div
              className="flex items-center gap-4 p-4 border border-white/10 bg-white/[0.02]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <Clock className="w-5 h-5 text-[#00f5d4]" />
              <div>
                <p className="text-white/80 text-sm">Event Duration</p>
                <p className="text-white/50 text-xs">24 hours of continuous hacking with overnight access</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Map */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Map container */}
            <div className="relative aspect-square lg:aspect-[4/3] border border-white/10 overflow-hidden">
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.2544!2d-0.1172!3d51.5133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b5e7f8e5a5%3A0x9b8f8e8e8e8e8e8e!2sBush%20House!5e0!3m2!1sen!2suk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bush House Location"
              />
              
              {/* Map overlay with venue marker */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    className="relative"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="w-8 h-8 bg-[#00f5d4] rounded-full flex items-center justify-center shadow-lg shadow-[#00f5d4]/50">
                      <MapPin className="w-5 h-5 text-black" />
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-[#00f5d4]" />
                  </motion.div>
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f5d4]" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00f5d4]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00f5d4]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00f5d4]" />
            </div>

            {/* Location badge */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-black border border-[#00f5d4]/50"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              <span className="text-[#00f5d4] text-xs tracking-widest font-display">
                CENTRAL LONDON
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
