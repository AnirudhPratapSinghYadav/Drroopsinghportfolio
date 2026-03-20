"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CONFERENCE_EMBEDDED_POSTS, OTHER_CONFERENCES } from "@/data/profile";
import Recommendations3D from "@/components/Recommendations3D";
import SectionMolecules from "@/components/SectionMolecules";

const LINKEDIN_ACTIVITY_URL = "https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/recent-activity/";

type EmbedItem = { embedId: string; embedUrl: string; height: number };

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function IframeCarousel({ items }: { items: EmbedItem[] }) {
  const [index, setIndex] = useState(0);
  const isDesktop = useIsDesktop();

  const slideCount = isDesktop ? Math.ceil(items.length / 2) : items.length;
  const clampedIndex = Math.min(index, Math.max(0, slideCount - 1));

  const visibleItems = isDesktop
    ? [items[clampedIndex * 2], items[clampedIndex * 2 + 1]].filter(Boolean)
    : [items[clampedIndex]].filter(Boolean);

  const goPrev = () => setIndex((i) => (i - 1 + slideCount) % slideCount);
  const goNext = () => setIndex((i) => (i + 1) % slideCount);

  return (
    <div className="relative">
      <div
        className={`grid gap-6 ${isDesktop ? "grid-cols-2" : "grid-cols-1"} place-items-center`}
      >
        {visibleItems.map((item) => (
          <div key={item.embedId} className="w-full max-w-[504px] flex justify-center px-2 sm:px-0">
            <iframe
              src={item.embedUrl}
              width={504}
              height={600}
              frameBorder="0"
              allowFullScreen={true}
              title="LinkedIn Post"
              className="w-full max-w-full rounded-lg"
            />
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={goPrev}
            className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: slideCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === clampedIndex ? "w-6 bg-cyan-500" : "w-1.5 bg-slate-600"}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={goNext}
            className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

function ConferencesSection() {
  return (
    <div>
      <IframeCarousel items={CONFERENCE_EMBEDDED_POSTS} />
      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        {OTHER_CONFERENCES.map((c, i) => (
          <a key={i} href={c.linkedInPostUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border border-slate-light/30 text-muted text-sm hover:border-cyan/50 hover:text-cyan transition-colors">
            {c.name}
          </a>
        ))}
        <a href={LINKEDIN_ACTIVITY_URL} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-cyan/20 text-cyan text-sm font-medium hover:bg-cyan/30 transition-colors">
          View more on LinkedIn →
        </a>
      </div>
    </div>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="gallery" className="relative py-24 md:py-32 px-6 bg-navy overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-6xl mx-auto space-y-24">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-3xl md:text-4xl font-bold text-white text-center">
          Global Footprint & Conferences
        </motion.h2>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">Conferences</h3>
          <ConferencesSection />
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">LinkedIn Recommendations</h3>
          <Recommendations3D />
        </div>
      </div>
    </section>
  );
}
