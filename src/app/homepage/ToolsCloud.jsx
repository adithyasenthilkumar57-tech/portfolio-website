"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PenTool, Compass, Cpu } from "lucide-react";

const GithubIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const TOOLS = [
  {
    name: "Figma",
    desc: "Component libraries, layout mockups, high-fidelity user workflows, vector layouts, and responsive design prototypes.",
    icon: Compass,
    color: "from-orange-500 to-rose-500",
    glowColor: "rgba(242, 78, 30, 0.4)",
    tag: "Design Architecture"
  },
  {
    name: "Canva",
    desc: "Asset production, quick concept graphics, layout collages, visual slides, and branding elements.",
    icon: PenTool,
    color: "from-blue-500 to-indigo-500",
    glowColor: "rgba(0, 196, 204, 0.4)",
    tag: "Visual Compositions"
  },
  {
    name: "Antigravity",
    desc: "Agentic software pairs, rapid code compilation, structural diagnostics, and modern layout building.",
    icon: Cpu,
    color: "from-cyan-400 to-violet-600",
    glowColor: "rgba(6, 182, 212, 0.5)",
    tag: "AI Code Companion"
  },
  {
    name: "GitHub",
    desc: "Branch systems, commit logs, code sync registries, repository backups, and collaborative deployment flows.",
    icon: GithubIcon,
    color: "from-zinc-700 to-black",
    glowColor: "rgba(255, 255, 255, 0.2)",
    tag: "Version Control"
  }
];

function ToolCard({ tool, index }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  const Icon = tool.icon;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    const maxRotation = 15;
    const rotateX = -(y / (box.height / 2)) * maxRotation;
    const rotateY = (x / (box.width / 2)) * maxRotation;

    setTiltStyle({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`,
      transition: "transform 0.08s ease-out",
    });

    setGlarePos({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s ease",
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="glass-panel p-6 rounded-[2rem] border border-white/5 relative overflow-hidden flex flex-col justify-between h-[230px] shadow-lg hover:border-white/10 group cursor-grab active:cursor-grabbing select-none"
    >
      {/* Glare reflect spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${tool.glowColor} 0%, transparent 60%)`,
        }}
      />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex flex-col">
          <span className="text-[9px] tracking-widest font-mono font-bold text-cyan-400 uppercase mb-1">
            {tool.tag}
          </span>
          <h3 className="font-serif text-xl font-bold text-text-p tracking-tight group-hover:text-cyan-400 transition-colors">
            {tool.name}
          </h3>
        </div>

        {/* Outer rotating/floating icon container */}
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${tool.color} flex items-center justify-center border border-white/10 shadow-lg shadow-black/50 group-hover:rotate-12 transition-transform`}>
          <Icon className="text-white w-5 h-5" />
        </div>
      </div>

      <p className="text-text-s text-xs leading-relaxed relative z-10 line-clamp-3">
        {tool.desc}
      </p>

      {/* Futuristic bottom accent line */}
      <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden relative">
        <div className={`h-full bg-gradient-to-r ${tool.color} w-0 group-hover:w-full transition-all duration-500`} />
      </div>
    </motion.div>
  );
}

export default function ToolsCloud() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.15 });

  return (
    <section
      id="tools"
      ref={ref}
      className="relative py-24 md:py-32 bg-sec-bg-2 border-t border-foreground/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-left mb-16 md:mb-20 max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            05 . Workflow Tools
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight mb-4"
          >
            My Digital Workspace.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-text-s text-xs sm:text-sm leading-relaxed"
          >
            These are the central instruments I utilize to draft wireframes, produce concept graphics, inspect backend code pipelines, and build user layouts.
          </motion.p>
        </div>

        {/* 3D Tools Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((tool, index) => (
            <ToolCard key={tool.name} tool={tool} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
