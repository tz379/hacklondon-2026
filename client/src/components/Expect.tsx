/*
 * DESIGN: Neon Void What to Expect Section
 * - Feature cards with icons
 * - Alternating layout for visual interest
 * - Neon accents on hover
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, BookOpen, Users, Trophy, Gamepad2 } from "lucide-react";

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
];

export default function Expect() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expect" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#050510] to-black overflow-hidden">
      {/* Background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,212,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,212,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            THE EXPERIENCE
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl">
            WHAT TO EXPECT
          </h3>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative p-6 border border-white/10 bg-white/[0.02] hover:border-[#00f5d4]/50 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Corner accent */}
              <div 
                className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, transparent 50%, ${feature.color}20 50%)`,
                }}
              />

              {/* Icon */}
              <div 
                className="w-12 h-12 border flex items-center justify-center mb-4 transition-all duration-300"
                style={{ borderColor: `${feature.color}50` }}
              >
                <feature.icon 
                  className="w-6 h-6 transition-colors duration-300" 
                  style={{ color: feature.color }}
                />
              </div>

              {/* Content */}
              <h4 
                className="font-display text-lg tracking-wider mb-3 transition-colors duration-300"
                style={{ color: feature.color }}
              >
                {feature.title}
              </h4>
              <p className="text-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom line accent */}
              <div 
                className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: feature.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-white/50 text-sm max-w-2xl mx-auto">
            Plus free meals, snacks, and drinks throughout the event. 
            Everything you need to fuel your creativity and keep coding through the night.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
