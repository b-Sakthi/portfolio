import { Home, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Maintenance",
  description: "Scheduled portfolio maintenance is underway.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="portfolio-container flex min-h-[70vh] flex-col justify-center py-16 md:py-24"
      >
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5D90A]/35 bg-[#141414] px-3.5 py-1.5 font-mono-code text-xs text-[#F5D90A]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#F5D90A] motion-safe:animate-ping"
                style={{ animationDuration: "2.4s" }}
              />
              <span>MAINTENANCE IN PROGRESS</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#2A2A2A] bg-[#141414] text-[#F5D90A]">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono-code text-sm text-[#A3A3A3]">
                HTTP 503 · SCHEDULED UPDATE
              </span>
            </div>

            <h1 className="text-section mt-5 text-[#FFFFFF]">
              Scheduled Maintenance.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#A3A3A3]">
              We&apos;re deploying infrastructure and portfolio updates. Normal
              service will resume shortly.
            </p>

            <div className="mt-6 rounded-[12px] border border-[#242424] bg-[#141414] p-4 font-mono-code text-xs text-[#A3A3A3]">
              <p>
                <span className="text-[#F5D90A]">$</span> status --service
                portfolio-edge
              </p>
              <p className="mt-1 text-[#D4D4D8]">
                state: updating · static-export: cloudflare-pages
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#F5D90A] px-6 py-3 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFE524]"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Return Home</span>
              </Link>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-5 py-3 font-display text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
              >
                Visit GitHub ↗
              </a>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
