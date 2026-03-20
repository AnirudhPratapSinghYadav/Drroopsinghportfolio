"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PATENTS, PUBLICATIONS, AWARDS, SELECT_FRAMEWORK } from "@/data/profile";
import SectionMolecules from "@/components/SectionMolecules";

function MoleculeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="16" r="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="48" r="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="48" cy="48" r="6" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="22" x2="22" y2="42" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="22" x2="42" y2="42" stroke="currentColor" strokeWidth="2" />
      <line x1="16" y1="48" x2="48" y2="48" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function Innovation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hoveredPatent, setHoveredPatent] = useState<number | null>(null);
  const [hoveredHex, setHoveredHex] = useState<number | null>(null);

  return (
    <section id="innovation" className="relative py-24 md:py-32 px-6 bg-navy overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-6xl mx-auto space-y-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white text-center"
        >
          Innovation & Intellectual Property
        </motion.h2>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted text-center mb-8"
          >
            10+ Granted & Published Patents Across US, EP, WO
          </motion.p>
          <div className="border border-slate-light/30 rounded-lg overflow-hidden">
            <div className="hidden md:grid grid-cols-4 gap-4 bg-slate/50 px-6 py-4 text-sm font-semibold text-muted uppercase">
              <div>Patent Name</div>
              <div>Patent Number</div>
              <div>Country</div>
              <div className="w-12" />
            </div>
            {PATENTS.map((p, i) => (
              <motion.div
                key={i}
                onMouseEnter={() => setHoveredPatent(i)}
                onMouseLeave={() => setHoveredPatent(null)}
                className={`grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 px-6 py-5 border-t border-slate-light/20 transition-colors ${
                  hoveredPatent === i ? "bg-slate/60" : ""
                }`}
              >
                <div className="font-medium text-white">{p.name}</div>
                <div className="text-muted text-sm md:order-none order-3">{p.number}</div>
                <div className="text-muted text-sm">{p.country}</div>
                <div className="flex justify-end md:order-none order-last">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredPatent === i ? 1 : 0 }}
                    className="w-8 h-8 text-cyan/60"
                  >
                    <MoleculeIcon />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">Global Recognition & Awards</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            {AWARDS.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.18 + i * 0.05 }}
                className="px-4 py-2 bg-gold/10 border border-gold/30 rounded-lg"
              >
                <p className="text-white font-medium">{a.title}</p>
                <p className="text-muted text-sm">{a.org} · {a.year}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">Publications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PUBLICATIONS.map((pub, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="p-6 bg-slate/30 rounded-lg border border-slate-light/20 hover:border-cyan/30 transition-colors"
              >
                <span className="text-xs px-2 py-0.5 bg-gold/20 text-gold rounded mb-2 inline-block">Peer Reviewed</span>
                <p className="text-white font-medium">{pub.journal}</p>
                <p className="text-muted text-sm">{pub.volume} · {pub.year}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">The SELECT Framework — Pioneered at Centrient/DSM Sinochem</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {SELECT_FRAMEWORK.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.05 }}
                onMouseEnter={() => setHoveredHex(i)}
                onMouseLeave={() => setHoveredHex(null)}
                className={`relative p-6 rounded-lg border transition-all cursor-default ${
                  hoveredHex === i ? "border-cyan bg-cyan/10" : "border-slate-light/30 bg-slate/20"
                }`}
                title={item.description}
              >
                <span className="text-2xl font-bold text-cyan">{item.letter}</span>
                <p className="text-white font-medium mt-1">{item.word}</p>
                <p className="text-muted text-xs mt-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
