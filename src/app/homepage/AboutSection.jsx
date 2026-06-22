"use client";

import { useEffect, useRef, useState } from "react";

/* ── Reusable scroll-reveal hook ── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

const TECH_CARDS = [
  { name: "HTML",       color: "#e34c26", bg: "#fff4f0", icon: "🟠", level: "Comfortable" },
  { name: "CSS",        color: "#264de4", bg: "#f0f2ff", icon: "🔵", level: "Comfortable" },
  { name: "JavaScript", color: "#f7df1e", bg: "#fffef0", icon: "🟡", level: "Learning"    },
  { name: "React",      color: "#61dafb", bg: "#f0fbff", icon: "⚛️",  level: "Exploring"   },
  { name: "Next.js",    color: "#1a1a1a", bg: "#f5f5f5", icon: "▲",  level: "Just started" },
  { name: "Git",        color: "#f05032", bg: "#fff2f0", icon: "🔀", level: "Basics"       },
];

export default function AboutSection() {
  const [sectionRef, inView] = useInView(0.08);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        /* ────────────────────────────────────────
           SECTION SHELL — cloud bg
        ──────────────────────────────────────── */
        .about-section {
          position: relative;
          min-height: 100vh;
          padding: 120px 60px 100px;
          font-family: 'Inter', sans-serif;
          overflow: hidden;

          /* Cloud background */
          background-image: url('/cloud-bg.png');
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
        }

        /* Soft white overlay so text stays readable */
        .about-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(245, 244, 240, 0.72);
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
          z-index: 0;
        }

        /* Transition gradient from hero at top */
        .about-section::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(to bottom, #f5f4f0 0%, transparent 100%);
          z-index: 1;
          pointer-events: none;
        }

        .about-z {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ────────────────────────────────────────
           TOP LABEL + HEADING (scroll-reveal)
        ──────────────────────────────────────── */
        .about-top {
          text-align: center;
          margin-bottom: 80px;
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1),
                      transform 0.9s cubic-bezier(0.22,1,0.36,1);
        }
        .about-top.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #888;
          margin-bottom: 20px;
        }
        .about-eyebrow span {
          display: inline-block;
          width: 28px;
          height: 1.5px;
          background: #aaa;
        }

        .about-h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(38px, 5vw, 62px);
          font-weight: 900;
          color: #1a1a1a;
          line-height: 1.1;
          letter-spacing: -2px;
          margin-bottom: 20px;
        }
        .about-h2 em {
          font-style: italic;
          color: #888;
        }

        .about-subtext {
          font-size: 15px;
          color: #666;
          line-height: 1.85;
          max-width: 580px;
          margin: 0 auto;
        }

        /* ────────────────────────────────────────
           MAIN GRID — left bio | right cards
        ──────────────────────────────────────── */
        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 70px;
          align-items: start;
        }

        /* ── LEFT: glass bio card ── */
        .bio-card {
          background: rgba(255,255,255,0.72);
          border: 1.5px solid rgba(255,255,255,0.9);
          border-radius: 24px;
          padding: 44px 40px;
          box-shadow:
            0 4px 24px rgba(0,0,0,0.06),
            0 1px 0 rgba(255,255,255,0.8) inset;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);

          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 1s cubic-bezier(0.22,1,0.36,1) 0.15s,
                      transform 1s cubic-bezier(0.22,1,0.36,1) 0.15s;
        }
        .bio-card.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .bio-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #aaa;
          margin-bottom: 16px;
        }

        .bio-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(22px, 2.5vw, 30px);
          font-weight: 900;
          color: #1a1a1a;
          line-height: 1.25;
          letter-spacing: -0.5px;
          margin-bottom: 18px;
        }

        .bio-card p {
          font-size: 14px;
          color: #666;
          line-height: 1.9;
          margin-bottom: 28px;
        }

        /* Status */
        .bio-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          color: #333;
          background: rgba(255,255,255,0.9);
          border: 1.5px solid #e0e0e0;
          padding: 8px 16px;
          border-radius: 100px;
        }
        .status-ping {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 3px rgba(34,197,94,0.25);
          animation: ping 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes ping {
          0%,100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.25); }
          50%      { box-shadow: 0 0 0 7px rgba(34,197,94,0.08); }
        }

        /* Code snippet block */
        .code-block {
          margin-top: 28px;
          background: #1a1a1a;
          border-radius: 12px;
          overflow: hidden;
        }
        .code-topbar {
          background: #2a2a2a;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .c-dot { width:10px; height:10px; border-radius:50%; }
        .c-dot:nth-child(1){background:#ff5f57;}
        .c-dot:nth-child(2){background:#febc2e;}
        .c-dot:nth-child(3){background:#28c840;}
        .code-topbar span:last-child {
          margin-left: auto;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #555;
        }
        .code-body {
          padding: 20px 22px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          line-height: 1.85;
        }
        .code-line { display: block; }
        .c-keyword { color: #c792ea; }
        .c-var     { color: #82aaff; }
        .c-str     { color: #c3e88d; }
        .c-num     { color: #f78c6c; }
        .c-comment { color: #546e7a; }
        .c-fn      { color: #82aaff; }
        .c-brk     { color: #89ddff; }

        /* ── RIGHT: tech stack cards grid ── */
        .tech-right {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 1s cubic-bezier(0.22,1,0.36,1) 0.3s,
                      transform 1s cubic-bezier(0.22,1,0.36,1) 0.3s;
        }
        .tech-right.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .tech-right-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #aaa;
          margin-bottom: 20px;
        }

        .tech-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .tech-card {
          background: rgba(255,255,255,0.78);
          border: 1.5px solid rgba(255,255,255,0.95);
          border-radius: 16px;
          padding: 22px 20px;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
          cursor: default;

          /* staggered reveal */
          opacity: 0;
          transform: translateY(24px) scale(0.96);
        }
        .tech-card.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .tech-card:nth-child(1){ transition-delay: 0.35s; }
        .tech-card:nth-child(2){ transition-delay: 0.45s; }
        .tech-card:nth-child(3){ transition-delay: 0.55s; }
        .tech-card:nth-child(4){ transition-delay: 0.65s; }
        .tech-card:nth-child(5){ transition-delay: 0.75s; }
        .tech-card:nth-child(6){ transition-delay: 0.85s; }

        .tech-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 12px 40px rgba(0,0,0,0.12);
          border-color: rgba(255,255,255,1);
        }

        .tc-icon {
          font-size: 26px;
          margin-bottom: 10px;
          display: block;
          line-height: 1;
        }
        .tc-name {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 4px;
        }
        .tc-level {
          font-size: 11px;
          font-weight: 500;
          color: #aaa;
          letter-spacing: 0.3px;
        }
        .tc-bar {
          margin-top: 12px;
          height: 3px;
          border-radius: 2px;
          background: #ebebeb;
          overflow: hidden;
        }
        .tc-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 1.2s cubic-bezier(0.4,0,0.2,1) 0.6s;
        }

        /* ────────────────────────────────────────
           BOTTOM QUOTE STRIP
        ──────────────────────────────────────── */
        .about-quote-strip {
          margin-top: 70px;
          text-align: center;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s;
        }
        .about-quote-strip.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .quote-line {
          width: 40px;
          height: 1px;
          background: #ccc;
          margin: 0 auto 18px;
        }
        .quote-text {
          font-family: 'Playfair Display', serif;
          font-size: clamp(16px, 2vw, 20px);
          font-style: italic;
          color: #888;
          font-weight: 700;
          letter-spacing: -0.3px;
        }

        /* ────────────────────────────────────────
           RESPONSIVE
        ──────────────────────────────────────── */
        @media (max-width: 900px) {
          .about-section { padding: 90px 28px 80px; }
          .about-grid    { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 480px) {
          .tech-cards-grid { grid-template-columns: 1fr 1fr; }
          .bio-card { padding: 32px 24px; }
        }
      `}</style>

      <section className="about-section" id="about" ref={sectionRef}>
        <div className="about-z">

          {/* ── TOP HEADING ── */}
          <div className={`about-top ${inView ? "visible" : ""}`}>
            <div className="about-eyebrow">
              <span />&nbsp;About Me&nbsp;<span />
            </div>
            <h2 className="about-h2">
              Building from the<br />
              ground up — <em>one line</em><br />
              at a time.
            </h2>
            <p className="about-subtext">
              I started my coding journey recently and I&apos;m fully focused on the
              fundamentals. Each project, bug, and breakthrough is part of the process.
            </p>
          </div>

          {/* ── MAIN GRID ── */}
          <div className="about-grid">

            {/* LEFT — Glass bio card */}
            <div className={`bio-card ${inView ? "visible" : ""}`}>
              <p className="bio-card-label">My Story</p>
              <h3>
                Curious. Learning.<br />Building things.
              </h3>
              <p>
                I&apos;m a beginner web developer exploring the world of front-end
                development. Right now I&apos;m learning HTML to structure pages, CSS to
                style them, and JavaScript to make them interactive. I&apos;ve recently
                started experimenting with React and Next.js to understand how
                modern web apps are built. Every small win keeps me motivated
                to keep going.
              </p>

              <div className="bio-status">
                <span className="status-ping" />
                Currently learning &amp; building
              </div>

              {/* Code snippet */}
              <div className="code-block">
                <div className="code-topbar">
                  <span className="c-dot" /><span className="c-dot" /><span className="c-dot" />
                  <span>about.js</span>
                </div>
                <div className="code-body">
                  <code>
                    <span className="code-line"><span className="c-keyword">const </span><span className="c-var">me</span><span className="c-brk"> = {"{"}</span></span>
                    <span className="code-line">{"  "}<span className="c-var">name</span><span className="c-brk">: </span><span className="c-str">&quot;Adithya&quot;</span><span className="c-brk">,</span></span>
                    <span className="code-line">{"  "}<span className="c-var">role</span><span className="c-brk">: </span><span className="c-str">&quot;Beginner Dev&quot;</span><span className="c-brk">,</span></span>
                    <span className="code-line">{"  "}<span className="c-var">learning</span><span className="c-brk">: [</span><span className="c-str">&quot;HTML&quot;</span><span className="c-brk">, </span><span className="c-str">&quot;CSS&quot;</span><span className="c-brk">, </span><span className="c-str">&quot;JS&quot;</span><span className="c-brk">],</span></span>
                    <span className="code-line">{"  "}<span className="c-var">exploring</span><span className="c-brk">: [</span><span className="c-str">&quot;React&quot;</span><span className="c-brk">, </span><span className="c-str">&quot;Next.js&quot;</span><span className="c-brk">],</span></span>
                    <span className="code-line">{"  "}<span className="c-var">status</span><span className="c-brk">: </span><span className="c-str">&quot;open to opportunities&quot;</span></span>
                    <span className="code-line"><span className="c-brk">{"}"}</span><span className="c-brk">;</span></span>
                    <span className="code-line"> </span>
                    <span className="code-line"><span className="c-comment">// Still writing the story...</span></span>
                  </code>
                </div>
              </div>
            </div>

            {/* RIGHT — Tech stack cards */}
            <div className={`tech-right ${inView ? "visible" : ""}`}>
              <p className="tech-right-label">My Tech Stack</p>
              <div className="tech-cards-grid">
                {TECH_CARDS.map((t) => {
                  const pctMap = { "Comfortable": 70, "Learning": 50, "Exploring": 35, "Just started": 20, "Basics": 40 };
                  const pct = pctMap[t.level] ?? 40;
                  return (
                    <div key={t.name} className={`tech-card ${inView ? "visible" : ""}`}>
                      <span className="tc-icon">{t.icon}</span>
                      <div className="tc-name">{t.name}</div>
                      <div className="tc-level">{t.level}</div>
                      <div className="tc-bar">
                        <div
                          className="tc-fill"
                          style={{
                            width: inView ? `${pct}%` : "0%",
                            background: t.color
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ── BOTTOM QUOTE ── */}
          <div className={`about-quote-strip ${inView ? "visible" : ""}`}>
            <div className="quote-line" />
            <p className="quote-text">
              &ldquo;The expert in anything was once a beginner.&rdquo;
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
