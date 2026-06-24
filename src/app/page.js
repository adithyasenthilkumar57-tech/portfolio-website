"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import HeroSection from "./homepage/HeroSection";
import AboutSection from "./homepage/AboutSection";
import SkillsSection from "./homepage/SkillsSection";
import ProjectsSection from "./homepage/ProjectsSection";
import HackathonTimeline from "./homepage/HackathonTimeline";
import ToolsCloud from "./homepage/ToolsCloud";
import SoftSkills from "./homepage/SoftSkills";
import ContactSection from "./homepage/ContactSection";
import Footer from "./common-components/Footer";

export default function Home() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // EaseOutExpo
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Refresh standard scroll listeners on Lenis scroll event
    lenis.on("scroll", () => {
      window.dispatchEvent(new Event("scroll"));
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative z-10 w-full">
      {/* Cinematic Ambient Background Mesh & 3D grid overlay */}
      <div className="bg-glow-container" aria-hidden="true">
        <div className="bg-glow-blob bg-glow-blob-1" />
        <div className="bg-glow-blob bg-glow-blob-2" />
        <div className="bg-glow-blob bg-glow-blob-3" />
        <div className="bg-grid-overlay" />
      </div>

      {/* Structured Portfolio Flow */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <HackathonTimeline />
      <ToolsCloud />
      <SoftSkills />
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
