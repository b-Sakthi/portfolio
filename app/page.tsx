import { ArrowUpRight, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { AchievementsSection } from "@/components/AchievementsSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ProjectVisual } from "@/components/ProjectVisual";
import { projects } from "@/lib/projects";
import { siteConfig, skillGroups } from "@/lib/site-config";

export default function HomePage() {
  const featuredPreviews = projects.slice(0, 5);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AchievementsSection />

        {/* Selected Projects Preview (2 featured projects + link to /projects/) */}
        <section className="section-spacing border-b border-[#242424]">
          <div className="portfolio-container">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-meta font-medium text-[#F5D90A]">
                  Selected Work
                </p>
                <h2 className="text-section mt-2 text-[#F5F5F0]">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects/"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-4 py-2 text-sm font-semibold text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
              >
                <span>View All {projects.length} Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {featuredPreviews.map((project) => {
                const isFlagship = project.slug === "linlearn";
                return (
                <article
                  key={project.slug}
                  className={`group flex flex-col justify-between rounded-[16px] border bg-[#141414] p-5 transition-colors sm:p-6 ${
                    isFlagship
                      ? "border-[#F5D90A]/45 hover:border-[#F5D90A] md:col-span-2"
                      : "border-[#242424] hover:border-[#F5D90A]/55"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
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

                    <div className={isFlagship ? "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start" : ""}>
                      <div className={isFlagship ? "lg:col-span-6" : ""}>
                        {(project.slug === "cintic" ||
                          project.slug === "linlearn" ||
                          project.slug === "systemlab" ||
                          project.slug === "tandora") &&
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

                      <div className={isFlagship ? "lg:col-span-6" : "mt-5 border-t border-[#242424] pt-4"}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-project text-[#FFFFFF]">
                            {project.name}
                          </h3>
                          <span className="text-sm text-[#A3A3A3]">
                            {project.tagline}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                          {project.oneLineDescription}
                        </p>
                        <ul
                          aria-label={`${project.name} technologies`}
                          className="mt-3.5 flex flex-wrap gap-1.5"
                        >
                          {project.technologies.slice(0, isFlagship ? 7 : 5).map((tech) => (
                            <li
                              key={tech}
                              className="rounded-[6px] border border-[#242424] bg-[#0A0A0A] px-2.5 py-0.5 text-xs font-medium text-[#E4E4E7]"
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
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[#F5D90A] px-4 py-2 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFE524]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                      >
                        <span>GitHub ↗</span>
                      </a>
                    )}

                    {project.isPrivateRepo && !project.github && (
                      <span className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium text-[#A3A3A3]">
                        <Lock className="h-3.5 w-3.5 text-[#F5D90A]" aria-hidden="true" />
                        <span>Private Repository</span>
                      </span>
                    )}

                    <Link
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F5D90A] transition-colors hover:text-[#FFE524] sm:ml-auto"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <OpenSourceSection headingLevel="h2" />

        {/* Compact About Preview + Technical Expertise Overview */}
        <section className="section-spacing border-b border-[#242424]">
          <div className="portfolio-container grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* About Preview */}
            <div className="flex flex-col justify-between rounded-[16px] border border-[#242424] bg-[#141414] p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-meta font-medium text-[#F5D90A]">About</p>
                <h2 className="text-subhead mt-3 text-[#F5F5F0]">
                  From Idea To Production Systems.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  I&apos;m a Computer Science undergraduate specializing in{" "}
                  <span className="text-[#F5F5F0]">Cloud Computing</span> at
                  Alliance University, Bengaluru (2023–2027). I build
                  full-stack applications, cloud systems, and AI-powered tools
                  with a focus on reliable, production-ready software.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#242424] pt-5">
                <Link
                  href="/about/"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] px-4 py-2 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                >
                  <span>Read About Me</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/experience/"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#F5D90A] hover:text-[#F5F5F0]"
                >
                  <span>Credentials</span>
                </Link>
              </div>
            </div>

            {/* Compact Technical Expertise */}
            <div className="flex flex-col justify-between rounded-[16px] border border-[#242424] bg-[#141414] p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-meta font-medium text-[#F5D90A]">
                  Technical Expertise
                </p>
                <h2 className="text-subhead mt-3 text-[#F5F5F0]">
                  Core Engineering Stack
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {skillGroups.map((group) => (
                    <li
                      key={group.id}
                      className="flex flex-col gap-1 border-b border-[#242424] pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="font-semibold text-[#F5F5F0]">
                        {group.category}
                      </span>
                      <span className="text-xs text-[#A1A1AA] sm:text-right">
                        {group.items.slice(0, 5).join(" · ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#242424] pt-5">
                <Link
                  href="/skills/"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] px-4 py-2 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                >
                  <span>Explore Full Skills</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="section-spacing">
          <div className="portfolio-container">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[#242424] bg-[#141414] p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-meta font-medium text-[#F5D90A]">
                  Get In Touch
                </p>
                <h2 className="text-section mt-3 text-[#F5F5F0]">
                  HAVE A PROJECT IN MIND?{" "}
                  <span className="text-[#F5D90A]">LET&apos;S BUILD SOMETHING.</span>
                </h2>
                <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
                  Reach out for software engineering internships, full-stack
                  systems, cloud deployments, or applied AI collaborations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact/"
                  prefetch={false}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#F5D90A] px-6 py-3 font-display text-sm font-bold text-[#0B0B0B] transition-colors hover:bg-[#FFE524]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[#2A2A2A] bg-[#0B0B0B] px-5 py-3 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
                >
                  <span>{siteConfig.email}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
