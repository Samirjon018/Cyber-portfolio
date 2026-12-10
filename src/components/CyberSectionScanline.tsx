"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CyberSectionScanlineProps {
  label: string;
}

export default function CyberSectionScanline({ label }: CyberSectionScanlineProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapRef.current || !beamRef.current || !badgeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beamRef.current,
        { xPercent: -45, opacity: 0.35 },
        {
          xPercent: 45,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 95%",
            end: "bottom 20%",
            scrub: 0.35,
          },
        }
      );

      gsap.fromTo(
        badgeRef.current,
        { scale: 0.94, borderColor: "rgba(34, 211, 238, 0.2)" },
        {
          scale: 1,
          borderColor: "rgba(168, 85, 247, 0.55)",
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-6xl items-center justify-between overflow-hidden px-4 pt-6"
    >
      <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
        <div
          ref={beamRef}
          className="cyber-scanline-beam h-full w-3/5 rounded-full"
        />
      </div>

      <div
        ref={badgeRef}
        className="ml-3 shrink-0 rounded-full border border-cyan-400/25 bg-slate-950/90 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
      >
        {label}
      </div>
    </div>
  );
}