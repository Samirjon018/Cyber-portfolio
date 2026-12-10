"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ExternalLink,
  Eye,
  Monitor,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  accent: string;
  highlights: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "frost27",
    code: "PRJ.01",
    name: "frost27 — 2027 Countdown & Music",
    category: "Festive Web App",
    summary:
      "Next.js 16.5.1, TypeScript va GSAP asosida yaratilgan interaktiv bayram sayti. Chiroqlar boshqaruvi, qor yog‘ishi, til tanlash (UZ/EN/RU) va ko‘p trekli musiqa paneli mavjud.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: "https://github.com/Samirjon018",
    accent: "from-cyan-400/20 to-sky-500/10 border-cyan-400/40 text-cyan-300",
    highlights: [
      "HolidayMusicBar (Jingle Bells & Last Christmas)",
      "Hydration-safe 2027 taymer",
      "Chiroqlar va qor effektlari",
    ],
  },
  {
    id: "tandir",
    code: "PRJ.02",
    name: "Tandir — Online Restaurant Platform",
    category: "Commerce & Menu UI",
    summary:
      "Zamonaviy restoran va taomlar menyusi uchun ishlab chiqilgan tezkor veb-interfeys. Foydalanuvchilar taomlarni ko‘rib, buyurtma ssenariylarini qulay boshqaradi.",
    stack: ["TypeScript", "React", "Tailwind CSS", "FastAPI"],
    liveUrl: "https://oqtepa-lavash-seven.vercel.app",
    accent: "from-purple-400/20 to-fuchsia-500/10 border-purple-400/40 text-purple-300",
    highlights: [
      "Tezkor menyu va kartochka filtrlari",
      "Mobil va desktop uchun moslashuvchan grid",
      "API bilan integratsiya tayyorligi",
    ],
  },
  {
    id: "portfolio-v1",
    code: "PRJ.03",
    name: "First-Protofoilo & AI Bot Suite",
    category: "Portfolio & Automation",
    summary:
      "Shaxsiy dasturchi portfeli hamda Python + FastAPI + google-genai asosidagi avtomatlashtirish va Telegram bot vositalari to‘plami.",
    stack: ["Python", "FastAPI", "google-genai", "GitHub"],
    liveUrl: "https://github.com/Samirjon018",
    accent: "from-emerald-400/20 to-teal-500/10 border-emerald-400/40 text-emerald-300",
    highlights: [
      "AI yordamchi va skriptlar avtomatizatsiyasi",
      "Toza README va Git versiya nazorati",
      "Modulli backend arxitekturasi",
    ],
  },
  {
    id: "zenith-ff",
    code: "PRJ.04",
    name: "Zenith FF — Montage & Sensitivity Lab",
    category: "Gaming & Hub",
    summary:
      "Free Fire montaj kliplari, kanal brendingi hamda sezgirlik (sensitivity) va DPI sozlamalarini tartiblash uchun mo‘ljallangan kiber-kontent markazi.",
    stack: ["Next.js", "TypeScript", "GSAP", "Tailwind CSS"],
    liveUrl: "https://github.com/Samirjon018",
    accent: "from-amber-400/20 to-orange-500/10 border-amber-400/40 text-amber-300",
    highlights: [
      "Montaj kliplar va vizual uslublar katalogi",
      "Qurilma bo‘yicha sezgirlik/DPI qaydlari",
      "Dinamik kiber-animatsiyalar",
    ],
  },
  {
    id: "gsap-lamp-trade",
    code: "PRJ.05",
    name: "GSAP Draggable Lamp & Trading UI",
    category: "Interactive Motion UI",
    summary:
      "Tortiladigan GSAP chiroq (Draggable lamp) mexanikasi bilan uyg‘unlashgan interaktiv kirish formasi va prototip treyding interfeysi.",
    stack: ["JavaScript", "TypeScript", "GSAP Draggable", "CSS"],
    liveUrl: "https://github.com/Samirjon018",
    accent: "from-rose-400/20 to-pink-500/10 border-rose-400/40 text-rose-300",
    highlights: [
      "Sichqoncha va sensor bilan tortiladigan chiroq",
      "Jonli yorug‘lik o‘tishi va forma holati",
      "Prototip treyding paneli integratsiyasi",
    ],
  },
];

