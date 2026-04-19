"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const SmokeEffect = dynamic(() => import("@/components/SmokeEffect"), { ssr: false });

const projects = [
  {
    num: "01",
    title: "Fluid Dynamics Engine",
    tags: ["WebGL", "GLSL", "React"],
    year: "2025",
    desc: "Real-time Navier-Stokes fluid simulation rendered entirely on the GPU. 60fps at 4K.",
  },
  {
    num: "02",
    title: "Generative Type System",
    tags: ["Canvas API", "TypeScript", "SVG"],
    year: "2024",
    desc: "Procedural typeface generator that creates infinite variations from parametric rules.",
  },
  {
    num: "03",
    title: "Spatial Audio Visualizer",
    tags: ["Web Audio", "Three.js", "WASM"],
    year: "2024",
    desc: "3D audio spectrum visualizer with binaural spatialization and real-time FFT analysis.",
  },
  {
    num: "04",
    title: "Computational Photography",
    tags: ["ML", "WGPU", "Rust"],
    year: "2023",
    desc: "Neural style transfer pipeline running inference at 120fps via WebGPU compute shaders.",
  },
];

const skills = [
  "WebGL / GLSL", "React / Next.js", "TypeScript", "Rust / WASM",
  "Three.js", "Web Audio API", "Generative Art", "GPU Programming",
  "Motion Design", "Systems Architecture",
];

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = cursorRingRef.current;
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursor) {
        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ring) {
        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", onMove);
    animateRing();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="cursor"
        style={{ width: hovering ? "16px" : "8px", height: hovering ? "16px" : "8px" }}
      />
      <div
        ref={cursorRingRef}
        className="cursor-ring"
        style={{ opacity: hovering ? 0.8 : 0.4, width: hovering ? "48px" : "32px", height: hovering ? "48px" : "32px" }}
      />

      {/* Fire smoke WebGL canvas — sits on top of everything as overlay */}
      <SmokeEffect />

      {/* Main content */}
      <main
        className="relative z-20 min-h-screen"
        style={{ color: "var(--text-primary)" }}
      >
        {/* ── HERO ── */}
        <section className="relative min-h-screen flex flex-col justify-between px-8 md:px-16 py-10 overflow-hidden">
          {/* top bar */}
          <nav className="flex items-center justify-between w-full">
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
            >
              Portfolio — 2025
            </span>
            <div className="flex gap-8">
              {["Work", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>

          {/* hero text */}
          <div className="flex flex-col gap-4 mt-auto mb-auto pt-20">
            <div
              className="text-xs tracking-[0.4em] uppercase mb-4"
              style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}
            >
              ◈ Creative Developer
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(3.5rem, 10vw, 9rem)",
                lineHeight: 0.92,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                maxWidth: "14ch",
              }}
            >
              Building at the edge of{" "}
              <em style={{ color: "var(--accent)", fontStyle: "italic" }}>medium</em>
              .
            </h1>
            <p
              className="mt-8 max-w-lg text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
            >
              I craft interactive experiences where code becomes craft — real-time graphics,
              generative systems, and interfaces that feel alive.
            </p>
          </div>

          {/* bottom hint */}
          <div className="flex items-center gap-3 self-end">
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--text-secondary)" }}
            >
              Move cursor to ignite
            </span>
            <span style={{ color: "var(--accent)" }}>↗</span>
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" className="px-8 md:px-16 py-24">
          <div className="flex items-end justify-between mb-16">
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 5vw, 4rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Selected Work
            </h2>
            <span
              className="text-xs tracking-[0.3em] uppercase pb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              4 projects
            </span>
          </div>

          <div className="flex flex-col divide-y" style={{ borderColor: "var(--border)" }}>
            {projects.map((p, i) => (
              <div
                key={i}
                className="group flex flex-col md:flex-row md:items-center gap-6 py-10 cursor-pointer transition-all duration-500"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                style={{ borderTopColor: i === 0 ? "var(--border)" : undefined }}
              >
                <span
                  className="text-xs font-light"
                  style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace", minWidth: "2.5rem" }}
                >
                  {p.num}
                </span>

                <div className="flex-1">
                  <h3
                    className="transition-colors duration-300 group-hover:text-white"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed max-w-xl"
                    style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
                  >
                    {p.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-xs">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs tracking-wider uppercase"
                      style={{
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                        fontFamily: "'DM Mono', monospace",
                        borderRadius: "2px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span
                  className="text-xs md:ml-8 self-start md:self-center"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {p.year}
                </span>

                <span
                  className="text-xl transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1 self-start md:self-center"
                  style={{ color: "var(--accent)" }}
                >
                  ↗
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="px-8 md:px-16 py-24">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div>
              <h2
                className="mb-8"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 5vw, 4rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                About Me
              </h2>
              <div
                className="space-y-5 text-sm leading-loose"
                style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
              >
                <p>
                  I'm a creative developer obsessed with the intersection of art and technology.
                  My work lives in the space between engineering rigor and aesthetic intuition.
                </p>
                <p>
                  Fluent in low-level graphics programming (WebGL, WGPU, GLSL) and high-level
                  interface design. I believe the best digital experiences feel inevitable —
                  as if they couldn't have been made any other way.
                </p>
                <p>
                  When not pushing pixels, I'm researching generative algorithms, contributing
                  to open-source, or writing about the philosophy of creative tooling.
                </p>
              </div>
            </div>

            <div>
              <div
                className="text-xs tracking-[0.3em] uppercase mb-8"
                style={{ color: "var(--accent)" }}
              >
                Capabilities
              </div>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 py-3 border-b"
                    style={{ borderColor: "var(--border)" }}
                    onMouseEnter={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                  >
                    <span style={{ color: "var(--accent)", fontSize: "0.5rem" }}>◆</span>
                    <span
                      className="text-xs"
                      style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
                    >
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="px-8 md:px-16 py-24 mb-12">
          <div
            className="rounded-sm p-12 md:p-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-12"
            style={{
              border: "1px solid var(--border)",
              background: "linear-gradient(135deg, rgba(255,77,0,0.04) 0%, transparent 60%)",
            }}
          >
            <div>
              <div
                className="text-xs tracking-[0.4em] uppercase mb-6"
                style={{ color: "var(--accent)" }}
              >
                ◈ Available for projects
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 5vw, 4.5rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  lineHeight: 0.95,
                  maxWidth: "12ch",
                }}
              >
                Let's build something{" "}
                <em style={{ color: "var(--accent)", fontStyle: "italic" }}>
                  extraordinary
                </em>
                .
              </h2>
            </div>

            <a
              href="mailto:hello@portfolio.dev"
              className="group flex items-center gap-4 transition-all duration-300"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              <span
                className="text-sm tracking-widest uppercase"
                style={{ fontFamily: "'DM Mono', monospace", color: "var(--text-primary)" }}
              >
                hello@portfolio.dev
              </span>
              <span
                className="text-2xl transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1"
                style={{ color: "var(--accent)" }}
              >
                ↗
              </span>
            </a>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer
          className="px-8 md:px-16 py-8 flex items-center justify-between border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
          >
            © 2025 — All rights reserved
          </span>
          <div className="flex gap-8">
            {["GitHub", "Twitter", "Dribbble"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-white"
                style={{ color: "var(--text-secondary)", fontFamily: "'DM Mono', monospace" }}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                {link}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </>
  );
}
