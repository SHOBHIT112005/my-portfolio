"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    name: "GitHub",
    url: siteConfig.socials.github,
    color: "#c4f541",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: siteConfig.socials.linkedin,
    color: "#b15fff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "LeetCode",
    url: siteConfig.socials.leetcode,
    color: "#ff9f43",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14.5 3.5 8 10.2a2.6 2.6 0 0 0 0 3.6l6.5 6.7" />
        <path d="M9.5 12h9" />
        <path d="M17.5 6.5 14.5 3.5" />
      </svg>
    ),
  },
  {
    name: "Codeforces",
    url: siteConfig.socials.codeforces,
    color: "#ff5757",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <rect x="2" y="9" width="5" height="12" rx="1.5" opacity="0.85" />
        <rect x="9.5" y="4" width="5" height="17" rx="1.5" opacity="0.85" />
        <rect x="17" y="12" width="5" height="9" rx="1.5" opacity="0.85" />
      </svg>
    ),
  },
];

const services = [
  {
    title: "Full Stack Development",
    desc: "Go, ASP.NET Core, and Node.js APIs with Next.js frontends",
    color: "#c4f541",
  },
  {
    title: "AI Feature Integration",
    desc: "Gemini and Ollama agents with evaluation pipelines",
    color: "#5f7aff",
  },
  {
    title: "Full-Time SDE Roles",
    desc: "B.Tech complete — available to join immediately",
    color: "#b15fff",
  },
];

export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        ".contact-hero-line",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.3 }
      );

      // Bento cards
      gsap.fromTo(
        ".contact-card",
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: bentoRef.current, start: "top 75%" },
        }
      );

      // Social links
      gsap.fromTo(
        ".social-card",
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: socialRef.current, start: "top 75%" },
        }
      );

      // Project section
      gsap.fromTo(
        ".project-line",
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: projectRef.current, start: "top 75%" },
        }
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
          <span className="contact-hero-line opacity-0 text-xs text-accent font-mono uppercase tracking-[0.3em] mb-8 block">
            // Let&apos;s connect
          </span>
          <h1 className="sr-only">Get In Touch</h1>
          <div className="contact-hero-line opacity-0">
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,16rem)] font-black leading-[0.85] tracking-[-0.04em] text-stroke block">
              GET IN
            </span>
          </div>
          <div className="contact-hero-line opacity-0">
            <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,16rem)] font-black leading-[0.85] tracking-[-0.04em] gradient-text text-right block">
              TOUCH
            </span>
          </div>
          <div className="contact-hero-line opacity-0 border-t border-border mt-12 pt-8">
            <p className="text-text-secondary text-lg sm:text-xl max-w-xl ml-auto leading-relaxed text-right">
              Open to full stack roles and freelance work — or just a
              conversation about how any of these projects were built.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 2. CONTACT METHODS — BENTO GRID ═══ */}
      <section ref={bentoRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email card — large, spans 2 rows */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="contact-card opacity-0 group relative overflow-hidden rounded-2xl border border-border p-8 md:p-12 md:row-span-2 transition-all duration-500 hover:border-accent/30 hover:scale-[1.01] cursor-pointer"
          >
            {/* Accent glow */}
            <div className="absolute inset-0 bg-accent/[0.04] blur-[60px] rounded-full scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: "inset 0 0 0 1px rgba(196,245,65,0.25), 0 0 40px rgba(196,245,65,0.08)" }} />

            {/* Decorative envelope icon */}
            <svg viewBox="0 0 120 120" fill="none" className="absolute bottom-6 right-6 w-28 h-28 text-accent/10 group-hover:text-accent/20 transition-colors duration-500">
              <rect x="10" y="30" width="100" height="65" rx="8" stroke="currentColor" strokeWidth="2.5" />
              <polyline points="10,30 60,70 110,30" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <line x1="10" y1="95" x2="45" y2="65" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <line x1="110" y1="95" x2="75" y2="65" stroke="currentColor" strokeWidth="2" opacity="0.5" />
            </svg>

            <div className="relative z-10 flex flex-col justify-between h-full min-h-[240px]">
              <div>
                <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-4 block">
                  // Email
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.03em] text-text group-hover:text-white transition-colors duration-300">
                  SAY HELLO
                </h2>
              </div>
              <div className="mt-8">
                <span className="text-text-secondary text-lg sm:text-xl group-hover:text-accent transition-colors duration-300 border-b border-border group-hover:border-accent/40 pb-1">
                  {siteConfig.email}
                </span>
                <p className="text-text-tertiary text-sm mt-4">
                  Drop a line anytime — I read every email.
                </p>
              </div>
            </div>
          </a>

          {/* Availability card */}
          <div className="contact-card opacity-0 group relative overflow-hidden rounded-2xl border border-border p-6 md:p-8 transition-all duration-500 hover:border-accent/30">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-xs text-accent font-mono uppercase tracking-[0.3em]">
                  Available
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-text mb-3">
                Available to start immediately
              </h3>
              <p className="text-text-tertiary text-sm">
                Based in {siteConfig.location} — {siteConfig.timezone} · Phone{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="hover:text-accent transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Response time card */}
          <div className="contact-card opacity-0 group relative overflow-hidden rounded-2xl border border-border p-6 md:p-8 transition-all duration-500 hover:border-accent/30">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-warm">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-xs text-warm font-mono uppercase tracking-[0.3em]">
                  Fast reply
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-text mb-3">
                Usually within 24 hours
              </h3>
              <p className="text-text-tertiary text-sm">
                Complex inquiries may take a bit longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. SOCIAL LINKS ═══ */}
      <section ref={socialRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-8 block">
          // Find me online
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card opacity-0 group relative overflow-hidden rounded-2xl border border-border p-6 md:p-8 transition-all duration-500 hover:border-transparent"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: `radial-gradient(ellipse at 50% 80%, ${social.color}15 0%, transparent 60%)` }}
              />
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `inset 0 0 0 1px ${social.color}40, 0 0 30px ${social.color}10` }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span style={{ color: social.color }}>{social.icon}</span>
                  <span className="font-[family-name:var(--font-display)] font-bold text-text group-hover:text-white transition-colors duration-300">
                    {social.name}
                  </span>
                </div>
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-text-tertiary group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ═══ 4. PROJECT INQUIRY ═══ */}
      <section ref={projectRef} className="px-6 sm:px-10 py-24 max-w-[1400px] mx-auto">
        <div className="project-line opacity-0 mb-12">
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-stroke">
            HAVE A
          </h2>
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] leading-[0.9] gradient-text">
            PROJECT?
          </h2>
        </div>

        {/* Service cards */}
        <div className="project-line opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-border p-6 transition-all duration-300 hover:border-border-hover"
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: service.color }}
                />
                <h4 className="font-[family-name:var(--font-display)] font-bold text-text text-sm uppercase tracking-widest">
                  {service.title}
                </h4>
              </div>
              <p className="text-text-tertiary text-sm">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA button */}
        <div className="project-line opacity-0">
          <a
            href={`mailto:${siteConfig.email}?subject=Project%20Inquiry`}
            className="group inline-flex items-center gap-4 px-8 py-5 rounded-full bg-accent text-[#08070b] font-[family-name:var(--font-display)] font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(196,245,65,0.3)]"
          >
            Start a conversation
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      {/* ═══ 5. FOOTER ═══ */}
      <Footer />
    </div>
  );
}
