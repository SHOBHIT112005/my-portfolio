"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const topWords = [
  "GO",
  "C++",
  "TYPESCRIPT",
  "REACT",
  "NEXT.JS",
  "ASP.NET CORE",
  "NODE.JS",
  "TAILWIND",
  "DOCKER",
  "POSTGRESQL",
];

const bottomWords = [
  "REST APIs",
  "CLEAN ARCHITECTURE",
  "REDIS",
  "MONGODB",
  "SQL SERVER",
  "UNIT TESTING",
  "DSA",
  "BLAZOR",
  "AI AGENTS",
  "SYSTEM DESIGN",
];

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-14 border-y border-border overflow-hidden opacity-0">
      {/* Top row - moves left */}
      <div className="marquee-left flex items-center gap-10 whitespace-nowrap mb-6">
        {[...topWords, ...topWords].map((word, i) => (
          <span
            key={`t-${i}`}
            className="inline-flex items-center gap-6"
          >
            <span className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-text/[0.12] hover:text-accent hover:scale-110 transition-all duration-500 cursor-default select-none">
              {word}
            </span>
            <span className="text-accent/40 text-2xl">✦</span>
          </span>
        ))}
      </div>
      {/* Bottom row - moves right */}
      <div className="marquee-right flex items-center gap-10 whitespace-nowrap">
        {[...bottomWords, ...bottomWords].map((word, i) => (
          <span
            key={`b-${i}`}
            className="inline-flex items-center gap-6"
          >
            <span className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-text/[0.12] hover:text-purple hover:scale-110 transition-all duration-500 cursor-default select-none">
              {word}
            </span>
            <span className="text-purple/40 text-2xl">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
