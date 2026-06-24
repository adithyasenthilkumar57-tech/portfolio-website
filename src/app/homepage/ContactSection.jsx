"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Copy, Check, ArrowRight } from "lucide-react";

const InstagramIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const CONTACT_ITEMS = [
  {
    id: "contact-email",
    type: "Email",
    value: "adithyasenthilkumar57@gmail.com",
    href: "mailto:adithyasenthilkumar57@gmail.com",
    icon: Mail,
    color: "from-rose-500/20 to-red-500/10",
    borderColor: "rgba(239, 68, 68, 0.2)",
    iconColor: "text-rose-400",
  },
  {
    id: "contact-instagram",
    type: "Instagram",
    value: "@itzz_adi_0508",
    href: "https://instagram.com/itzz_adi_0508",
    icon: InstagramIcon,
    color: "from-pink-500/20 to-violet-500/10",
    borderColor: "rgba(236, 72, 153, 0.2)",
    iconColor: "text-pink-400",
  },
  {
    id: "contact-phone",
    type: "Phone",
    value: "+91 91235 58075",
    href: "tel:+919123558075",
    icon: Phone,
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "rgba(16, 185, 129, 0.2)",
    iconColor: "text-emerald-400",
  },
];

export default function ContactSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("adithyasenthilkumar57@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-24 md:py-32 bg-sec-bg-4 border-t border-foreground/5 overflow-hidden"
    >
      {/* Glow backing */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Stagger */}
        <div className="text-left mb-16 max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="flex items-center gap-2 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            04 . Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl font-black text-text-p leading-tight mb-4"
          >
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-[#3b82f6]">build something amazing</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-text-s text-xs sm:text-sm leading-relaxed"
          >
            I am always open to new connections — whether to chat, collaborate on software code, or solve design problems.
          </motion.p>
        </div>

        {/* Contact List */}
        <div className="flex flex-col gap-4 mb-8">
          {CONTACT_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                id={item.id}
                target={item.type !== "Phone" && item.type !== "Email" ? "_blank" : undefined}
                rel={item.type !== "Phone" && item.type !== "Email" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 120 }}
                className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden"
              >
                {/* Micro-glow track backdrop */}
                <div 
                  className={`absolute inset-y-0 left-0 w-[4px] bg-gradient-to-b ${item.color.replace("/20", "").replace("/10", "")} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="flex items-center gap-4">
                  {/* Glowing Icon plate */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${item.color.split(" ")[0].replace("/20", ", 0.15)")}, ${item.color.split(" ")[1].replace("/10", ", 0.05)")})`,
                      borderColor: item.borderColor,
                    }}
                  >
                    <Icon className={`${item.iconColor} w-5 h-5 group-hover:scale-110 transition-transform`} />
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase font-bold text-text-m mb-0.5">
                      {item.type}
                    </span>
                    <span className="text-sm font-semibold text-text-p group-hover:text-cyan-400 transition-colors truncate max-w-[200px] sm:max-w-none">
                      {item.value}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-text-m group-hover:text-text-p transition-all transform group-hover:translate-x-1 duration-300">
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Connect
                  </span>
                  <ArrowRight size={14} />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Copy email action bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-5 rounded-2xl border border-white/5 shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <p className="text-text-s text-xs font-medium text-center sm:text-left">
              Prefer a direct message? Grab my address here:
            </p>
          </div>

          <button
            onClick={copyEmail}
            id="copy-email-btn"
            className={`
              w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold uppercase text-[9px] tracking-widest px-6 py-3 rounded-full transition-all active:scale-95
              ${copied 
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                : "bg-foreground text-background hover:bg-cyan-500 shadow-md"
              }
            `}
          >
            {copied ? (
              <>
                <Check size={12} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={12} />
                Copy Email
              </>
            )}
          </button>
        </motion.div>

      </div>
    </section>
  );
}
