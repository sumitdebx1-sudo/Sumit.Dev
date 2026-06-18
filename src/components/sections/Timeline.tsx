"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ChevronDown, GraduationCap, Briefcase, Award, Code, Star, Building } from "lucide-react";
import { timelineData } from "@/lib/data";

const categoryConfig: Record<string, { icon: React.ReactNode; label: string }> = {
  education: { icon: <GraduationCap size={14} />, label: "Education" },
  work: { icon: <Briefcase size={14} />, label: "Experience" },
  certification: { icon: <Award size={14} />, label: "Certification" },
  freelance: { icon: <Code size={14} />, label: "Freelance" },
  founder: { icon: <Star size={14} />, label: "Founder" },
};

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: (typeof timelineData)[0];
  index: number;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const cat = categoryConfig[item.category] ?? categoryConfig.work;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 * index, ease: "easeOut" }}
      className="relative flex gap-6 lg:gap-10 group"
    >
      {/* Line + node */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.1 * index, type: "spring", stiffness: 300 }}
          data-cursor="node"
          className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg cursor-pointer transition-all duration-300 group-hover:scale-110"
          style={{
            borderColor: item.color,
            backgroundColor: `${item.color}20`,
            boxShadow: `0 0 20px ${item.color}40`,
          }}
        >
          <div style={{ color: item.color }} className="scale-90">{cat.icon}</div>
        </motion.div>
        {!isLast && (
          <div
            className="flex-1 w-0.5 mt-1 min-h-[40px]"
            style={{ background: `linear-gradient(to bottom, ${item.color}50, transparent)` }}
          />
        )}
      </div>

      {/* Content Card */}
      <div className="flex-1 pb-10">
        <motion.div
          whileHover={{ y: -2 }}
          onClick={() => setExpanded(!expanded)}
          className="glass-panel rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:border-white/[0.12]"
          style={{ borderColor: expanded ? `${item.color}30` : undefined }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {cat.icon}
                  {cat.label}
                </span>
                <span className="text-xs text-[#94A3B8] font-mono">{item.year}</span>
                {item.duration && (
                  <span className="text-xs text-[#94A3B8] bg-white/[0.04] px-2 py-0.5 rounded-full">
                    {item.duration}
                  </span>
                )}
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white leading-snug">
                {item.title}
              </h3>
              <div className="text-sm text-[#94A3B8] mt-1">
                {item.organization}
                {item.client && (
                  <span className="text-indigo-400 ml-2 text-xs">· {item.client}</span>
                )}
              </div>
              {item.degree && (
                <div className="text-xs text-indigo-300 mt-1">{item.degree}</div>
              )}
              {item.date && (
                <div className="text-xs text-[#94A3B8] mt-1">🗓️ {item.date}</div>
              )}
            </div>
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-[#94A3B8] flex-shrink-0 mt-1"
            >
              <ChevronDown size={18} />
            </motion.div>
          </div>

          {/* Expandable Content */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-white/[0.06] mt-4">
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">{item.description}</p>
                  {item.highlights && (
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                          style={{
                            borderColor: `${item.color}30`,
                            color: item.color,
                            backgroundColor: `${item.color}10`,
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Building size={12} /> Visit {item.organization} →
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Timeline() {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative py-24 lg:py-32">
      {/* Background glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
            My Journey
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            The{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl mx-auto">
            From secondary school to founding ventures — every milestone that shaped the builder I am today.
            <span className="text-white/40 text-sm ml-2">(Click to expand)</span>
          </p>
        </motion.div>

        {/* Timeline container */}
        <div ref={containerRef} className="relative">
          {/* Scroll-driven progress glow line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-white/[0.04] rounded-full" />
          <motion.div
            className="absolute left-[18px] top-0 w-0.5 rounded-full timeline-progress-line"
            style={{ height: lineHeight }}
          />

          {/* Items */}
          <div className="space-y-2">
            {timelineData.map((item, i) => (
              <TimelineItem
                key={item.id}
                item={item}
                index={i}
                isLast={i === timelineData.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
