import { ArrowUpRight, CheckCircle2, GitPullRequest } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import {
  openSourceContributions,
  openSourceStats,
} from "@/lib/open-source";

interface OpenSourceSectionProps {
  headingLevel?: "h1" | "h2";
}

export function OpenSourceSection({
  headingLevel = "h2",
}: OpenSourceSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      id="open-source"
      tabIndex={-1}
      className="section-spacing border-b border-[#242424]"
    >
      <div className="portfolio-container">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-meta font-medium text-[#F5D90A]">
                <span>Upstream Engineering</span>
              </div>
              <Heading className="text-section mt-4 text-[#F5F5F0]">
                Open Source Contributions
              </Heading>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-[#A1A1AA] md:text-base">
              Contributing to real-world open-source projects in Kubernetes,
              Cloud Infrastructure, DevOps, and Backend Engineering.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {openSourceStats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.04}>
              <div className="rounded-[12px] border border-[#242424] bg-[#141414] p-4 transition-colors duration-200 hover:border-[#F5D90A]/45 sm:p-5">
                <p className="font-display text-xl font-bold text-[#F5D90A] sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#A1A1AA] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {openSourceContributions.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between rounded-[16px] border border-[#242424] bg-[#141414] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D90A]/55 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-meta text-[#F5D90A]">
                      {item.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={item.pullRequestUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View Pull Request ${item.prNumber} for ${item.project}`}
                        className="font-mono-code rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2.5 py-0.5 text-[11px] font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                      >
                        PR {item.prNumber}
                      </a>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>{item.status}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#242424] pt-4">
                    <p className="font-mono-code text-xs text-[#A1A1AA]">
                      {item.organizationLabel}:{" "}
                      <span className="font-semibold text-[#F5F5F0]">
                        {item.organization}
                      </span>{" "}
                      ·{" "}
                      <a
                        href={item.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-[#D4D4D8] transition-colors hover:text-[#F5D90A] hover:underline"
                      >
                        {item.repositoryName}
                      </a>
                      {item.role ? ` · ${item.role}` : ""}
                    </p>
                    <h3 className="text-project mt-1.5 text-[#F5F5F0]">
                      {item.project}
                    </h3>
                    <a
                      href={item.pullRequestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5D90A] transition-colors hover:text-[#FFE524] hover:underline"
                    >
                      <GitPullRequest
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </a>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] md:text-[15px]">
                    {item.description}
                  </p>

                  <div className="mt-4 rounded-[12px] border border-[#242424] bg-[#0B0B0B] p-4">
                    <p className="font-mono-code text-xs font-medium text-[#A1A1AA]">
                      Technical Contributions
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-sm">
                      {item.technicalContributions.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5D90A]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.maintainerFeedback ? (
                    <blockquote className="mt-4 rounded-[12px] border border-[#F5D90A]/25 bg-[#0B0B0B] p-4">
                      <p className="font-mono-code text-xs font-medium text-[#F5D90A]">
                        Maintainer Feedback
                      </p>
                      <p className="mt-1.5 text-xs italic leading-relaxed text-[#E4E4E7] sm:text-sm">
                        &ldquo;{item.maintainerFeedback}&rdquo;
                      </p>
                    </blockquote>
                  ) : null}

                  <ul
                    aria-label={`${item.project} technologies`}
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[6px] border border-[#242424] bg-[#0B0B0B] px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#242424] pt-4">
                  <a
                    href={item.pullRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View Pull Request ${item.prNumber} for ${item.project}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#F5D90A] px-4 py-2.5 font-display text-sm font-bold text-[#0B0B0B] transition-colors hover:bg-[#FFE524]"
                  >
                    <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                    <span>View Pull Request</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={item.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View GitHub repository for ${item.project}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] px-4 py-2.5 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
