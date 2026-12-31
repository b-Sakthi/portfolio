import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RetryButton } from "@/components/RetryButton";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are currently offline. Reconnect to load live portfolio pages.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="portfolio-container flex min-h-[68vh] flex-col items-start justify-center py-16 md:py-24"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D90A]/35 bg-[#141414] px-3.5 py-1.5 font-mono-code text-xs text-[#F5D90A]">
          <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
          <span>OFFLINE · ERR_INTERNET_DISCONNECTED</span>
        </div>

        <h1 className="text-section mt-5 text-[#FFFFFF]">
          Connection Lost.
        </h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#A3A3A3]">
          Your browser is currently offline, so this page couldn&apos;t be
          loaded from the network. Reconnect to Wi-Fi or mobile data and retry.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <RetryButton />
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[48px] items-center rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-5 py-3 font-display text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
          >
            Return Home
          </Link>
        </div>

        <div className="mt-10 w-full max-w-lg rounded-[16px] border border-[#242424] bg-[#141414] p-5 sm:p-6">
          <p className="font-mono-code text-xs text-[#F5D90A]">
            CACHED CONTACT SNAPSHOT
          </p>
          <p className="mt-2 font-display text-base font-bold text-[#FFFFFF]">
            {siteConfig.name} — {siteConfig.role}
          </p>
          <p className="mt-1 text-sm text-[#A3A3A3]">
            {siteConfig.availability} · {siteConfig.location}
          </p>
          <p className="mt-3 font-mono-code text-xs text-[#D4D4D8]">
            {siteConfig.email} · github.com/{siteConfig.githubHandle}
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
