"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    title: "Backend Engineering",
    desc: "Go (Gin), ASP.NET Core, Node.js - REST APIs, GORM, EF Core, Dapper",
    color: "#c4f541",
    span: "md:col-span-2 md:row-span-2",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect x="8" y="8" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        <rect x="44" y="8" width="28" height="12" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.4" />
        <rect x="44" y="28" width="28" height="8" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        <rect x="8" y="44" width="64" height="28" rx="6" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <circle cx="22" cy="22" r="6" fill="currentColor" opacity="0.15" />
      </svg>
    ),
  },
  {
    title: "AI Integration",
    desc: "Gemini agents, LLM-as-a-Judge evals, Ollama, OpenRouter",
    color: "#b15fff",
    span: "md:col-span-1 md:row-span-1",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path d="M12 60 C 20 20, 40 20, 48 40 S 72 60, 68 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <circle cx="12" cy="60" r="4" fill="currentColor" opacity="0.3" />
        <circle cx="48" cy="40" r="4" fill="currentColor" opacity="0.3" />
        <circle cx="68" cy="20" r="4" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Frontend Engineering",
    desc: "React 19, Next.js 16, TypeScript, Tailwind, Shadcn/UI",
    color: "#5f7aff",
    span: "md:col-span-1 md:row-span-1",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <polyline points="20,28 8,40 20,52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <polyline points="60,28 72,40 60,52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <line x1="46" y1="20" x2="34" y2="60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Databases & Caching",
    desc: "PostgreSQL, MongoDB, SQL Server, Redis - schema and query design",
    color: "#ff9f43",
    span: "md:col-span-1 md:row-span-1",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect x="16" y="16" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <rect x="44" y="16" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <rect x="16" y="44" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <rect x="44" y="44" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        <line x1="36" y1="26" x2="44" y2="26" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
        <line x1="26" y1="36" x2="26" y2="44" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
        <line x1="54" y1="36" x2="54" y2="44" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
        <line x1="36" y1="54" x2="44" y2="54" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Testing & Architecture",
    desc: "Unit and integration testing, Clean Architecture, SOLID, OOP",
    color: "#ff5757",
    span: "md:col-span-1 md:row-span-1",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <polygon points="40,10 70,60 10,60" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" opacity="0.5" />
        <polygon points="40,24 58,52 22,52" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.3" />
        <circle cx="40" cy="42" r="6" fill="currentColor" opacity="0.15" />
      </svg>
    ),
  },
  {
    title: "DSA & Problem Solving",
    desc: "C++ competitive programming, LeetCode Knight, Codeforces Specialist",
    color: "#c4f541",
    span: "md:col-span-1 md:row-span-1",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <text x="14" y="52" fontSize="42" fontWeight="900" fill="currentColor" opacity="0.15" fontFamily="sans-serif">Aa</text>
        <line x1="14" y1="62" x2="66" y2="62" stroke="currentColor" strokeWidth="2" opacity="0.4" />
        <line x1="14" y1="70" x2="50" y2="70" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      </svg>
    ),
  },
];

const timeline = [
  {
    year: "2026",
    role: "Building full stack, end to end",
    company: "TechNest (shipped) · Asset Management · Gambare Companion · Productivity Guardian",
    desc: "Shipped TechNest in early 2026 - Stripe checkout and the Redis cart were the last pieces. Then an enterprise Blazor app with a Gemini admin agent, a Live2D VS Code companion with Voicevox audio, and an offline-first Windows productivity app in C#.",
  },
  {
    year: "2025",
    role: "Wiring AI into a real product",
    company: "Cognito · TechNest (started)",
    desc: "An AI learning platform on the MERN stack - the build where an LLM stopped being a side experiment and became a feature users depended on. TechNest started here too, in pieces: the Go API and catalog first, payments and caching later.",
  },
  {
    year: "2024",
    role: "Frontend Web Developer",
    company: "OnePV",
    desc: "Shipped the company's marketing site in 6 weeks with 2 PMs and 3 designers - 35+ responsive components, a 15-component reusable library, and analytics that lifted sign-ups 15%.",
  },
  {
    year: "2023",
    role: "Deep in DSA",
    company: "LeetCode & Codeforces",
    desc: "Made Knight on LeetCode (peak 1980, top 3.5%) and Specialist on Codeforces (peak 1422), with three weekly-contest finishes inside the global top 1,000.",
  },
  {
    year: "2022",
    role: "B.Tech, Chemical Engineering",
    company: "IIT (BHU) Varanasi",
    desc: "Chemical engineering by degree, software by choice. The coursework taught me to model systems and check assumptions before trusting a result; the rest - C++, OOP, DBMS, operating systems - I picked up outside the syllabus and kept going. Finished with a CGPA of 8.61.",
  },
];

