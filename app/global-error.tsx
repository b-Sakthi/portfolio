"use client";

import Link from "next/link";

interface GlobalErrorProps {
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF] antialiased">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-6 py-20">
          <span className="font-mono text-xs text-[#F5D90A]">
            APPLICATION ERROR
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Unable to Load Portfolio
          </h1>
          <p className="mt-3 text-base text-[#A3A3A3]">
            A critical rendering error occurred. Please reload the page or try
            again.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[#F5D90A] px-5 py-2.5 text-sm font-bold text-[#0A0A0A]"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[#2A2A2A] bg-[#141414] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              Return Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
