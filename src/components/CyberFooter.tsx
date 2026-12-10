"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  Check,
  Code2,
  Copy,
  Globe,
  MessageCircle,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CyberFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyTag = async () => {
    try {
      await navigator.clipboard.writeText("GitHub: @Samirjon018 | IG: @s4mir.15");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="border-t border-cyan-500/20 bg-[#04070f] text-slate-300"
    >
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="footer-reveal neon-border flex flex-col justify-between gap-6 rounded-3xl border border-cyan-500/25 bg-slate-950/85 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>COMM LINK // SAMIRJON OS v2.0</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Tezkor Aloqa &amp; Ijtimoiy Kanallar
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-400">
              Hamkorlik, yangi veb/backend loyihalar yoki GSAP animatsiyalar bo‘yicha
              to‘g‘ridan-to‘g‘ri bog‘laning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Samirjon018"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 font-mono text-xs text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Code2 className="h-4 w-4 text-cyan-400" />
              <span>@Samirjon018</span>
            </a>

            <a
              href="https://instagram.com/s4mir.15"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 font-mono text-xs text-white transition hover:border-purple-400/50 hover:text-purple-300"
            >
              <Globe className="h-4 w-4 text-purple-400" />
              <span>@s4mir.15</span>
            </a>

            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 font-mono text-xs text-white transition hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>ＡＳ ϟ ＳＡＭＩＲ ࿐</span>
            </a>

            <button
              type="button"
              onClick={handleCopyTag}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 font-mono text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Handles</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="footer-reveal mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-slate-500 sm:flex-row">
          <span>© 2026 Samirjon Abdurakhimov • Cyber Portfolio v2</span>

          <div className="flex flex-wrap items-center gap-4">
            <span>Built with Next.js • Tailwind • GSAP • GitHub API</span>
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Sahifa yuqorisiga qaytish"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.18)] transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}