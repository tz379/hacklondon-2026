/*
 * DESIGN: Neon Void - HackLondon 2026 Homepage
 * 
 * Design Philosophy:
 * - Deep black background like cosmic void (#000000)
 * - Electric cyan (#00f5d4) as primary accent
 * - Neon pink (#ff006e) as secondary accent
 * - Sharp edges, minimal rounded corners
 * - High contrast typography with wide letter-spacing
 * - Floating elements with subtle animations
 */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expect from "@/components/Expect";
import Venue from "@/components/Venue";
import Sponsors from "@/components/Sponsors";
import LastYear from "@/components/LastYear";
import FAQ from "@/components/FAQ";
import Register from "@/components/Register";
import Footer from "@/components/Footer";
import LiveAnnouncements from "@/components/LiveAnnouncements";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />
      <LiveAnnouncements />
      <main>
        <Hero />
        <About />
        <Expect />
        <Venue />
        <Sponsors />
        <LastYear />
        <FAQ />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
