"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  Globe,
  Link2,
  GitFork,
  MessageCircle,
  ArrowUp,
} from "lucide-react";
import { contactData } from "@/lib/data";

const socialLinks = [
  { icon: <Mail size={16} />, href: `mailto:${contactData.email}`, label: "Email" },
  { icon: <MessageCircle size={16} />, href: contactData.whatsapp, label: "WhatsApp" },
  { icon: <Globe size={16} />, href: contactData.website, label: "Website" },
  { icon: <Link2 size={16} />, href: contactData.linkedin, label: "LinkedIn" },
  { icon: <GitFork size={16} />, href: contactData.github, label: "GitHub" },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/[0.06]" ref={ref}>
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(79,70,229,0.05) 0%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold font-display mb-4"
          >
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              SUMIT
            </span>
            <span className="text-white">.DEV</span>
          </motion.div>

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#94A3B8] text-base italic max-w-md mb-8"
          >
            "Building digital solutions, one product at a time."
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-10"
          >
            {socialLinks.map(({ icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") || href.startsWith("mailto") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass-panel border border-white/[0.08] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-indigo-500/30 transition-all duration-200"
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Nav Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#94A3B8] mb-10"
          >
            {["Hero", "Journey", "Experience", "Projects", "Skills", "Achievements", "Contact"].map(
              (label) => (
                <button
                  key={label}
                  onClick={() =>
                    document
                      .getElementById(label.toLowerCase())
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hover:text-white transition-colors"
                >
                  {label}
                </button>
              )
            )}
          </motion.div>

          {/* Divider */}
          <div className="w-full border-t border-white/[0.05] mb-8" />

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
            <p className="text-xs text-[#94A3B8]">
              © {new Date().getFullYear()} Sumit Deb. All rights reserved.
            </p>
            <p className="text-xs text-[#94A3B8]">
              Built with{" "}
              <span className="text-indigo-400">Next.js 15</span> ·{" "}
              <span className="text-cyan-400">TailwindCSS v4</span> ·{" "}
              <span className="text-purple-400">Framer Motion</span>
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.4 }}
        onClick={scrollToTop}
        data-cursor="button"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-xl glass-panel border border-indigo-500/30 flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500/20 transition-all duration-200 shadow-lg z-40"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
