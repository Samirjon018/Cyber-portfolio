"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpDown,
  Clock,
  ExternalLink,
  FolderGit2,
  GitFork,
  RefreshCw,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface GhUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GhRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
}

type SortBy = "updated" | "stars";

const FALLBACK_USER: GhUser = {
  login: "Samirjon018",
  name: "Samirjon Abdurakhimov",
  bio: "Full-Stack & Creative Developer • Next.js, TypeScript, GSAP, Python & FastAPI",
  public_repos: 12,
  followers: 5,
  html_url: "https://github.com/Samirjon018",
};

const FALLBACK_REPOS: GhRepo[] = [
  {
    id: 1,
    name: "frost27",
    description: "Interactive 2027 countdown, holiday lights, snowfall, and multi-track music bar.",
    language: "TypeScript",
    stargazers_count: 3,
    forks_count: 1,
    updated_at: "2026-12-09T18:00:00Z",
    html_url: "https://github.com/Samirjon018",
  },
  {
    id: 2,
    name: "cyber-portfolio-v2",
    description: "Interactive GSAP cyber portfolio with DraggableLab, LivePreviewRoom, and GitHub telemetry.",
    language: "TypeScript",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-12-10T12:00:00Z",
    html_url: "https://github.com/Samirjon018",
  },
  {
    id: 3,
    name: "First-Protofoilo",
    description: "Personal developer portfolio with custom README and asset structure.",
    language: "HTML",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-10-20T10:00:00Z",
    html_url: "https://github.com/Samirjon018",
  },
  {
    id: 4,
    name: "fastapi-ai-bot",
    description: "Python backend and Telegram automation utilities powered by FastAPI and GenAI.",
    language: "Python",
    stargazers_count: 2,
    forks_count: 1,
    updated_at: "2026-11-18T15:30:00Z",
    html_url: "https://github.com/Samirjon018",
  },
];

function formatUpdatedDate(isoDate: string): string {
  if (!isoDate) return "Noma'lum sana";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "Noma'lum sana";
  return parsed.toLocaleDateString("uz-UZ", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function GitHubTelemetryRoom() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [profile, setProfile] = useState<GhUser>(FALLBACK_USER);
  const [repos, setRepos] = useState<GhRepo[]>(FALLBACK_REPOS);
  const [selectedLang, setSelectedLang] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortBy>("updated");
  const [loading, setLoading] = useState<boolean>(true);
  const [liveMode, setLiveMode] = useState<boolean>(false);

  const loadGitHubData = async () => {
    setLoading(true);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/Samirjon018", {
          headers: { Accept: "application/vnd.github+json" },
        }),
        fetch(
          "https://api.github.com/users/Samirjon018/repos?sort=updated&per_page=8",
          { headers: { Accept: "application/vnd.github+json" } }
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("GitHub API rate limit or network response");
      }

      const userData: GhUser = await userRes.json();
      const reposData: GhRepo[] = await reposRes.json();

      if (Array.isArray(reposData) && reposData.length > 0) {
        setProfile(userData);
        setRepos(reposData);
        setLiveMode(true);
      }
    } catch {
      setProfile(FALLBACK_USER);
      setRepos(FALLBACK_REPOS);
      setLiveMode(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGitHubData();
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".gh-anim-item", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>(["ALL"]);
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set);
  }, [repos]);

  const totalStars = useMemo(
    () => repos.reduce((acc, r) => acc + r.stargazers_count, 0),
    [repos]
  );

  const filteredRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matched = repos.filter((r) => {
      const matchesLang = selectedLang === "ALL" || r.language === selectedLang;
      if (!matchesLang) return false;
      if (!query) return true;

      const nameMatch = r.name.toLowerCase().includes(query);
      const descMatch = (r.description ?? "").toLowerCase().includes(query);
      const langMatch = (r.language ?? "").toLowerCase().includes(query);
      return nameMatch || descMatch || langMatch;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "stars") {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
      }
      const timeA = Date.parse(a.updated_at) || 0;
      const timeB = Date.parse(b.updated_at) || 0;
      return timeB - timeA;
    });
  }, [repos, selectedLang, searchQuery, sortBy]);

  return (
    <section
      ref={sectionRef}
      id="github"
      className="mx-auto w-full max-w-6xl border-t border-white/10 px-4 py-16"
    >
      <div className="gh-anim-item mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">
            // ROOM 03 — GITHUB LIVE TELEMETRY
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            @Samirjon018 Repozitoriyalar &amp; Statistika
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-400">
            SOURCE:{" "}
            <span className={liveMode ? "text-emerald-300" : "text-amber-300"}>
              {liveMode ? "GitHub REST API (LIVE)" : "Local Telemetry Fallback"}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={loadGitHubData}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>{loading ? "Syncing..." : "Sync GitHub"}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="gh-anim-item mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/80 p-5 neon-border">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>PUBLIC REPOS</span>
            <FolderGit2 className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-white">
            {profile.public_repos}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/25 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>TOTAL STARS</span>
            <Star className="h-4 w-4 text-amber-300" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-amber-200">
            {totalStars}
          </div>
        </div>

        <div className="rounded-2xl border border-purple-400/25 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>FOLLOWERS</span>
            <Users className="h-4 w-4 text-purple-300" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-purple-200">
            {profile.followers}
          </div>
        </div>
      </div>

      {/* Search + Sort + Language Filters */}
      <div className="gh-anim-item mb-6 flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Repo nomi yoki tavsifi bo'yicha qidirish..."
              aria-label="Repozitoriyalar bo'yicha qidiruv"
              className="w-full rounded-xl border border-white/15 bg-slate-950/85 py-2 pr-9 pl-10 font-mono text-xs text-white placeholder-slate-500 transition focus:border-cyan-400/60 focus:outline-none"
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

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/80 p-1 font-mono text-xs">
            <span className="inline-flex items-center gap-1 px-2 text-slate-400">
              <ArrowUpDown className="h-3.5 w-3.5 text-cyan-400" />
              <span>SORT:</span>
            </span>
            <button
              type="button"
              onClick={() => setSortBy("updated")}
              className={`rounded-lg px-3 py-1 transition ${
                sortBy === "updated"
                  ? "bg-cyan-400 font-bold text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Updated
            </button>
            <button
              type="button"
              onClick={() => setSortBy("stars")}
              className={`rounded-lg px-3 py-1 transition ${
                sortBy === "stars"
                  ? "bg-amber-300 font-bold text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Stars
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {languages.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`rounded-full px-3.5 py-1 font-mono text-xs transition ${
                  active
                    ? "bg-cyan-400 font-bold text-slate-950"
                    : "border border-white/10 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Repo Grid */}
      {filteredRepos.length === 0 ? (
        <div className="gh-anim-item rounded-2xl border border-white/10 bg-slate-950/75 p-8 text-center font-mono text-xs text-slate-400">
          Tanlangan filtr yoki kalit so‘z bo‘yicha repozitoriya topilmadi.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className="gh-anim-item flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-cyan-400/40"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-mono text-base font-bold text-cyan-300">
                    {repo.name}
                  </h3>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    <span>Repo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {repo.description || "Repository on GitHub (@Samirjon018)."}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-slate-200">
                    {repo.language || "Code"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                    <Clock className="h-3 w-3 text-cyan-400/80" />
                    <span>{formatUpdatedDate(repo.updated_at)}</span>
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-300" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5 text-purple-300" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}