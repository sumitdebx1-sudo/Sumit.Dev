"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, ArrowUpRight, X, Globe } from "lucide-react";
import { projectsData } from "@/lib/data";

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projectsData)[0];
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden"
          style={{ borderColor: `${project.color}30` }}
        >
          {/* Header gradient */}
          <div
            className="h-2 w-full"
            style={{
              background: `linear-gradient(to right, ${project.color}, ${project.color}80)`,
            }}
          />

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-medium mb-2"
                  style={{ backgroundColor: `${project.color}20`, color: project.color }}
                >
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold font-display text-white">{project.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="text-[#94A3B8] hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">{project.longDescription}</p>

            {/* Problem Solved */}
            <div className="glass-panel rounded-xl p-4 mb-6">
              <h4 className="text-sm font-semibold text-white mb-2">💡 Problem Solved</h4>
              <p className="text-sm text-[#94A3B8]">{project.problemSolved}</p>
            </div>

            {/* Impact */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-white mb-3">📈 Impact & Features</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.impact.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: project.color }}
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mb-8">
              <h4 className="text-sm font-semibold text-white mb-3">🛠️ Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-medium border"
                    style={{ borderColor: `${project.color}30`, color: project.color, backgroundColor: `${project.color}10` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300"
                  style={{
                    background: `linear-gradient(to right, ${project.color}cc, ${project.color})`,
                    boxShadow: `0 4px 20px ${project.color}30`,
                  }}
                >
                  <Globe size={15} /> View Live Site
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white glass-panel border border-white/10 hover:border-white/20 transition-all"
                >
                  <GitFork size={15} /> GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof projectsData)[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      data-cursor="project"
      whileHover={{ y: -6 }}
      className="group relative glass-panel rounded-2xl overflow-hidden cursor-pointer glow-border transition-all duration-300"
      onClick={onClick}
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(to right, ${project.color}, ${project.color}60)` }}
      />

      {/* Preview header */}
      <div
        className="h-40 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${project.color}15 0%, rgba(5,8,22,0.8) 100%)` }}
      >
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div
          className="relative z-10 text-5xl font-black font-display opacity-20 select-none"
          style={{ color: project.color }}
        >
          {project.title.slice(0, 2).toUpperCase()}
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all"
        >
          <span className="flex items-center gap-2 text-sm font-medium text-white bg-white/10 px-4 py-2 rounded-full border border-white/20">
            View Case Study <ArrowUpRight size={14} />
          </span>
        </motion.div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span
              className="inline-block px-2.5 py-1 rounded-full text-xs font-medium mb-2"
              style={{ backgroundColor: `${project.color}20`, color: project.color }}
            >
              {project.category}
            </span>
            <h3 className="text-lg font-bold font-display text-white">{project.title}</h3>
          </div>
          <motion.div
            whileHover={{ rotate: 45, scale: 1.1 }}
            className="text-[#94A3B8] group-hover:text-white transition-colors mt-1 flex-shrink-0"
          >
            <ArrowUpRight size={18} />
          </motion.div>
        </div>

        <p className="text-sm text-[#94A3B8] leading-relaxed mb-4 line-clamp-2">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs"
              style={{ backgroundColor: `${project.color}10`, color: project.color }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Link row */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/[0.06]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ExternalLink size={12} /> Live Site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <GitFork size={12} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [selectedProject, setSelectedProject] = useState<(typeof projectsData)[0] | null>(null);

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, transparent 70%)" }} />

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
            Project Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            Things I've{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Built
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl">
            Real projects, real impact. Click any card to explore the full case study.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
