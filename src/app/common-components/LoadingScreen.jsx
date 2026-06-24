"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    let current = 0;
    const interval = setInterval(() => {
      // Non-linear progress simulation for more organic loading feel
      const increment = Math.floor(Math.random() * 8) + 2; 
      current = Math.min(current + increment, 100);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            document.body.style.overflow = "";
            if (onComplete) onComplete();
          }, 800); // Wait for sliding animation to finish
        }, 500);
      }
    }, 60);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020202] text-white"
        >
          {/* Subtle 3D background grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />
          
          {/* Main Logo & Loader */}
          <div className="relative flex flex-col items-center gap-6 z-10">
            {/* Logo Mark */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-16 h-16 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20 relative"
            >
              {/* Spinning outer rings */}
              <div className="absolute -inset-2 border border-violet-500/30 rounded-xl animate-[spin_6s_linear_infinite]" />
              <div className="absolute -inset-4 border border-cyan-500/10 rounded-xl animate-[spin_10s_linear_infinite_reverse]" />
              <span className="font-serif font-black text-2xl tracking-tighter text-white">A</span>
            </motion.div>

            {/* Logo Name */}
            <div className="overflow-hidden flex flex-col items-center">
              <motion.h1
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
                className="font-mono text-xs tracking-[0.15em] font-bold text-white uppercase text-center"
              >
                Initializing Digital Experience...
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="text-[9px] tracking-[0.3em] font-medium text-violet-400 uppercase mt-2"
              >
                AI &amp; WEB SYSTEM CORE
              </motion.p>
            </div>

            {/* Progress bar container */}
            <div className="w-56 h-[2px] bg-white/5 rounded-full overflow-hidden mt-8 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-violet-600 via-cyan-400 to-emerald-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Percentage Text */}
            <motion.span 
              className="font-mono text-xs font-semibold tracking-widest text-violet-400/90 mt-2"
            >
              {String(Math.round(progress)).padStart(3, "0")}%
            </motion.span>
          </div>

          {/* Availability mini-footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-10 text-[10px] tracking-[0.2em] uppercase font-mono flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active / Ready for deployment
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
