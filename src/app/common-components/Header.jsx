"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";

const NAV_LINKS = [
  { label: "Home",     href: "#hero" },
  { label: "About",    href: "#about" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const menuRef = useRef(null);

  // Monitor theme state
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
  };

  // Monitor scroll for resizing/blurring the capsule
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor intersection of sections to highlight active link
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Focus center/top viewport
      threshold: 0.1,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    NAV_LINKS.forEach((link) => {
      const id = link.href.substring(1);
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Handle mobile scroll lock
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Handle nav item click
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Dynamic Scroll Progress Bar */}
      <ScrollProgress />

      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[1000] px-4 md:px-8 pt-4 pointer-events-none"
      >
        {/* Navbar Capsule Container */}
        <div
          className={`
            w-full max-w-5xl mx-auto pointer-events-auto rounded-full transition-all duration-500
            ${
              scrolled
                ? "bg-black/40 border border-white/5 shadow-2xl backdrop-blur-xl py-2 px-6"
                : "bg-transparent border border-transparent py-4 px-6"
            }
            flex items-center justify-between
          `}
        >
          {/* Logo Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-3 select-none group"
          >
            <div className="w-9 h-9 bg-white/10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:rotate-12 group-hover:scale-105 group-hover:bg-gradient-to-tr group-hover:from-violet-600 group-hover:to-cyan-500">
              <span className="font-serif font-black text-sm tracking-tight text-white">A</span>
            </div>
            <div className="flex flex-col line-height-1">
              <span className="font-serif font-extrabold text-sm tracking-wide text-white">Adithya</span>
              <span className="text-[8px] tracking-[0.2em] font-medium text-gray-500 uppercase">Developer</span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Desktop navigation" className="hidden md:block">
            <ul className="flex items-center gap-1.5 list-none">
              {NAV_LINKS.map(({ label, href }) => {
                const isLinkActive = activeSection === href.substring(1);
                return (
                  <li key={label} className="relative">
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      className={`
                        text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full transition-all duration-300 relative block
                        ${isLinkActive ? "text-white" : "text-gray-400 hover:text-white"}
                      `}
                    >
                      {label}
                      {isLinkActive && (
                        <motion.div
                          layoutId="activeHeaderTab"
                          className="absolute inset-0 bg-white/10 border border-white/10 rounded-full -z-10 shadow-inner"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions Column */}
          <div className="flex items-center gap-4">
            {/* Availability status badge */}
            <div className="hidden lg:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold uppercase text-[9px] tracking-widest px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available
            </div>

            {/* Resume button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white text-black hover:bg-transparent hover:text-white border border-white font-bold uppercase text-[10px] tracking-widest px-5 py-2 rounded-full transition-all duration-300 shadow-md shadow-white/5 active:scale-95"
            >
              Resume
              <ArrowUpRight size={10} />
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full transition-all duration-300 active:scale-90 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-violet-500" />}
            </button>

            {/* Mobile Hamburg menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center bg-white/5 border border-white/10 text-white rounded-full transition-all duration-300 active:scale-90"
              aria-label="Toggle mobile menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Slide-over Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop filter overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[998]"
            />

            {/* Drawer Navigation */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-[#0c0c0c] border-l border-white/5 z-[999] p-8 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-8 mt-16">
                <p className="text-[10px] tracking-[0.2em] font-semibold text-gray-500 uppercase border-b border-white/5 pb-2">
                  Navigation
                </p>
                <div className="flex flex-col gap-4">
                  {NAV_LINKS.map(({ label, href }) => {
                    const isLinkActive = activeSection === href.substring(1);
                    return (
                      <a
                        key={label}
                        href={href}
                        onClick={(e) => handleNavClick(e, href)}
                        className={`
                          font-serif text-2xl font-bold tracking-tight py-1 flex items-center justify-between transition-colors
                          ${isLinkActive ? "text-cyan-400" : "text-white hover:text-cyan-400"}
                        `}
                      >
                        {label}
                        <span className="text-xs text-gray-600">→</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic bottom options inside mobile drawer */}
              <div className="flex flex-col gap-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold uppercase text-[10px] tracking-widest py-3 rounded-full shadow-lg shadow-violet-500/10 active:scale-95 transition-all"
                >
                  Resume
                  <ArrowUpRight size={10} />
                </a>
                <div className="flex items-center justify-center gap-2 text-gray-500 text-[10px] tracking-wider font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available for contracts
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* Scroll progress indicator capsule built on top of navbar */
function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const totalScroll = el.scrollHeight - el.clientHeight;
      const currentScroll = el.scrollTop;
      const percentage = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
      setWidth(percentage);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] bg-white/5 z-[1001]" role="progressbar">
      <motion.div
        className="h-full bg-gradient-to-r from-violet-600 via-cyan-400 to-emerald-400"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
