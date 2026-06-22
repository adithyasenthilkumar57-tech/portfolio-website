"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Home",     href: "#hero" },
  { label: "About",    href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills" },
  { label: "Contact",  href: "#contact" },
];

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false);
  const [activeLink,   setActiveLink]   = useState("Home");
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [mounted,      setMounted]      = useState(false);
  const menuRef = useRef(null);

  /* Mount animation */
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  /* Scroll-aware styles */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menu on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (label) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@300;400;500;600&display=swap');

        /* ── HEADER BASE ── */
        .hdr {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          padding: 0 60px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: background 0.4s ease, box-shadow 0.4s ease, height 0.3s ease;
          opacity: 0;
          transform: translateY(-16px);
        }

        .hdr.mounted {
          opacity: 1;
          transform: translateY(0);
          transition: background 0.4s ease, box-shadow 0.4s ease,
                      height 0.3s ease,
                      opacity 0.6s ease, transform 0.6s ease;
        }

        .hdr.scrolled {
          background: rgba(245, 244, 240, 0.88);
          backdrop-filter: blur(18px) saturate(1.6);
          -webkit-backdrop-filter: blur(18px) saturate(1.6);
          box-shadow: 0 1px 0 rgba(0,0,0,0.07), 0 8px 32px rgba(0,0,0,0.06);
          height: 62px;
        }

        /* ── LOGO ── */
        .hdr-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          user-select: none;
        }

        .hdr-logo-mark {
          width: 38px;
          height: 38px;
          background: #1a1a1a;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease, background 0.3s ease;
        }
        .hdr-logo:hover .hdr-logo-mark {
          transform: rotate(8deg) scale(1.08);
          background: #333;
        }

        .hdr-logo-letter {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 700;
          color: #f5f4f0;
          line-height: 1;
        }

        .hdr-logo-name {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .hdr-logo-full {
          font-family: 'Playfair Display', serif;
          font-size: 17px;
          font-weight: 700;
          color: #1a1a1a;
          letter-spacing: -0.3px;
        }

        .hdr-logo-role {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 500;
          color: #999;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        /* ── DESKTOP NAV ── */
        .hdr-nav {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
        }

        .hdr-nav-item {
          position: relative;
        }

        .hdr-nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #555;
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 20px;
          letter-spacing: 0.3px;
          transition: color 0.25s ease, background 0.25s ease;
          display: block;
          position: relative;
          overflow: hidden;
        }

        .hdr-nav-link::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #1a1a1a;
          border-radius: 20px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
          z-index: -1;
        }

        .hdr-nav-link:hover {
          color: #1a1a1a;
        }

        .hdr-nav-link:hover::before {
          transform: scaleX(0);
        }

        .hdr-nav-link.active {
          color: #f5f4f0;
          background: #1a1a1a;
        }

        /* Animated underline for non-active hover */
        .hdr-nav-link:not(.active)::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 14px; right: 14px;
          height: 1.5px;
          background: #1a1a1a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .hdr-nav-link:not(.active):hover::after {
          transform: scaleX(1);
        }
        .hdr-nav-link:not(.active):hover {
          color: #1a1a1a;
        }

        /* ── RIGHT SIDE ACTIONS ── */
        .hdr-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .hdr-resume-btn {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #1a1a1a;
          text-decoration: none;
          border: 1.5px solid #1a1a1a;
          padding: 8px 20px;
          border-radius: 2px;
          transition: background 0.3s ease, color 0.3s ease, transform 0.2s ease;
          white-space: nowrap;
        }
        .hdr-resume-btn:hover {
          background: #1a1a1a;
          color: #f5f4f0;
          transform: translateY(-1px);
        }

        /* ── AVAILABILITY DOT ── */
        .hdr-availability {
          display: flex;
          align-items: center;
          gap: 7px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          color: #666;
          white-space: nowrap;
        }

        .avail-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 0 rgba(34,197,94,0.5);
          animation: pulse-dot 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes pulse-dot {
          0%   { box-shadow: 0 0 0 0   rgba(34,197,94,0.5); }
          60%  { box-shadow: 0 0 0 7px rgba(34,197,94,0); }
          100% { box-shadow: 0 0 0 0   rgba(34,197,94,0); }
        }

        /* ── HAMBURGER ── */
        .hdr-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 38px;
          height: 38px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          transition: background 0.2s;
          position: relative;
          z-index: 1001;
        }
        .hdr-hamburger:hover { background: rgba(0,0,0,0.06); }

        .hdr-hamburger span {
          display: block;
          height: 1.8px;
          background: #1a1a1a;
          border-radius: 2px;
          transition: transform 0.35s ease, opacity 0.3s ease, width 0.3s ease;
        }
        .hdr-hamburger span:nth-child(1) { width: 24px; }
        .hdr-hamburger span:nth-child(2) { width: 18px; transition: transform 0.35s ease, opacity 0.3s ease, width 0.3s ease; }
        .hdr-hamburger span:nth-child(3) { width: 24px; }

        /* X state */
        .hdr-hamburger.open span:nth-child(1) {
          transform: translateY(6.8px) rotate(45deg);
          width: 24px;
        }
        .hdr-hamburger.open span:nth-child(2) {
          opacity: 0;
          width: 0;
        }
        .hdr-hamburger.open span:nth-child(3) {
          transform: translateY(-6.8px) rotate(-45deg);
          width: 24px;
        }

        /* ── MOBILE MENU OVERLAY ── */
        .hdr-mobile-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.25);
          z-index: 999;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .hdr-mobile-overlay.open {
          opacity: 1;
          pointer-events: all;
        }

        .hdr-mobile-menu {
          position: fixed;
          top: 0; right: 0;
          width: min(320px, 85vw);
          height: 100vh;
          background: #f5f4f0;
          z-index: 1000;
          padding: 90px 36px 40px;
          display: flex;
          flex-direction: column;
          gap: 0;
          transform: translateX(100%);
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
          box-shadow: -12px 0 60px rgba(0,0,0,0.12);
        }
        .hdr-mobile-menu.open {
          transform: translateX(0);
        }

        .hdr-mobile-nav-link {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          text-decoration: none;
          padding: 14px 0;
          border-bottom: 1px solid #e8e4dc;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: color 0.2s ease, padding-left 0.2s ease;
          letter-spacing: -0.5px;
        }
        .hdr-mobile-nav-link:last-of-type { border-bottom: none; }
        .hdr-mobile-nav-link:hover {
          color: #555;
          padding-left: 8px;
        }
        .hdr-mobile-nav-link.active { color: #888; }
        .hdr-mobile-nav-link .arrow {
          font-size: 18px;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s, transform 0.2s;
        }
        .hdr-mobile-nav-link:hover .arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .hdr-mobile-bottom {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .hdr-mobile-resume {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #f5f4f0;
          background: #1a1a1a;
          text-decoration: none;
          padding: 14px 24px;
          border-radius: 2px;
          text-align: center;
          transition: background 0.3s;
        }
        .hdr-mobile-resume:hover { background: #333; }

        .hdr-mobile-avail {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #888;
        }

        /* ── PROGRESS BAR ── */
        .hdr-progress {
          position: fixed;
          top: 0; left: 0;
          height: 2px;
          background: #1a1a1a;
          z-index: 1001;
          transition: width 0.1s linear;
          transform-origin: left;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 980px) {
          .hdr { padding: 0 28px; }
          .hdr-availability { display: none; }
        }

        @media (max-width: 768px) {
          .hdr-nav       { display: none; }
          .hdr-resume-btn { display: none; }
          .hdr-hamburger  { display: flex; }
          .hdr-mobile-overlay { display: block; }
        }

        @media (max-width: 480px) {
          .hdr { padding: 0 20px; }
          .hdr-logo-name { display: none; }
        }
      `}</style>

      {/* ── Scroll progress bar ── */}
      <ScrollProgress />

      {/* ── HEADER ── */}
      <header className={`hdr ${mounted ? "mounted" : ""} ${scrolled ? "scrolled" : ""}`} id="main-header">

        {/* Logo */}
        <a href="#hero" className="hdr-logo" id="header-logo" onClick={() => handleNavClick("Home")}>
          <div className="hdr-logo-mark">
            <span className="hdr-logo-letter">A</span>
          </div>
          <div className="hdr-logo-name">
            <span className="hdr-logo-full">Adithya</span>
            <span className="hdr-logo-role">Developer</span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation">
          <ul className="hdr-nav">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label} className="hdr-nav-item">
                <a
                  href={href}
                  id={`nav-${label.toLowerCase()}`}
                  className={`hdr-nav-link ${activeLink === label ? "active" : ""}`}
                  onClick={() => handleNavClick(label)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right actions */}
        <div className="hdr-actions">
          <div className="hdr-availability">
            <span className="avail-dot" />
            Available for work
          </div>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hdr-resume-btn" id="header-resume-btn">
            Resume
          </a>
          {/* Hamburger */}
          <button
            className={`hdr-hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            id="hamburger-btn"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ── Mobile overlay ── */}
      <div
        className={`hdr-mobile-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile slide-in menu ── */}
      <nav ref={menuRef} className={`hdr-mobile-menu ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            id={`mobile-nav-${label.toLowerCase()}`}
            className={`hdr-mobile-nav-link ${activeLink === label ? "active" : ""}`}
            onClick={() => handleNavClick(label)}
          >
            {label}
            <span className="arrow">→</span>
          </a>
        ))}

        <div className="hdr-mobile-bottom">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hdr-mobile-resume" id="mobile-resume-btn">
            Download Resume
          </a>
          <div className="hdr-mobile-avail">
            <span className="avail-dot" />
            Available for freelance &amp; full-time
          </div>
        </div>
      </nav>
    </>
  );
}

/* ── Scroll progress mini-component ── */
function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setWidth(isNaN(pct) ? 0 : pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="hdr-progress"
      style={{ width: `${width}%` }}
      role="progressbar"
      aria-valuenow={Math.round(width)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    />
  );
}
