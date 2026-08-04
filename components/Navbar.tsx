"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

function MobileMenu({ onClose }: { onClose: () => void }) {
  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 flex flex-col"
      style={{ backgroundColor: "var(--bg)", zIndex: 99999 }}
    >
      {/* Close button */}
      <div className="flex justify-end px-6 py-5">
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="flex flex-col justify-center items-center w-10 h-10 gap-1.5"
        >
          <span className="block w-6 h-[2px] bg-text rotate-45 translate-y-[4px]" />
          <span className="block w-6 h-[2px] bg-text -rotate-45 -translate-y-[4px]" />
        </button>
      </div>

      {/* Links */}
      <div className="flex flex-col items-center justify-center flex-1 gap-10 -mt-10">
        {siteConfig.navLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onClose}
            className="font-[family-name:var(--font-display)] text-3xl font-bold text-text-secondary hover:text-accent uppercase tracking-widest transition-colors duration-300"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={onClose}
          className="px-8 py-3 rounded-full border border-accent/30 text-accent text-sm font-semibold uppercase tracking-widest hover:bg-accent hover:text-bg transition-all duration-300"
        >
          Contact
        </Link>
      </div>
    </div>,
    document.body
  );
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      gsap.fromTo(
        navRef.current,
        { y: -60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
      );
    });

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 opacity-0 ${
          scrolled
            ? "bg-bg/60 backdrop-blur-2xl border-b border-border"
            : ""
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 py-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col items-center gap-1.5">
            <svg
              width="72"
              height="28"
              viewBox="0 0 56 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <rect x="0" y="0" width="14" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
              <rect x="16" y="0" width="8" height="10" rx="2" className="fill-text-tertiary transition-all duration-500 group-hover:fill-accent" />
              <rect x="26" y="0" width="18" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
              <rect x="46" y="0" width="10" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
              <rect x="0" y="12" width="10" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
              <rect x="12" y="12" width="12" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
              <rect x="26" y="12" width="8" height="10" rx="2" className="fill-text-tertiary transition-all duration-500 group-hover:fill-accent" />
              <rect x="36" y="12" width="20" height="10" rx="2" className="fill-accent transition-all duration-300 group-hover:fill-accent-dim" />
            </svg>
            <span className="font-[family-name:var(--font-display)] text-[11px] font-bold tracking-[0.22em] text-text-secondary group-hover:text-text transition-colors duration-300 uppercase">
              {siteConfig.name}
            </span>
          </Link>

          {/* Center - mini marquee (desktop only) */}
          <div className="hidden md:block relative flex-1 mx-6 lg:mx-10 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
            <div className="flex whitespace-nowrap marquee-left" style={{ animationDuration: "14s" }}>
              {[...Array(2)].map((_, i) => (
                <span key={i} className="text-[11px] text-text-tertiary tracking-widest uppercase font-medium">
                  <span className="mx-3">✦</span>Open to SDE roles
                  <span className="mx-3">✦</span>B.Tech from IIT (BHU)
                  <span className="mx-3">✦</span>Go · .NET · Next.js
                  <span className="mx-3">✦</span>Open to SDE roles
                  <span className="mx-3">✦</span>B.Tech from IIT (BHU)
                  <span className="mx-3">✦</span>Go · .NET · Next.js
                </span>
              ))}
            </div>
          </div>

          {/* Right - desktop */}
          <div className="hidden md:flex items-center gap-1">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-xs text-text-secondary hover:text-accent font-medium uppercase tracking-widest transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 px-5 py-2.5 rounded-full border border-accent/30 text-accent text-xs font-semibold uppercase tracking-widest hover:bg-accent hover:text-bg transition-all duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Hamburger - mobile only */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          >
            <span className="block w-6 h-[2px] bg-text" />
            <span className="block w-6 h-[2px] bg-text" />
          </button>
        </div>
      </nav>

      {/* Mobile menu - rendered via portal on document.body */}
      {menuOpen && (
        <MobileMenu onClose={() => setMenuOpen(false)} />
      )}
    </>
  );
}
