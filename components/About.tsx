"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Award, BookOpen, Microscope } from "lucide-react";
import { ABOUT } from "@/data/profile";
import SectionMolecules from "@/components/SectionMolecules";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Award,
  BookOpen,
  Microscope,
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 bg-navy overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="relative pl-6 border-l-2 border-cyan/50">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-gold text-sm font-medium uppercase tracking-wider"
            >
              About Dr. Yadav
            </motion.span>
            <div className="mt-6 space-y-4">
              {ABOUT.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-muted font-light leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {ABOUT.highlights.map((h, i) => {
                const Icon = ICON_MAP[h.icon] || Globe;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Icon className="w-5 h-5 text-cyan flex-shrink-0" />
                    <span className="text-sm text-muted">{h.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div>
            <motion.ul
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 mb-10"
            >
              {ABOUT.philosophy.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted">
                  <span className="text-cyan mt-1">•</span>
                  <span className="font-light">{item}</span>
                </li>
              ))}
            </motion.ul>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative pl-8 py-6"
            >
              <span className="absolute left-0 top-2 text-5xl text-gold/50 font-serif">&ldquo;</span>
              <p className="text-lg italic text-white font-light">{ABOUT.quoteBlock}</p>
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-2 mt-8"
            >
              {ABOUT.badges.map((badge, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-slate/50 rounded text-sm text-muted border border-slate-light/30"
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