const facts = [
  { symbol: "⌘", label: "Go-to language", detail: "C++ for contests, Go for services" },
  { symbol: "◷", label: "Contest ritual", detail: "LeetCode weeklies, most Sundays" },
  { symbol: "⚙", label: "Current obsession", detail: "Agent evals & Clean Architecture" },
  { symbol: "⌂", label: "Based in", detail: "India - IST" },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const funRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        ".about-hero-line",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.3 }
      );

      // Hero scroll exit - split apart (scrub reverses on scroll back)
      gsap.fromTo(".about-title-left",
        { x: 0, opacity: 1 },
        { x: -200, opacity: 0, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "30% top", end: "90% top", scrub: 1.5 } }
      );
      gsap.fromTo(".about-title-right",
        { x: 0, opacity: 1 },
        { x: 200, opacity: 0, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "30% top", end: "90% top", scrub: 1.5 } }
      );

      // Bio - photo slides in
      gsap.fromTo(
        ".about-photo",
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: bioRef.current, start: "top 75%" } }
      );

      // Bio - text stagger
      gsap.fromTo(
        ".about-bio-block",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: bioRef.current, start: "top 70%" } }
      );

      // Skills heading
      gsap.fromTo(
        ".skills-heading",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: skillsRef.current, start: "top 80%" } }
      );

      // Skill cards - bento stagger
      gsap.fromTo(
        ".skill-card",
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: skillsRef.current, start: "top 70%" } }
      );

      // Timeline heading
      gsap.fromTo(
        ".timeline-heading",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: timelineRef.current, start: "top 80%" } }
      );

      // Timeline line draws in
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: timelineRef.current, start: "top 60%", end: "bottom 40%", scrub: 1 } }
      );

      // Timeline entries
      gsap.fromTo(
        ".timeline-entry",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: timelineRef.current, start: "top 65%" } }
      );

      // Timeline dots
      gsap.fromTo(
        ".timeline-dot",
        { scale: 0 },
        { scale: 1, duration: 0.5, stagger: 0.15, ease: "back.out(1.5)", scrollTrigger: { trigger: timelineRef.current, start: "top 65%" } }
      );

      // Fun facts
      gsap.fromTo(
        ".fun-heading",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: funRef.current, start: "top 80%" } }
      );
      gsap.fromTo(
        ".fun-card",
        { y: 30, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: funRef.current, start: "top 70%" } }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ═══ 1. HERO ═══ */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 pt-28 pb-20 overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto w-full">
          <span className="about-hero-line opacity-0 text-xs text-accent font-mono uppercase tracking-[0.3em] mb-8 block">
            {`// About ${siteConfig.name}`}
          </span>
          <h1 className="sr-only">About Me</h1>
          <div className="about-hero-line opacity-0 about-title-left">
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,16rem)] font-black leading-[0.85] tracking-[-0.04em] text-stroke block">
              ABOUT
            </span>
          </div>
          <div className="about-hero-line opacity-0 about-title-right">
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,16rem)] font-black leading-[0.85] tracking-[-0.04em] gradient-text text-right block">
              ME
            </span>
          </div>
          <div className="about-hero-line opacity-0 border-t border-border mt-12 pt-8">
            <p className="text-text-secondary text-lg sm:text-xl max-w-xl ml-auto leading-relaxed text-right">
              B.Tech from IIT (BHU) Varanasi. I would rather ship a working
              system than talk about one.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 2. STORY / BIO ═══ */}
      <section ref={bioRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Portrait */}
          <div className="lg:col-span-5 about-photo opacity-0">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden ring-2 ring-accent/20">
              <Image
                src="/images/portrait.jpg"
                alt={siteConfig.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-text-tertiary">{siteConfig.location}</span>
              <span className="text-sm text-accent font-medium">{siteConfig.role}</span>
            </div>
          </div>

          {/* Bio text */}
          <div className="lg:col-span-7">
            <div className="about-bio-block opacity-0">
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                <span className="font-[family-name:var(--font-display)] text-7xl font-black text-accent float-left mr-4 mt-1 leading-[0.75]">
                  I
                </span>
                write software that has to survive contact with real users. That
                started with competitive programming - C++, tight constraints, a
                clock running - and turned into building the whole thing: the API,
                the database schema, the cache in front of it, and the interface on
                top.
              </p>
            </div>

            <div className="about-bio-block opacity-0">
              <p className="text-text-secondary text-lg leading-relaxed mb-10">
                At OnePV I shipped a marketing site in six weeks with two product
                managers and three designers, then spent the last stretch pulling
                Lighthouse accessibility from 62 to 85 and performance from 71 to
                88. Since then I&apos;ve built an e-commerce platform on Go and Next.js,
                a learning platform on MERN, and an enterprise asset system on
                Blazor and .NET 10 with a Gemini agent wired into the admin panel.
              </p>
            </div>

            {/* Pull quote */}
            <div className="about-bio-block opacity-0 border-l-2 border-accent pl-6 py-4 my-12">
              <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold gradient-text leading-snug">
                &ldquo;If I can&apos;t measure the improvement, I haven&apos;t finished the work.&rdquo;
              </p>
            </div>

            <div className="about-bio-block opacity-0">
              <p className="text-text-secondary text-lg leading-relaxed mb-12">
                I care about the boring parts other people skip: tests that catch
                real regressions, caches that actually cut database reads, layered
                architecture that survives the second feature request. Degree
                done - now I&apos;m looking for a team that ships.
              </p>
            </div>

            {/* Stats row */}
            <div className="about-bio-block opacity-0 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: siteConfig.stats.cgpa, label: "CGPA at\nIIT (BHU)" },
                { value: siteConfig.stats.leetcodeRating, label: "LeetCode Peak\nKnight, top 3.5%" },
                { value: `${siteConfig.stats.projects}+`, label: "Projects\nShipped" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-black gradient-text">
                    {stat.value}
                  </span>
                  <span className="block text-xs text-text-tertiary uppercase tracking-widest mt-2 whitespace-pre-line">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. SKILLS / EXPERTISE - BENTO GRID ═══ */}
      <section ref={skillsRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        {/* Heading */}
        <div className="skills-heading opacity-0 mb-14">
          <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
            // What I do
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] leading-[0.9] text-text">
            EXPER
          </h2>
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] leading-[0.9] gradient-text">
            TISE
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              className={`skill-card opacity-0 group relative overflow-hidden rounded-2xl border border-border p-6 md:p-8 transition-all duration-500 hover:border-transparent cursor-default ${skill.span}`}
              style={{ minHeight: i === 0 ? "320px" : "200px" }}
            >
              {/* Glow background on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: `radial-gradient(ellipse at 30% 80%, ${skill.color}18 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, ${skill.color}10 0%, transparent 50%)`,
                }}
              />

              {/* Border glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: `inset 0 0 0 1px ${skill.color}40, 0 0 30px ${skill.color}12`,
                }}
              />

              {/* Icon - positioned in background */}
              <div
                className="absolute right-4 bottom-4 w-24 h-24 md:w-32 md:h-32 transition-all duration-700 group-hover:scale-110 group-hover:translate-x-1 group-hover:-translate-y-1"
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>

              {/* Floating particles / accent dot */}
              <div
                className="absolute top-6 right-6 w-2 h-2 rounded-full animate-pulse"
                style={{ background: skill.color, opacity: 0.6 }}
              />
              <div
                className="absolute top-10 right-12 w-1 h-1 rounded-full animate-pulse"
                style={{ background: skill.color, opacity: 0.3, animationDelay: "0.5s" }}
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border mb-4 inline-block"
                    style={{
                      color: skill.color,
                      borderColor: `${skill.color}30`,
                      background: `${skill.color}14`,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="font-[family-name:var(--font-display)] font-bold text-text group-hover:text-white transition-colors duration-300 mt-2"
                    style={{ fontSize: i === 0 ? "clamp(1.5rem, 3vw, 2.5rem)" : "clamp(1.25rem, 2vw, 1.75rem)" }}
                  >
                    {skill.title}
                  </h3>
                </div>
                <p className="text-text-tertiary text-sm leading-relaxed mt-4 max-w-[280px] group-hover:text-text-secondary transition-colors duration-300">
                  {skill.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ 4. EXPERIENCE / JOURNEY ═══ */}
      <section ref={timelineRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        {/* Heading */}
        <div className="mb-20 timeline-heading opacity-0">
          <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
            // The journey
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-text">
            HOW I
          </h2>
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] gradient-text">
            GOT HERE
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical dashed line */}
          <div
            className="timeline-line absolute left-5 md:left-1/2 top-0 bottom-0 w-px border-l border-dashed border-border origin-top"
          />

          <div className="space-y-16 md:space-y-24">
            {timeline.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  className="timeline-entry opacity-0 relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16"
                >
                  {/* Dot */}
                  <div className="timeline-dot absolute left-5 md:left-1/2 w-3 h-3 rounded-full bg-accent -translate-x-1/2 top-3 ring-4 ring-bg" />

                  {/* Content */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isEven
                        ? "md:text-right md:pr-16 md:col-start-1"
                        : "md:pl-16 md:col-start-2"
                    }`}
                  >
                    <span className="font-[family-name:var(--font-display)] text-5xl md:text-7xl font-black text-accent/20">
                      {item.year}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-text mt-2">
                      {item.role}
                    </h3>
                    <span className="text-sm text-accent font-medium">{item.company}</span>
                    <p
                      className={`text-text-secondary text-base mt-3 leading-relaxed max-w-md ${
                        isEven ? "md:ml-auto" : ""
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 5. PERSONAL / FUN FACTS ═══ */}
      <section ref={funRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        <div className="fun-heading opacity-0 mb-12">
          <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
            // Off the clock
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] leading-[0.9] text-text">
            THE HUMAN
          </h2>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] leading-[0.9] gradient-text">
            SIDE
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="fun-card opacity-0 rounded-2xl border border-border p-6 md:p-8 hover:border-border-hover hover:bg-bg-card-hover transition-all duration-300"
            >
              <span className="text-4xl mb-5 block">{fact.symbol}</span>
              <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text uppercase tracking-widest mb-1">
                {fact.label}
              </h4>
              <p className="text-text-secondary text-base">{fact.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ 6. FOOTER CTA ═══ */}
      <Footer />
    </div>
  );
}
