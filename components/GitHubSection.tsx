"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import {
  Github,
  ArrowRight,
  GitBranch,
  Star,
  ExternalLink,
  Code2,
  Settings2,
} from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { isPlaceholderUrl } from "@/lib/utils";
import { useGsapScope } from "@/hooks/useGsap";
import { MagneticButton } from "@/components/MagneticButton";

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
  avatar_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

/**
 * GitHub Showcase ("CODE IS MY CRAFT.")
 * Fetches live public GitHub data when `social.githubUsername` is configured.
 * Strictly avoids fabricating stats, counts, or streaks when unconfigured.
 */
export function GitHubSection() {
  const username = portfolioData.social.githubUsername;
  const isConfigured = !isPlaceholderUrl(username);

  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<
    "unconfigured" | "loading" | "ready" | "error"
  >(isConfigured ? "loading" : "unconfigured");

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".gh-reveal",
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 78%",
          once: true,
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!isConfigured) {
      setStatus("unconfigured");
      return;
    }

    let cancelled = false;
    const fetchGitHub = async () => {
      try {
        setStatus("loading");
        const [userRes, repoRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              username
            )}/repos?sort=updated&per_page=4`
          ),
        ]);

        if (!userRes.ok) throw new Error("GitHub API unavailable");
        const userJson: GitHubProfile = await userRes.json();
        const repoJson: GitHubRepo[] = repoRes.ok ? await repoRes.json() : [];

        if (!cancelled) {
          setProfile(userJson);
          setRepos(Array.isArray(repoJson) ? repoJson : []);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    };

    fetchGitHub();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, username]);

  // Purely visual matrix motif (never labeled with fake contribution numbers)
  const matrixPattern = [
    1, 2, 0, 3, 2, 1, 0, 2, 3, 1, 2, 0, 1, 3,
    0, 2, 3, 1, 0, 2, 3, 1, 2, 0, 3, 2, 1, 0,
    2, 1, 0, 2, 3, 2, 1, 0, 1, 3, 2, 1, 0, 2,
    1, 0, 2, 3, 1, 0, 2, 3, 1, 2, 3, 1, 2, 0,
  ];

  return (
    <section
      id="github"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="gh-reveal mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">05 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              OPEN SOURCE &amp; REPOSITORIES
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            GITHUB ACTIVITY
          </span>
        </div>

        {/* Heading */}
        <div className="gh-reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
            CODE IS MY
            <br />
            <span className="text-[#C8FF00]">CRAFT.</span>
          </h2>

          <MagneticButton
            href={profile?.html_url || portfolioData.social.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="GITHUB"
            className="group min-h-[44px] w-full sm:w-auto gap-3 self-start rounded-full border border-[#C8FF00]/40 bg-[#C8FF00]/10 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#080808]"
          >
            <Github className="h-4 w-4 shrink-0" />
            <span>EXPLORE MY GITHUB</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
        </div>

        {/* Content Grid */}
        <div className="gh-reveal mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Profile Card */}
          <div className="min-w-0 lg:col-span-5 rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080808] text-[#C8FF00]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-base font-bold text-[#F5F5F0]">
                      {profile?.name || portfolioData.brand.name}
                    </div>
                    <div className="font-mono-tech text-xs text-[#A0A0A0]">
                      @{profile?.login || username}
                    </div>
                  </div>
                </div>
                <a
                  href={profile?.html_url || portfolioData.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {status === "ready" && profile ? (
                <div className="mt-6 space-y-4">
                  {profile.bio && (
                    <p className="text-sm leading-relaxed text-[#A0A0A0]">
                      {profile.bio}
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl border border-white/10 bg-[#080808] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A0A0A0]">
                        PUBLIC REPOS
                      </div>
                      <div className="mt-1 font-display text-3xl font-extrabold text-[#C8FF00]">
                        {profile.public_repos}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#080808] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A0A0A0]">
                        FOLLOWERS
                      </div>
                      <div className="mt-1 font-display text-3xl font-extrabold text-[#F5F5F0]">
                        {profile.followers}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#080808] p-5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#C8FF00]">
                    <Settings2 className="h-4 w-4" />
                    <span>
                      {status === "loading"
                        ? "Fetching live GitHub profile..."
                        : status === "error"
                        ? "GitHub API temporarily unavailable"
                        : "GitHub API Ready to Connect"}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                    {status === "unconfigured"
                      ? "Set your live GitHub username in lib/portfolio-data.ts to automatically display verified public repositories, stars, and profile metrics without hardcoded numbers."
                      : "Visit GitHub directly using the profile link to explore repositories, commits, and active project builds."}
                  </p>
                </div>
              )}
            </div>

            {/* Visual Coding Pulse Grid (pure aesthetic rhythm) */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center justify-between mb-3 gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
                <span>COMMIT CADENCE VISUAL</span>
                <span className="text-[#C8FF00]">BUILD &bull; SHIP &bull; LEARN</span>
              </div>
              <div
                aria-hidden="true"
                className="grid grid-cols-7 sm:grid-cols-14 gap-1.5"
              >
                {matrixPattern.map((level, idx) => (
                  <span
                    key={idx}
                    className={`aspect-square rounded-[3px] transition-transform duration-300 hover:scale-125 ${
                      level === 0
                        ? "bg-white/6"
                        : level === 1
                        ? "bg-[#C8FF00]/25"
                        : level === 2
                        ? "bg-[#C8FF00]/55"
                        : "bg-[#C8FF00]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Repositories Showcase */}
          <div className="min-w-0 lg:col-span-7 flex flex-col justify-between gap-4">
            {status === "ready" && repos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="REPO"
                    className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#111111] p-6 transition-all duration-300 hover:border-[#C8FF00]/50 hover:bg-[#151515]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Code2 className="h-4 w-4 text-[#C8FF00]" />
                        <ExternalLink className="h-4 w-4 text-[#A0A0A0] group-hover:text-[#C8FF00] transition-colors" />
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#F5F5F0] group-hover:text-[#C8FF00] transition-colors">
                        {repo.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#A0A0A0]">
                        {repo.description ||
                          "Full-stack / engineering project repository on GitHub."}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-4 border-t border-white/8 pt-3 font-mono-tech text-xs text-[#A0A0A0]">
                      {repo.language && (
                        <span className="text-[#F5F5F0]">{repo.language}</span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-[#C8FF00]" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitBranch className="h-3.5 w-3.5" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
                {portfolioData.projects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="REPO"
                    className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#111111] p-6 transition-all duration-300 hover:border-[#C8FF00]/50 hover:bg-[#151515]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8FF00]">
                          FEATURED REPO {proj.number}
                        </span>
                        <ExternalLink className="h-4 w-4 text-[#A0A0A0] group-hover:text-[#C8FF00] transition-colors" />
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-bold text-[#F5F5F0] group-hover:text-[#C8FF00] transition-colors">
                        {proj.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm text-[#A0A0A0] line-clamp-2">
                        {proj.subtitle}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                      {proj.technologies.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F5F0]/80"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
