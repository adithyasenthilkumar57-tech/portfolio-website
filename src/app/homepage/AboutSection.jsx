"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Code2, Sparkles, Terminal, Award } from "lucide-react";

// ── REUSABLE ANIMATED COUNTER ──
function AnimatedCounter({ value, duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const target = parseInt(value, 10);
    if (isNaN(target)) return;

    let start = 0;
    const end = target;
    const totalFrames = 60 * duration;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.round(easeOut * end);
      
      setCount(currentCount);

      if (frame >= totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value, duration]);

  const suffix = value.replace(/[0-9]/g, "");

  return (
    <span ref={ref} className="font-serif text-3xl sm:text-4xl font-black text-text-p">
      {count}
      {suffix}
    </span>
  );
}

// ── ABOUT DYNAMIC CARDS ──
const CORE_CARDS = [
  {
    title: "AI & Machine Learning",
    desc: "Training regression models, exploring deep neural networks, and developing smart agent engines.",
    icon: Cpu,
    color: "from-violet-500/20 to-purple-500/10",
    borderColor: "rgba(139, 92, 246, 0.2)",
    iconColor: "text-violet-400 animate-pulse",
    glow: "rgba(139, 92, 246, 0.4)"
  },
  {
    title: "Web Development",
    desc: "Structuring clean HTML frameworks, styling sleek UI layouts, and building responsive React frameworks.",
    icon: Code2,
    color: "from-cyan-500/20 to-blue-500/10",
    borderColor: "rgba(6, 182, 212, 0.2)",
    iconColor: "text-cyan-400",
    glow: "rgba(6, 182, 212, 0.4)"
  },
  {
    title: "Creative Design",
    desc: "Crafting wireframes in Figma, producing visual templates in Canva, and styling premium cinematic flows.",
    icon: Sparkles,
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "rgba(16, 185, 129, 0.2)",
    iconColor: "text-emerald-400",
    glow: "rgba(16, 185, 129, 0.4)"
  }
];

function InteractiveCard({ card, index }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const Icon = card.icon;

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

    setGlarePos({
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
      initial={{ opacity: 0, y: 35, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 100 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="glass-panel p-6 rounded-[2.5rem] border border-white/5 relative overflow-hidden flex flex-col justify-between h-[240px] shadow-xl hover:border-white/10 group cursor-default select-none"
    >
      {/* Interactive Glare Reflect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${card.glow} 0%, transparent 65%)`,
        }}
      />

      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center border relative overflow-hidden transition-transform"
        style={{
          backgroundImage: `linear-gradient(135deg, ${card.color.split(" ")[0].replace("/20", ", 0.15)")}, ${card.color.split(" ")[1].replace("/10", ", 0.05)")})`,
          borderColor: card.borderColor,
        }}
      >
        <Icon className={`${card.iconColor} w-5 h-5 group-hover:rotate-12 transition-transform`} />
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <h3 className="font-serif text-lg font-bold text-text-p tracking-tight group-hover:text-cyan-400 transition-colors">
          {card.title}
        </h3>
        <p className="text-text-s text-xs leading-relaxed line-clamp-3">
          {card.desc}
        </p>
      </div>

      {/* Decorative accent dot */}
      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-cyan-400 self-end transition-colors" />
    </motion.div>
  );
}

export default function AboutSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.15 });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-height-screen py-24 md:py-32 overflow-hidden bg-sec-bg-2"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              01 . Persona &amp; Intent
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight mb-6"
            >
              Who I Am.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-text-s text-sm md:text-base leading-relaxed mb-6"
            >
              I am a passionate Artificial Intelligence and Machine Learning student focused on creating innovative digital solutions. I enjoy building modern websites, exploring AI technologies, designing interactive experiences, and learning emerging technologies.
            </motion.p>

            {/* Status Ping */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold tracking-widest px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Academic Path (2024–2028)
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4 w-full">
            {[
              { label: "AI & ML Academic Run", value: "2028", note: "B.Tech AIML (2024-2028)" },
              { label: "Completed Projects", value: "27+", note: "Inspected logic components" },
              { label: "Diagnostics Completed", value: "10+", note: "Active client interactions" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center justify-between shadow-md"
              >
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-text-m uppercase mb-1">
                    {stat.label}
                  </span>
                  <span className="text-[10px] text-text-s">
                    {stat.note}
                  </span>
                </div>
                <AnimatedCounter value={stat.value} />
              </motion.div>
            ))}
          </div>

        </div>

        {/* Staggered Animated Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_CARDS.map((card, index) => (
            <InteractiveCard key={card.title} card={card} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
