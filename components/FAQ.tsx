"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "What kind of roles am I looking for?",
    a: "Full stack or backend software engineering roles, starting immediately. I'm equally comfortable owning a Go or ASP.NET Core service and the Next.js frontend that talks to it, and I've done both end to end on my own projects.",
    tag: "Hiring",
    tagColor: "var(--accent)",
  },
  {
    q: "Which part of the stack do I actually enjoy most?",
    a: "The backend. Designing the data model, keeping response times honest, and deciding what to cache. On TechNest, moving the cart into Redis cut database reads by about 60% - that kind of measurable change is the fun part.",
    tag: "Stack",
    tagColor: "var(--cool)",
  },
  {
    q: "How much experience do I have with AI features?",
    a: "Three projects ship with them: a Gemini admin agent that converts plain English into structured filters (with Pydantic validation and LLM-as-a-Judge evaluation), an OpenRouter product recommender, and an Ollama-backed course assistant. I treat agent evaluation as testing, not vibes.",
    tag: "AI",
    tagColor: "var(--purple)",
  },
  {
    q: "Do I write tests?",
    a: "Yes. 50+ React Testing Library unit tests at 75% coverage on the OnePV site, and 60+ integration cases across 15+ REST endpoints at 85% coverage on Cognito - covering auth, course CRUD, and payment flows.",
    tag: "Quality",
    tagColor: "var(--warm)",
  },
  {
    q: "What about data structures and algorithms?",
    a: "LeetCode Knight with a peak rating of 1980 (top 3.5%) and Codeforces Specialist at 1422. Global ranks of 655, 743 and 967 in weekly contests against 30,000+ participants. I still solve problems most weeks.",
    tag: "DSA",
    tagColor: "var(--hot)",
  },
  {
    q: "Am I open to freelance or contract work?",
    a: "Yes, alongside a full-time role. Email is the fastest way to reach me - I reply within a day, and I'm happy to walk through the architecture of anything on this site.",
    tag: "Contact",
    tagColor: "var(--accent)",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!answerRef.current || !contentRef.current) return;
    const height = contentRef.current.scrollHeight;
    gsap.to(answerRef.current, {
      height: isOpen ? height : 0,
      duration: 0.5,
      ease: "power3.inOut",
    });
    gsap.to(contentRef.current, {
      opacity: isOpen ? 1 : 0,
      y: isOpen ? 0 : -10,
      duration: 0.4,
      ease: "power2.out",
      delay: isOpen ? 0.1 : 0,
    });
  }, [isOpen]);

  return (
    <div
      className="faq-item opacity-0 group/faq border-b border-border last:border-b-0 transition-all duration-300 hover:border-border-hover rounded-xl -mx-3 px-3 sm:-mx-4 sm:px-4"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 sm:gap-6 py-6 sm:py-8 text-left"
      >
        {/* Number */}
        <span
          className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-black shrink-0 w-12 transition-colors duration-300"
          style={{ color: isOpen ? faq.tagColor : "var(--text-tertiary)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Question */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span
              className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border shrink-0"
              style={{
                color: faq.tagColor,
                borderColor: `color-mix(in srgb, ${faq.tagColor} 30%, transparent)`,
                background: `color-mix(in srgb, ${faq.tagColor} 14%, transparent)`,
              }}
            >
              {faq.tag}
            </span>
          </div>
          <h3
            className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300"
            style={{ color: isOpen ? "var(--accent)" : "var(--text)" }}
          >
            {faq.q}
          </h3>
        </div>

        {/* Toggle icon */}
        <div
          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-500"
          style={{
            borderColor: isOpen ? "color-mix(in srgb, var(--accent) 50%, transparent)" : "var(--border)",
            background: isOpen ? "color-mix(in srgb, var(--accent) 18%, transparent)" : "transparent",
          }}
        >
          <svg
            className="w-4 h-4 transition-transform duration-500"
            style={{
              transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
              color: isOpen ? "var(--accent)" : "var(--text-tertiary)",
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>

      {/* Answer - animated height */}
      <div ref={answerRef} className="overflow-hidden" style={{ height: 0 }}>
        <div ref={contentRef} className="pl-16 sm:pl-[4.5rem] pb-8 pr-14 opacity-0 -translate-y-2">
          <p className="text-sm sm:text-base text-text-secondary leading-[1.8]">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo(
        ".faq-title-line",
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

      // FAQ items stagger
      gsap.fromTo(
        ".faq-item",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".faq-list", start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
      {/* Two-column: title left, questions right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left - sticky title */}
        <div className="lg:col-span-4">
          <div ref={titleRef} className="lg:sticky lg:top-28 perspective-[1000px]">
            <div className="faq-title-line opacity-0">
              <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
                // Got questions?
              </span>
            </div>
            <div className="faq-title-line opacity-0">
              <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] leading-[0.9] text-text">
                FAQ
              </h2>
            </div>
            <div className="faq-title-line opacity-0 mt-6">
              <p className="text-text-secondary leading-relaxed">
                The questions I get asked most. If yours isn&apos;t here,{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-accent hover:underline"
                >
                  just ask
                </a>
                .
              </p>
            </div>

            {/* Decorative element */}
            <div className="faq-title-line opacity-0 mt-10 hidden lg:block">
              <div className="relative w-full aspect-square max-w-[200px]">
                <div className="absolute inset-0 rounded-3xl border border-border rotate-6 transition-transform duration-700 hover:rotate-12" />
                <div className="absolute inset-3 rounded-2xl border border-accent/20 -rotate-3 transition-transform duration-700 hover:-rotate-8" />
                <div className="absolute inset-6 rounded-xl bg-accent/5 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-6xl font-black gradient-text">
                    ?
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right - FAQ list */}
        <div className="lg:col-span-8">
          <div className="faq-list rounded-2xl border border-border overflow-hidden px-5 sm:px-8">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
