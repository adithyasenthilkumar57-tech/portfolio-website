"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [textHovered, setTextHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);

  // Motion values for coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the outer cursor trailing effect
  const springConfig = { stiffness: 350, damping: 28, mass: 0.5 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if the device supports hover / fine cursor input
    const hasHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!hasHover) return;

    setVisible(true);

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    // Dynamic hover listeners for links, buttons, and custom classes
    const addHoverListeners = () => {
      const hoverTargets = document.querySelectorAll(
        'a, button, select, input[type="submit"], [role="button"], .interactive-target, .skill-card, .project-card'
      );
      
      const textTargets = document.querySelectorAll(
        'h1, h2, h3, .text-hover-target'
      );

      hoverTargets.forEach((target) => {
        target.addEventListener("mouseenter", () => setHovered(true));
        target.addEventListener("mouseleave", () => setHovered(false));
      });

      textTargets.forEach((target) => {
        target.addEventListener("mouseenter", () => setTextHovered(true));
        target.addEventListener("mouseleave", () => setTextHovered(false));
      });
    };

    window.addEventListener("mousemove", moveMouse);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    
    // Set up hover targets on initial mount
    addHoverListeners();

    // Re-check for new elements (e.g. dynamic routing changes or animations)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      observer.disconnect();
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  // Compute scale and visual settings based on interaction state
  let cursorSize = 8;
  let trailSize = 32;

  if (hovered) {
    cursorSize = 4;
    trailSize = 64;
  } else if (textHovered) {
    cursorSize = 0;
    trailSize = 80;
  }

  if (clicked) {
    cursorSize = 2;
    trailSize = 24;
  }

  return (
    <>
      {/* 1. Inner solid dot (follows mouse exactly, quick response) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-cyan-400 pointer-events-none z-[99999] mix-blend-screen"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          width: cursorSize,
          height: cursorSize,
        }}
        animate={{
          backgroundColor: hovered ? "#8b5cf6" : clicked ? "#10b981" : "#22d3ee",
          boxShadow: hovered 
            ? "0 0 12px 2px rgba(139, 92, 246, 0.6)" 
            : "0 0 8px 1px rgba(34, 211, 238, 0.4)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />

      {/* 2. Outer lagging ring (smooth spring trailing effect) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white/20 pointer-events-none z-[99998] flex items-center justify-center"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
          width: trailSize,
          height: trailSize,
        }}
        animate={{
          scale: textHovered ? 1.2 : clicked ? 0.8 : 1,
          borderWidth: textHovered ? 0 : hovered ? 2 : 1,
          borderColor: hovered ? "rgba(139, 92, 246, 0.6)" : clicked ? "rgba(16, 185, 129, 0.8)" : "rgba(255, 255, 255, 0.25)",
          backgroundColor: textHovered ? "rgba(255, 255, 255, 0.08)" : "rgba(0,0,0,0)",
          backdropFilter: textHovered ? "blur(3px)" : "blur(0px)",
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.2 }}
      >
        {/* Animated neon target indicator inside the ring when hovering over elements */}
        {hovered && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-1.5 h-1.5 rounded-full bg-violet-400/80 shadow-md shadow-violet-500/50"
          />
        )}
      </motion.div>
    </>
  );
}
