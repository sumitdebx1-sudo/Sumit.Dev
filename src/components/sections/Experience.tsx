"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, ArrowRight } from "lucide-react";

const experiences = [
  {
    role: "Founder & Digital Strategist",
    company: "Digi Up-Lift",
    type: "Agency",
    duration: "2025 – Present",
    color: "#4F46E5",
    emoji: "🚀",
    description: "Built a full-service digital marketing and web development agency from the ground up. Deliver SEO, paid ads, AI automation, and web development for clients.",
    skills: ["SEO", "Google Ads", "Facebook Ads", "Web Dev", "AI Automation", "Lead Gen"],
    link: "https://digi-uplift-premium.vercel.app/",
  },
  {
    role: "Founder & Solo Builder",
    company: "Digitoolzbox",
    type: "SaaS Product",
    duration: "2025 – Present",
    color: "#06B6D4",
    emoji: "🛠️",
    description: "Conceived, built, and launched a globally accessible SaaS platform with 50+ free utility tools. Solo managed product development, UI/UX, and growth.",
    skills: ["Product Development", "HTML/CSS/JS", "Product Design", "Growth"],
    link: "https://digitoolzbox.com",
  },
  {
    role: "Freelance Web Developer",
    company: "Independent",
    type: "Freelance",
    duration: "2024 – Present",
    color: "#A855F7",
    emoji: "💻",
    description: "Delivered custom business websites, landing pages, and responsive web experiences for clients across different industries.",
    skills: ["Web Development", "Responsive Design", "SEO", "Client Management"],
    link: null,
  },
  {
    role: "Tech Support Executive",
    company: "Teleperformance India",
    client: "Client: Amazon",
    type: "Corporate",
    duration: "1.5 Years",
    color: "#F59E0B",
    emoji: "🎧",
    description: "Provided enterprise-level technical troubleshooting and remote customer support under SLA conditions for Amazon customers.",
    skills: ["Technical Support", "Customer Resolution", "Communication", "Problem Solving"],
    link: null,
  },
  {
    role: "Customer Service Executive",
    company: "Startek",
    client: "Client: Myntra",
    type: "Corporate",
    duration: "3 Months",
    color: "#EC4899",
    emoji: "🛍️",
    description: "Delivered customer support for Myntra's fashion e-commerce platform in a fast-paced environment.",
    skills: ["Customer Support", "E-commerce", "Communication"],
    link: null,
  },
  {
    role: "Customer Service Associate",
    company: "Vission Plus",
    client: "Client: TSECL",
    type: "Corporate",
    duration: "8 Months",
    color: "#10B981",
    emoji: "⚡",
    description: "Managed customer service operations for TSECL (Tripura State Electricity Corporation) — utility domain with accuracy-first requirements.",
    skills: ["Customer Service", "Utility Domain", "Data Accuracy"],
    link: null,
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-4">
            Experience
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            Professional{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Architecture
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl">
            From corporate environments to founding ventures — each role built skills that compound.
          </p>
        </motion.div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 group transition-all duration-300 relative overflow-hidden"
              style={{ borderColor: `${exp.color}15` }}
            >
              {/* Left color accent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: `linear-gradient(to bottom, ${exp.color}, ${exp.color}40)` }}
              />

              <div className="pl-3">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xl">{exp.emoji}</span>
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: `${exp.color}20`, color: exp.color }}
                      >
                        {exp.type}
                      </span>
                      <span className="text-xs text-[#94A3B8] font-mono">{exp.duration}</span>
                    </div>
                    <h3 className="text-base font-bold font-display text-white">{exp.role}</h3>
                    <div className="text-sm text-[#94A3B8]">
                      {exp.company}
                      {exp.client && (
                        <span className="text-indigo-400 ml-1.5 text-xs">· {exp.client}</span>
                      )}
                    </div>
                  </div>
                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#94A3B8] hover:text-white transition-colors mt-1"
                    >
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>

                <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">{exp.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{ backgroundColor: `${exp.color}10`, color: exp.color }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
