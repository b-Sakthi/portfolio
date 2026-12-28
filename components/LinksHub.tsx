"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  GitPullRequest,
  Globe,
  Link2,
  Mail,
  Phone,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { openSourceContributions } from "@/lib/open-source";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

interface LinkCardItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  badge?: string;
  icon: "globe" | "github" | "linkedin" | "mail" | "phone" | "resume" | "code" | "pr";
}

function getAbsoluteUrl(href: string): string {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : siteConfig.siteUrl.replace(/\/$/, "");
  return `${base}${href.startsWith("/") ? href : `/${href}`}`;
}

function LinkIcon({ type }: { type: LinkCardItem["icon"] }) {
  switch (type) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    case "phone":
      return <Phone className="h-4 w-4" aria-hidden="true" />;
    case "resume":
      return <FileText className="h-4 w-4" aria-hidden="true" />;
    case "code":
      return <FolderGit2 className="h-4 w-4" aria-hidden="true" />;
    case "pr":
      return <GitPullRequest className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function LinksHub() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "shared">("idle");

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSharePage = async () => {
    const shareUrl = getAbsoluteUrl("/links/");
    const shareData = {
      title: `${siteConfig.name} — Links`,
      text: `${siteConfig.name} · ${siteConfig.role}`,
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        setShareStatus("shared");
        setTimeout(() => setShareStatus("idle"), 2000);
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("copied");
      setTimeout(() => setShareStatus("idle"), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const primaryLinks: LinkCardItem[] = [
    {
      id: "portfolio",
      title: "Portfolio Website",
      subtitle: siteConfig.siteUrl.replace(/^https?:\/\//, ""),
      href: "/",
      badge: "Home",
      icon: "globe",
    },
    {
      id: "github",
      title: "GitHub",
      subtitle: `github.com/${siteConfig.githubHandle}`,
      href: siteConfig.githubUrl,
      external: true,
      badge: "Code",
      icon: "github",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      subtitle: "linkedin.com/in/sakthi-b-5298aa356",
      href: siteConfig.linkedinUrl,
      external: true,
      badge: "Profile",
      icon: "linkedin",
    },
    {
      id: "resume",
      title: "Resume / CV",
      subtitle: "Interactive web resume & printable view",
      href: "/resume/",
      badge: "Resume",
      icon: "resume",
    },
    {
      id: "contact",
      title: "Contact Form",
      subtitle: "Send a direct message or inquiry",
      href: "/contact/",
      badge: "Message",
      icon: "mail",
    },
    {
      id: "email",
      title: "Direct Email",
      subtitle: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      external: true,
      badge: "Email",
      icon: "mail",
    },
    {
      id: "phone",
      title: "Phone",
      subtitle: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
      external: true,
      badge: "Call",
      icon: "phone",
    },
  ];

  const sectionLinks: LinkCardItem[] = [
    {
      id: "section-projects",
      title: "All Projects",
      subtitle: "Full list of shipped systems and case studies",
      href: "/projects/",
      icon: "code",
    },
    {
      id: "section-open-source",
      title: "Open Source",
      subtitle: "Merged upstream PRs & cloud-native contributions",
      href: "/open-source/",
      icon: "pr",
    },
    {
      id: "section-skills",
      title: "Technical Skills",
      subtitle: "Languages, cloud, DevOps, backend & AI stack",
      href: "/skills/",
      icon: "globe",
    },
    {
      id: "section-experience",
      title: "Experience & Education",
      subtitle: "Engineering timeline, B.Tech CSE & certifications",
      href: "/experience/",
      icon: "globe",
    },
    {
      id: "section-about",
      title: "About Me",
      subtitle: "Background, engineering approach & focus areas",
      href: "/about/",
      icon: "globe",
    },
  ];

  return (
    <section className="section-spacing">
      <div className="portfolio-container max-w-3xl">
        {/* Profile Header + Share Action */}
        <div className="rounded-[20px] border border-[#242424] bg-[#141414] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] bg-[#0B0B0B] px-3 py-1 text-xs font-medium text-[#F5D90A]">
                <span className="h-2 w-2 rounded-full bg-[#F5D90A]" aria-hidden="true" />
                <span>All Links Hub</span>
              </div>
              <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#F5F5F0] sm:text-4xl">
                {siteConfig.name}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {siteConfig.role}
              </p>
              <p className="font-mono-code mt-1.5 text-xs text-[#A1A1AA]">
                {siteConfig.location} · @{siteConfig.githubHandle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:shrink-0">
              <button
                type="button"
                onClick={handleSharePage}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#F5D90A] px-4 py-2 text-sm font-semibold text-[#0B0B0B] transition-opacity hover:opacity-90"
              >
                {shareStatus === "copied" || shareStatus === "shared" ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{shareStatus === "shared" ? "Shared!" : "Link Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>Share This Page</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => copyText("page-url", getAbsoluteUrl("/links/"))}
                aria-label="Copy links page URL"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] px-3.5 py-2 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
              >
                {copiedId === "page-url" ? (
                  <>
                    <Check className="h-4 w-4 text-[#F5D90A]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4" aria-hidden="true" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Primary Profiles & Contact */}
        <div className="mt-10">
          <h2 className="font-mono-code text-meta text-[#F5D90A]">
            01 / Profiles & Direct Contact
          </h2>
          <div className="mt-4 space-y-3">
            {primaryLinks.map((item) => {
              const copyValue =
                item.id === "email"
                  ? siteConfig.email
                  : item.id === "phone"
                    ? siteConfig.phone
                    : getAbsoluteUrl(item.href);

              return (
                <div
                  key={item.id}
                  className="group flex items-center justify-between gap-3 rounded-[14px] border border-[#242424] bg-[#141414] p-3.5 transition-colors hover:border-[#F5D90A]/55 sm:p-4"
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#F5D90A]">
                        <LinkIcon type={item.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#F5D90A] sm:text-base">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="font-mono-code hidden rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2 py-0.5 text-[10px] text-[#A1A1AA] sm:inline-block">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[#A1A1AA] sm:text-sm">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#F5D90A]"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#F5D90A]">
                        <LinkIcon type={item.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#F5D90A] sm:text-base">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="font-mono-code hidden rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2 py-0.5 text-[10px] text-[#A1A1AA] sm:inline-block">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[#A1A1AA] sm:text-sm">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#F5D90A]"
                        aria-hidden="true"
                      />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => copyText(item.id, copyValue)}
                    aria-label={`Copy ${item.title}`}
                    title={`Copy ${item.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#A1A1AA] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-4 w-4 text-[#F5D90A]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects: Live Demos, Case Studies & GitHub */}
        <div className="mt-10">
          <h2 className="font-mono-code text-meta text-[#F5D90A]">
            02 / Projects (Live Demos, Case Studies & Repos)
          </h2>
          <div className="mt-4 space-y-3">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="rounded-[14px] border border-[#242424] bg-[#141414] p-4 transition-colors hover:border-[#F5D90A]/45"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-code text-xs text-[#F5D90A]">
                      {project.number}
                    </span>
                    <h3 className="text-base font-semibold text-[#F5F5F0]">
                      {project.name}
                    </h3>
                  </div>
                  <span className="text-xs text-[#A1A1AA]">{project.tagline}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {project.live && (
                    <div className="inline-flex items-center overflow-hidden rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B]">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5D90A] transition-colors hover:bg-[#1B1B1B]"
                      >
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(`${project.slug}-live`, project.live!)}
                        aria-label={`Copy ${project.name} live URL`}
                        className="inline-flex min-h-[36px] items-center border-l border-[#242424] px-2.5 text-[#A1A1AA] transition-colors hover:text-[#F5D90A]"
                      >
                        {copiedId === `${project.slug}-live` ? (
                          <Check className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}

                  <div className="inline-flex items-center overflow-hidden rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B]">
                    <Link
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      className="inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F0] transition-colors hover:bg-[#1B1B1B] hover:text-[#F5D90A]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          `${project.slug}-case`,
                          getAbsoluteUrl(`/projects/${project.slug}/`)
                        )
                      }
                      aria-label={`Copy ${project.name} case study URL`}
                      className="inline-flex min-h-[36px] items-center border-l border-[#242424] px-2.5 text-[#A1A1AA] transition-colors hover:text-[#F5D90A]"
                    >
                      {copiedId === `${project.slug}-case` ? (
                        <Check className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {project.github && (
                    <div className="inline-flex items-center overflow-hidden rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B]">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:bg-[#1B1B1B] hover:text-[#F5D90A]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(`${project.slug}-gh`, project.github!)}
                        aria-label={`Copy ${project.name} GitHub URL`}
                        className="inline-flex min-h-[36px] items-center border-l border-[#242424] px-2.5 text-[#A1A1AA] transition-colors hover:text-[#F5D90A]"
                      >
                        {copiedId === `${project.slug}-gh` ? (
                          <Check className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open Source PRs */}
        <div className="mt-10">
          <h2 className="font-mono-code text-meta text-[#F5D90A]">
            03 / Open Source Contributions
          </h2>
          <div className="mt-4 space-y-3">
            {openSourceContributions.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-[#242424] bg-[#141414] p-3.5 transition-colors hover:border-[#F5D90A]/55 sm:p-4"
              >
                <a
                  href={item.pullRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#F5D90A]">
                    <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#F5D90A]">
                        {item.repositoryName} {item.prNumber}
                      </span>
                      <span className="font-mono-code rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2 py-0.5 text-[10px] text-[#F5D90A]">
                        {item.status}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[#A1A1AA]">{item.title}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#F5D90A]"
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => copyText(item.id, item.pullRequestUrl)}
                  aria-label={`Copy ${item.repositoryName} ${item.prNumber} URL`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#A1A1AA] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                >
                  {copiedId === item.id ? (
                    <Check className="h-4 w-4 text-[#F5D90A]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Sections */}
        <div className="mt-10">
          <h2 className="font-mono-code text-meta text-[#F5D90A]">
            04 / Portfolio Pages
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sectionLinks.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between gap-2 rounded-[14px] border border-[#242424] bg-[#141414] p-3.5 transition-colors hover:border-[#F5D90A]/55"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  className="min-w-0 flex-1"
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#F5D90A]">
                    <span className="truncate">{item.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">
                    {item.subtitle}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => copyText(item.id, getAbsoluteUrl(item.href))}
                  aria-label={`Copy ${item.title} URL`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] text-[#A1A1AA] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                >
                  {copiedId === item.id ? (
                    <Check className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
