"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Sparkles, Users, Zap, Brain, ShieldAlert } from "lucide-react";

const SOFT_SKILLS = [
  {
    name: "Creativity",
    desc: "Merging visual art with mathematical programming to build innovative layouts and experiences.",
    icon: Sparkles,
    color: "text-amber-400 bg-amber-400/5 border-amber-400/10",
  },
  {
    name: "Fast Learning",
    desc: "Rapid assimilation of framework updates, design tools, and theoretical algorithms.",
    icon: Zap,
    color: "text-cyan-400 bg-cyan-400/5 border-cyan-400/10",
  },
  {
    name: "Critical Thinking",
    desc: "Rigorous logical analysis of computational processes, system efficiency, and product workflows.",
    icon: Brain,
    color: "text-violet-400 bg-violet-400/5 border-violet-400/10",
  },
  {
    name: "Team Work",
    desc: "Active collaboration in student chapters and hackathon settings to build shared deliverables.",
    icon: Users,
    color: "text-emerald-400 bg-emerald-400/5 border-emerald-400/10",
  },
  {
    name: "Communication",
    desc: "Translating engineering constraints to designer terms, and presenting pitches clearly.",
    icon: MessageSquare,
    color: "text-rose-400 bg-rose-400/5 border-rose-400/10",
  },
  {
    name: "Leadership",
    desc: "Coordinating development branches and aligning project targets in hackathon runs.",
    icon: ShieldAlert,
    color: "text-blue-400 bg-blue-400/5 border-blue-400/10",
  }
];

export default function SoftSkills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.15 });

  return (
    <section
      id="soft-skills"
      ref={containerRef}
      className="relative py-24 md:py-32 bg-sec-bg-1 border-t border-foreground/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            06 . Soft Metrics
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight"
          >
            Strengths &amp; Mindset.
          </motion.h2>
          <p className="text-text-m text-xs tracking-wider uppercase font-mono mt-3">
            Core personality parameters
          </p>
        </div>

        {/* Minimalist Grid of Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SOFT_SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-panel p-6 rounded-[2rem] border border-white/5 flex flex-col items-start gap-4 hover:border-white/10 hover:bg-white/[0.03] transition-all"
              >
                {/* Icon Container */}
                <div className={`p-3 rounded-2xl border ${skill.color} flex items-center justify-center`}>
                  <Icon size={16} />
                </div>
                
                <div>
                  <h3 className="font-serif text-base font-bold text-text-p mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-text-s text-xs leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
