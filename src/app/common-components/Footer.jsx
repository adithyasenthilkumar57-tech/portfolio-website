"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowUp, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [easterEggActive, setEasterEggActive] = useState(false);
  const matrixCanvasRef = useRef(null);

  // Back to top scrolling
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Easter Egg Matrix Rain Effect
  useEffect(() => {
    if (!easterEggActive || !matrixCanvasRef.current) return;

    const canvas = matrixCanvasRef.current;
    const ctx = canvas.getContext("2d");
    
    // Set absolute size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=<>!@#%&";
    const alphabet = katakana.split("");

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#0f0"; // Green matrix text
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    // Automatic termination after 5 seconds
    const timer = setTimeout(() => {
      setEasterEggActive(false);
    }, 5000);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [easterEggActive]);

  const triggerDiagnostics = () => {
    setEasterEggActive(true);

    // High fidelity console message
    console.log(
      `%c
   █████  ██████  ██ ████████ ██   ██ ██    ██  █████  
  ██   ██ ██   ██ ██    ██    ██   ██  ██  ██  ██   ██ 
  ███████ ██   ██ ██    ██    ███████   ████   ███████ 
  ██   ██ ██   ██ ██    ██    ██   ██    ██    ██   ██ 
  ██   ██ ██████  ██    ██    ██   ██    ██    ██   ██ 
  
  🤖 SYSTEM DIAGNOSTICS: Operational.
  ⚡ Portfolio Engine: React, Next.js, Framer Motion, GSAP, Three.js.
  🌌 Current Mode: Antigravity.
  ✨ Recruiter Greeting: Welcome! Feel free to copy my contacts and hire me.
      `,
      "color: #06b6d4; font-weight: bold; font-family: monospace;"
    );
  };

  return (
    <>
      {/* Easter Egg Overlay Canvas */}
      <AnimatePresence>
        {easterEggActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/90 pointer-events-none flex items-center justify-center"
          >
            <canvas ref={matrixCanvasRef} className="absolute inset-0 w-full h-full" />
            <div className="relative z-10 glass-panel border border-emerald-500/20 px-8 py-6 rounded-3xl text-center max-w-sm flex flex-col items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center animate-pulse">
                <Terminal size={14} />
              </span>
              <h3 className="font-mono text-emerald-400 font-bold uppercase tracking-widest text-sm">
                Diagnostics Running
              </h3>
              <p className="text-gray-400 font-mono text-[10px] leading-relaxed">
                Binary stream injected into window canvas. Diagnostic summary published to browser developer console (F12).
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Footer Section */}
      <footer className="relative bg-sec-bg-5 border-t border-foreground/5 py-16 md:py-24 overflow-hidden z-20">
        <div className="absolute top-0 left-1/4 w-[250px] h-[250px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* Main Footer grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
            
            {/* Branding Column */}
            <div className="md:col-span-6 flex flex-col items-start gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="font-serif font-black text-xs text-white">A</span>
                </div>
                <span className="font-serif font-black text-base tracking-wide text-white">Adithya</span>
              </div>
              <p className="text-text-s text-xs leading-relaxed max-w-sm">
                Redesigning standard components into immersive visual solutions. Designing layouts that merge tech structure with creative styling.
              </p>

              {/* Console easter egg trigger */}
              <button
                onClick={triggerDiagnostics}
                className="mt-2 inline-flex items-center gap-2 bg-foreground/5 hover:bg-foreground/10 border border-foreground/5 text-text-m hover:text-cyan-400 transition-colors font-mono text-[10px] tracking-wider uppercase px-4 py-2 rounded-full"
              >
                <Terminal size={12} />
                Run Diagnostics
              </button>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-3 flex flex-col items-start gap-4">
              <span className="text-[10px] tracking-[0.2em] font-bold text-gray-500 uppercase">
                Links
              </span>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: "Home", href: "#hero" },
                  { label: "About", href: "#about" },
                  { label: "Skills", href: "#skills" },
                  { label: "Projects", href: "#projects" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs font-semibold text-text-s hover:text-text-p transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Socials Connection Column */}
            <div className="md:col-span-3 flex flex-col items-start gap-4">
              <span className="text-[10px] tracking-[0.2em] font-bold text-gray-500 uppercase">
                Socials
              </span>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-text-m hover:text-text-p hover:border-foreground/10 hover:bg-foreground/[0.08] transition-all"
                  aria-label="GitHub"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-text-m hover:text-text-p hover:border-foreground/10 hover:bg-foreground/[0.08] transition-all"
                  aria-label="LinkedIn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-text-m hover:text-text-p hover:border-foreground/10 hover:bg-foreground/[0.08] transition-all"
                  aria-label="Twitter"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                  </svg>
                </a>
                <a
                  href="https://instagram.com/itzz_adi_0508"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-text-m hover:text-text-p hover:border-foreground/10 hover:bg-foreground/[0.08] transition-all"
                  aria-label="Instagram"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Large display agency signature text */}
          <div className="border-t border-foreground/5 pt-12 flex flex-col-reverse sm:flex-row items-center justify-between gap-6">
            <p className="text-text-m font-mono text-[9px] uppercase tracking-widest text-center sm:text-left">
              © {new Date().getFullYear()} ADITHYA. All rights reserved.
            </p>
            
            {/* Scroll back to top */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-text-s hover:text-text-p transition-colors text-[9px] uppercase font-bold tracking-widest"
            >
              Back To Top
              <span className="w-8 h-8 rounded-full bg-foreground/5 border border-foreground/5 group-hover:bg-foreground/10 group-hover:border-foreground/10 flex items-center justify-center transition-all">
                <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>
          </div>

        </div>
      </footer>
    </>
  );
}
