"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { HERO } from "@/data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Innovation", href: "#innovation" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 w-full bg-navy/90 backdrop-blur-md border-b border-slate-light/20"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="#" className="text-lg sm:text-xl font-semibold tracking-tight">
          <span className="text-white">Dr. Roop Singh</span>
          <span className="text-slate-400"> Yadav</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted hover:text-white transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href={HERO.cvPath ?? "/cv/dr-roop-singh-yadav-cv.pdf"}
            download="Dr-Roop-Singh-Yadav-CV.pdf"
            className="px-4 py-2 border border-slate-500 text-slate-300 rounded-md text-sm font-medium hover:border-slate-400 hover:text-white transition-colors"
          >
            Download CV
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-muted hover:text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-light/20 bg-navy"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-muted hover:text-white py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={HERO.cvPath ?? "/cv/dr-roop-singh-yadav-cv.pdf"}
                download="Dr-Roop-Singh-Yadav-CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="py-3 border border-slate-500 text-slate-300 rounded-lg text-center hover:border-slate-400"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
