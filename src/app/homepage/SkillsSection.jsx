"use client";

import { useEffect, useRef, useState } from "react";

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

const SKILLS = [
  { name: "HTML",       icon: "🟠", color: "#e34c26", pct: 72, note: "Structure & Semantics"   },
  { name: "CSS",        icon: "🔵", color: "#264de4", pct: 65, note: "Layouts, Flex, Grid"      },
  { name: "JavaScript", icon: "🟡", color: "#d4a000", pct: 50, note: "DOM, Events, Fetch"       },
  { name: "React",      icon: "⚛️",  color: "#29b6d4", pct: 38, note: "Components & Hooks"      },
  { name: "Next.js",    icon: "▲",  color: "#555",    pct: 28, note: "Routing & Basic SSR"      },
  { name: "Git",        icon: "🔀", color: "#f05032", pct: 42, note: "Commits, Branches, Push"  },
];

function Bar({ name, icon, color, pct, note, inView, delay }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setW(pct), delay);
    return () => clearTimeout(t);
  }, [inView, pct, delay]);

  return (
    <div className="sk-row">
      <div className="sk-meta">
        <span className="sk-icon">{icon}</span>
        <div className="sk-info">
          <span className="sk-name">{name}</span>
          <span className="sk-note">{note}</span>
        </div>
        <span className="sk-pct">{pct}%</span>
      </div>
      <div className="sk-track">
        <div className="sk-fill" style={{ width: `${w}%`, background: color }} />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [ref, inView] = useInView();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Inter:wght@300;400;500;600;700&display=swap');

        .sk-section {
          background: #ffffff;
          padding: 110px 60px;
          font-family: 'Inter', sans-serif;
          border-top: 1px solid #ebebeb;
        }

        .sk-max {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 80px;
          align-items: start;
        }

        /* ── LEFT: sticky heading ── */
        .sk-left {
          position: sticky;
          top: 100px;
          opacity: 0;
          transform: translateX(-24px);
          transition: opacity .8s ease, transform .8s ease;
        }
        .sk-left.in { opacity: 1; transform: none; }

        .sk-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #bbb;
          margin-bottom: 14px;
        }
        .sk-h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 3.5vw, 46px);
          font-weight: 900;
          color: #1a1a1a;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 18px;
        }
        .sk-h2 em { font-style: italic; color: #aaa; }

        .sk-desc {
          font-size: 14px;
          color: #999;
          line-height: 1.8;
          margin-bottom: 24px;
        }

        .sk-disclaimer {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 12px;
          color: #92400e;
          line-height: 1.6;
        }

        /* ── RIGHT: bars ── */
        .sk-right {
          display: flex;
          flex-direction: column;
          gap: 28px;
          opacity: 0;
          transform: translateX(24px);
          transition: opacity .8s ease .15s, transform .8s ease .15s;
        }
        .sk-right.in { opacity: 1; transform: none; }

        .sk-row {}

        .sk-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }
        .sk-icon { font-size: 20px; line-height: 1; flex-shrink: 0; }
        .sk-info { flex: 1; min-width: 0; }
        .sk-name {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
          display: block;
          margin-bottom: 1px;
        }
        .sk-note {
          font-size: 12px;
          color: #bbb;
        }
        .sk-pct {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 700;
          color: #1a1a1a;
          flex-shrink: 0;
        }

        .sk-track {
          width: 100%;
          height: 4px;
          background: #f0f0f0;
          border-radius: 2px;
          overflow: hidden;
        }
        .sk-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 1.3s cubic-bezier(.4,0,.2,1);
        }

        @media (max-width: 780px) {
          .sk-section { padding: 80px 28px; }
          .sk-max { grid-template-columns: 1fr; gap: 40px; }
          .sk-left { position: static; }
        }
      `}</style>

      <section className="sk-section" id="skills" ref={ref}>
        <div className="sk-max">

          {/* LEFT */}
          <div className={`sk-left ${inView ? "in" : ""}`}>
            <p className="sk-eyebrow">Skills</p>
            <h2 className="sk-h2">What I&apos;m<br /><em>learning.</em></h2>
            <p className="sk-desc">
              Technologies I&apos;m actively practicing and getting better at every day.
            </p>
            <div className="sk-disclaimer">
              💡 Honest beginner levels — not expert, just where I am right now.
            </div>
          </div>

          {/* RIGHT */}
          <div className={`sk-right ${inView ? "in" : ""}`}>
            {SKILLS.map((s, i) => (
              <Bar key={s.name} {...s} inView={inView} delay={200 + i * 100} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
