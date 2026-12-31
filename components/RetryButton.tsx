"use client";

import { RefreshCw } from "lucide-react";

export function RetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#F5D90A] px-6 py-3 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFE524]"
    >
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      <span>Retry Connection</span>
    </button>
  );
}
