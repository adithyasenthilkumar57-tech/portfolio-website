"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Trophy, Code, Award, Users } from "lucide-react";

const HACKATHON_EVENTS = [
  {
    title: "Smart India Hackathon",
    subtitle: "National Problem Solving Initiative",
    desc: "Collaborated in a fast-paced team environment to engineer functional web prototypes addressing real-world problem statements. Strengthened skills in rapid feature delivery, team coordination, and pitch presentations.",
    tags: ["Product Strategy", "Frontend Development", "Agile Collaboration"],
    icon: Users,
    color: "from-cyan-400 to-blue-500",
    badge: "National Finalist"
  },
  {
    title: "NPTEL Hackathon",
    subtitle: "Academic Coding Challenge",
    desc: "Designed algorithms and functional prototypes aligning with computer science methodologies. Focused on optimization, semantic clean code, and solving theoretical challenges within tight timelines.",
    tags: ["Data Logic", "UI Mockups", "Problem Solving"],
    icon: Code,
    color: "from-violet-500 to-purple-500",
    badge: "Gold Badge Runner"
  }
];

export default function HackathonTimeline() {
  const containerRef = useRef(null);
  
  // Track scroll position of the timeline container to animate the drawing line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 15,
    restDelta: 0.001
  });

  return (
    <section
      id="hackathons"
      ref={containerRef}
      className="relative py-24 md:py-32 bg-sec-bg-1 border-t border-foreground/5 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Competitive Coding
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight"
          >
            Hackathons &amp; Experiences.
          </motion.h2>
          <p className="text-text-m text-xs tracking-wider uppercase font-mono mt-3">
            Testing logic under timeline limits
          </p>
        </div>

        {/* Timeline track container */}
        <div className="relative pl-6 md:pl-16 ml-4 md:ml-20">
          
          {/* Animated Drawing vertical line background */}
          <div className="absolute left-[3px] top-4 bottom-4 w-[2px] bg-foreground/5 rounded-full pointer-events-none" />
          
          {/* Active Spring Fill Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-[3px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent rounded-full pointer-events-none origin-top"
          />

          {HACKATHON_EVENTS.map((event, index) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                className="relative mb-16 last:mb-0 group"
              >
                {/* Node Ring Marker */}
                <div className="absolute -left-[31px] md:-left-[71px] top-2.5 w-6 h-6 rounded-full bg-sec-bg-1 border-2 border-foreground/10 flex items-center justify-center z-20 group-hover:border-cyan-400/50 transition-colors">
                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${event.color} shadow-lg`} />
                </div>

                {/* Event Glass Card */}
                <div className="glass-panel p-6 md:p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden flex flex-col gap-4 shadow-xl">
                  {/* Accent ambient corner glow */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr ${event.color} opacity-5 rounded-full blur-2xl`} />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-foreground/5 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${event.color} bg-opacity-15 text-text-p`}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-text-p tracking-tight">
                          {event.title}
                        </h3>
                        <p className="text-[10px] text-text-m font-mono tracking-wide mt-0.5">
                          {event.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="self-start sm:self-center bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-mono font-bold text-[8px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                      {event.badge}
                    </span>
                  </div>

                  <p className="text-text-s text-xs md:text-sm leading-relaxed">
                    {event.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-foreground/5 border border-foreground/5 font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-md text-text-s"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
