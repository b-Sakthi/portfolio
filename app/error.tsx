"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="portfolio-container flex min-h-[65vh] flex-col items-start justify-center py-20"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D90A]/35 bg-[#141414] px-3.5 py-1.5 font-mono-code text-xs text-[#F5D90A]">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>500 · RUNTIME ERROR</span>
        </div>

        <h1 className="text-section mt-5 text-[#FFFFFF]">
          Something Went Wrong.
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-[#A3A3A3]">
          An unexpected client error occurred while rendering this view. You can
          retry or return to the homepage.
        </p>

        {error?.digest && (
          <p className="mt-3 font-mono-code text-xs text-[#737373]">
            Reference: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#F5D90A] px-6 py-3 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFE524]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[48px] items-center rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-5 py-3 font-display text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5D90A] hover:text-[#F5D90A]"
          >
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
