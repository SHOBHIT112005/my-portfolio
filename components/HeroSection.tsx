"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: gsap.Context;

    document.fonts.ready.then(() => {
      ctx = gsap.context(() => {
        // Badge fade in
        gsap.fromTo(
          badgeRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
        );

        // Subtitle fade in
        gsap.fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.4 }
        );

        // Counter fade in
        gsap.fromTo(
          counterRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.5 }
        );

        // Hero graphic fade in
        gsap.fromTo(
          ".hero-graphic",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 2, ease: "power2.out", delay: 0.6 }
        );

        // Scroll-driven: title lines scale up as user scrolls down
        const validLines = lineRefs.current.filter(Boolean);
        validLines.forEach((line) => {
          gsap.fromTo(
            line,
            { scale: 1, opacity: 1 },
            {
              scale: 1.35,
              opacity: 0,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "80% top",
                scrub: 1,
              },
            }
          );
        });
      }, sectionRef);
    });

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 pt-28 pb-20 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid lines decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-text" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-text" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-text" />
      </div>

      {/* Right-side geometric graphic - blends into background */}
      <div className="hero-graphic absolute right-[-8%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[750px] md:h-[750px] pointer-events-none opacity-0">
        {/* Soft glow behind */}
        <div className="absolute inset-[15%] rounded-full bg-accent/[0.04] blur-[80px]" />

        {/* Rotating ring group */}
        <svg viewBox="0 0 600 600" fill="none" className="w-full h-full animate-[spin_60s_linear_infinite]">
          {/* Outer dashed ring */}
          <circle cx="300" cy="300" r="280" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="8 12" opacity="0.12" />
          {/* Outer solid ring */}
          <circle cx="300" cy="300" r="240" stroke="var(--accent)" strokeWidth="0.5" opacity="0.08" />
          {/* Mid ring with gap */}
          <path d="M 300 100 A 200 200 0 1 1 140 400" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" opacity="0.12" />
          {/* Inner ring */}
          <circle cx="300" cy="300" r="150" stroke="var(--text)" strokeWidth="0.5" opacity="0.06" />
          {/* Accent arc */}
          <path d="M 300 160 A 140 140 0 0 1 440 300" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />

          {/* Radial lines */}
          <line x1="300" y1="20" x2="300" y2="120" stroke="var(--text)" strokeWidth="0.5" opacity="0.05" />
          <line x1="580" y1="300" x2="480" y2="300" stroke="var(--text)" strokeWidth="0.5" opacity="0.05" />
          <line x1="300" y1="580" x2="300" y2="480" stroke="var(--text)" strokeWidth="0.5" opacity="0.05" />
          <line x1="20" y1="300" x2="120" y2="300" stroke="var(--text)" strokeWidth="0.5" opacity="0.05" />

          {/* Dots at cardinal points */}
          <circle cx="300" cy="60" r="3" fill="var(--accent)" opacity="0.25" />
          <circle cx="540" cy="300" r="2" fill="var(--accent)" opacity="0.15" />
          <circle cx="300" cy="540" r="2" fill="var(--accent)" opacity="0.15" />
          <circle cx="60" cy="300" r="2" fill="var(--accent)" opacity="0.1" />
        </svg>

        {/* Counter-rotating inner group */}
        <div className="absolute inset-[25%] animate-[spin_45s_linear_infinite_reverse]">
          <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
            {/* Hexagon */}
            <polygon
              points="150,30 260,80 260,220 150,270 40,220 40,80"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity="0.1"
              fill="none"
            />
            {/* Inner triangle */}
            <polygon
              points="150,70 230,200 70,200"
              stroke="var(--accent)"
              strokeWidth="0.6"
              opacity="0.08"
              fill="none"
            />
            {/* Center dot */}
            <circle cx="150" cy="150" r="4" fill="var(--accent)" opacity="0.2" />
            <circle cx="150" cy="150" r="1.5" fill="var(--accent)" opacity="0.5" />
          </svg>
        </div>

        {/* Fade-out gradient on left edge so it merges into content */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, var(--bg) 0%, transparent 40%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        {/* Identity bar - name, role, contact */}
        <div
          ref={badgeRef}
          className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-10 opacity-0"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-bg-card">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-xs text-text-secondary font-medium tracking-wide uppercase">
              Open to SDE roles
            </span>
          </div>
          <span className="text-xs text-text-tertiary uppercase tracking-widest">
            {siteConfig.education}
          </span>
          <span className="text-text-tertiary/40" aria-hidden="true">
            /
          </span>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-xs text-text-tertiary hover:text-accent tracking-widest transition-colors"
          >
            {siteConfig.email}
          </a>
          <span className="text-text-tertiary/40" aria-hidden="true">
            /
          </span>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="text-xs text-text-tertiary hover:text-accent tracking-widest transition-colors"
          >
            {siteConfig.phone}
          </a>
        </div>

        {/* MASSIVE NAME */}
        <div className="origin-left">
          <h1 className="sr-only">
            {siteConfig.name} - {siteConfig.role}
          </h1>
          <div
            ref={(el) => { lineRefs.current[0] = el; }}
            className="will-change-transform origin-left"
          >
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,12vw,13rem)] font-black leading-[0.85] tracking-[-0.04em] text-text block">
              SHOBHIT
            </span>
          </div>
          <div
            ref={(el) => { lineRefs.current[1] = el; }}
            className="will-change-transform origin-left"
          >
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,12vw,13rem)] font-black leading-[0.85] tracking-[-0.04em] gradient-text block">
              GUPTA
            </span>
          </div>
          <div
            ref={(el) => { lineRefs.current[2] = el; }}
            className="will-change-transform origin-left"
          >
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(2rem,6.5vw,7rem)] font-black leading-[0.9] tracking-[-0.04em] text-stroke transition-colors duration-500 cursor-default block">
              FULL STACK DEV
            </span>
          </div>
        </div>

        {/* Subtitle row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mt-12">
          <p
            ref={subtitleRef}
            className="text-text-secondary text-lg sm:text-xl max-w-md leading-relaxed opacity-0"
          >
            B.Tech from IIT (BHU) Varanasi. I build things that ship - Go and
            .NET backends, Next.js frontends, and the
            <span className="text-accent"> AI layers</span> in between.
          </p>

          {/* Competitive programming counter */}
          <div ref={counterRef} className="flex items-baseline gap-3 opacity-0">
            <span className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl font-black gradient-text">
              {siteConfig.stats.leetcodeRating}
            </span>
            <span className="text-text-tertiary text-sm uppercase tracking-widest">
              Peak LeetCode<br />Knight, top 3.5%
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-text-tertiary" />
        <span className="text-[10px] text-text-tertiary uppercase tracking-[0.3em]">
          Scroll
        </span>
      </div>
    </section>
  );
}
