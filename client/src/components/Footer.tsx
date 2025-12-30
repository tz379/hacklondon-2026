/*
 * DESIGN: Neon Void Footer
 * - Minimal footer with essential links
 * - Social media icons
 * - Copyright and legal
 */

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram, Mail } from "lucide-react";

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/hacklondon", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com/hacklondon", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/hacklondon", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/hacklondon", label: "GitHub" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#expect", label: "What to Expect" },
  { href: "#venue", label: "Venue" },
  { href: "#sponsor", label: "Sponsors" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      {/* Main footer content */}
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-[#00f5d4] flex items-center justify-center">
                <span className="font-display text-[#00f5d4] text-sm">HL</span>
              </div>
              <span className="font-display text-white text-lg tracking-wider">
                HACKLONDON
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              London's premier student hackathon, bringing together the brightest minds 
              for 24 hours of innovation.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 border border-white/20 flex items-center justify-center text-white/50 hover:text-[#00f5d4] hover:border-[#00f5d4]/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-white text-sm tracking-wider mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-[#00f5d4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white text-sm tracking-wider mb-4">
              GET IN TOUCH
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:hello@hacklondon.org"
                className="flex items-center gap-3 text-white/50 text-sm hover:text-[#00f5d4] transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@hacklondon.org
              </a>
              <a
                href="mailto:sponsor@hacklondon.org"
                className="flex items-center gap-3 text-white/50 text-sm hover:text-[#00f5d4] transition-colors"
              >
                <Mail className="w-4 h-4" />
                sponsor@hacklondon.org
              </a>
            </div>

            {/* Newsletter signup hint */}
            <div className="mt-6 p-4 border border-white/10 bg-white/[0.02]">
              <p className="text-white/70 text-sm mb-2">Stay updated</p>
              <p className="text-white/40 text-xs">
                Follow us on social media for the latest announcements.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © 2026 HackLondon. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 text-xs hover:text-white/60 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/40 text-xs hover:text-white/60 transition-colors">
                Code of Conduct
              </a>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00f5d4] animate-pulse" />
              <span className="text-white/40 text-xs">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
