"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import * as THREE from "three";

// ── MAGNETIC BUTTON WRAPPER ──
function MagneticButton({ children, className, id, href }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    // Attract the button 35% towards the mouse cursor
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 180, damping: 15, mass: 0.8 }}
      className={`relative overflow-hidden inline-flex items-center justify-center ${className}`}
    >
      {/* Background radial glow on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2.5, opacity: 0.15 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute w-20 h-20 bg-cyan-400 rounded-full blur-md pointer-events-none"
          />
        )}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}

import { AnimatePresence } from "framer-motion";

export default function HeroSection() {
  const canvasRef = useRef(null);
  const portraitRef = useRef(null);
  
  // ── Mouse states for 3D card tilt & particle parallax ──
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tiltStyle, setTiltStyle] = useState({});

  // ── Typewriter Role Cycle ──
  const [roleText, setRoleText] = useState("");
  const roles = ["AI & Machine Learning Student", "Frontend Web Developer", "Creative UI/UX Designer"];
  const [roleIndex, setRoleIndex] = useState(0);

  // Typewriter effect logic
  useEffect(() => {
    let currentRole = roles[roleIndex];
    let isDeleting = false;
    let charIndex = 0;
    let timer;

    const type = () => {
      if (!isDeleting) {
        setRoleText(currentRole.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex === currentRole.length) {
          // Pause at full word
          timer = setTimeout(() => {
            isDeleting = true;
            type();
          }, 2000);
          return;
        }
      } else {
        setRoleText(currentRole.substring(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(type, speed);
    };

    timer = setTimeout(type, 80);
    return () => clearTimeout(timer);
  }, [roleIndex]);

  // ── Three.js Interactive Particles Scene ──
  useEffect(() => {
    if (!canvasRef.current) return;

    const container = canvasRef.current.parentNode;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100);
    camera.position.z = 8;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Geometry
    const particleCount = 450;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const baseColor1 = new THREE.Color("#8b5cf6"); // Violet
    const baseColor2 = new THREE.Color("#06b6d4"); // Cyan

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Create a spherical distribution of particles
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 3 + Math.random() * 4; // sphere shell radius

      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);

      // Color interpolation based on position
      const mixedColor = baseColor1.clone().lerp(baseColor2, Math.random());
      colors[i] = mixedColor.r;
      colors[i + 1] = mixedColor.g;
      colors[i + 2] = mixedColor.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Texture for round glowing particles
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
    const particleTexture = new THREE.CanvasTexture(canvas);

    // Particle Material
    const material = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // Interaction mouse target
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 3;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 3;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      // Auto rotations
      particleSystem.rotation.y = elapsedTime * 0.05;
      particleSystem.rotation.x = elapsedTime * 0.03;

      // Mouse movements smooth interpolation
      particleSystem.position.x += (targetX - particleSystem.position.x) * 0.08;
      particleSystem.position.y += (targetY - particleSystem.position.y) * 0.08;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  // ── Parallax 3D Tilt Card Logic ──
  const handlePortraitMouseMove = (e) => {
    if (!portraitRef.current) return;
    const card = portraitRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    // Maximum rotation degrees
    const maxRotation = 15;
    const rotateX = -(y / (box.height / 2)) * maxRotation;
    const rotateY = (x / (box.width / 2)) * maxRotation;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.1s ease-out",
    });

    // Tracking coordinate mapping for reflection shines
    setMousePos({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    });
  };

  const handlePortraitMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)",
    });
  };

  return (
    <section 
      id="hero" 
      className="relative min-height-screen flex items-center justify-center overflow-hidden py-24 md:py-32"
    >
      {/* Interactive Particles Canvas Wrapper */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full block" />
        
        {/* Floating Code Particle Background Tags */}
        <div className="absolute top-[20%] left-[8%] text-[9px] font-mono text-cyan-500/10 tracking-widest">import tensorflow as tf</div>
        <div className="absolute top-[65%] left-[12%] text-[9px] font-mono text-violet-500/15 tracking-wider">const model = tf.sequential()</div>
        <div className="absolute top-[18%] right-[12%] text-[10px] font-mono text-white/5 tracking-[0.2em]">npm install antigravity</div>
        <div className="absolute bottom-[28%] right-[18%] text-[9px] font-mono text-cyan-400/10 tracking-widest">&lt;canvas id=&quot;three-js&quot;&gt;</div>
        <div className="absolute top-[42%] right-[6%] text-[8px] font-mono text-violet-400/15 tracking-widest">model.compile()</div>
        <div className="absolute bottom-[35%] left-[28%] text-[9px] font-mono text-emerald-400/10 tracking-widest">HTML5 &amp; CSS3 &amp; ES6</div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* ── LEFT: Text & Narrative Info ── */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1.5 rounded-full text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-md shadow-cyan-500/50" />
            AI &amp; Machine Learning Student
          </motion.div>

          {/* Title Stagger */}
          <div className="overflow-hidden mb-1">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-5xl sm:text-7xl font-black tracking-tight text-text-p leading-[1.05]"
            >
              Hi, I&apos;m
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-5xl sm:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 leading-[1.05]"
            >
              Adithya.
            </motion.h1>
          </div>

          {/* Role Typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="min-height-[32px] mb-6"
          >
            <span className="font-mono text-cyan-400 text-sm md:text-base font-semibold tracking-wider">
              {roleText}
            </span>
            <span className="inline-block w-[2px] h-[1em] bg-cyan-400 ml-1.5 animate-pulse" />
          </motion.div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-text-s text-sm md:text-base leading-relaxed max-w-lg mb-8"
          >
            I create modern web experiences by combining artificial intelligence, frontend development, and creative design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <MagneticButton
              href="#projects"
              id="hero-view-work-btn"
              className="bg-foreground text-background hover:bg-background hover:text-foreground border border-foreground px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors shadow-lg active:scale-95"
            >
              Explore Projects
            </MagneticButton>
            
            <MagneticButton
              href="#contact"
              id="hero-contact-btn"
              className="bg-foreground/5 text-text-p hover:bg-foreground/10 border border-foreground/10 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors active:scale-95"
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Social connections bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-6 animate-fade-in text-text-m"
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-p transition-colors" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-p transition-colors" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-p transition-colors" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
              </svg>
            </a>
            <a href="mailto:adithyasenthilkumar57@gmail.com" className="hover:text-text-p transition-colors" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </motion.div>
        </div>

        {/* ── RIGHT: 3D Parallax Picture Card ── */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateZ: 5 }}
            animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
            className="relative w-full max-w-[360px] aspect-[4/5] rounded-[2rem] p-3 glass-panel cursor-grab active:cursor-grabbing"
            ref={portraitRef}
            onMouseMove={handlePortraitMouseMove}
            onMouseLeave={handlePortraitMouseLeave}
            style={tiltStyle}
          >
            {/* Interactive glare reflection overlay inside card */}
            <div
              className="absolute inset-0 rounded-[2rem] opacity-20 pointer-events-none mix-blend-overlay z-20"
              style={{
                background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.8) 0%, transparent 60%)`,
              }}
            />

            {/* Inner frame */}
            <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden bg-[#0d0d0d] border border-white/5">
              {/* Central portrait photo */}
              <img
                src="/adithya-portrait.png"
                alt="Adithya portrait"
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />

              {/* Glowing ambient ring backing the card */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

              {/* Floating technology tags inside 3D environment */}
              <div className="absolute top-6 left-6 z-20 scale-90">
                <span className="glass-panel text-text-p font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-cyan-500/20 shadow-cyan-500/10 shadow-lg">
                  ⚛ React
                </span>
              </div>
              <div className="absolute top-1/2 right-6 z-20 scale-90">
                <span className="glass-panel text-text-p font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-violet-500/20 shadow-violet-500/10 shadow-lg">
                  ▲ Next.js
                </span>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 scale-90">
                <span className="glass-panel text-text-p font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-emerald-500/20 shadow-emerald-500/10 shadow-lg">
                  🎨 UI / UX
                </span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator pointing to next sections */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-text-m">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-text-s"
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
