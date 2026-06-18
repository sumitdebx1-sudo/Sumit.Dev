"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { skillsData } from "@/lib/data";
import { Code2, TrendingUp, Briefcase, Zap } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code2 size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  Briefcase: <Briefcase size={20} />,
  Zap: <Zap size={20} />,
};

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Object.entries(skillsData);

  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium mb-4">
            Skill Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl">
            A cross-disciplinary skill set that spans development, marketing, business strategy, and AI automation.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map(([key, cat], catIdx) => {
            const isActive = activeCategory === key;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              >
                {/* Category Card */}
                <motion.div
                  data-cursor="node"
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveCategory(isActive ? null : key)}
                  className="glass-panel rounded-2xl p-5 cursor-pointer transition-all duration-300 mb-4"
                  style={{
                    borderColor: isActive ? `${cat.color}40` : undefined,
                    boxShadow: isActive ? `0 0 30px ${cat.color}15` : undefined,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-lg"
                    style={{
                      backgroundColor: `${cat.color}20`,
                      boxShadow: `0 0 20px ${cat.color}25`,
                    }}
                  >
                    <span style={{ color: cat.color }}>{iconMap[cat.icon]}</span>
                  </div>
                  <h3 className="text-base font-bold font-display text-white mb-1">{cat.label}</h3>
                  <p className="text-xs text-[#94A3B8]">{cat.skills.length} skills</p>
                </motion.div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: catIdx * 0.1 + skillIdx * 0.04 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium border cursor-default transition-all duration-200"
                      style={{
                        borderColor: `${cat.color}25`,
                        color: cat.color,
                        backgroundColor: `${cat.color}10`,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skills Proficiency Visual — bar chart style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 glass-panel rounded-2xl p-6 lg:p-8"
        >
          <h3 className="text-lg font-bold font-display text-white mb-6">Proficiency Overview</h3>
          <div className="space-y-4">
            {[
              { skill: "HTML / CSS", level: 92, color: "#4F46E5" },
              { skill: "JavaScript", level: 78, color: "#06B6D4" },
              { skill: "SEO & Digital Marketing", level: 88, color: "#10B981" },
              { skill: "AI Automation & Prompt Engineering", level: 82, color: "#A855F7" },
              { skill: "Python / SQL / Linux", level: 70, color: "#F59E0B" },
              { skill: "Business Development & Sales", level: 80, color: "#EC4899" },
            ].map(({ skill, level, color }) => (
              <div key={skill}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-white font-medium">{skill}</span>
                  <span className="text-[#94A3B8] font-mono">{level}%</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${color}cc, ${color})`,
                      boxShadow: `0 0 8px ${color}50`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
