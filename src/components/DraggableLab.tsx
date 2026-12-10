"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { Cpu, GripVertical, Layers, Rocket, RotateCcw, Terminal } from "lucide-react";

gsap.registerPlugin(Draggable);

interface LabCard {
  id: string;
  title: string;
  tag: string;
  accent: string;
  items: string[];
  defaultPos: string;
}

const CARDS: LabCard[] = [
  {
    id: "core-stack",
    title: "FRONTEND // ENGINE",
    tag: "SYS.01",
    accent: "border-cyan-400/40 text-cyan-300",
    items: ["Next.js 16 + TypeScript", "Tailwind CSS v4", "GSAP ScrollTrigger & Draggable"],
    defaultPos: "top-4 left-4 sm:top-5 sm:left-6",
  },
  {
    id: "backend-ai",
    title: "BACKEND // NEURAL",
    tag: "SYS.02",
    accent: "border-purple-400/40 text-purple-300",
    items: ["Python + FastAPI", "Telegram Bot Automation", "Google GenAI SDK"],
    defaultPos: "top-36 right-4 sm:top-5 sm:right-6",
  },
  {
    id: "telemetry",
    title: "NODE // SAMARKAND",
    tag: "SYS.03",
    accent: "border-emerald-400/40 text-emerald-300",
    items: ["Status: ONLINE [2026]", "Mode: Interactive 3D / Cyber", "Drag cards to rearrange"],
    defaultPos: "bottom-36 left-4 sm:bottom-5 sm:left-6",
  },
  {
    id: "devops-edge",
    title: "DEPLOY // VERCEL & GIT",
    tag: "SYS.04",
    accent: "border-amber-400/40 text-amber-300",
    items: ["GitHub @Samirjon018 CI/CD", "Vercel Edge Preview", "Turbopack Production Build"],
    defaultPos: "bottom-4 right-4 sm:bottom-5 sm:right-6",
  },
];

export default function DraggableLab() {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const instancesRef = useRef<Draggable[]>([]);
  const [coords, setCoords] = useState<{ id: string; x: number; y: number }>({
    id: "NONE",
    x: 0,
    y: 0,
  });

  useEffect(() => {
    if (!arenaRef.current) return;

    const ctx = gsap.context(() => {
      instancesRef.current = Draggable.create(".cyber-drag-card", {
        bounds: arenaRef.current,
        inertia: false,
        edgeResistance: 0.75,
        onPress() {
          gsap.to(this.target, { scale: 1.03, zIndex: 30, duration: 0.18 });
        },
        onDrag() {
          const cardId = (this.target as HTMLElement).dataset.cardId || "NODE";
          setCoords({
            id: cardId.toUpperCase(),
            x: Math.round(this.x),
            y: Math.round(this.y),
          });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, zIndex: 10, duration: 0.2 });
        },
      });
    }, arenaRef);

    return () => ctx.revert();
  }, []);

  const resetPositions = () => {
    gsap.to(".cyber-drag-card", {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "back.out(1.4)",
      stagger: 0.06,
    });
    setCoords({ id: "RESET", x: 0, y: 0 });
  };

  return (
    <section id="lab" className="mx-auto w-full max-w-6xl px-4 py-16">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            // ROOM 01 — INTERACTIVE SANDBOX
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Draggable Kiber Laboratoriya
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="rounded-lg border border-cyan-500/25 bg-slate-950/80 px-3 py-1.5 font-mono text-xs text-cyan-300">
            TARGET: <span className="text-white">{coords.id}</span> | X:{coords.x} Y:{coords.y}
          </div>
          <button
            type="button"
            onClick={resetPositions}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div
        ref={arenaRef}
        className="cyber-grid neon-border relative h-[640px] w-full overflow-hidden rounded-3xl border border-cyan-500/25 bg-slate-950/70 p-4 backdrop-blur-md sm:h-[490px]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.12),transparent_65%)]" />

        {CARDS.map((card, index) => (
          <div
            key={card.id}
            data-card-id={card.id}
            className={`cyber-drag-card touch-none absolute ${card.defaultPos} z-10 w-56 cursor-grab select-none rounded-2xl border bg-slate-900/90 p-3.5 shadow-2xl backdrop-blur-xl active:cursor-grabbing sm:w-64 sm:p-4 ${card.accent}`}
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider">
                {card.tag}
              </span>
              <GripVertical className="h-4 w-4 text-slate-500" />
            </div>

            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
              {index === 0 && <Cpu className="h-4 w-4 text-cyan-400" />}
              {index === 1 && <Layers className="h-4 w-4 text-purple-400" />}
              {index === 2 && <Terminal className="h-4 w-4 text-emerald-400" />}
              {index === 3 && <Rocket className="h-4 w-4 text-amber-400" />}
              <span>{card.title}</span>
            </div>

            <ul className="space-y-1.5 font-mono text-[11px] text-slate-300 sm:text-xs">
              {card.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}