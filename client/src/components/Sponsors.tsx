/*
 * DESIGN: Neon Void Sponsors Section
 * - Three-tier sponsorship display (Gold, Silver, Bronze)
 * - Card-based layout with benefits list
 * - Pricing prominently displayed
 * - CTA for sponsorship inquiry
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Star, Medal, Check, ArrowRight } from "lucide-react";

const sponsorTiers = [
  {
    name: "BRONZE",
    price: "£2,000",
    icon: Medal,
    color: "#CD7F32",
    borderColor: "border-[#CD7F32]/30",
    hoverBorder: "hover:border-[#CD7F32]/60",
    bgHover: "hover:bg-[#CD7F32]/5",
    benefits: [
      "Logo placement on social media and event backdrops",
      "Promotional materials in participant kits",
      "Invitation to host 1 workshop at a shared time slot",
      "Single booth at integrated careers fair",
      "Can serve as judges or mentors for the event",
    ],
  },
  {
    name: "SILVER",
    price: "£4,000",
    icon: Star,
    color: "#C0C0C0",
    borderColor: "border-[#C0C0C0]/30",
    hoverBorder: "hover:border-[#C0C0C0]/60",
    bgHover: "hover:bg-[#C0C0C0]/5",
    benefits: [
      "All Bronze benefits included",
      "Option to sponsor challenge categories",
      "Larger logo placements on social media and backdrops",
      "Logo placement on merchandise produced",
      "Access to CVs (GDPR Compliant)",
      "Exclusive workshop time slot",
      "Prominent large booth at careers fair",
    ],
  },
  {
    name: "GOLD HEADLINE",
    price: "£8,000",
    icon: Crown,
    color: "#FFD700",
    borderColor: "border-[#FFD700]/30",
    hoverBorder: "hover:border-[#FFD700]/60",
    bgHover: "hover:bg-[#FFD700]/5",
    featured: true,
    benefits: [
      "All Silver benefits included",
      "Headline sponsor status (\"HackLondon, powered by...\")",
      "Central primary logo placement on all marketing",
      "Invitation to host a keynote speaker",
      "Option to create your own sponsored track",
      "Triple-sized booth at central location",
    ],
  },
];

export default function Sponsors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sponsor" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#050510] to-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img 
          src="/images/particle-field.png" 
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            PARTNERSHIP OPPORTUNITIES
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            SPONSORSHIP TIERS
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            Interested in sponsoring HackLondon 2026? We offer various sponsorship tiers 
            to help you connect with talented students and showcase your brand.
          </p>
        </motion.div>

        {/* Sponsor tier cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {sponsorTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative p-6 lg:p-8 border bg-black/50 backdrop-blur-sm transition-all duration-300 ${tier.borderColor} ${tier.hoverBorder} ${tier.bgHover} ${
                tier.featured ? "md:-mt-4 md:mb-4" : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Featured badge */}
              {tier.featured && (
                <div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1"
                  style={{ backgroundColor: tier.color }}
                >
                  <span className="text-black text-[10px] font-display tracking-wider">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-10 h-10 border flex items-center justify-center"
                  style={{ borderColor: `${tier.color}50` }}
                >
                  <tier.icon className="w-5 h-5" style={{ color: tier.color }} />
                </div>
                <div>
                  <h4 
                    className="font-display text-lg tracking-wider"
                    style={{ color: tier.color }}
                  >
                    {tier.name}
                  </h4>
                  <p className="font-display text-white text-2xl">{tier.price}</p>
                </div>
              </div>

              {/* Benefits list */}
              <ul className="space-y-3 mb-8">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check 
                      className="w-4 h-4 mt-0.5 flex-shrink-0" 
                      style={{ color: tier.color }} 
                    />
                    <span className="text-white/70 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="mailto:sponsor@hacklondon.org"
                className="group flex items-center justify-center gap-2 w-full py-3 border transition-all duration-300"
                style={{ 
                  borderColor: `${tier.color}50`,
                  color: tier.color,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = `${tier.color}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <span className="text-sm tracking-wider">ENQUIRE NOW</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Additional CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-white/50 text-sm mb-4">
            Looking for a custom sponsorship package?
          </p>
          <a
            href="mailto:sponsor@hacklondon.org"
            className="inline-flex items-center gap-2 text-[#00f5d4] hover:text-[#00f5d4]/80 transition-colors"
          >
            <span className="text-sm tracking-wider">Contact us at sponsor@hacklondon.org</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
