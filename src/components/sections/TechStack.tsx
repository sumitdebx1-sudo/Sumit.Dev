"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { techStackData } from "@/lib/data";

const categoryColors: Record<string, string> = {
  dev: "#4F46E5",
  tools: "#06B6D4",
  ai: "#A855F7",
  design: "#EC4899",
  marketing: "#10B981",
};

const categoryLabels: Record<string, string> = {
  dev: "Development",
  tools: "Tools & Platforms",
  ai: "AI & Automation",
  design: "Design",
  marketing: "Marketing",
};

export default function TechStack() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const grouped = techStackData.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof techStackData>
  );

  return (
    <section id="tech-stack" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
            Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            Tools of the{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Trade
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl">
            The technologies, tools, and platforms I use daily to build, market, and ship products at scale.
          </p>
        </motion.div>

        {/* Grouped grid */}
        <div className="space-y-10">
          {Object.entries(grouped).map(([cat, items], groupIdx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-1 h-5 rounded-full"
                  style={{ backgroundColor: categoryColors[cat] }}
                />
                <h3 className="text-sm font-semibold text-[#94A3B8] uppercase tracking-widest">
                  {categoryLabels[cat]}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: groupIdx * 0.1 + i * 0.05 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="flex items-center gap-2.5 px-4 py-2.5 glass-panel rounded-xl cursor-default transition-all duration-200 group"
                    style={{
                      borderColor: `${categoryColors[cat]}15`,
                    }}
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-200">
                      {item.emoji}
                    </span>
                    <span className="text-sm font-medium text-white">{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
