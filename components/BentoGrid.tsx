"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

function BentoCard({
  children,
  className = "",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        {
          y: 100,
          opacity: 0,
          scale: 0.92,
          rotateY: index % 2 === 0 ? -5 : 5,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl border border-border bg-bg-card overflow-hidden transition-all duration-500 hover:border-border-hover hover:bg-bg-card-hover hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(196,245,65,0.08)] opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}

function StackPills({ stack, max = 4 }: { stack: string[]; max?: number }) {
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {stack.slice(0, max).map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-1 rounded-md border border-border text-[11px] text-text-tertiary font-mono tracking-wide"
        >
          {tech}
        </span>
      ))}
      {stack.length > max && (
        <span className="px-2.5 py-1 text-[11px] text-text-tertiary font-mono">
          +{stack.length - max}
        </span>
      )}
    </div>
  );
}

function CategoryPill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border"
      style={{
        color,
        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
        background: `color-mix(in srgb, ${color} 10%, transparent)`,
      }}
    >
      {label}
    </span>
  );
}

export default function BentoGrid() {
  const titleRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label line
      gsap.fromTo(
        ".bento-title-line",
        { x: -200, opacity: 0, skewX: -10 },
        {
          x: 0,
          opacity: 1,
          skewX: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );

      // Big lead letter - gentle fade up
      gsap.fromTo(
        ".letter-lead",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
        }
      );

      // First word tail - slides from left
      gsap.fromTo(
        ".letters-first",
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.1,
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
        }
      );

      // Second word body - slides from left
      gsap.fromTo(
        ".letters-second",
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
        }
      );

      // Big trailing letter - gentle fade up
      gsap.fromTo(
        ".letter-tail",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.15,
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto scroll-mt-24"
    >
      {/* Section heading */}
      <div ref={titleRef} className="mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <div className="bento-title-line opacity-0">
            <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
              // Things I have built
            </span>
          </div>
          <h2 className="sr-only">Selected work</h2>
          <div aria-hidden="true" className="relative -mb-4 sm:-mb-6 md:-mb-10">
            <div className="flex items-baseline">
              <span className="letter-lead inline-block font-[family-name:var(--font-display)] text-8xl sm:text-9xl md:text-[12rem] font-black tracking-[-0.04em] leading-[0.75] text-accent opacity-0 will-change-transform">
                S
              </span>
              <span className="letters-first inline-block font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-text opacity-0">
                ELECTED
              </span>
            </div>
            <div className="flex items-baseline ml-[0.55em] font-[family-name:var(--font-display)] text-8xl sm:text-9xl md:text-[12rem]">
              <span className="letters-second inline-block font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] gradient-text opacity-0">
                WOR
              </span>
              <span className="letter-tail inline-block font-[family-name:var(--font-display)] text-8xl sm:text-9xl md:text-[12rem] font-black tracking-[-0.04em] leading-[0.75] gradient-text opacity-0 will-change-transform">
                K
              </span>
            </div>
          </div>
        </div>
        <a
          href={siteConfig.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="bento-title-line opacity-0 flex items-center gap-2 text-text-secondary hover:text-accent text-sm uppercase tracking-widest transition-colors group/link"
        >
          All repos on GitHub
          <svg
            className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-auto">
        {/* Featured 1 - LARGE card spanning 8 cols */}
        <BentoCard className="md:col-span-8 md:row-span-2" index={0}>
          <div className="h-full">
            <a
              href={featured[0]?.live || featured[0]?.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${featured[0]?.title}`}
              className="block relative w-full aspect-[16/9] md:aspect-[16/10] overflow-hidden"
            >
              <Image
                src={featured[0]?.image || ""}
                alt={featured[0]?.title || "Featured project"}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/40 to-transparent" />

              {/* Number overlay */}
              <span className="absolute top-6 right-6 font-[family-name:var(--font-display)] text-8xl font-black text-white/[0.06]">
                {featured[0]?.number}
              </span>
            </a>
            <div className="p-6 md:p-8">
              <span className="text-xs text-text-tertiary uppercase tracking-widest">
                {featured[0]?.year} - {featured[0]?.subtitle}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-bold text-text mt-3 mb-4 tracking-tight leading-[1.1] flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={featured[0]?.live || featured[0]?.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 group/live hover:text-accent transition-colors duration-300"
                >
                  {featured[0]?.title}
                  {featured[0]?.live && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest align-middle">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
                      </span>
                      Live
                      <svg className="w-3 h-3 transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </span>
                  )}
                </a>
                <CategoryPill
                  label={featured[0]?.category || ""}
                  color={featured[0]?.categoryColor || "var(--accent)"}
                />
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed max-w-2xl">
                {featured[0]?.excerpt}
              </p>

              {/* Highlights */}
              <ul className="mt-6 space-y-2 max-w-2xl">
                {featured[0]?.highlights?.slice(0, 3).map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm text-text-tertiary leading-relaxed"
                  >
                    <span className="text-accent shrink-0" aria-hidden="true">
                      ▸
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <StackPills stack={featured[0]?.stack || []} max={6} />

              <a
                href={featured[0]?.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-widest hover:gap-3 transition-all"
              >
                View source
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </BentoCard>

        {/* Profile card - right column */}
        <BentoCard className="md:col-span-4" index={1}>
          <div className="p-6 md:p-8 h-full flex flex-col justify-between" id="about">
            <div>
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden mb-5 ring-2 ring-accent/20">
                <Image
                  src="/images/portrait.jpg"
                  alt={siteConfig.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-2">
                {siteConfig.name}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                B.Tech from IIT (BHU) Varanasi. I like backends that hold up
                under load and frontends that feel fast. Currently deep in Go,
                .NET, and agent evaluation pipelines.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="text-xs text-accent font-medium">
                  Open to work
                </span>
              </div>
              <div className="flex items-center gap-3">
                {[
                  { label: "GH", href: siteConfig.socials.github },
                  { label: "LI", href: siteConfig.socials.linkedin },
                  { label: "LC", href: siteConfig.socials.leetcode },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-[10px] font-bold text-text-tertiary hover:text-accent hover:border-accent/30 transition-all"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Coding profiles card */}
        <BentoCard className="md:col-span-4 relative overflow-hidden" index={2}>
          <div className="absolute inset-0 animate-shimmer opacity-30 pointer-events-none" />
          <div className="relative p-6 md:p-8 h-full flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                <span className="text-accent text-lg">✦</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2">
                Competitive programming
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Global ranks 655, 743 and 967 among 30,000+ contestants in
                LeetCode weekly contests.
              </p>
            </div>
            <div className="mt-5 flex gap-2">
              <a
                href={siteConfig.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold text-center hover:brightness-110 transition-all active:scale-95"
              >
                LeetCode
              </a>
              <a
                href={siteConfig.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 rounded-xl border border-border text-text-secondary text-sm font-bold text-center hover:border-accent/40 hover:text-text transition-all active:scale-95"
              >
                Codeforces
              </a>
            </div>
          </div>
        </BentoCard>

        {/* Featured 2 */}
        {featured[1] && (
          <BentoCard className="md:col-span-5" index={3}>
            <a href={featured[1].repo} target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={featured[1].image || ""}
                  alt={featured[1].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  loading="eager"
                  fetchPriority="low"
                  className={`${
                    featured[1].imageFit === "contain" ? "object-contain" : "object-cover"
                  } transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
                <span className="absolute top-5 right-5 font-[family-name:var(--font-display)] text-7xl font-black text-white/[0.06]">
                  {featured[1].number}
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs text-text-tertiary uppercase tracking-widest">
                  {featured[1].year} - {featured[1].subtitle}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mt-2 mb-2 tracking-tight flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="group-hover:text-accent transition-colors duration-300">
                    {featured[1].title}
                  </span>
                  <CategoryPill label={featured[1].category} color={featured[1].categoryColor} />
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {featured[1].excerpt}
                </p>
                <StackPills stack={featured[1].stack} max={6} />
              </div>
            </a>
          </BentoCard>
        )}

        {/* Stats card */}
        <BentoCard className="md:col-span-3" index={4}>
          <div className="p-6 md:p-8 h-full">
            <span className="text-xs text-text-tertiary uppercase tracking-widest font-mono">
              // By the numbers
            </span>
            <div className="mt-6 space-y-5">
              {[
                { value: siteConfig.stats.leetcodeRating, label: "LeetCode peak", color: "var(--accent)" },
                { value: siteConfig.stats.codeforcesRating, label: "Codeforces peak", color: "var(--cool)" },
                { value: siteConfig.stats.cgpa, label: "CGPA at IIT BHU", color: "var(--purple)" },
                { value: siteConfig.stats.projects, label: "Shipped projects", color: "var(--warm)" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between gap-3">
                  <span
                    className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-black"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-sm text-text-tertiary text-right">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>

        {/* Remaining projects */}
        {rest.map((project, i) => (
          <BentoCard key={project.title} className="md:col-span-4" index={5 + i}>
            <a href={project.live || project.repo} target="_blank" rel="noopener noreferrer" className="block h-full">
              {/* Screenshot if there is one, otherwise a tinted header block */}
              <div
                className="relative w-full aspect-[3/2] overflow-hidden flex items-end p-5"
                style={
                  project.image
                    ? undefined
                    : {
                        background: `radial-gradient(ellipse at 75% 15%, color-mix(in srgb, ${project.categoryColor} 22%, transparent) 0%, transparent 65%), var(--bg-elevated)`,
                      }
                }
              >
                {project.image && (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="eager"
                      fetchPriority="low"
                      className={`transition-transform duration-700 group-hover:scale-105 ${
                        project.imageFit === "contain"
                          ? "object-contain bg-[#0b0a0e]"
                          : "object-cover"
                      }`}
                    />
                    {project.imageFit !== "contain" && (
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/20 to-transparent" />
                    )}
                  </>
                )}
                <span
                  className="absolute top-2 right-5 font-[family-name:var(--font-display)] text-8xl font-black leading-none transition-transform duration-700 group-hover:scale-110"
                  style={{
                    color: project.image
                      ? "rgba(255,255,255,0.14)"
                      : `color-mix(in srgb, ${project.categoryColor} 22%, transparent)`,
                  }}
                >
                  {project.number}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[10px] text-text-tertiary uppercase tracking-widest">
                  {project.year} - {project.subtitle}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mt-2 mb-1.5 tracking-tight leading-snug flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </span>
                  <CategoryPill label={project.category} color={project.categoryColor} />
                  {project.live && <CategoryPill label="Live" color="var(--accent)" />}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.excerpt}
                </p>
                <StackPills stack={project.stack} max={5} />
              </div>
            </a>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
