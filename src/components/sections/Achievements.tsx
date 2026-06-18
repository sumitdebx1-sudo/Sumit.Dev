"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { achievementsData } from "@/lib/data";
import { Wrench, Globe, Building, Rocket, Headphones } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Wrench: <Wrench size={24} />,
  Globe: <Globe size={24} />,
  Building: <Building size={24} />,
  Rocket: <Rocket size={24} />,
  HeadphonesIcon: <Headphones size={24} />,
};

function CountUp({
  target,
  suffix,
  started,
}: {
  target: number;
  suffix: string;
  started: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setCurrent(target);
        clearInterval(interval);
      } else {
        setCurrent(start);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [started, target]);

  return (
    <span>
      {current}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-64 rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(79,70,229,0.07) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-4">
            Achievements
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4">
            By the{" "}
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base max-w-xl mx-auto">
            Milestones that mark the journey from learner to builder to founder.
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {achievementsData.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 text-center group cursor-default"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${achievement.color}15`,
                  boxShadow: `0 0 25px ${achievement.color}20`,
                }}
              >
                <span style={{ color: achievement.color }}>
                  {iconMap[achievement.icon]}
                </span>
              </div>

              {/* Counter */}
              <div
                className="text-4xl font-bold font-display mb-2 tabular-nums"
                style={{ color: achievement.color }}
              >
                <CountUp
                  target={achievement.value}
                  suffix={achievement.suffix}
                  started={inView}
                />
              </div>

              <div className="text-sm font-semibold text-white mb-2">{achievement.label}</div>
              <div className="text-xs text-[#94A3B8] leading-relaxed">{achievement.description}</div>

              {/* Glow indicator */}
              <div
                className="h-0.5 w-12 mx-auto mt-5 rounded-full opacity-60"
                style={{ backgroundColor: achievement.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
