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

export default function ContactSection() {
  const [ref, inView] = useInView();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("adithyasenthilkumar57@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Inter:wght@300;400;500;600;700&display=swap');

        .ct-section {
          background: #1a1a1a;
          padding: 110px 60px;
          font-family: 'Inter', sans-serif;
        }

        .ct-max {
          max-width: 900px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .ct-header {
          margin-bottom: 64px;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .8s ease, transform .8s ease;
        }
        .ct-header.in { opacity: 1; transform: none; }

        .ct-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 14px;
        }
        .ct-h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(38px, 5vw, 60px);
          font-weight: 900;
          color: #f5f4f0;
          line-height: 1.05;
          letter-spacing: -2px;
          margin-bottom: 16px;
        }
        .ct-h2 em { font-style: italic; color: #444; }
        .ct-sub {
          font-size: 15px;
          color: #555;
          max-width: 380px;
          line-height: 1.7;
        }

        /* ── Contact rows ── */
        .ct-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          border: 1px solid #2a2a2a;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 24px;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .8s ease .15s, transform .8s ease .15s;
        }
        .ct-list.in { opacity: 1; transform: none; }

        .ct-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 26px 32px;
          border-bottom: 1px solid #222;
          text-decoration: none;
          background: #1e1e1e;
          transition: background .25s, padding-left .25s;
          cursor: pointer;
        }
        .ct-item:last-child { border-bottom: none; }
        .ct-item:hover { background: #242424; padding-left: 40px; }

        .ct-item-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .ct-item-body { flex: 1; min-width: 0; }
        .ct-item-type {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 3px;
        }
        .ct-item-val {
          font-size: 14.5px;
          font-weight: 500;
          color: #ccc;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ct-item-arrow {
          font-size: 18px;
          color: #333;
          flex-shrink: 0;
          transition: transform .25s, color .25s;
        }
        .ct-item:hover .ct-item-arrow { transform: translateX(5px); color: #666; }

        /* ── Copy + footer ── */
        .ct-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity .7s ease .35s, transform .7s ease .35s;
        }
        .ct-bottom.in { opacity: 1; transform: none; }

        .ct-footer-text {
          font-size: 13px;
          color: #3a3a3a;
          line-height: 1.5;
        }
        .ct-footer-text a { color: #555; text-decoration: underline; text-underline-offset: 3px; }
        .ct-footer-text a:hover { color: #999; }

        .ct-copy-btn {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #1a1a1a;
          background: #f5f4f0;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          white-space: nowrap;
          transition: background .25s, transform .2s;
          flex-shrink: 0;
        }
        .ct-copy-btn:hover { background: #fff; transform: translateY(-1px); }
        .ct-copy-btn.ok { background: #22c55e; color: #fff; }

        @media (max-width: 640px) {
          .ct-section { padding: 80px 24px; }
          .ct-item { padding: 20px 20px; }
          .ct-item:hover { padding-left: 28px; }
        }
      `}</style>

      <section className="ct-section" id="contact" ref={ref}>
        <div className="ct-max">

          {/* Header */}
          <div className={`ct-header ${inView ? "in" : ""}`}>
            <p className="ct-eyebrow">Contact</p>
            <h2 className="ct-h2">Let&apos;s <em>say</em><br />hello.</h2>
            <p className="ct-sub">I&apos;m always open to connect — whether it&apos;s to learn, chat, or collaborate.</p>
          </div>

          {/* Links */}
          <div className={`ct-list ${inView ? "in" : ""}`}>
            <a href="mailto:adithyasenthilkumar57@gmail.com" className="ct-item" id="contact-email">
              <div className="ct-item-icon" style={{ background: "#2a1a1a", color: "#ea4335" }}>📧</div>
              <div className="ct-item-body">
                <div className="ct-item-type">Email</div>
                <div className="ct-item-val">adithyasenthilkumar57@gmail.com</div>
              </div>
              <span className="ct-item-arrow">→</span>
            </a>

            <a href="https://instagram.com/itzz_adi_0508" target="_blank" rel="noopener noreferrer" className="ct-item" id="contact-instagram">
              <div className="ct-item-icon" style={{ background: "#2a1a20", color: "#e1306c" }}>📸</div>
              <div className="ct-item-body">
                <div className="ct-item-type">Instagram</div>
                <div className="ct-item-val">@itzz_adi_0508</div>
              </div>
              <span className="ct-item-arrow">→</span>
            </a>

            <a href="tel:+919123558075" className="ct-item" id="contact-phone">
              <div className="ct-item-icon" style={{ background: "#1a2a1a", color: "#22c55e" }}>📞</div>
              <div className="ct-item-body">
                <div className="ct-item-type">Phone</div>
                <div className="ct-item-val">+91 91235 58075</div>
              </div>
              <span className="ct-item-arrow">→</span>
            </a>
          </div>

          {/* Bottom row */}
          <div className={`ct-bottom ${inView ? "in" : ""}`}>
            <p className="ct-footer-text">
              Built with <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">Next.js</a> · Made by Adithya
            </p>
            <button className={`ct-copy-btn ${copied ? "ok" : ""}`} onClick={copy} id="copy-email-btn">
              {copied ? "✓ Copied!" : "Copy Email"}
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
