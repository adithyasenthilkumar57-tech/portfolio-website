"use client";

import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    num: "01",
    title: "To-Do App",
    desc: "A sleek, responsive task manager featuring quick-add, complete, deletion, and local storage integration to persist user records.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "done",
    emoji: "✅",
    gradient: "from-amber-600 via-rose-500 to-violet-600",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "02",
    title: "Weather App",
    desc: "A weather intelligence console delivering live geographical weather readings by communicating asynchronously with public weather APIs.",
    tags: ["JavaScript", "APIs", "Tailwind"],
    status: "done",
    emoji: "🌤",
    gradient: "from-sky-500 via-cyan-400 to-indigo-600",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "03",
    title: "Calculator",
    desc: "A mathematical tool supporting basic operations, precise fraction processing, and tactile keyboard listener mapping.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "done",
    emoji: "🧮",
    gradient: "from-emerald-500 via-teal-400 to-cyan-600",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "04",
    title: "Creative Portfolio",
    desc: "Redesigning and updating my personal portfolio website using Framer Motion, Lenis scroll physics, and hardware-accelerated 3D elements.",
    tags: ["React", "Next.js", "Three.js"],
    status: "wip",
    emoji: "🌐",
    gradient: "from-violet-600 via-fuchsia-500 to-cyan-400",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "05",
    title: "Expense Tracker",
    desc: "Building a personal ledger utility designed to categorize transactions and plot monthly distributions via visual chart matrices.",
    tags: ["React", "CSS", "Charts"],
    status: "soon",
    emoji: "💰",
    gradient: "from-rose-500 via-red-500 to-amber-500",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "06",
    title: "Brain Quiz",
    desc: "A multiple-choice gaming module with interval timers, score retention, state logs, and customized category selection.",
    tags: ["React", "Framer Motion"],
    status: "soon",
    emoji: "🧠",
    gradient: "from-indigo-600 via-purple-500 to-pink-500",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "07",
    title: "AI Chatbot Console",
    desc: "An intelligent natural language chatbot system capable of running complex RAG semantic processing models in real-time.",
    tags: ["Python", "TensorFlow", "React"],
    status: "soon",
    emoji: "🤖",
    gradient: "from-violet-600 via-cyan-400 to-emerald-400",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "08",
    title: "3D Audio Visualizer",
    desc: "Real-time frequency mapping using Web Audio API combined with immersive Three.js particle shaders.",
    tags: ["Three.js", "Web Audio", "WebGL"],
    status: "soon",
    emoji: "🎵",
    gradient: "from-pink-500 via-rose-400 to-indigo-600",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    num: "09",
    title: "Smart Contracts Ledger",
    desc: "Decentralized transaction validator running on testnet chains with interactive gas tracking charts.",
    tags: ["Solidity", "Web3", "Charts.js"],
    status: "soon",
    emoji: "🛡️",
    gradient: "from-teal-400 via-emerald-500 to-indigo-500",
    github: "https://github.com",
    live: "https://example.com"
  }
];

const STATUS = {
  done: { label: "Completed", dot: "bg-emerald-500" },
  wip: { label: "In Progress", dot: "bg-amber-500 animate-pulse" },
  soon: { label: "Coming Soon", dot: "bg-violet-500" },
};

function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    const maxRotation = 8;
    const rotateX = -(y / (box.height / 2)) * maxRotation;
    const rotateY = (x / (box.width / 2)) * maxRotation;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: "transform 0.05s ease-out",
    });

    setGlarePos({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)",
    });
  };

  const statusInfo = STATUS[project.status];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="w-full glass-panel p-6 rounded-[2.5rem] border border-white/5 relative overflow-hidden flex flex-col justify-between h-[450px] shadow-xl hover:border-white/10 group select-none transition-all duration-300 bg-white/[0.01]"
    >
      {/* Spotlight glare */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none mix-blend-overlay z-20"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.8) 0%, transparent 60%)`,
        }}
      />

      {/* Card Visual Top Section */}
      <div className="relative w-full h-[180px] rounded-3xl overflow-hidden mb-6 bg-[#090909]/60 dark:bg-[#090909] border border-white/5 flex items-center justify-center">
        {/* Dynamic mesh gradient */}
        <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20 blur-xl scale-125 group-hover:scale-150 transition-transform duration-700`} />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:15px_15px] opacity-20" />
        
        {/* Emoji Icon */}
        <span className="text-6xl z-10 filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
          {project.emoji}
        </span>

        {/* Project Number */}
        <div className="absolute top-4 left-4 z-10 text-[9px] font-mono tracking-widest font-bold text-text-m/60 uppercase">
          PROJECT {project.num}
        </div>

        {/* Status indicator */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[9px] font-bold uppercase tracking-wider text-text-s">
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
          {statusInfo.label}
        </div>
      </div>

      {/* Title & Description */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-2xl font-black text-text-p mb-2 tracking-tight group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-text-s text-xs md:text-sm leading-relaxed line-clamp-3 mb-4">
            {project.desc}
          </p>
        </div>

        <div>
          {/* Tag badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white/5 border border-white/5 font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-md text-text-s"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between border-t border-white/5 pt-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-text-m hover:text-text-p text-xs font-semibold tracking-wider transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-foreground text-background hover:bg-cyan-500 font-bold uppercase text-[9px] tracking-widest px-4 py-2 rounded-full transition-all active:scale-95 shadow-md"
            >
              Demo
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 bg-sec-bg-3 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Relaxed Free Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.num} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
