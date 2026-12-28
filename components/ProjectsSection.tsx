import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="section-spacing border-b border-[#242424]"
    >
      <div className="portfolio-container">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-meta font-medium text-[#F5D90A]">
                <span>Selected Work</span>
              </div>
              <h1 className="text-section mt-4 text-[#F5F5F0]">
                Featured Projects
              </h1>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] md:text-base">
              Six full-stack, cloud, AI, and distributed systems projects built
              with an emphasis on architecture, concurrency, security, and
              responsive delivery.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {projects.map((project, idx) => {
            const isFlagship = project.slug === "linlearn";
            return (
              <Reveal
                key={project.slug}
                delay={idx * 0.05}
                className={isFlagship ? "md:col-span-2" : ""}
              >
                <article
                  className={`group flex h-full flex-col justify-between rounded-[16px] border p-5 transition-colors duration-200 sm:p-6 ${
                    isFlagship
                      ? "border-[#F5D90A]/45 bg-[#141414] hover:border-[#F5D90A]"
                      : "border-[#242424] bg-[#141414] hover:border-[#F5D90A]/55"
                  }`}
                >
                  <div>
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code text-meta text-[#F5D90A]">
                        {project.number} / {project.category}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {isFlagship && (
                          <span className="font-mono-code rounded bg-[#F5D90A] px-2.5 py-0.5 text-[11px] font-bold text-[#0A0A0A]">
                            FLAGSHIP PROJECT
                          </span>
                        )}
                        {project.projectType && (
                          <span className="font-mono-code rounded border border-[#F5D90A]/35 bg-[#F5D90A]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F5D90A]">
                            {project.projectType}
                          </span>
                        )}
                        {project.role && (
                          <span className="font-mono-code rounded border border-[#2A2A2A] bg-[#0B0B0B] px-2.5 py-0.5 text-[11px] text-[#FFFFFF]">
                            {project.role}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={
                        isFlagship
                          ? "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
                          : ""
                      }
                    >
                      <div
                        className={`transition-transform duration-300 group-hover:-translate-y-0.5 ${
                          isFlagship ? "lg:col-span-6" : ""
                        }`}
                      >
                        {(project.slug === "cintic" ||
                          project.slug === "linlearn" ||
                          project.slug === "tandora" ||
                          project.slug === "systemlab") &&
                        project.live ? (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.name} live application preview`}
                            className="block rounded-[12px] focus-visible:outline-2 focus-visible:outline-[#F5D90A]"
                          >
                            <ProjectVisual slug={project.slug} title={project.name} />
                          </a>
                        ) : (
                          <ProjectVisual slug={project.slug} title={project.name} />
                        )}
                      </div>

                      <div
                        className={
                          isFlagship
                            ? "lg:col-span-6"
                            : "mt-5 border-t border-[#242424] pt-5"
                        }
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <h3 className="text-project text-[#FFFFFF]">
                            {project.live || project.github ? (
                              <a
                                href={project.live ?? project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.name} (${project.live ? "live demo" : "GitHub repository"})`}
                                className="transition-colors hover:text-[#F5D90A]"
                              >
                                {project.name}
                              </a>
                            ) : (
                              project.name
                            )}
                          </h3>
                          <span className="text-sm font-medium text-[#A3A3A3]">
                            {project.tagline}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8] md:text-[15px]">
                          {project.oneLineDescription}
                        </p>

                        <dl className="mt-3.5 space-y-2 rounded-[10px] border border-[#242424] bg-[#0A0A0A] p-3.5 text-xs leading-relaxed sm:text-sm">
                          <div>
                            <dt className="inline font-semibold text-[#FFFFFF]">
                              Problem:{" "}
                            </dt>
                            <dd className="inline text-[#A3A3A3]">
                              {project.problemStatement}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#FFFFFF]">
                              Solution:{" "}
                            </dt>
                            <dd className="inline text-[#A3A3A3]">
                              {project.proposedSolution}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#FFFFFF]">
                              My contribution:{" "}
                            </dt>
                            <dd className="inline text-[#A3A3A3]">
                              {project.contributionSummary}
                            </dd>
                          </div>
                          {project.technicalChallenges[0] && (
                            <div>
                              <dt className="inline font-semibold text-[#F5D90A]">
                                Key challenge:{" "}
                              </dt>
                              <dd className="inline text-[#A3A3A3]">
                                {project.technicalChallenges[0]}
                              </dd>
                            </div>
                          )}
                        </dl>

                        <ul
                          aria-label={`${project.name} technology stack`}
                          className="mt-4 flex flex-wrap gap-1.5"
                        >
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-[6px] border border-[#242424] bg-[#0A0A0A] px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#242424] pt-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[#F5D90A] px-4 py-2.5 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFE524]"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.name} GitHub repository`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}

                    {project.isPrivateRepo && !project.github && (
                      <span className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2.5 text-xs font-medium text-[#A3A3A3]">
                        <Lock className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                        <span>Private Repository</span>
                      </span>
                    )}

                    <Link
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      aria-label={`View case study for ${project.name}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A] sm:ml-auto"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
