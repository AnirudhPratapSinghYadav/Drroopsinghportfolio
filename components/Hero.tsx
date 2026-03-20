"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HERO } from "@/data/profile";
import Hero3D from "./Hero3D";

const STATS = [
  { value: "24+", label: "Years" },
  { value: "10+", label: "Patents" },
  { value: "85+", label: "Scientists" },
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050b12]">
      <div className="absolute inset-0 z-0 opacity-[0.18]">
        <Hero3D />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(6,182,212,0.06),transparent)] z-[1]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,#050b12)]" />

      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-5">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-slate-400 text-sm tracking-widest uppercase"
            >
              {HERO.title}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.1]"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              Roop Singh
              <br />
              <span className="text-slate-400 font-normal">Yadav</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-slate-500 text-base"
            >
              {HERO.subtitle} · {HERO.tagline}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <a
                href={HERO.cvPath ?? "/cv/dr-roop-singh-yadav-cv.pdf"}
                download="Dr-Roop-Singh-Yadav-CV.pdf"
                className="px-6 py-3 bg-white text-[#050b12] text-sm font-medium rounded-md hover:bg-slate-200 transition-colors"
              >
                Download CV
              </a>
              <Link
                href={HERO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-slate-600 text-slate-300 text-sm font-medium rounded-md hover:border-slate-500 hover:text-white transition-colors"
              >
                LinkedIn
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center lg:items-end space-y-6"
          >
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-lg overflow-hidden border border-slate-700/50">
              {!imgError ? (
                <Image
                  src="/images/profile.png"
                  alt="Dr. Roop Singh Yadav"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 192px, 224px"
                  priority
                  loading="eager"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                  <span className="text-slate-600 text-4xl font-light">RS</span>
                </div>
              )}
            </div>
            <div className="flex gap-4">
              {STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <span className="block text-white font-medium text-lg">{stat.value}</span>
                  <span className="text-slate-500 text-xs">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