export default function LivePreviewRoom() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [embedMode, setEmbedMode] = useState<"console" | "frame">("console");

  const categories = useMemo(() => {
    const set = new Set<string>(["ALL"]);
    PROJECTS.forEach((project) => set.add(project.category));
    return Array.from(set);
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "ALL" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const nameMatch = project.name.toLowerCase().includes(query);
      const summaryMatch = project.summary.toLowerCase().includes(query);
      const categoryMatch = project.category.toLowerCase().includes(query);
      const stackMatch = project.stack.some((tech) =>
        tech.toLowerCase().includes(query)
      );
      return nameMatch || summaryMatch || categoryMatch || stackMatch;
    });
  }, [selectedCategory, searchQuery]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((item) => item.id === selectedId) ??
      filteredProjects[0] ??
      null
    );
  }, [filteredProjects, selectedId]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const query = searchQuery.trim().toLowerCase();
    const nextList = PROJECTS.filter((item) => {
      const matchesCategory = category === "ALL" || item.category === category;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.stack.some((tech) => tech.toLowerCase().includes(query))
      );
    });
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".preview-card-anim", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="preview"
      className="mx-auto w-full max-w-6xl border-t border-white/10 px-4 py-16"
    >
      <div className="preview-card-anim mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-purple-400">
            // ROOM 02 — LIVE PROJECT VIEWPORT
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Loyihalar Live Preview Oynasi
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-white/15 bg-slate-900/80 p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setEmbedMode("console")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
              embedMode === "console"
                ? "bg-cyan-400 font-bold text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Inspector</span>
          </button>
          <button
            type="button"
            onClick={() => setEmbedMode("frame")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
              embedMode === "frame"
                ? "bg-purple-400 font-bold text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Iframe View</span>
          </button>
        </div>
      </div>

      {/* Search + Category Filter Pills */}
      <div className="preview-card-anim mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Loyiha, stack yoki kategoriya qidirish..."
            aria-label="Loyihalar bo'yicha qidiruv"
            className="w-full rounded-xl border border-white/15 bg-slate-950/85 py-2 pr-9 pl-10 font-mono text-xs text-white placeholder-slate-500 transition focus:border-purple-400/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Qidiruvni tozalash"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 transition hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? "bg-purple-400 font-bold text-slate-950 shadow-[0_0_18px_rgba(192,132,252,0.28)]"
                    : "border border-white/10 bg-slate-900/75 text-slate-300 hover:border-purple-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 || !activeProject ? (
        <div className="preview-card-anim rounded-2xl border border-white/10 bg-slate-950/80 p-8 text-center font-mono text-xs text-slate-400">
          Tanlangan kategoriya yoki qidiruv so‘zi bo‘yicha loyiha topilmadi.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Chap ustun: Loyihalar ro'yxati */}
          <div className="space-y-3 lg:col-span-5">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`preview-card-anim w-full rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-cyan-400/60 bg-slate-900/95 shadow-[0_0_25px_rgba(34,211,238,0.14)]"
                      : "border-white/10 bg-slate-950/70 hover:border-white/25 hover:bg-slate-900/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-cyan-300">{project.code}</span>
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-slate-400">
                      {project.category}
                    </span>
                  </div>
                  <div className="mt-2 text-base font-bold text-white">
                    {project.name}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {project.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* O'ng ustun: Jonli Preview Oynasi */}
          <div className="preview-card-anim overflow-hidden rounded-3xl border border-cyan-500/25 bg-slate-950/90 neon-border lg:col-span-7">
            {/* Brauzer satri */}
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/80" />
                <span className="ml-2 truncate font-mono text-xs text-slate-400">
                  {activeProject.liveUrl}
                </span>
              </div>

              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:bg-cyan-400/20"
              >
                <span>Open</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {embedMode === "console" ? (
              <div className="p-5 sm:p-6">
                <div
                  className={`rounded-2xl border bg-gradient-to-br p-5 ${activeProject.accent}`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                    <Sparkles className="h-4 w-4" />
                    <span>ACTIVE PREVIEW // {activeProject.code}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    {activeProject.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                      <Monitor className="h-4 w-4" />
                      <span>KEY MODULES</span>
                    </div>
                    <ul className="mt-3 space-y-2 text-xs text-slate-300">
                      {activeProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="font-mono text-xs text-purple-300">
                      TECH STACK
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[360px] w-full bg-slate-900">
                <iframe
                  src={activeProject.liveUrl}
                  title={activeProject.name}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}