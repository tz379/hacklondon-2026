/*
 * DESIGN: Neon Void FAQ Section
 * - Accordion-style FAQ items
 * - Animated expand/collapse
 * - ReactBits-style animated background
 */

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { BeamsBackground, ParticlesBackground } from "./backgrounds";

const faqData = [
  {
    category: "General",
    questions: [
      {
        q: "What is HackLondon?",
        a: "HackLondon is London's premier student hackathon, organized by KCL Tech, UCL TechSoc, and UCL CSS. It's a 24-hour event where students come together to build innovative projects, attend workshops, and compete for prizes.",
      },
      {
        q: "When and where is HackLondon 2026?",
        a: "HackLondon 2026 will take place on March 14-15, 2026 at Bush House, King's College London. The event runs for 24 hours with overnight access to the venue.",
      },
      {
        q: "Is HackLondon free to attend?",
        a: "Yes! HackLondon is completely free for all participants. We provide free meals, snacks, drinks, and swag throughout the event.",
      },
    ],
  },
  {
    category: "Eligibility",
    questions: [
      {
        q: "Who can participate?",
        a: "HackLondon is open to all university students from the UK and Europe. Whether you're an undergraduate, postgraduate, or PhD student, you're welcome to join!",
      },
      {
        q: "Do I need coding experience?",
        a: "No prior coding experience is required! We welcome hackers of all skill levels. We'll have beginner-friendly workshops and mentors to help you learn and build your project.",
      },
      {
        q: "Can I participate solo or do I need a team?",
        a: "You can participate solo or in a team of up to 4 people. If you don't have a team, don't worry! We'll have team formation activities at the start of the event.",
      },
    ],
  },
  {
    category: "Logistics",
    questions: [
      {
        q: "What should I bring?",
        a: "Bring your laptop, charger, student ID, and any hardware you want to hack with. We recommend bringing toiletries and a sleeping bag if you plan to rest during the event.",
      },
      {
        q: "Is accommodation provided?",
        a: "The venue will be open 24 hours with designated rest areas. While we don't provide beds, you're welcome to bring sleeping bags. For those traveling from outside London, we can suggest nearby budget accommodations.",
      },
      {
        q: "Will food be provided?",
        a: "Yes! We provide all meals, snacks, and drinks throughout the 24-hour event. We cater to various dietary requirements - just let us know when you register.",
      },
    ],
  },
  {
    category: "Projects & Prizes",
    questions: [
      {
        q: "What can I build?",
        a: "You can build anything! Web apps, mobile apps, hardware projects, games, AI/ML projects - the choice is yours. We'll also have sponsor challenges with specific themes.",
      },
      {
        q: "What prizes are available?",
        a: "We have over £10,000 in prizes including cash awards, tech gadgets, and exclusive opportunities from our sponsors. Prizes are awarded for overall winners and category-specific challenges.",
      },
      {
        q: "Can I start working on my project before the event?",
        a: "No, all projects must be started from scratch at the hackathon. You can brainstorm ideas beforehand, but no code or design work should be done prior to the event.",
      },
    ],
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}

function FAQItem({ question, answer, isOpen, onClick, index }: FAQItemProps) {
  return (
    <motion.div
      className="border border-white/10 bg-black/30 backdrop-blur-sm overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <button
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
        onClick={onClick}
      >
        <span className="text-white/90 text-sm sm:text-base pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-[#00f5d4]" />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-4 border-t border-white/5">
              <p className="text-white/60 text-sm leading-relaxed pt-4">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (key: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#030308] to-black overflow-hidden">
      {/* ReactBits-style animated backgrounds */}
      <BeamsBackground color="#00f5d4" beamCount={6} />
      <ParticlesBackground count={20} color="#00f5d4" minSize={1} maxSize={2} />

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, rgba(0,245,212,0.3) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center justify-center w-14 h-14 border border-[#00f5d4]/30 mb-6"
            animate={{
              borderColor: ["rgba(0,245,212,0.3)", "rgba(0,245,212,0.6)", "rgba(0,245,212,0.3)"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <HelpCircle className="w-7 h-7 text-[#00f5d4]" />
          </motion.div>
          <h2 className="font-display text-[#00f5d4] text-sm tracking-widest mb-4">
            GOT QUESTIONS?
          </h2>
          <h3 className="font-display text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            FAQ
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            Everything you need to know about HackLondon 2026. Can't find your answer? 
            Feel free to reach out to us.
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqData.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              {/* Category title */}
              <h4 className="font-display text-[#00f5d4] text-sm tracking-wider mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-[#00f5d4]/50" />
                {category.category.toUpperCase()}
              </h4>

              {/* Questions */}
              <div className="space-y-2">
                {category.questions.map((item, questionIndex) => {
                  const key = `${category.category}-${questionIndex}`;
                  return (
                    <FAQItem
                      key={key}
                      question={item.q}
                      answer={item.a}
                      isOpen={openItems.has(key)}
                      onClick={() => toggleItem(key)}
                      index={questionIndex}
                    />
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          className="mt-16 text-center p-8 border border-white/10 bg-black/30 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/70 mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:hello@hacklondon.org"
            className="inline-flex items-center gap-2 text-[#00f5d4] hover:text-[#00f5d4]/80 transition-colors"
          >
            <span className="text-sm tracking-wider">Contact us at hello@hacklondon.org</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
