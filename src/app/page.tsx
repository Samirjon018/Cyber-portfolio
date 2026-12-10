"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Globe, Radio, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import CyberSectionScanline from "@/components/CyberSectionScanline";
import DraggableLab from "@/components/DraggableLab";
import LivePreviewRoom from "@/components/LivePreviewRoom";
import GitHubTelemetryRoom from "@/components/GitHubTelemetryRoom";
import CyberFooter from "@/components/CyberFooter";

gsap.registerPlugin(ScrollTrigger);

const HERO_COPY = {
  uz: {
    badge: "INTERACTIVE CYBER PORTFOLIO // 2026",
    role: "Full-Stack & Creative Dev",
    lead: "Oddiy statik rezyume o‘rniga interaktiv xonalar, sichqoncha bilan boshqariladigan GSAP obyektlari, jonli GitHub telemetriyasi va real loyihalar sinov oynasi.",
    cta: "Laboratoriyaga kirish",
    status: "SYSTEM READY",
  },
  en: {
    badge: "INTERACTIVE CYBER PORTFOLIO // 2026",
    role: "Full-Stack & Creative Dev",
    lead: "An interactive cyber workspace featuring draggable GSAP cards, a live project preview room, real-time GitHub telemetry, and smooth motion.",
    cta: "Enter the Lab",
    status: "SYSTEM READY",
  },
} as const;

export default function CyberPortfolioHome() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { locale, setLocale } = useLanguage();
  const copy = HERO_COPY[locale];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#050811] text-slate-100">
      <ScrollProgressBar />

      {/* Top Cyber Nav */}
      <header className="sticky top-0 z-50 border-b border-cyan-500/15 bg-[#050811]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a
            href="#"
            className="flex shrink-0 items-center gap-2 font-mono text-xs font-bold tracking-wider text-white sm:text-sm"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span>SAMIRJON // OS v2.0</span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-xs text-slate-400 md:flex">
            <a href="#lab" className="transition hover:text-cyan-300">
              01.LAB
            </a>
            <a href="#preview" className="transition hover:text-cyan-300">
              02.PREVIEW
            </a>
            <a href="#github" className="transition hover:text-cyan-300">
              03.GITHUB
            </a>
            <a href="#contact" className="transition hover:text-cyan-300">
              04.LINK
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* UZ / EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-xl border border-cyan-400/30 bg-slate-900/90 p-0.5 font-mono text-[11px]"
            >
              <Globe className="mx-1.5 h-3.5 w-3.5 text-cyan-400" />
              <button
                type="button"
                onClick={() => setLocale("uz")}
                className={`rounded-lg px-2 py-1 font-bold transition ${
                  locale === "uz"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                UZ
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-lg px-2 py-1 font-bold transition ${
                  locale === "en"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <div className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300 sm:inline-flex">
              <Radio className="h-3 w-3 animate-pulse" />
              <span>{copy.status}</span>
            </div>
          </div>
        </div>

        {/* Mobile Quick Section Bar */}
        <div className="flex items-center justify-around border-t border-white/5 bg-slate-950/70 px-2 py-1.5 font-mono text-[11px] text-slate-400 md:hidden">
          <a href="#lab" className="rounded-md px-2 py-0.5 transition hover:bg-white/10 hover:text-cyan-300">
            LAB
          </a>
          <a href="#preview" className="rounded-md px-2 py-0.5 transition hover:bg-white/10 hover:text-cyan-300">
            PREVIEW
          </a>
          <a href="#github" className="rounded-md px-2 py-0.5 transition hover:bg-white/10 hover:text-cyan-300">
            GITHUB
          </a>
          <a href="#contact" className="rounded-md px-2 py-0.5 transition hover:bg-white/10 hover:text-cyan-300">
            LINK
          </a>
        </div>
      </header>

      {/* Hero Command Center */}
      <section className="cyber-grid relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[120px]" />

        <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-20 sm:py-28">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{copy.badge}</span>
          </div>

          <h1 className="hero-reveal mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Samirjon Abdurakhimov —{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400 bg-clip-text text-transparent">
              {copy.role}
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {copy.lead}
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#lab"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <span>{copy.cta}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-3 font-mono text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Next.js 16 • TypeScript • GSAP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Room 01: Draggable Lab */}
      <CyberSectionScanline label="SCAN // ROOM-01" />
      <DraggableLab />

      {/* Room 02: Live Project Preview */}
      <CyberSectionScanline label="SCAN // ROOM-02" />
      <LivePreviewRoom />

      {/* Room 03: GitHub Live Telemetry */}
      <CyberSectionScanline label="SCAN // ROOM-03" />
      <GitHubTelemetryRoom />

      {/* Footer & Quick Contact */}
      <CyberSectionScanline label="SCAN // COMM-LINK" />
      <CyberFooter />
    </div>
  );
}