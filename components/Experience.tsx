"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EXPERIENCE } from "@/data/profile";
import SectionMolecules from "@/components/SectionMolecules";

const CAREER_ARC = ["Research Scientist", "R&D Scientist", "Director", "VP", "CSTO"];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 bg-navy-dark overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-16 text-center"
        >
          Career Journey
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-20 items-center"
        >
          {CAREER_ARC.map((step, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="px-3 py-1 bg-slate/50 rounded text-sm text-muted">{step}</span>
              {i < CAREER_ARC.length - 1 && <span className="text-cyan">→</span>}
            </span>
          ))}
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-cyan/50 md:-translate-x-1/2" />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.role}-${i}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              <div className={`pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                <div className={`${i % 2 === 0 ? "md:ml-auto" : ""} ${i % 2 === 1 ? "md:mr-auto" : ""} max-w-md`}>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                    {exp.badge && (
                      <span className="text-xs px-2 py-0.5 bg-gold/20 text-gold rounded">{exp.badge}</span>
                    )}
                  </div>
                  <p className="text-cyan font-medium mb-1">{exp.role}</p>
                  <p className="text-muted text-sm mb-2">{exp.dates}</p>
                  <p className="text-muted/80 text-sm mb-4">{exp.location}</p>
                  <ul className="space-y-2 text-muted text-sm">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-cyan flex-shrink-0">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-cyan flex-shrink-0 -translate-x-1/2 mt-1.5 ring-4 ring-navy-dark" />
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
