"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Linkedin } from "lucide-react";
import { RECOMMENDATIONS } from "@/data/profile";

const LINKEDIN_RECOMMENDATIONS_URL = "https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/details/recommendations/";

function TestimonialCard({ rec }: { rec: (typeof RECOMMENDATIONS)[0] }) {
  const subtitle = [rec.title, rec.company].filter(Boolean).join(" · ") || "LinkedIn";

  return (
    <div className="flex flex-col rounded-xl border border-slate-700 bg-slate-800/50 p-8 md:p-10 text-left">
      <Quote className="w-14 h-14 text-cyan-500/50 mb-4" strokeWidth={1.5} />
      <blockquote className="text-slate-300 text-lg md:text-xl leading-relaxed italic">
        &ldquo;{rec.quote}&rdquo;
      </blockquote>
      <div className="mt-6 pt-5 border-t border-slate-700" />
      <p className="font-bold text-white text-base mt-3">{rec.name}</p>
      <p className="text-cyan-400 text-sm mt-0.5">{subtitle}</p>
    </div>
  );
}

export default function Recommendations3D() {
  const [index, setIndex] = useState(0);
  const rec = RECOMMENDATIONS[index];
  if (!rec) return null;

  const goPrev = () => setIndex((i) => (i - 1 + RECOMMENDATIONS.length) % RECOMMENDATIONS.length);
  const goNext = () => setIndex((i) => (i + 1) % RECOMMENDATIONS.length);

  return (
    <div className="relative">
      <div className="max-w-2xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative"
          >
            <TestimonialCard rec={rec} />
          </motion.div>
        </AnimatePresence>
      </div>

      {RECOMMENDATIONS.length > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={goPrev}
            className="p-2 rounded-full border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
            aria-label="Previous recommendation"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-1.5">
            {RECOMMENDATIONS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-cyan-500" : "w-1.5 bg-slate-600"}`}
                aria-label={`Recommendation ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={goNext}
            className="p-2 rounded-full border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
            aria-label="Next recommendation"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      <a
        href={LINKEDIN_RECOMMENDATIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-cyan-400 text-sm hover:underline"
      >
        <Linkedin className="w-4 h-4" />
        View all recommendations on LinkedIn →
      </a>
    </div>
  );
}
