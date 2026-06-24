"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Palette, Flame, Layers, Compass, PenTool, GitBranch, Cpu, Brain, Sparkles } from "lucide-react";

const SKILLS = [
  // AI
  {
    name: "Artificial Intelligence",
    category: "AI",
    icon: Sparkles,
    glow: "rgba(139, 92, 246, 0.5)",
    textColor: "text-violet-400",
    color: "bg-violet-500/10 border-violet-500/20",
    pct: 45,
    note: "Core Concepts & Agents"
  },
  {
    name: "Machine Learning",
    category: "AI",
    icon: Brain,
    glow: "rgba(124, 58, 237, 0.5)",
    textColor: "text-purple-400",
    color: "bg-purple-500/10 border-purple-500/20",
    pct: 40,
    note: "Regression & Algorithms"
  },
  // Frontend
  {
    name: "HTML",
    category: "Frontend",
    icon: Code,
    glow: "rgba(227, 76, 38, 0.4)",
    textColor: "text-orange-400",
    color: "bg-orange-500/10 border-orange-500/20",
    pct: 72,
    note: "Semantics & Accessibility"
  },
  {
    name: "CSS",
    category: "Frontend",
    icon: Palette,
    glow: "rgba(38, 77, 228, 0.4)",
    textColor: "text-blue-400",
    color: "bg-blue-500/10 border-blue-500/20",
    pct: 65,
    note: "Flexbox, Grid & Keyframes"
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: Flame,
    glow: "rgba(247, 223, 30, 0.3)",
    textColor: "text-yellow-400",
    color: "bg-yellow-500/10 border-yellow-500/20",
    pct: 50,
    note: "ES6 Async & DOM logic"
  },
  // Design
  {
    name: "UI/UX Design",
    category: "Design",
    icon: Layers,
    glow: "rgba(236, 72, 153, 0.4)",
    textColor: "text-pink-400",
    color: "bg-pink-500/10 border-pink-500/20",
    pct: 60,
    note: "Wireframes & Workflows"
  },
  {
    name: "Figma",
    category: "Design",
    icon: Compass,
    glow: "rgba(162, 89, 255, 0.4)",
    textColor: "text-indigo-400",
    color: "bg-indigo-500/10 border-indigo-500/20",
    pct: 55,
    note: "Auto-layout & Components"
  },
  {
    name: "Canva",
    category: "Design",
    icon: PenTool,
    glow: "rgba(0, 196, 204, 0.4)",
    textColor: "text-cyan-400",
    color: "bg-cyan-500/10 border-cyan-500/20",
    pct: 70,
    note: "Visual Asset Composition"
  },
  // Development
  {
    name: "Git",
    category: "Development",
    icon: GitBranch,
    glow: "rgba(240, 80, 50, 0.4)",
    textColor: "text-[#f05032]",
    color: "bg-[#f05032]/10 border-[#f05032]/20",
    pct: 42,
    note: "Version Control Branches"
  },
  {
    name: "GitHub",
    category: "Development",
    icon: Cpu, // We'll render custom GitHub SVG in the card
    glow: "rgba(255, 255, 255, 0.2)",
    textColor: "text-text-p",
    color: "bg-white/5 border-white/10",
    pct: 45,
    note: "Pull Requests & Remotes"
  }
];

function SkillCard({ skill, index }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  const Icon = skill.icon;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    const maxRotation = 12;
    const rotateX = -(y / (box.height / 2)) * maxRotation;
    const rotateY = (x / (box.width / 2)) * maxRotation;

    setTiltStyle({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.08s ease-out",
    });

    setMousePos({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTiltStyle({
      transform: "perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s ease",
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between h-[180px] hover:border-white/10 group cursor-default select-none shadow-md"
    >
      {/* Glow reflect spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, ${skill.glow} 0%, transparent 65%)`,
        }}
      />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex flex-col">
          <span className="text-[8px] tracking-[0.25em] font-mono font-bold text-cyan-400 uppercase mb-0.5">
            {skill.category}
          </span>
          <h4 className="font-serif text-base font-bold text-text-p tracking-tight group-hover:text-cyan-400 transition-colors">
            {skill.name}
          </h4>
          <span className="text-[10px] text-text-m font-medium">
            {skill.note}
          </span>
        </div>

        {/* Dynamic Icon container */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/5 transition-transform group-hover:rotate-12`}
          style={{
            backgroundColor: skill.color.split(" ")[0].replace("/10", ", 0.15)"),
            borderColor: skill.color.split(" ")[1].replace("/20", ", 0.4)")
          }}
        >
          {skill.name === "GitHub" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-text-p">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          ) : (
            <Icon className={`${skill.textColor} w-5 h-5`} />
          )}
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="text-[8px] font-mono uppercase tracking-wider text-text-m font-bold">
            Efficiency Level
          </span>
          <span className="font-mono text-xs font-semibold text-text-p">
            {skill.pct}%
          </span>
        </div>
        
        {/* Fill track line */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.pct}%` } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-violet-600 via-cyan-400 to-emerald-400 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 md:py-32 bg-sec-bg-1 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Sticky Description block */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            02 . Technology Matrix
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight mb-6"
          >
            Futuristic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Skillsets</span>.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-text-s text-sm leading-relaxed mb-6"
          >
            I explore and structure modern engineering domains. Practiced in frontend UI, clean layout design, code registries, and core artificial intelligence models.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-cyan-500/5 border border-cyan-500/10 rounded-2xl p-5 flex items-start gap-3.5 text-xs text-cyan-300 leading-relaxed shadow-lg"
          >
            <span className="text-base select-none leading-none mt-0.5">👾</span>
            <div>
              <span className="font-bold block mb-1">AI &amp; Web Alignment</span>
              Synthesizing analytical Machine Learning strategies with creative visual design mockups.
            </div>
          </motion.div>
        </div>

        {/* 3D Tilted Skills Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {SKILLS.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
