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

const PROJECTS = [
  {
    num: "01", emoji: "✅", title: "To-Do App",
    desc: "Task manager with add, complete & delete. Practiced DOM & localStorage.",
    tags: ["HTML", "CSS", "JS"], status: "done",
  },
  {
    num: "02", emoji: "🌤", title: "Weather App",
    desc: "Live weather by city using a public API. Learned fetch & async/await.",
    tags: ["JS", "API"], status: "done",
  },
  {
    num: "03", emoji: "🧮", title: "Calculator",
    desc: "Fully functional with keyboard support. Practiced events & logic.",
    tags: ["HTML", "CSS", "JS"], status: "done",
  },
  {
    num: "04", emoji: "🌐", title: "This Portfolio",
    desc: "Designing and building this site as I learn React and Next.js.",
    tags: ["React", "Next.js"], status: "wip",
  },
  {
    num: "05", emoji: "💰", title: "Expense Tracker",
    desc: "Planning a personal finance logger with chart summaries.",
    tags: ["React"], status: "soon",
  },
  {
    num: "06", emoji: "🧠", title: "Quiz App",
    desc: "A multiple-choice quiz with timer and score tracking.",
    tags: ["React"], status: "soon",
  },
];

const STATUS = {
  done: { label: "Done",        dot: "#22c55e" },
  wip:  { label: "In Progress", dot: "#f97316" },
  soon: { label: "Coming Soon", dot: "#a855f7" },
};

export default function ProjectsSection() {
  const [ref, inView] = useInView();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Inter:wght@300;400;500;600;700&display=swap');

        .ps-section {
          background: #f5f4f0;
          padding: 110px 60px;
          font-family: 'Inter', sans-serif;
        }

        .ps-max {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .ps-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 64px;
          padding-bottom: 32px;
          border-bottom: 1px solid #e0e0e0;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .8s ease, transform .8s ease;
        }
        .ps-header.in { opacity: 1; transform: none; }

        .ps-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #bbb;
          margin-bottom: 12px;
        }
        .ps-h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 4.5vw, 52px);
          font-weight: 900;
          color: #1a1a1a;
          line-height: 1.05;
          letter-spacing: -1.5px;
          margin: 0;
        }
        .ps-h2 em { font-style: italic; color: #aaa; }

        .ps-count {
          font-family: 'Playfair Display', serif;
          font-size: 56px;
          font-weight: 900;
          color: #ebebeb;
          line-height: 1;
          letter-spacing: -2px;
          user-select: none;
        }

        /* ── Grid ── */
        .ps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background: #e0e0e0;
          border: 1px solid #e0e0e0;
          border-radius: 20px;
          overflow: hidden;
        }

        .ps-card {
          background: #fff;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 0;
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity .6s ease,
            transform .6s ease,
            background .25s;
        }
        .ps-card.in { opacity: 1; transform: none; }
        .ps-card:nth-child(1){ transition-delay: .05s }
        .ps-card:nth-child(2){ transition-delay: .12s }
        .ps-card:nth-child(3){ transition-delay: .19s }
        .ps-card:nth-child(4){ transition-delay: .26s }
        .ps-card:nth-child(5){ transition-delay: .33s }
        .ps-card:nth-child(6){ transition-delay: .40s }

        .ps-card:hover { background: #fafafa; }

        .ps-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .ps-num {
          font-size: 11px;
          font-weight: 700;
          color: #ddd;
          letter-spacing: 1px;
        }
        .ps-status {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          font-weight: 600;
          color: #aaa;
          letter-spacing: .5px;
        }
        .ps-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .ps-emoji {
          font-size: 32px;
          line-height: 1;
          margin-bottom: 14px;
          display: block;
        }

        .ps-title {
          font-family: 'Playfair Display', serif;
          font-size: 19px;
          font-weight: 700;
          color: #1a1a1a;
          letter-spacing: -.3px;
          margin-bottom: 8px;
        }

        .ps-desc {
          font-size: 13px;
          color: #888;
          line-height: 1.75;
          margin-bottom: 20px;
          flex: 1;
        }

        .ps-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: auto;
        }
        .ps-tag {
          font-size: 10px;
          font-weight: 600;
          color: #666;
          background: #f5f5f5;
          border: 1px solid #ebebeb;
          padding: 3px 9px;
          border-radius: 4px;
          letter-spacing: .3px;
        }

        /* ── Bottom ── */
        .ps-note {
          margin-top: 40px;
          text-align: center;
          font-size: 13px;
          color: #ccc;
          opacity: 0;
          transition: opacity .8s ease .5s;
        }
        .ps-note.in { opacity: 1; }

        @media (max-width: 860px) {
          .ps-section { padding: 80px 28px; }
          .ps-grid { grid-template-columns: 1fr 1fr; }
          .ps-count { display: none; }
        }
        @media (max-width: 540px) {
          .ps-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="ps-section" id="projects" ref={ref}>
        <div className="ps-max">

          <div className={`ps-header ${inView ? "in" : ""}`}>
            <div>
              <p className="ps-eyebrow">Projects</p>
              <h2 className="ps-h2">Things I&apos;ve<br /><em>built & explored.</em></h2>
            </div>
            <span className="ps-count" aria-hidden="true">06</span>
          </div>

          <div className="ps-grid">
            {PROJECTS.map((p) => {
              const s = STATUS[p.status];
              return (
                <div key={p.num} className={`ps-card ${inView ? "in" : ""}`}>
                  <div className="ps-card-top">
                    <span className="ps-num">{p.num}</span>
                    <span className="ps-status">
                      <span className="ps-dot" style={{ background: s.dot }} />
                      {s.label}
                    </span>
                  </div>
                  <span className="ps-emoji">{p.emoji}</span>
                  <div className="ps-title">{p.title}</div>
                  <p className="ps-desc">{p.desc}</p>
                  <div className="ps-tags">
                    {p.tags.map((t) => <span key={t} className="ps-tag">{t}</span>)}
                  </div>
                </div>
              );
            })}
          </div>

          <p className={`ps-note ${inView ? "in" : ""}`}>
            More coming as I keep learning ✦
          </p>

        </div>
      </section>
    </>
  );
}
