"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Shield } from "lucide-react";
import { CERTIFICATIONS, DEGREES, FELLOWSHIPS_AND_CERTIFICATIONS } from "@/data/profile";
import SectionMolecules from "@/components/SectionMolecules";

function CertCard({ cert }: { cert: (typeof CERTIFICATIONS)[0] }) {
  const [imgError, setImgError] = useState(false);
  const isRsc = cert.credentialUrl?.includes("credentials.recognition.rsc.org");
  const linkLabel = isRsc ? "Verify Credential" : "View on LinkedIn";

  const content = (
    <>
      <div className="relative h-40 bg-slate">
        {!imgError ? (
          <Image
            src={cert.imagePath}
            alt={`Certificate: ${cert.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-slate">
            <Shield className="w-16 h-16 text-gold/50" />
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-white mb-1">{cert.title}</h4>
        <p className="text-cyan/80 text-sm mb-1">{cert.issuer}</p>
        <p className="text-muted text-xs">{cert.year}</p>
        {cert.credentialUrl && (
          <span className="text-cyan text-sm mt-2 inline-block hover:underline">
            {linkLabel} →
          </span>
        )}
      </div>
    </>
  );

  if (cert.credentialUrl) {
    return (
      <a
        href={cert.credentialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative overflow-hidden rounded-lg border border-slate-light/30 bg-slate/30 hover:border-cyan/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 block"
      >
        {content}
      </a>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-lg border border-slate-light/30 bg-slate/30">
      {content}
    </div>
  );
}

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="certifications" className="relative py-24 md:py-32 px-6 bg-navy-dark overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4 text-center"
        >
          Professional Fellowships & Certifications
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="block text-center text-gold mb-8"
        >
          — Fellowships —
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid md:grid-cols-3 gap-4 mb-12"
        >
          {FELLOWSHIPS_AND_CERTIFICATIONS.fellowships.map((f, i) => {
            const Wrapper = "credentialUrl" in f && f.credentialUrl ? "a" : "div";
            return (
              <Wrapper
                key={i}
                {...("credentialUrl" in f && f.credentialUrl
                  ? { href: f.credentialUrl, target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="p-4 bg-slate/30 rounded-lg border border-slate-light/20 hover:border-cyan/50 transition-colors block"
              >
                <p className="font-bold text-cyan text-lg">{f.abbr}</p>
                <p className="text-white font-medium">{f.title}</p>
                <p className="text-muted text-sm">{f.org}</p>
                {"credentialUrl" in f && f.credentialUrl && (
                  <p className="text-cyan text-xs mt-2">View credential →</p>
                )}
              </Wrapper>
            );
          })}
        </motion.div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="block text-center text-gold mb-8"
        >
          — Certifications —
        </motion.span>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {FELLOWSHIPS_AND_CERTIFICATIONS.certifications.map((cert, i) => {
            const certWithUrl = cert as typeof cert & { credentialUrl?: string };
            const Wrapper = certWithUrl.credentialUrl ? "a" : "div";
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.25 + i * 0.1 }}>
                <Wrapper
                  {...(certWithUrl.credentialUrl ? { href: certWithUrl.credentialUrl, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="p-6 bg-slate/30 rounded-lg border border-slate-light/20 hover:border-cyan/30 block"
                >
                  <h4 className="font-semibold text-white mb-1">{cert.title}</h4>
                  <p className="text-cyan/80 text-sm">{cert.issuer}</p>
                  {certWithUrl.credentialUrl && <p className="text-cyan text-xs mt-2">View on LinkedIn →</p>}
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="block text-center text-gold mb-8"
        >
          — Certificate Cards —
        </motion.span>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <CertCard cert={cert} />
            </motion.div>
          ))}
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl font-bold text-white mb-6"
        >
          Degrees
        </motion.h3>
        <div className="flex flex-col md:flex-row gap-4">
          {DEGREES.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="flex-1 p-6 bg-slate/30 rounded-lg border border-slate-light/20"
            >
              <p className="font-semibold text-white">{d.degree}</p>
              <p className="text-muted text-sm">{d.institution} · {d.year}</p>
              {"focus" in d && d.focus && <p className="text-muted/90 text-sm mt-2">{d.focus}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
