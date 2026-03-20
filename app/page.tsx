"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Innovation from "@/components/Innovation";
import Certifications from "@/components/Certifications";
import Gallery from "@/components/Gallery";
import Quote from "@/components/Quote";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [maxScroll, setMaxScroll] = useState(1);

  useEffect(() => {
    const updateMaxScroll = () => {
      setMaxScroll(document.documentElement.scrollHeight - window.innerHeight);
    };
    updateMaxScroll();
    window.addEventListener("resize", updateMaxScroll);
    return () => window.removeEventListener("resize", updateMaxScroll);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrollY(y);
          setShowBackToTop(y > 500);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollProgress = maxScroll > 0 ? Math.min((scrollY / maxScroll) * 100, 100) : 0;

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-cyan z-[100] origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden
      />

      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Innovation />
        <Certifications />
        <Gallery />
        <Quote />
        <Contact />
        <Footer />
      </main>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 p-3 bg-cyan text-navy rounded-full shadow-lg hover:bg-cyan/90 transition-colors z-50"
            aria-label="Back to top"
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
