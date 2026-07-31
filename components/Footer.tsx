"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA reveal
      gsap.fromTo(
        ".footer-cta-line",
        { y: 120, opacity: 0, rotateX: 20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
          },
        }
      );

      // Footer items
      gsap.fromTo(
        ".footer-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".footer-bottom",
            start: "top 90%",
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="px-6 sm:px-10 pt-32 pb-8 max-w-[1400px] mx-auto">
      {/* Giant CTA */}
      <div ref={ctaRef} className="mb-20 perspective-[1000px] relative overflow-hidden">
        <div className="footer-cta-line opacity-0">
          <span className="text-xs text-accent font-mono uppercase tracking-[0.3em] mb-6 block">
            // Get in touch
          </span>
        </div>
        <div className="footer-cta-line opacity-0">
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-9xl font-black tracking-[-0.04em] leading-[0.85] text-text">
            LET&apos;S
          </h2>
        </div>
        <div className="footer-cta-line opacity-0">
          <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-9xl font-black tracking-[-0.04em] leading-[0.85] gradient-text">
            BUILD.
          </h2>
        </div>
        <div className="footer-cta-line opacity-0 mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent text-bg font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-[0.98] group/btn"
          >
            Say hello
            <svg
              className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border text-text-secondary font-bold text-sm uppercase tracking-widest hover:border-accent/30 hover:text-text transition-all"
          >
            Browse my code
          </a>
        </div>

        {/* Right-side decorative graphic */}
        <div aria-hidden="true" className="footer-cta-line opacity-0 hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none">
          {/* Glow */}
          <div className="absolute inset-[20%] rounded-full bg-accent/[0.06] blur-[60px]" />

          <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
            {/* Large arrow / cursor shape */}
            <path
              d="M 120 60 L 320 200 L 120 340"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.15"
              fill="none"
            />
            <path
              d="M 160 100 L 300 200 L 160 300"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.1"
              fill="none"
            />
            {/* Horizontal lines */}
            <line x1="80" y1="200" x2="320" y2="200" stroke="var(--text)" strokeWidth="0.5" opacity="0.06" />
            <line x1="120" y1="140" x2="280" y2="140" stroke="var(--text)" strokeWidth="0.5" opacity="0.04" />
            <line x1="120" y1="260" x2="280" y2="260" stroke="var(--text)" strokeWidth="0.5" opacity="0.04" />

            {/* Dots */}
            <circle cx="320" cy="200" r="6" fill="var(--accent)" opacity="0.2" />
            <circle cx="320" cy="200" r="2.5" fill="var(--accent)" opacity="0.5" />
            <circle cx="120" cy="60" r="3" fill="var(--accent)" opacity="0.12" />
            <circle cx="120" cy="340" r="3" fill="var(--accent)" opacity="0.12" />

            {/* Small decorative elements */}
            <rect x="60" y="180" width="12" height="12" rx="2" stroke="var(--accent)" strokeWidth="0.8" opacity="0.1" transform="rotate(45 66 186)" />
            <rect x="340" y="160" width="8" height="8" rx="1.5" stroke="var(--accent)" strokeWidth="0.6" opacity="0.08" />
            <rect x="340" y="225" width="8" height="8" rx="1.5" stroke="var(--accent)" strokeWidth="0.6" opacity="0.08" />

            {/* Dashed circle accent */}
            <circle cx="320" cy="200" r="40" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.1" />
          </svg>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom border-t border-border pt-8 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="flex flex-wrap items-center gap-6">
          {[
            { label: "GitHub", href: siteConfig.socials.github },
            { label: "LinkedIn", href: siteConfig.socials.linkedin },
            { label: "LeetCode", href: siteConfig.socials.leetcode },
            { label: "Codeforces", href: siteConfig.socials.codeforces },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-item text-xs text-text-tertiary hover:text-accent uppercase tracking-widest transition-colors opacity-0"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <Link href="/about" className="footer-item text-xs text-text-tertiary hover:text-accent uppercase tracking-widest transition-colors opacity-0">
            About
          </Link>
          <span className="footer-item text-xs text-text-tertiary opacity-0">
            © 2026 {siteConfig.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
