"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Cpu, Terminal, Shield, Sparkles } from "lucide-react";

export default function AIOrb() {
  const [hovered, setHovered] = useState(false);
  const [activeMessage, setActiveMessage] = useState("AI core initialized.");
  const orbRef = useRef(null);

  // Mouse tracking coordinates for the orb "looking" effect
  const pupilX = useMotionValue(0);
  const pupilY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const smoothPupilX = useSpring(pupilX, springConfig);
  const smoothPupilY = useSpring(pupilY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!orbRef.current) return;
      const orb = orbRef.current;
      const rect = orb.getBoundingClientRect();
      const orbCenterX = rect.left + rect.width / 2;
      const orbCenterY = rect.top + rect.height / 2;

      const diffX = e.clientX - orbCenterX;
      const diffY = e.clientY - orbCenterY;

      // Distance calculation
      const dist = Math.hypot(diffX, diffY);
      const maxDistance = 400; // Trigger distance

      if (dist < maxDistance) {
        // Map offset to max 12px translation
        const ratio = Math.min(dist / maxDistance, 1);
        const offsetX = (diffX / dist) * 12 * (1 - ratio);
        const offsetY = (diffY / dist) * 12 * (1 - ratio);
        pupilX.set(offsetX);
        pupilY.set(offsetY);
      } else {
        pupilX.set(0);
        pupilY.set(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [pupilX, pupilY]);

  // Rotates dialogue logs periodically when hovered
  useEffect(() => {
    if (!hovered) return;
    const diagnostics = [
      "Optimizing render frames...",
      "Analyzing viewport scroll...",
      "Neural matrices online.",
      "Syncing animation streams...",
      "UI rendering optimized."
    ];
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % diagnostics.length;
      setActiveMessage(diagnostics[i]);
    }, 2000);

    return () => clearInterval(timer);
  }, [hovered]);

  return (
    <div className="fixed bottom-6 right-6 z-[990] flex flex-col items-end pointer-events-none select-none">
      
      {/* Floating Status Dashboard Tray */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ type: "spring", damping: 20 }}
            className="glass-panel p-4 rounded-2xl border border-cyan-500/20 shadow-2xl mb-3 w-56 text-left pointer-events-auto shadow-cyan-500/5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-cyan-400">
                AI Agent Active
              </span>
            </div>
            
            <div className="flex flex-col gap-1.5 font-mono text-[9px] text-gray-400">
              <div className="flex items-center gap-1.5">
                <Cpu size={10} className="text-violet-400" />
                <span>Core: AIML-v1.2</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={10} className="text-emerald-400" />
                <span>Status: Protective</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Terminal size={10} className="text-cyan-400" />
                <span className="truncate text-gray-300">{activeMessage}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Orb Core */}
      <motion.button
        ref={orbRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{
          y: hovered ? -4 : [0, -8, 0],
          scale: hovered ? 1.15 : 1,
        }}
        transition={{
          y: hovered ? { duration: 0.2 } : { repeat: Infinity, duration: 4, ease: "easeInOut" },
          scale: { type: "spring", stiffness: 300, damping: 20 }
        }}
        className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#7c3aed] via-[#3b82f6] to-[#06b6d4] border border-white/10 flex items-center justify-center pointer-events-auto relative shadow-[0_0_25px_rgba(6,182,212,0.4)] cursor-pointer overflow-visible active:scale-95 transition-shadow duration-300"
        style={{
          boxShadow: hovered 
            ? "0 0 35px 5px rgba(6,182,212,0.6)" 
            : "0 0 20px 2px rgba(124,58,237,0.4)"
        }}
        aria-label="Interactive AI Agent Orb"
      >
        {/* Floating outer rings */}
        <div className="absolute -inset-1 border border-cyan-400/20 rounded-full animate-[spin_5s_linear_infinite] pointer-events-none" />
        <div className="absolute -inset-2 border border-violet-400/10 rounded-full animate-[spin_8s_linear_infinite_reverse] pointer-events-none" />

        {/* Pupil tracking node */}
        <motion.div
          style={{
            x: smoothPupilX,
            y: smoothPupilY,
          }}
          className="w-4 h-4 rounded-full bg-white/95 flex items-center justify-center shadow-lg shadow-white/50 relative z-10"
        >
          {/* Sparkle center */}
          <Sparkles size={8} className="text-cyan-500 animate-pulse" />
        </motion.div>
      </motion.button>
    </div>
  );
}
