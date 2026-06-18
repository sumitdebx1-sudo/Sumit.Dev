"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { certificationsData } from "@/lib/data";
import { Award, Calendar, Building, Eye } from "lucide-react";

export default function Certifications() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [selectedCert, setSelectedCert] = useState<typeof certificationsData[number] | null>(null);

  return (
    <section id="certifications" className="relative py-24 lg:py-32">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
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
            Certifications
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            Certified &{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Credentialed
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl">
            Verified credentials from recognized organizations across technology, business, and marketing. Click on any certificate to view it.
          </p>
        </motion.div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certificationsData.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              onClick={() => cert.image && setSelectedCert(cert)}
              className={`glass-panel glass-panel-hover rounded-2xl p-5 group relative overflow-hidden transition-all duration-300 ${
                cert.image ? "cursor-pointer" : "cursor-default"
              }`}
            >
              {/* Color accent top */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(to right, ${cert.color}, ${cert.color}60)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 mt-2 shadow-lg"
                style={{
                  backgroundColor: `${cert.color}20`,
                  boxShadow: `0 0 20px ${cert.color}20`,
                }}
              >
                <Award size={22} style={{ color: cert.color }} />
              </div>

              {/* Certificate placeholder or image */}
              {cert.image ? (
                <div className="relative w-full h-28 rounded-xl mb-4 overflow-hidden border border-white/[0.07] bg-black/20 group/img">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Click to view hover overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-xs text-white border border-white/20">
                      <Eye size={12} />
                      View Full
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  className="w-full h-28 rounded-xl mb-4 flex items-center justify-center border border-dashed"
                  style={{ borderColor: `${cert.color}30`, backgroundColor: `${cert.color}08` }}
                >
                  <div className="text-center">
                    <Award size={28} style={{ color: cert.color }} className="mx-auto mb-2 opacity-50" />
                    <span className="text-xs" style={{ color: cert.color }}>Certificate</span>
                  </div>
                </div>
              )}

              <h3 className="text-sm font-bold font-display text-white leading-snug mb-2 group-hover:text-purple-300 transition-colors">
                {cert.title}
              </h3>

              <div className="flex items-start gap-1.5 text-xs text-[#94A3B8] mb-1">
                <Building size={11} className="mt-0.5 flex-shrink-0" />
                <span>{cert.organization}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-4">
                <Calendar size={11} className="flex-shrink-0" />
                <span>{cert.date}</span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1">
                {cert.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-md text-xs font-medium"
                    style={{ color: cert.color, backgroundColor: `${cert.color}12` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#0B101D] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 cursor-default"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-display text-white">{selectedCert.title}</h3>
                  <p className="text-xs text-[#94A3B8]">
                    {selectedCert.organization} · Issued {selectedCert.date}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Image Visualizer */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] bg-black/50 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center shadow-inner">
                <img
                  src={selectedCert.image!}
                  alt={selectedCert.title}
                  className="max-w-full max-h-full object-contain p-2"
                />
              </div>

              {/* Description & Skills */}
              <div className="mt-5 space-y-4">
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {selectedCert.description}
                </p>
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-xs font-semibold text-white uppercase tracking-wider mr-1">Skills:</span>
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium"
                      style={{ color: selectedCert.color, backgroundColor: `${selectedCert.color}15` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
