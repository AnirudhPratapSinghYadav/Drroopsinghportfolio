"use client";

import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { HERO } from "@/data/profile";

const QUICK_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Innovation", href: "#innovation" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050b12] py-10 px-6 border-t border-slate-700/50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(6,182,212,0.06),transparent)] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="#" className="inline-block">
              <span className="text-xl font-semibold tracking-tight" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                <span className="text-white">Roop Singh</span>
                <span className="text-slate-400"> Yadav</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm mt-1">Chief Scientific & Technical Officer</p>
            <p className="text-slate-600 text-xs mt-2">Leading 85+ scientists across global R&D teams</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-1.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-500 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Connect</h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={HERO.cvPath ?? "/cv/dr-roop-singh-yadav-cv.pdf"}
                download="Dr-Roop-Singh-Yadav-CV.pdf"
                className="inline-flex items-center px-5 py-2.5 bg-white text-[#050b12] text-sm font-medium rounded-md hover:bg-slate-200 transition-colors w-fit"
              >
                Download CV
              </a>
              <Link
                href={HERO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Link>
              <a href={`mailto:${HERO.email}`} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm">
                <Mail className="w-4 h-4" />
                {HERO.email}
              </a>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-slate-700/50 text-center">
          <p className="text-slate-600 text-sm italic mb-1">&ldquo;{HERO.quote}&rdquo;</p>
          <p className="text-slate-600/80 text-xs">© 2025 Dr. Roop Singh Yadav. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
