"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Zap, Target, Globe, Code2, TrendingUp } from "lucide-react";

const fadeUp = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: "easeOut" as const } },
});

function BentoCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={`glass-panel glass-panel-hover rounded-2xl p-6 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

const currentFocus = [
  { icon: <Globe size={16} />, label: "Digital Products", color: "#4F46E5" },
  { icon: <TrendingUp size={16} />, label: "Agency Growth", color: "#06B6D4" },
  { icon: <Code2 size={16} />, label: "Web Development", color: "#A855F7" },
  { icon: <Zap size={16} />, label: "AI Automation", color: "#10B981" },
];

const quickFacts = [
  { icon: <MapPin size={14} />, label: "Location", value: "Agartala, Tripura, India" },
  { icon: <GraduationCap size={14} />, label: "Education", value: "BBA Graduate — Digital Marketing & Web Dev" },
  { icon: <Briefcase size={14} />, label: "Specialization", value: "Digital Marketing & Web Development" },
  { icon: <Target size={14} />, label: "Mission", value: "Build impactful digital solutions at scale." },
];

const stats = [
  { value: "50+", label: "Tools Built", color: "#4F46E5" },
  { value: "10+", label: "Clients", color: "#06B6D4" },
  { value: "2", label: "Ventures", color: "#A855F7" },
  { value: "2+", label: "Yrs Exp.", color: "#10B981" },
];

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-24 lg:py-32">
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          variants={fadeUp()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-4">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            The Story Behind{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              the Builder
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base lg:text-lg max-w-2xl">
            From a small city in northeast India to building digital products used globally — here's who I am and what drives me.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">

          {/* WHO I AM — Wide */}
          <BentoCard className="lg:col-span-2" delay={0}>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg shadow-indigo-500/30">
                👋
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white mb-3">Who I Am</h3>
                <p className="text-[#94A3B8] leading-relaxed text-sm">
                  I'm <span className="text-white font-medium">Sumit Deb</span> — a digital entrepreneur, web developer, and product builder from Agartala, Tripura. I combine the mindset of a founder with the technical skills of a developer and the strategy of a marketer. I don't just build websites; I build systems, products, and brands that create lasting business value.
                </p>
              </div>
            </div>
          </BentoCard>

          {/* WHAT DRIVES ME */}
          <BentoCard delay={0.1}>
            <div className="text-3xl mb-4">🔥</div>
            <h3 className="text-lg font-bold font-display text-white mb-2">What Drives Me</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              The challenge of turning ideas into real digital products that solve problems for real people. I'm driven by the desire to create lasting impact — building products and systems that outlive the conversation that started them.
            </p>
          </BentoCard>

          {/* QUICK FACTS */}
          <BentoCard delay={0.15}>
            <h3 className="text-lg font-bold font-display text-white mb-4">Quick Facts</h3>
            <div className="space-y-3">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3">
                  <span className="text-[#4F46E5] mt-0.5">{fact.icon}</span>
                  <div>
                    <div className="text-xs text-[#94A3B8]">{fact.label}</div>
                    <div className="text-sm text-white font-medium">{fact.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* WHAT I BUILD */}
          <BentoCard delay={0.2}>
            <div className="text-3xl mb-4">🛠️</div>
            <h3 className="text-lg font-bold font-display text-white mb-2">What I Build</h3>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              {[
                "Business & Agency Websites",
                "SaaS & Tool Platforms",
                "Landing Pages & Funnels",
                "AI-Powered Workflows",
                "SEO-Optimized Digital Experiences",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* STATS CARD */}
          <BentoCard delay={0.25}>
            <h3 className="text-lg font-bold font-display text-white mb-5">By the Numbers</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div
                    className="text-2xl font-bold font-display"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* CURRENT FOCUS — Wide */}
          <BentoCard className="lg:col-span-3" delay={0.3}>
            <h3 className="text-lg font-bold font-display text-white mb-5">Current Focus</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentFocus.map(({ icon, label, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.04, y: -2 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.06] bg-white/[0.03] cursor-default"
                >
                  <span style={{ color }}>{icon}</span>
                  <span className="text-sm font-medium text-white">{label}</span>
                </motion.div>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
