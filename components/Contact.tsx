"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { HERO } from "@/data/profile";
import Link from "next/link";
import SectionMolecules from "@/components/SectionMolecules";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.email}`);
    window.location.href = `mailto:${HERO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 bg-navy overflow-hidden" ref={ref}>
      <SectionMolecules />
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-16 text-center"
        >
          Get in Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-muted text-sm mb-4">Prefer direct messaging? Reach me on LinkedIn — completely free, no signup required.</p>
            <Link
              href={HERO.linkedinMessageUrl || HERO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan text-navy font-semibold rounded-lg hover:bg-cyan/90 transition-colors w-fit"
            >
              <Linkedin className="w-5 h-5" />
              Message on LinkedIn
            </Link>
            <p className="text-muted text-xs">Opens my profile — click &quot;Message&quot; to start a conversation.</p>
            <div className="border-t border-slate-light/20 pt-6 mt-6 space-y-4">
              <a href={`mailto:${HERO.email}`} className="flex items-center gap-4 text-muted hover:text-cyan transition-colors">
                <Mail className="w-6 h-6" />
                <span>{HERO.email}</span>
              </a>
              <a href={`tel:${HERO.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 text-muted hover:text-cyan transition-colors">
                <Phone className="w-6 h-6" />
                <span>{HERO.phone}</span>
              </a>
              <div className="flex items-center gap-4 text-muted">
                <MapPin className="w-6 h-6" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm text-muted mb-2">Name</label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                required
                className="w-full px-4 py-3 bg-slate/50 border border-slate-light/30 rounded-lg text-white placeholder-muted/50 focus:border-cyan focus:ring-1 focus:ring-cyan/50 focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-muted mb-2">Email</label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                required
                className="w-full px-4 py-3 bg-slate/50 border border-slate-light/30 rounded-lg text-white placeholder-muted/50 focus:border-cyan focus:ring-1 focus:ring-cyan/50 focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-muted mb-2">Message</label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                required
                className="w-full px-4 py-3 bg-slate/50 border border-slate-light/30 rounded-lg text-white placeholder-muted/50 focus:border-cyan focus:ring-1 focus:ring-cyan/50 focus:outline-none transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>
            <p className="text-muted text-xs">Uses your default email app to send.</p>
            <button type="submit" className="w-full px-6 py-4 bg-slate border border-slate-light/30 text-white font-semibold rounded-lg hover:border-cyan/50 transition-colors">
              Send via Email
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
