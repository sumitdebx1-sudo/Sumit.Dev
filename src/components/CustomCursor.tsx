"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

type CursorState = "default" | "hover" | "button" | "project" | "node";

// Lightning bolt ⚡ SVG — the "volt" cursor icon
function VoltIcon({ size = 20, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: `drop-shadow(0 0 6px ${color}cc)` }}
    >
      <path d="M13 2L4.5 13.5H11L10 22L20.5 10.5H14L13 2Z" />
    </svg>
  );
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Dot — near-instant, feels snappy & responsive
  const x = useSpring(rawX, { stiffness: 2500, damping: 60, mass: 0.1 });
  const y = useSpring(rawY, { stiffness: 2500, damping: 60, mass: 0.1 });

  // Ring — slight lag for style
  const ringX = useSpring(rawX, { stiffness: 600, damping: 35, mass: 0.2 });
  const ringY = useSpring(rawY, { stiffness: 600, damping: 35, mass: 0.2 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const setStateFromTarget = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches("button, [data-cursor='button']") || target.closest("button, [data-cursor='button']")) {
        setState("button");
      } else if (target.closest("[data-cursor='project']")) {
        setState("project");
      } else if (target.closest("[data-cursor='node']")) {
        setState("node");
      } else if (target.matches("a") || target.closest("a")) {
        setState("hover");
      } else {
        setState("default");
      }
    };

    const onLeave = () => setState("default");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", setStateFromTarget);
    window.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", setStateFromTarget);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [rawX, rawY, visible]);

  const boltColor =
    state === "button"
      ? "#a78bfa"
      : state === "project"
      ? "#c084fc"
      : state === "node"
      ? "#22d3ee"
      : state === "hover"
      ? "#818cf8"
      : "#ffffff";

  const ringSize =
    state === "button" ? 48 : state === "hover" ? 42 : state === "project" ? 64 : state === "node" ? 54 : 36;

  const ringBorder =
    state === "button"
      ? "1.5px solid rgba(167,139,250,0.6)"
      : state === "project"
      ? "1.5px solid rgba(192,132,252,0.6)"
      : state === "node"
      ? "1.5px solid rgba(34,211,238,0.6)"
      : "1px solid rgba(255,255,255,0.25)";

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden lg:block">
      {/* Outer ring — lags slightly behind */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: ringSize,
          height: ringSize,
          border: ringBorder,
          opacity: visible ? 1 : 0,
          backdropFilter: "blur(2px)",
        }}
        animate={{ scale: state === "button" ? 1.15 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 rounded-full"
      />

      {/* Volt bolt cursor — instant movement */}
      <motion.div
        ref={cursorRef}
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        animate={{ scale: state === "button" ? 1.2 : state === "project" ? 1.15 : 1 }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0"
      >
        <VoltIcon size={22} color={boltColor} />
      </motion.div>

      {/* Ambient glow trail */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 0.1 : 0,
        }}
        animate={{
          background:
            state === "project"
              ? "radial-gradient(circle, rgba(192,132,252,1) 0%, transparent 70%)"
              : state === "node"
              ? "radial-gradient(circle, rgba(34,211,238,1) 0%, transparent 70%)"
              : state === "button"
              ? "radial-gradient(circle, rgba(167,139,250,1) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 70%)",
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 w-[180px] h-[180px] rounded-full"
      />
    </div>
  );
}
