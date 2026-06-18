"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Link2,
  GitFork,
  MessageCircle,
} from "lucide-react";
import { contactData } from "@/lib/data";

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const contactLinks = [
    { icon: <Mail size={16} />, label: "Email", value: contactData.email, href: `mailto:${contactData.email}`, color: "#4F46E5" },
    { icon: <Phone size={16} />, label: "Phone / WhatsApp", value: contactData.phone, href: contactData.whatsapp, color: "#10B981" },
    { icon: <Globe size={16} />, label: "Website", value: "digitoolzbox.com", href: contactData.website, color: "#06B6D4" },
    { icon: <MapPin size={16} />, label: "Location", value: contactData.location, href: "#", color: "#A855F7" },
    { icon: <Link2 size={16} />, label: "LinkedIn", value: "linkedin.com/in/sumitdebx1", href: contactData.linkedin, color: "#0A66C2" },
    { icon: <GitFork size={16} />, label: "GitHub", value: "github.com/sumitdebx1-sudo", href: contactData.github, color: "#94A3B8" },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(79,70,229,0.06) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-4">
            Let&apos;s Connect
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            Start a{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl mx-auto">
            Whether you have a project idea, want to collaborate, or just want to say hi — I&apos;d love to hear from you. Every serious inquiry gets a personal response.
          </p>
        </motion.div>

        {/* Identity card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.05 }}
          className="glass-panel rounded-2xl p-6 mb-6 text-center"
        >
          <h3 className="text-lg font-bold font-display text-white mb-1">Sumit Deb</h3>
          <p className="text-sm text-[#94A3B8]">Digital Entrepreneur · Web Developer · Product Builder</p>
          <p className="text-sm text-[#94A3B8] mt-1">
            Based in Agartala, Tripura, India 🇮🇳 — building for the global web.
          </p>
        </motion.div>

        {/* Contact Links grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {contactLinks.map(({ icon, label, value, href, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") || href.startsWith("mailto") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.07 }}
              whileHover={{ y: -3 }}
              className="flex items-center gap-3 p-4 glass-panel glass-panel-hover rounded-xl transition-all duration-200 group"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${color}20` }}
              >
                <span style={{ color }}>{icon}</span>
              </div>
              <div className="min-w-0">
                <div className="text-xs text-[#94A3B8] mb-0.5">{label}</div>
                <div className="text-sm font-medium text-white truncate group-hover:text-indigo-300 transition-colors">
                  {value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.a
          href={contactData.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          data-cursor="button"
          className="flex items-center justify-center gap-2 w-full p-4 rounded-xl text-sm font-semibold text-white transition-all duration-300 shadow-lg"
          style={{
            background: "linear-gradient(to right, #10B981, #059669)",
            boxShadow: "0 4px 20px rgba(16,185,129,0.25)",
          }}
        >
          <MessageCircle size={16} />
          Chat on WhatsApp — +91 {contactData.phone.replace("+91 ", "")}
        </motion.a>
      </div>
    </section>
  );
}
