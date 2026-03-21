"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HERO } from "@/data/profile";

const QUOTE = "My philosophy is simple — Innovation to accelerate, Development to build, Enhancement to sustain, and Acceleration to lead. From lab to plant, science must serve people.";

const STAT_PILLS = ["24+ Years", "10+ Patents", "85+ Scientists Led"];

export default function Quote() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-cyan/5" />
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            "radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.15) 0%, transparent 50%)",
            "radial-gradient(ellipse at 80% 50%, rgba(6,182,212,0.15) 0%, transparent 50%)",
            "radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.15) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
      />
      <div className="relative z-10 max-w-4xl mx-auto text-center" ref={ref}>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-8xl text-gold/30 font-serif block mb-4"
        >
          &ldquo;
        </motion.span>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl lg:text-3xl font-light text-white italic leading-relaxed mb-8"
        >
          {QUOTE}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted text-sm mb-12"
        >
          — Dr. Roop Singh Yadav, FRSC · Chief Scientific Officer & Technical
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {STAT_PILLS.map((pill, i) => (
            <span key={i} className="px-6 py-3 bg-slate/50 rounded-full text-muted text-sm border border-slate-light/30">
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
