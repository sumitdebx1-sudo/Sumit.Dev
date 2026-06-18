"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderOpen, Sparkles, Code2, Globe, Zap } from "lucide-react";
import Image from "next/image";

const TYPING_WORDS = [
  "Digital Entrepreneur.",
  "Web Developer.",
  "Product Builder.",
  "Problem Solver.",
  "Full-Stack Marketer.",
];

function TypingText() {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = TYPING_WORDS[wordIdx];
      if (!elRef.current) return;

      if (!deleting) {
        elRef.current.textContent = word.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === word.length) {
          deleting = true;
          timeout = setTimeout(tick, 2000);
          return;
        }
      } else {
        elRef.current.textContent = word.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % TYPING_WORDS.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 55 : 85);
    };

    timeout = setTimeout(tick, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <span
      ref={elRef}
      className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent"
    />
  );
}

export default function Hero() {
  const scrollToJourney = () => {
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Apple-ish mesh gradient background */}
      <div className="absolute inset-0">
        {/* Grid */}
        <div className="absolute inset-0 grid-bg opacity-40" />
        {/* Top-left violet blob */}
        <div
          className="absolute w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(139,92,246,0.22) 0%, rgba(79,70,229,0.1) 40%, transparent 70%)",
            top: "-25%",
            left: "-20%",
            filter: "blur(60px)",
          }}
        />
        {/* Right cyan blob */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(6,182,212,0.18) 0%, transparent 70%)",
            bottom: "-10%",
            right: "-10%",
            filter: "blur(80px)",
          }}
        />
        {/* Center subtle pink bloom */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
            top: "40%",
            left: "40%",
            transform: "translate(-50%,-50%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ─── LEFT: Content ─── */}
          <div>
            {/* GitHub Avatar + Name Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              {/* GitHub Avatar — round, edge-to-edge, links to GitHub */}
              <a
                href="https://github.com/sumitdebx1-sudo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Sumit Deb on GitHub"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-violet-500/40"
                  style={{
                    boxShadow: "0 0 20px rgba(99,102,241,0.35)",
                  }}
                >
                  <Image
                    src="https://avatars.githubusercontent.com/sumitdebx1-sudo"
                    alt="Sumit Deb"
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                    style={{ imageRendering: "auto", filter: "contrast(1.05) saturate(1.1)" }}
                    unoptimized
                  />
                </motion.div>
              </a>

              {/* Status badge */}
              <div className="flex flex-col gap-1">
                <a
                  href="https://github.com/sumitdebx1-sudo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white hover:text-violet-400 transition-colors"
                >
                  @sumitdebx1-sudo
                </a>
                <a
                  href="https://github.com/sumitdebx1-sudo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Available for work · Agartala, IN
                </a>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-[1.05] tracking-tight mb-4">
                <span className="text-white">Hi, I'm </span>
                <span
                  className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent"
                >
                  Sumit Deb.
                </span>
              </h1>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-display leading-[1.2] tracking-tight text-white/80 min-h-[1.4em]">
                <TypingText />
                <span className="animate-pulse text-violet-400 ml-0.5">|</span>
              </h2>
            </motion.div>

            {/* Subheadline — with a humorous twist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 space-y-2"
            >
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
                I build websites, digital products, automation systems and online experiences
                that help businesses grow. From Agartala, Tripura — building for the global web. 🌍
              </p>
            </motion.div>

            {/* Quick Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-2 mt-6"
            >
              {["Web Development", "Digital Marketing", "AI Automation", "Product Building", "Open to Collaborate"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.06] border border-white/[0.08] text-[#94A3B8] backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>

            {/* CTA Buttons — Apple-style pill buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 mt-10"
            >
              <motion.button
                onClick={scrollToJourney}
                data-cursor="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm transition-all duration-300 shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
                  boxShadow: "0 0 30px rgba(99,102,241,0.35), 0 4px 20px rgba(139,92,246,0.2)",
                }}
              >
                <ArrowDown size={15} />
                View My Journey
              </motion.button>
              <motion.button
                onClick={scrollToProjects}
                data-cursor="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border border-white/[0.15] text-white backdrop-blur-md hover:border-violet-500/40 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <FolderOpen size={15} />
                Explore Projects
              </motion.button>
              <motion.a
                href="/resume.jpg"
                download="Sumit_Deb_Resume.jpg"
                data-cursor="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-[#94A3B8] border border-white/[0.08] hover:text-white hover:border-white/20 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <Download size={15} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social Proof Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/[0.06]"
            >
              {[
                { value: "50+", label: "Tools Built", emoji: "🛠️" },
                { value: "10+", label: "Clients Served", emoji: "🤝" },
                { value: "2", label: "Ventures Founded", emoji: "🚀" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-display text-white">
                    {stat.emoji} {stat.value}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ─── RIGHT: Apple-style profile visual ─── */}
          <div className="relative hidden lg:flex items-center justify-center h-[540px]">
            {/* Frosted glass card — Apple UI style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative z-10 w-72 rounded-3xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow:
                  "0 32px 80px rgba(79,70,229,0.25), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* GitHub avatar large — round, edge-to-edge, no gap */}
              <div className="relative p-6 flex justify-center">
                <div className="relative w-52 h-52 rounded-full overflow-hidden ring-4 ring-violet-500/30 shadow-2xl">
                  <Image
                    src="https://avatars.githubusercontent.com/sumitdebx1-sudo"
                    alt="Sumit Deb"
                    fill
                    className="object-cover"
                    style={{ imageRendering: "auto", filter: "contrast(1.06) saturate(1.12) brightness(1.02)" }}
                    unoptimized
                  />
                </div>
              </div>

              {/* Card content */}
              <div className="p-5 pt-1">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-white font-display">Sumit Deb</h3>
                    <p className="text-xs text-[#94A3B8]">
                      <a
                        href="https://github.com/sumitdebx1-sudo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-violet-400 transition-colors font-medium"
                      >
                        @sumitdebx1-sudo
                      </a>{" "}
                      · GitHub
                    </p>
                  </div>
                  <a
                    href="https://github.com/sumitdebx1-sudo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-violet-500/20 hover:border-violet-500/40 transition-colors"
                    style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.3)" }}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                </div>

                {/* Professional bio */}
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                  Building responsive websites, digital products, and automated workflows.
                </p>

                {/* Tag pills */}
                <div className="flex flex-wrap gap-1.5">
                  {["Founder", "Developer", "Marketer", "Product Builder"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-full font-medium"
                      style={{
                        background: "rgba(99,102,241,0.15)",
                        border: "1px solid rgba(99,102,241,0.25)",
                        color: "#a5b4fc",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating orbit rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-96 h-96 rounded-full"
              style={{ border: "1px solid rgba(99,102,241,0.15)" }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-violet-500 shadow-lg shadow-violet-500/60" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-[480px] h-[480px] rounded-full"
              style={{ border: "1px solid rgba(6,182,212,0.08)" }}
            >
              <div className="absolute top-1/4 -right-2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/60" />
            </motion.div>

            {/* Floating skill chips */}
            {[
              { icon: <Code2 size={13} />, label: "Web Dev", pos: "top-4 left-2", delay: 0 },
              { icon: <Globe size={13} />, label: "Marketing", pos: "top-4 right-2", delay: 0.4 },
              { icon: <Zap size={13} />, label: "AI Tools", pos: "bottom-16 left-2", delay: 0.8 },
              { icon: <Sparkles size={13} />, label: "Products", pos: "bottom-16 right-2", delay: 1.2 },
            ].map(({ icon, label, pos, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay, duration: 0.4 },
                  scale: { delay, duration: 0.4 },
                  y: { duration: 4, repeat: Infinity, delay, ease: "easeInOut" },
                }}
                className={`absolute ${pos} flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-white`}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <span className="text-violet-400">{icon}</span>
                {label}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-2 mt-16"
        >
          <span className="text-xs text-[#94A3B8] tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div className="w-1 h-2 bg-violet-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
