import { ArrowUpRight, FolderGit2, Home, Terminal, User } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GoBackButton } from "@/components/GoBackButton";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="portfolio-container flex min-h-[70vh] flex-col justify-center py-16 md:py-24"
      >
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D90A]/35 bg-[#141414] px-3.5 py-1.5 font-mono-code text-xs text-[#F5D90A]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>HTTP 404 · ROUTE NOT FOUND</span>
            </div>

            <p
              aria-hidden="true"
              className="mt-5 font-display text-[clamp(4.5rem,2.5rem+9vw,8.5rem)] leading-none font-bold tracking-[-0.04em] text-[#F5D90A] motion-safe:animate-pulse"
              style={{ animationDuration: "4s" }}
            >
              404
            </p>

            <h1 className="text-section mt-3 text-[#FFFFFF]">
              Looks like you&apos;ve wandered into the unknown.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#A3A3A3]">
              The requested path does not exist or may have moved. Use the
              navigation below to jump back into the portfolio.
            </p>

            <div className="mt-6 rounded-[12px] border border-[#242424] bg-[#141414] p-4 font-mono-code text-xs text-[#A3A3A3]">
              <p>
                <span className="text-[#F5D90A]">$</span> resolve-route --target
                current
              </p>
              <p className="mt-1 text-[#D4D4D8]">
                status: 404 Not Found · fallback: portfolio-index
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

              <GoBackButton />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#242424] pt-6">
              <Link
                href="/projects/"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-[#F5D90A]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="/about/"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-[#F5D90A]"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>About Sakthi B</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
