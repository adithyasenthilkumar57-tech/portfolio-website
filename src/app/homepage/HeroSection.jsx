"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "I am Adithya.";
  const sectionRef = useRef(null);

  // Fade-in on mount
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600&family=Dancing+Script:wght@600&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .hero-wrapper {
          min-height: 100vh;
          background: #f5f4f0;
          display: flex;
          align-items: center;
          overflow: hidden;
          position: relative;
          font-family: 'Inter', sans-serif;
        }

        /* Subtle grain texture overlay */
        .hero-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
        }

        .hero-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 40px;
          position: relative;
          z-index: 1;
        }

        /* ── LEFT COLUMN ── */
        .hero-left {
          padding: 80px 0;
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .hero-left.show {
          opacity: 1;
          transform: translateX(0);
        }

        .greeting-hello {
          font-family: 'Playfair Display', serif;
          font-size: clamp(64px, 8vw, 110px);
          font-weight: 900;
          line-height: 1;
          color: #1a1a1a;
          letter-spacing: -2px;
          margin-bottom: 4px;
        }

        .greeting-hello span {
          display: inline-block;
          animation: waveLetter 1.2s ease forwards;
          opacity: 0;
        }
        .greeting-hello span:nth-child(1){ animation-delay: 0.2s; }
        .greeting-hello span:nth-child(2){ animation-delay: 0.3s; }
        .greeting-hello span:nth-child(3){ animation-delay: 0.4s; }
        .greeting-hello span:nth-child(4){ animation-delay: 0.5s; }
        .greeting-hello span:nth-child(5){ animation-delay: 0.6s; }
        .greeting-hello span:nth-child(6){ animation-delay: 0.7s; }

        @keyframes waveLetter {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .greeting-name {
          font-family: 'Inter', sans-serif;
          font-size: clamp(18px, 2.2vw, 26px);
          font-weight: 400;
          color: #444;
          margin-bottom: 28px;
          letter-spacing: 0.5px;
          min-height: 34px;
        }

        .cursor {
          display: inline-block;
          width: 2px;
          height: 1em;
          background: #1a1a1a;
          margin-left: 2px;
          vertical-align: middle;
          animation: blink 0.8s step-end infinite;
        }

        @keyframes blink {
          50% { opacity: 0; }
        }

        /* About-me script badge */
        .about-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 22px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.2s forwards;
        }

        .about-script {
          font-family: 'Dancing Script', cursive;
          font-size: 22px;
          color: #888;
          transform: rotate(-4deg);
          display: inline-block;
        }

        .about-arrow {
          font-size: 20px;
          color: #aaa;
          transform: rotate(20deg);
          display: inline-block;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .divider {
          width: 50px;
          height: 2px;
          background: #1a1a1a;
          margin-bottom: 20px;
          opacity: 0;
          animation: growLine 0.6s ease 0.9s forwards;
        }

        @keyframes growLine {
          from { width: 0; opacity: 0; }
          to   { width: 50px; opacity: 1; }
        }

        .tagline {
          font-family: 'Inter', sans-serif;
          font-size: clamp(13px, 1.2vw, 15px);
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 14px;
          letter-spacing: 0.3px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.0s forwards;
        }

        .bio {
          font-family: 'Inter', sans-serif;
          font-size: clamp(13px, 1.1vw, 14.5px);
          font-weight: 400;
          color: #555;
          line-height: 1.85;
          max-width: 420px;
          text-align: justify;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.1s forwards;
        }

        /* CTA buttons */
        .cta-row {
          display: flex;
          gap: 14px;
          margin-top: 36px;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.3s forwards;
        }

        .btn-primary {
          padding: 13px 32px;
          background: #1a1a1a;
          color: #f5f4f0;
          border: 2px solid #1a1a1a;
          border-radius: 2px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s, color 0.3s, transform 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-primary:hover {
          background: transparent;
          color: #1a1a1a;
          transform: translateY(-2px);
        }

        .btn-secondary {
          padding: 13px 32px;
          background: transparent;
          color: #1a1a1a;
          border: 2px solid #1a1a1a;
          border-radius: 2px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s, color 0.3s, transform 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-secondary:hover {
          background: #1a1a1a;
          color: #f5f4f0;
          transform: translateY(-2px);
        }

        /* Social links */
        .social-row {
          display: flex;
          gap: 18px;
          margin-top: 30px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.4s forwards;
        }

        .social-link {
          width: 36px;
          height: 36px;
          border: 1.5px solid #ccc;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          text-decoration: none;
          font-size: 14px;
          transition: border-color 0.3s, color 0.3s, transform 0.3s;
        }
        .social-link:hover {
          border-color: #1a1a1a;
          color: #1a1a1a;
          transform: translateY(-3px);
        }

        /* ── RIGHT COLUMN ── */
        .hero-right {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          height: 100vh;
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 1s ease 0.3s, transform 1s ease 0.3s;
        }
        .hero-right.show {
          opacity: 1;
          transform: translateX(0);
        }

        /* Decorative bg circle */
        .portrait-bg-circle {
          position: absolute;
          bottom: 0;
          right: -20px;
          width: 75%;
          padding-bottom: 75%;
          background: #e8e4dc;
          border-radius: 50% 50% 0 0;
          z-index: 0;
        }

        /* Sketch portrait image */
        .portrait-img-wrap {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 500px;
          display: flex;
          justify-content: center;
        }

        .portrait-img-wrap img {
          width: 100%;
          height: auto;
          object-fit: contain;
          filter: grayscale(100%) contrast(1.1);
          mix-blend-mode: multiply;
          transition: filter 0.5s ease;
        }
        .portrait-img-wrap:hover img {
          filter: grayscale(0%) contrast(1);
        }

        /* Floating skill tags */
        .skill-tag {
          position: absolute;
          background: #fff;
          border: 1px solid #ddd;
          border-radius: 20px;
          padding: 6px 14px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: #444;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          animation: floatTag 4s ease-in-out infinite;
        }
        .skill-tag:nth-child(1) { top: 20%; left: -20px; animation-delay: 0s; }
        .skill-tag:nth-child(2) { top: 40%; right: -10px; animation-delay: 1s; }
        .skill-tag:nth-child(3) { bottom: 28%; left: -10px; animation-delay: 2s; }

        @keyframes floatTag {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }

        /* Scroll indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.8s forwards;
          z-index: 10;
        }
        .scroll-indicator span {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #999;
        }
        .scroll-line {
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, #999, transparent);
          animation: scrollPulse 2s ease infinite;
        }
        @keyframes scrollPulse {
          0%   { transform: scaleY(0); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: top; opacity: 0; }
        }

        /* ── STATS ROW ── */
        .stats-row {
          display: flex;
          gap: 40px;
          margin-top: 40px;
          padding-top: 28px;
          border-top: 1px solid #ddd;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.5s forwards;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          line-height: 1;
        }
        .stat-label {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          color: #888;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            padding: 40px 28px;
            gap: 0;
          }
          .hero-right {
            height: 60vw;
            max-height: 420px;
          }
          .portrait-bg-circle {
            width: 80%;
            right: 10%;
          }
          .skill-tag { display: none; }
          .stats-row { gap: 24px; }
        }

        @media (max-width: 480px) {
          .greeting-hello { font-size: 68px; }
          .hero-left { padding: 50px 0 20px; }
          .cta-row { flex-direction: column; }
          .btn-primary, .btn-secondary { text-align: center; }
        }
      `}</style>

      <section className="hero-wrapper" ref={sectionRef} id="hero">
        <div className="hero-inner">

          {/* ── LEFT: Text Content ── */}
          <div className={`hero-left ${visible ? "show" : ""}`}>

            {/* BIG "Hello!" */}
            <h1 className="greeting-hello" aria-label="Hello!">
              {"Hello!".split("").map((ch, i) => (
                <span key={i}>{ch === "!" ? "!" : ch}</span>
              ))}
            </h1>

            {/* Typewriter sub-heading */}
            <p className="greeting-name">
              {typedText}
              <span className="cursor" aria-hidden="true" />
            </p>

            {/* "About me" handwriting badge */}
            <div className="about-badge">
              <span className="about-script">About me</span>
              <span className="about-arrow">↘</span>
            </div>

            <div className="divider" />

            <p className="tagline">Greetings ladies &amp; gentlemen.</p>

            <p className="bio">
              I&apos;m a creative and motivated full-stack developer with a strong
              passion for building elegant digital experiences and scalable
              systems. I thrive on exploring new challenges and opportunities
              that push the boundaries of what&apos;s possible. Known for my
              eye for detail and ability to deliver impactful solutions, I&apos;m
              always exploring new technologies and techniques to sharpen my
              skills and craft.
            </p>

            {/* CTA Buttons */}
            <div className="cta-row">
              <a href="#projects" className="btn-primary" id="hero-view-work-btn">
                View My Work
              </a>
              <a href="#contact" className="btn-secondary" id="hero-contact-btn">
                Contact Me
              </a>
            </div>

            {/* Social links */}
            <div className="social-row">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" id="hero-github-link" aria-label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" id="hero-linkedin-link" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" id="hero-twitter-link" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                </svg>
              </a>
              <a href="mailto:adithya@email.com" className="social-link" id="hero-email-link" aria-label="Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-num">3+</span>
                <span className="stat-label">Years Exp.</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">20+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">10+</span>
                <span className="stat-label">Clients</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Portrait ── */}
          <div className={`hero-right ${visible ? "show" : ""}`}>
            {/* Semi-circle background */}
            <div className="portrait-bg-circle" />

            {/* Floating skill tags */}
            <div className="skill-tag" style={{ zIndex: 2 }}>⚛ React</div>
            <div className="skill-tag" style={{ zIndex: 2 }}>🎨 UI / UX</div>
            <div className="skill-tag" style={{ zIndex: 2 }}>🚀 Next.js</div>

            {/* Portrait image */}
            <div className="portrait-img-wrap">
              <img
                src="/adithya-portrait.png"
                alt="Adithya - Full Stack Developer"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>
    </>
  );
}
