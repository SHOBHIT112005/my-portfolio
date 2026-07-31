"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfiniteMenu from "./InfiniteMenu";
import { techItems } from "@/lib/tech-icons";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    title: "Frontend Web Developer — OnePV",
    detail:
      "Shipped the marketing site in 6 weeks: 35+ responsive components, Lighthouse accessibility 62 → 85, performance 71 → 88.",
    meta: "2024",
    color: "var(--accent)",
  },
  {
    title: "B.Tech — IIT (BHU) Varanasi",
    detail: "CGPA 8.61. Data structures, operating systems, DBMS, OOP.",
    meta: "2022 — 26",
    color: "var(--cool)",
  },
  {
    title: "LeetCode Knight",
    detail: "Max rating 1980 — top 3.5% of all users.",
    meta: "1980",
    color: "var(--purple)",
  },
  {
    title: "Codeforces Specialist",
    detail: "Max rating 1422 across rated rounds.",
    meta: "1422",
    color: "var(--warm)",
  },
  {
    title: "LeetCode weekly contests",
    detail: "Global ranks 655, 743 and 967 among 30,000+ participants.",
    meta: "Top 3%",
    color: "var(--hot)",
  },
  {
    title: "Testing & quality",
    detail:
      "50+ unit tests at 75% coverage on production UI; 60+ integration cases at 85% coverage across 15+ endpoints.",
    meta: "85%",
    color: "var(--accent)",
  },
];

export default function ToolsShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const menuWrapRef = useRef<HTMLDivElement>(null);
  const [hintVisible, setHintVisible] = useState(true);
  const [hintEntered, setHintEntered] = useState(false);

  // Show hint when sphere enters viewport, dismiss on first interaction
  useEffect(() => {
    const wrap = menuWrapRef.current;
    if (!wrap) return;

    // Show the hint once it scrolls into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHintEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(wrap);

    // Hide hint on first pointer interaction with the canvas
    const dismiss = () => {
      setHintVisible(false);
      wrap.removeEventListener("pointerdown", dismiss);
    };
    wrap.addEventListener("pointerdown", dismiss);

    return () => {
      observer.disconnect();
      wrap.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo(
        ".tools-title-line",
        { y: 120, opacity: 0, rotateX: 20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: titleRef.current, start: "top 82%" },
        }
      );

      // Infinite menu fade in
      gsap.fromTo(
        ".infinite-menu-wrap",
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".infinite-menu-wrap", start: "top 85%" },
        }
      );

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
      {/* Section title */}
      <div ref={titleRef} className="mb-16 perspective-[1000px]">
        <div className="tools-title-line opacity-0">
          <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
            // Stack & experience
          </span>
        </div>
        <div className="tools-title-line opacity-0">
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-text">
            WHAT I
          </h2>
        </div>
        <div className="tools-title-line opacity-0">
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] gradient-text">
            WORK WITH
          </h2>
        </div>
      </div>

      {/* InfiniteMenu sphere — full width */}
      <div
        ref={menuWrapRef}
        className="infinite-menu-wrap rounded-2xl border border-border bg-bg-card overflow-hidden opacity-0"
        style={{ height: "600px", position: "relative" }}
      >
        <InfiniteMenu items={techItems} />

        {/* Drag hint overlay */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none transition-all duration-700 ease-out ${
            hintEntered && hintVisible ? "opacity-100 translate-y-0" : hintEntered ? "opacity-0 translate-y-4" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col items-center gap-3 bg-bg/60 backdrop-blur-sm rounded-2xl px-8 py-6 border border-border/40">
            <div className="relative">
              <span className="text-4xl animate-[hint-grab_2s_ease-in-out_infinite]">
                &#9995;
              </span>
            </div>
            <p className="text-text/80 text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase">
              Drag to explore
            </p>
            <p className="text-text-tertiary text-xs">
              Spin the sphere to see the full stack
            </p>
          </div>
        </div>
      </div>

      {/* Experience, education and achievements — large typographic list */}
      <div className="mt-20">
        <span className="text-xs text-text-tertiary uppercase tracking-widest font-mono block mb-8">
          // Track record
        </span>
        <div className="flex flex-col gap-0 border-t border-border">
          {milestones.map((item) => (
            <div
              key={item.title}
              className="group flex items-center justify-between gap-6 py-5 md:py-6 border-b border-border cursor-default transition-colors duration-300 hover:bg-bg-card/50 -mx-4 px-4 rounded-lg"
            >
              <div className="flex items-center gap-4 md:gap-6 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-150"
                  style={{ background: item.color }}
                />
                <div className="min-w-0">
                  <h4 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl md:text-3xl font-bold text-text-secondary transition-colors duration-300 group-hover:text-text">
                    {item.title}
                  </h4>
                  <p className="text-sm text-text-tertiary mt-1">{item.detail}</p>
                </div>
              </div>
              <span
                className="font-[family-name:var(--font-display)] text-base md:text-xl font-bold shrink-0 text-right"
                style={{ color: item.color }}
              >
                {item.meta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
